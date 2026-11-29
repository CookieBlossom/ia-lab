// server/src/modules/draft/services/draftGenerator.ts
import { prisma } from '../../../infrastructure/database/prisma';
import { Player, AdminStatus } from '@prisma/client';

export class DraftGenerationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DraftGenerationError';
  }
}

/**
 * Genera la distribución de jugadores para una partida de Draft.
 * @param restrictionNation - Nacionalidad requerida (opcional)
 * @param restrictionLeague - Liga requerida (opcional)
 * @returns Un array de 13 rondas, donde cada ronda contiene exactamente 6 jugadores.
 */
export async function generateDraftRounds(
  restrictionNation?: string | null,
  restrictionLeague?: string | null
): Promise<Player[][]> {
  // 1. Construir la consulta base: solo jugadores disponibles administrativamente
  const whereClause: any = {
    adminStatus: AdminStatus.AVAILABLE,
  };

  // 2. Aplicar restricciones con lógica AND (Y)
  if (restrictionNation) {
    whereClause.nationality = restrictionNation;
  }
  if (restrictionLeague) {
    whereClause.league = restrictionLeague;
  }

  // 3. Obtener TODOS los jugadores que cumplen las condiciones
  const eligiblePlayers = await prisma.player.findMany({
    where: whereClause,
    orderBy: {
      name: 'asc', // Ordenamos para que el shuffle sea consistente en pruebas si se desea, aunque el shuffle lo aleatoriza
    },
  });

  // 4. Validar umbral mínimo (Regla de negocio: 13 rondas * 6 jugadores = 78)
  const REQUIRED_PLAYERS = 78;
  if (eligiblePlayers.length < REQUIRED_PLAYERS) {
    throw new DraftGenerationError(
      `No hay suficientes jugadores elegibles. Se requieren ${REQUIRED_PLAYERS}, pero solo se encontraron ${eligiblePlayers.length} con los filtros aplicados.`
    );
  }

  // 5. Aleatorizar el array de jugadores elegibles (Algoritmo Fisher-Yates)
  const shuffledPlayers = [...eligiblePlayers];
  for (let i = shuffledPlayers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledPlayers[i], shuffledPlayers[j]] = [shuffledPlayers[j], shuffledPlayers[i]];
  }

  // 6. Tomar exactamente los primeros 78 jugadores
  const selectedPlayers = shuffledPlayers.slice(0, REQUIRED_PLAYERS);

  // 7. Dividir en 13 grupos (rondas) de 6 jugadores cada uno
  const rounds: Player[][] = [];
  for (let i = 0; i < 13; i++) {
    const start = i * 6;
    const end = start + 6;
    rounds.push(selectedPlayers.slice(start, end));
  }

  return rounds;
}