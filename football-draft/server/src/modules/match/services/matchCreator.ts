// server/src/modules/match/services/matchCreator.ts
import { prisma } from '../../../infrastructure/database/prisma';
import { generateDraftRounds } from '../../draft/services/draftGenerator';
import { CreateMatchInput } from '../../../shared/schemas/matchSchemas';

function generateMatchCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export async function createMatch(input: CreateMatchInput) {
  console.log('🔍 [DEBUG] Iniciando creación de partida...');
  console.log('🔍 [DEBUG] hostId recibido:', input.hostId);
  console.log('🔍 [DEBUG] hostName recibido:', input.hostName);

  // 1. Generar las 13 rondas de 6 jugadores
  const rounds = await generateDraftRounds(
    input.restrictionNation,
    input.restrictionLeague
  );
  console.log('✅ [DEBUG] Rondas generadas:', rounds.length);

  const hostStarts = Math.random() < 0.5;

  // 2. Buscar o crear el usuario anfitrión
  console.log('🔍 [DEBUG] Buscando usuario en BD...');
  let host = await prisma.user.findUnique({
    where: { id: input.hostId },
  });

  if (!host) {
    console.log('⚠️ [DEBUG] Usuario no encontrado. Creando nuevo usuario invitado...');
    host = await prisma.user.create({
      data: {
        id: input.hostId,
        name: input.hostName || 'Invitado',
        role: 'USER',
        isVerified: false,
      },
    });
    console.log('✅ [DEBUG] Usuario creado exitosamente con ID:', host.id);
  } else {
    console.log('✅ [DEBUG] Usuario encontrado con ID:', host.id);
  }

  // 3. Generar código único
  let code = generateMatchCode();
  let attempts = 0;
  while (attempts < 5) {
    const existing = await prisma.match.findUnique({ where: { code } });
    if (!existing) break;
    code = generateMatchCode();
    attempts++;
  }

  // 4. Crear la partida en la base de datos
  console.log('🔍 [DEBUG] Intentando crear Match con hostId:', host.id);
  const match = await prisma.match.create({
    data: {
      code,
      hostId: host.id, // <-- Aquí es donde fallaba antes
      status: 'WAITING',
      hostFormation: input.hostFormation,
      restrictionNation: input.restrictionNation,
      restrictionLeague: input.restrictionLeague,
      timePerTurn: input.timePerTurn,
      currentRound: 1,
      turnOf: hostStarts ? 'HOST' : 'GUEST',
    },
  });
  console.log('✅ [DEBUG] Match creado exitosamente con ID:', match.id);

  // 5. Guardar todas las rondas como MatchPlayers
  const matchPlayersData = rounds.flatMap((round, roundIndex) =>
    round.map((player) => ({
      matchId: match.id,
      playerId: player.id,
      userId: null, // No hay usuario asignado aún
      roundNumber: roundIndex + 1,
      isStarter: false,
      position: null,
    }))
  );

  await prisma.matchPlayer.createMany({
    data: matchPlayersData,
  });
  console.log('✅ [DEBUG] MatchPlayers guardados:', matchPlayersData.length);

  return {
    matchId: match.id,
    code: match.code,
    roundsGenerated: rounds.length,
    hostStarts,
  };
}