// server/src/modules/match/services/matchLobby.ts
import { prisma } from '../../../infrastructure/database/prisma';

// Campos públicos que el frontend necesita del lobby
const lobbyInclude = {
  host: { select: { id: true, name: true } },
  guest: { select: { id: true, name: true } },
} as const;

export class LobbyError extends Error {
  constructor(message: string, public statusCode = 400) {
    super(message);
    this.name = 'LobbyError';
  }
}

export async function getMatchByCode(code: string) {
  const match = await prisma.match.findUnique({
    where: { code: code.toUpperCase() },
    include: lobbyInclude,
  });

  if (!match) {
    throw new LobbyError('No existe ninguna partida con ese código', 404);
  }

  return match;
}

/**
 * Registra al segundo participante en la sala.
 * Crea el usuario invitado si no existe (mismo patrón que el anfitrión).
 */
export async function joinMatchByCode(params: {
  code: string;
  guestId: string;
  guestName: string;
}) {
  const match = await prisma.match.findUnique({
    where: { code: params.code.toUpperCase() },
  });

  if (!match) {
    throw new LobbyError('No existe ninguna partida con ese código', 404);
  }

  if (match.status !== 'WAITING') {
    throw new LobbyError('Esta partida ya no admite participantes');
  }

  // El anfitrión no puede entrar como invitado a su propia sala
  if (match.hostId === params.guestId) {
    throw new LobbyError('Ya eres el anfitrión de esta partida');
  }

  // Sala ocupada por otro invitado
  if (match.guestId && match.guestId !== params.guestId) {
    throw new LobbyError('Esta partida ya tiene dos participantes', 409);
  }

  // Buscar o crear el usuario invitado (invitado sin registro, sección 12.1)
  let guest = await prisma.user.findUnique({ where: { id: params.guestId } });

  if (!guest) {
    guest = await prisma.user.create({
      data: {
        id: params.guestId,
        name: params.guestName,
        role: 'USER',
        isVerified: false,
      },
    });
  }

  // Asignar el invitado a la partida solo si aún no está asignado
  if (!match.guestId) {
    await prisma.match.update({
      where: { id: match.id },
      data: { guestId: guest.id },
    });
  }

  return prisma.match.findUnique({
    where: { id: match.id },
    include: lobbyInclude,
  });
}