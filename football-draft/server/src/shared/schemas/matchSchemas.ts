// server/src/shared/schemas/matchSchemas.ts
import { z } from 'zod';

// Opciones válidas para el tiempo por turno (Sección 7.1 del documento maestro)
export const timePerTurnOptions = [15, 30, 45, 60] as const;

// Formaciones válidas (Sección 8.2 del documento maestro)
export const validFormations = [
  '4-3-3',
  '4-4-2',
  '4-2-3-1',
  '3-5-2',
  '3-4-3',
  '4-1-4-1',
] as const;

export const createMatchSchema = z.object({
  hostId: z.string().uuid(),
  hostName: z.string().min(2).max(30), // 👈 NUEVO: Nombre del anfitrión
  hostFormation: z.enum(validFormations),
  restrictionNation: z.string().optional().nullable(),
  restrictionLeague: z.string().optional().nullable(),
  timePerTurn: z.number().refine((val) => timePerTurnOptions.includes(val as any), {
    message: 'timePerTurn debe ser 15, 30, 45 o 60 segundos',
  }),
});

export type CreateMatchInput = z.infer<typeof createMatchSchema>;