// server/src/infrastructure/socket/index.ts
import { Server as SocketIOServer } from 'socket.io';
import { Server as HttpServer } from 'http';
import { prisma } from '../database/prisma';
import { MatchStatus } from '@prisma/client';
import { 
  FORMATIONS, 
  BENCH_SLOTS, 
  positionToCategory 
} from '../../shared/constants/formations';

// 🗺️ MAPA GLOBAL: Rastrea qué userId tiene cada socket conectado
const socketUserMap = new Map<string, string>();

export function setupSocketIO(httpServer: HttpServer) {
  const io = new SocketIOServer(httpServer, {
    cors: {
      origin: process.env.CLIENT_URL || 'http://localhost:5173',
      methods: ['GET', 'POST'],
      credentials: true,
    },
  });

  io.on('connection', (socket) => {
    console.log(`🔌 Cliente conectado: ${socket.id}`);

    // ==========================================
    // EVENTOS DEL LOBBY
    // ==========================================
    socket.on('join_lobby', async ({ matchId, userId }) => {
      try {
        // ✅ Registrar el userId para este socket
        socketUserMap.set(socket.id, userId);

        const match = await prisma.match.findUnique({
          where: { id: matchId },
          include: { host: true, guest: true },
        });

        if (!match) {
          socket.emit('error', { message: 'Partida no encontrada' });
          return;
        }

        const roomName = `match_${matchId}`;
        socket.join(roomName);

        if (match.guestId === null && match.hostId !== userId) {
          await prisma.match.update({
            where: { id: matchId },
            data: { guestId: userId },
          });
        }

        const updatedMatch = await prisma.match.findUnique({
          where: { id: matchId },
          include: { host: { select: { id: true, name: true } }, guest: { select: { id: true, name: true } } },
        });

        io.to(roomName).emit('lobby_state_updated', updatedMatch);
      } catch (error) {
        console.error('Error en join_lobby:', error);
        socket.emit('error', { message: 'Error al unirse a la sala' });
      }
    });

    socket.on('set_ready', async ({ matchId, userId, isReady }) => {
      try {
        const match = await prisma.match.findUnique({ where: { id: matchId } });
        if (!match) return;

        const isHost = match.hostId === userId;
        const updateData = isHost ? { hostReady: isReady } : { guestReady: isReady };

        await prisma.match.update({ where: { id: matchId }, data: updateData });

        const roomName = `match_${matchId}`;
        const updatedMatch = await prisma.match.findUnique({
          where: { id: matchId },
          include: { host: { select: { id: true, name: true } }, guest: { select: { id: true, name: true } } },
        });

        io.to(roomName).emit('lobby_state_updated', updatedMatch);
      } catch (error) {
        console.error('Error en set_ready:', error);
      }
    });

    socket.on('update_settings', async ({ matchId, userId, settings }) => {
      try {
        const match = await prisma.match.findUnique({ where: { id: matchId } });
        if (!match) return;
        if (match.hostId !== userId) {
          socket.emit('error', { message: 'Solo el anfitrión puede cambiar la configuración' });
          return;
        }
        if (match.guestReady) {
          socket.emit('error', { message: 'No se pueden cambiar las restricciones cuando el invitado ya está listo' });
          return;
        }

        await prisma.match.update({
          where: { id: matchId },
          data: {
            hostFormation: settings.hostFormation ?? match.hostFormation,
            timePerTurn: settings.timePerTurn ?? match.timePerTurn,
            restrictionNation: settings.restrictionNation ?? match.restrictionNation,
            restrictionLeague: settings.restrictionLeague ?? match.restrictionLeague,
          },
        });

        const roomName = `match_${matchId}`;
        const updatedMatch = await prisma.match.findUnique({
          where: { id: matchId },
          include: { host: { select: { id: true, name: true } }, guest: { select: { id: true, name: true } } },
        });

        io.to(roomName).emit('lobby_state_updated', updatedMatch);
      } catch (error) {
        console.error('Error en update_settings:', error);
      }
    });

    socket.on('start_match', async ({ matchId, userId }) => {
      try {
        const match = await prisma.match.findUnique({ where: { id: matchId } });
        if (!match || match.hostId !== userId) {
          socket.emit('error', { message: 'Solo el anfitrión puede iniciar la partida' });
          return;
        }

        if (!match.hostReady || !match.guestReady) {
          socket.emit('error', { message: 'Ambos jugadores deben estar listos para iniciar' });
          return;
        }

        await prisma.match.update({
          where: { id: matchId },
          data: { status: 'DRAFTING' as MatchStatus },
        });

        const roomName = `match_${matchId}`;
        io.to(roomName).emit('match_started', { matchId });
      } catch (error) {
        console.error('Error en start_match:', error);
      }
    });

    // ==========================================
    // EVENTOS DEL DRAFT
    // ==========================================
    socket.on('join_draft', async ({ matchId, userId }) => {
      try {
        // ✅ Registrar el userId para este socket
        socketUserMap.set(socket.id, userId);

        const match = await prisma.match.findUnique({
          where: { id: matchId },
          include: { players: { include: { player: true } } },
        });

        if (!match || match.status !== 'DRAFTING') {
          socket.emit('error', { message: 'Partida no encontrada o no está en curso' });
          return;
        }

        const roomName = `match_${matchId}`;
        socket.join(roomName);

        const draftState = await buildDraftState(match, userId);
        socket.emit('draft_state_updated', draftState);
      } catch (error) {
        console.error('Error en join_draft:', error);
        socket.emit('error', { message: 'Error al unirse al draft' });
      }
    });

    socket.on('pick_player', async ({ matchId, userId, playerId, position }) => {
      try {
        const match = await prisma.match.findUnique({
          where: { id: matchId },
          include: { players: { include: { player: true } } },
        });

        if (!match || match.status !== 'DRAFTING') {
          socket.emit('error', { message: 'Partida no válida o no está en curso' });
          return;
        }

        const isHost = match.hostId === userId;
        const isGuest = match.guestId === userId;
        const isMyTurn = (isHost && match.turnOf === 'HOST') || (isGuest && match.turnOf === 'GUEST');

        if (!isMyTurn) {
          socket.emit('error', { message: 'No es tu turno. Espera a tu oponente.' });
          return;
        }

        // Validaciones de límites
        const myTotalPicks = match.players.filter((p: any) => p.userId === userId).length;
        if (myTotalPicks >= 13) {
          socket.emit('error', { message: 'Tu plantel ya está completo.' });
          return;
        }

        // ✅ Validación de formación
        if (position !== null) {
          const category = positionToCategory(position);
          const required = FORMATIONS[match.hostFormation] || FORMATIONS['4-3-3'];
          const myStarters = match.players.filter((p: any) => p.userId === userId && p.isStarter && p.position !== null);
          const usedInCategory = myStarters.filter((p: any) => positionToCategory(p.position) === category).length;

          if (usedInCategory >= required[category]) {
            socket.emit('error', { message: `Tu formación ${match.hostFormation} solo permite ${required[category]} ${category}.` });
            return;
          }
        } else {
          const myBench = match.players.filter((p: any) => p.userId === userId && !p.isStarter).length;
          if (myBench >= BENCH_SLOTS) {
            socket.emit('error', { message: 'Tu banquillo ya está completo (2 suplentes).' });
            return;
          }
        }

        const isAvailable = match.players.some(
          (p: any) => p.roundNumber === match.currentRound && p.playerId === playerId && p.userId === null
        );

        if (!isAvailable) {
          socket.emit('error', { message: 'Este jugador ya no está disponible' });
          return;
        }

        // Asignar el jugador
        await prisma.matchPlayer.update({
          where: { matchId_playerId: { matchId, playerId } },
          data: { userId: userId, isStarter: position !== null, position: position },
        });

        // Obtener estado actualizado
        const matchAfterPick = await prisma.match.findUnique({
          where: { id: matchId },
          include: { players: { include: { player: true } } },
        });

        // Calcular siguiente turno
        let nextTurn = matchAfterPick!.turnOf === 'HOST' ? 'GUEST' : 'HOST';
        let nextRound = matchAfterPick!.currentRound;
        let nextStatus: any = matchAfterPick!.status;

        const hostPicks = matchAfterPick!.players.filter((p: any) => p.userId === matchAfterPick!.hostId).length;
        const guestPicks = matchAfterPick!.players.filter((p: any) => p.userId === matchAfterPick!.guestId).length;

        if (hostPicks >= 13 && guestPicks >= 13) {
          nextStatus = 'FINISHED';
        } else if (hostPicks >= 13) {
          nextTurn = 'GUEST';
        } else if (guestPicks >= 13) {
          nextTurn = 'HOST';
        }

        if (nextStatus !== 'FINISHED') {
          const nextPlayerId = nextTurn === 'HOST' ? matchAfterPick!.hostId : matchAfterPick!.guestId;
          const picksInRound = matchAfterPick!.players.filter(
            (p: any) => p.roundNumber === matchAfterPick!.currentRound && p.userId === nextPlayerId
          ).length;

          if (picksInRound >= 1) {
            nextRound = matchAfterPick!.currentRound + 1;
          }
        }

        await prisma.match.update({
          where: { id: matchId },
          data: { turnOf: nextTurn, currentRound: nextRound, status: nextStatus },
        });

        // ✅ Emitir usando el socketUserMap para saber a quién enviar qué estado
        const roomName = `match_${matchId}`;
        
        if (nextStatus === 'FINISHED') {
          io.to(roomName).emit('draft_finished', { matchId });
        } else {
          const finalMatch = await prisma.match.findUnique({
            where: { id: matchId },
            include: { players: { include: { player: true } } },
          });

          const hostState = await buildDraftState(finalMatch!, finalMatch!.hostId);
          const guestState = await buildDraftState(finalMatch!, finalMatch!.guestId!);

          const sockets = await io.in(roomName).fetchSockets();
          for (const s of sockets) {
            const socketUserId = socketUserMap.get(s.id);
            if (!socketUserId) continue;
            const state = socketUserId === finalMatch!.hostId ? hostState : guestState;
            s.emit('draft_state_updated', state);
          }
        }
      } catch (error) {
        console.error('Error en pick_player:', error);
        socket.emit('error', { message: 'Error al seleccionar jugador.' });
      }
    });

    // ==========================================
    // REORGANIZACIÓN DEL EQUIPO
    // ==========================================
    socket.on('reorganize_team', async ({ matchId, userId, action, payload }) => {
      try {
        const match = await prisma.match.findUnique({
          where: { id: matchId },
          include: { players: { include: { player: true } } },
        });

        if (!match || match.status !== 'DRAFTING') {
          socket.emit('error', { message: 'Partida no válida' });
          return;
        }

        const isHost = match.hostId === userId;
        const isGuest = match.guestId === userId;
        if (!isHost && !isGuest) {
          socket.emit('error', { message: 'No eres participante de esta partida' });
          return;
        }

        const myPlayers = match.players.filter((p: any) => p.userId === userId);
        const formation = FORMATIONS[match.hostFormation] || FORMATIONS['4-3-3'];

        const countByCategory = (players: any[], category: string) =>
          players.filter((p: any) => p.isStarter && p.position && positionToCategory(p.position) === category).length;

        if (action === 'change_position') {
          const { matchPlayerId, newPosition } = payload;
          const player = myPlayers.find((p: any) => p.id === matchPlayerId);
          if (!player || !player.isStarter) {
            socket.emit('error', { message: 'Jugador no válido o no es titular' });
            return;
          }

          const oldCategory = positionToCategory(player.position!);
          const newCategory = positionToCategory(newPosition);

          if (oldCategory !== newCategory) {
            const usedInNewCategory = countByCategory(myPlayers, newCategory);
            if (usedInNewCategory >= formation[newCategory]) {
              socket.emit('error', { message: `No hay slots disponibles para ${newCategory}` });
              return;
            }
          }

          await prisma.matchPlayer.update({
            where: { id: matchPlayerId },
            data: { position: newPosition },
          });
        }
        else if (action === 'to_bench') {
          const { matchPlayerId } = payload;
          const player = myPlayers.find((p: any) => p.id === matchPlayerId);
          if (!player || !player.isStarter) {
            socket.emit('error', { message: 'Jugador no válido o no es titular' });
            return;
          }

          await prisma.matchPlayer.update({
            where: { id: matchPlayerId },
            data: { isStarter: false, position: null },
          });
        }
        else if (action === 'to_starter') {
          const { matchPlayerId, newPosition } = payload;
          const player = myPlayers.find((p: any) => p.id === matchPlayerId);
          if (!player || player.isStarter) {
            socket.emit('error', { message: 'Jugador no válido o ya es titular' });
            return;
          }

          const newCategory = positionToCategory(newPosition);
          const usedInNewCategory = countByCategory(myPlayers, newCategory);
          if (usedInNewCategory >= formation[newCategory]) {
            socket.emit('error', { message: `No hay slots disponibles para ${newCategory}` });
            return;
          }

          const totalStarters = myPlayers.filter((p: any) => p.isStarter).length;
          if (totalStarters >= 11) {
            socket.emit('error', { message: 'Ya tienes 11 titulares' });
            return;
          }

          await prisma.matchPlayer.update({
            where: { id: matchPlayerId },
            data: { isStarter: true, position: newPosition },
          });
        }
        else if (action === 'swap') {
          const { matchPlayerId1, matchPlayerId2 } = payload;
          const p1 = myPlayers.find((p: any) => p.id === matchPlayerId1);
          const p2 = myPlayers.find((p: any) => p.id === matchPlayerId2);
          if (!p1 || !p2) {
            socket.emit('error', { message: 'Jugadores no válidos' });
            return;
          }

          if (p1.isStarter !== p2.isStarter) {
            const starter = p1.isStarter ? p1 : p2;
            const bench = p1.isStarter ? p2 : p1;

            const newCategory = positionToCategory(starter.position!);
            const otherStarters = myPlayers.filter((p: any) => p.isStarter && p.id !== starter.id);
            const usedInNewCategory = otherStarters.filter(
              (p: any) => positionToCategory(p.position) === newCategory
            ).length;

            if (usedInNewCategory >= formation[newCategory]) {
              socket.emit('error', { message: `No se puede promover a ${newCategory}: formación llena` });
              return;
            }

            await prisma.matchPlayer.update({
              where: { id: starter.id },
              data: { isStarter: false, position: null },
            });
            await prisma.matchPlayer.update({
              where: { id: bench.id },
              data: { isStarter: true, position: starter.position },
            });
          }
          else if (p1.isStarter && p2.isStarter) {
            const tempPos = p1.position;
            await prisma.matchPlayer.update({
              where: { id: p1.id },
              data: { position: p2.position },
            });
            await prisma.matchPlayer.update({
              where: { id: p2.id },
              data: { position: tempPos },
            });
          }
        }
        else {
          socket.emit('error', { message: 'Acción no reconocida' });
          return;
        }

        // ✅ Emitir estado actualizado usando socketUserMap
        const roomName = `match_${matchId}`;
        const updatedMatch = await prisma.match.findUnique({
          where: { id: matchId },
          include: { players: { include: { player: true } } },
        });

        const hostState = await buildDraftState(updatedMatch!, updatedMatch!.hostId);
        const guestState = await buildDraftState(updatedMatch!, updatedMatch!.guestId!);

        const sockets = await io.in(roomName).fetchSockets();
        for (const s of sockets) {
          const socketUserId = socketUserMap.get(s.id);
          if (!socketUserId) continue;
          const state = socketUserId === updatedMatch!.hostId ? hostState : guestState;
          s.emit('draft_state_updated', state);
        }
      } catch (error) {
        console.error('Error en reorganize_team:', error);
        socket.emit('error', { message: 'Error al reorganizar el equipo' });
      }
    });

    // ==========================================
    // DESCONEXIÓN
    // ==========================================
    socket.on('disconnect', () => {
      console.log(`🔌 Cliente desconectado: ${socket.id}`);
      // ✅ Limpiar el mapa al desconectarse
      socketUserMap.delete(socket.id);
    });
  });

  return io;
}

// ==========================================
// FUNCIÓN AUXILIAR: Construir estado del draft
// ==========================================
async function buildDraftState(match: any, userId: string) {
  const myTeam = match.players.filter((p: any) => p.userId === userId);
  const opponentTeam = match.players.filter((p: any) => p.userId !== userId && p.userId !== null);
  
  const currentRoundPlayers = match.players
    .filter((p: any) => p.roundNumber === match.currentRound && !p.userId)
    .map((p: any) => p.player);

  return {
    id: match.id,
    status: match.status,
    currentRound: match.currentRound,
    turnOf: match.turnOf,
    hostFormation: match.hostFormation,
    guestFormation: match.guestFormation,
    myTeam: myTeam,
    opponentTeam: opponentTeam,
    currentRoundPlayers: currentRoundPlayers,
  };
}