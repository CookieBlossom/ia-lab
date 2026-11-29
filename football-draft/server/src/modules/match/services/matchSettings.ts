// server/src/modules/match/services/matchSettings.ts
import { prisma } from '../../../infrastructure/database/prisma';
import { generateDraftRounds } from '../../draft/services/draftGenerator';

export class SettingsError extends Error {
  constructor(message: string, public statusCode = 400) {
    super(message);
    this.name = 'SettingsError';
  }
}

export async function updateMatchSettings(matchId: string, userId: string, settings: {
  hostFormation?: string;
  timePerTurn?: number;
  restrictionNation?: string | null;
  restrictionLeague?: string | null;
}) {
  const match = await prisma.match.findUnique({ where: { id: matchId } });
  if (!match) throw new SettingsError('Partida no encontrada', 404);
  if (match.hostId !== userId) throw new SettingsError('Solo el anfitrión puede cambiar la configuración', 403);
  if (match.guestReady) throw new SettingsError('No se pueden cambiar las restricciones cuando el invitado ya está listo', 409);
  if (match.status !== 'WAITING') throw new SettingsError('La partida ya ha comenzado', 409);

  // 1. Actualizar configuración básica
  const updatedMatch = await prisma.match.update({
    where: { id: matchId },
    data: {
      hostFormation: settings.hostFormation ?? match.hostFormation,
      timePerTurn: settings.timePerTurn ?? match.timePerTurn,
      restrictionNation: settings.restrictionNation ?? match.restrictionNation,
      restrictionLeague: settings.restrictionLeague ?? match.restrictionLeague,
    },
  });

  // 2. Si cambiaron las restricciones, REGENERAR el Draft
  const restrictionsChanged = 
    settings.restrictionNation !== undefined || settings.restrictionLeague !== undefined;

  if (restrictionsChanged) {
    // Borrar los jugadores asignados a esta partida
    await prisma.matchPlayer.deleteMany({ where: { matchId } });

    // Generar nuevas rondas con los nuevos filtros
    const newRounds = await generateDraftRounds(
      updatedMatch.restrictionNation,
      updatedMatch.restrictionLeague
    );

    // Guardar los nuevos 78 jugadores
    const matchPlayersData = newRounds.flatMap((round, roundIndex) =>
      round.map((player) => ({
        matchId: matchId,
        playerId: player.id,
        userId: null,
        roundNumber: roundIndex + 1,
        isStarter: false,
        position: null,
      }))
    );

    await prisma.matchPlayer.createMany({ data: matchPlayersData });
  }

  return prisma.match.findUnique({
    where: { id: matchId },
    include: { 
      host: { select: { id: true, name: true } }, 
      guest: { select: { id: true, name: true } } 
    },
  });
}