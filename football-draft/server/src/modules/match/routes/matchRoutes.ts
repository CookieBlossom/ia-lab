// server/src/modules/match/routes/matchRoutes.ts
import { Router, Request, Response } from 'express';
import { createMatch } from '../services/matchCreator';
import { createMatchSchema } from '../../../shared/schemas/matchSchemas';
import { getMatchByCode, joinMatchByCode, LobbyError } from '../services/matchLobby';
import { z } from 'zod';

const router = Router();
const joinMatchSchema = z.object({
  guestId: z.string().uuid(),
  guestName: z.string().min(2).max(30),
});
// GET /api/matches/:code  → consultar sala por código
router.get('/:code', async (req: Request, res: Response) => {
  try {
    // 👇 Forzamos el tipo a string para satisfacer a TypeScript
    const code = req.params.code as string; 
    
    const match = await getMatchByCode(code);
    return res.json({ success: true, data: match });
  } catch (error) {
    if (error instanceof LobbyError) {
      return res.status(error.statusCode).json({ error: error.message });
    }
    console.error('Error al consultar partida:', error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
});
/**
 * POST /api/matches
 * Crea una nueva partida con las restricciones y formación del anfitrión.
 */
router.post('/', async (req: Request, res: Response) => {
  try {
    // 1. Validar datos de entrada con Zod
    const validationResult = createMatchSchema.safeParse(req.body);
    if (!validationResult.success) {
      return res.status(400).json({
        error: 'Datos inválidos',
        details: validationResult.error.issues,
      });
    }

    const input = validationResult.data;

    // 2. Crear la partida (esto genera las rondas y las guarda)
    const result = await createMatch(input);

    // 3. Responder con el código y metadatos
    return res.status(201).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('Error al crear partida:', error);

    // Si es un error de generación de draft (no hay suficientes jugadores)
    if (error instanceof Error && error.name === 'DraftGenerationError') {
      return res.status(400).json({
        error: error.message,
      });
    }

    // Error genérico
    return res.status(500).json({
      error: 'Error interno del servidor al crear la partida',
    });
  }
});
// POST /api/matches/:code/join  → unirse como invitado
router.post('/:code/join', async (req: Request, res: Response) => {
  const parsed = joinMatchSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Datos inválidos', details: parsed.error.issues });
  }

  try {
    // 👇 Forzamos el tipo a string aquí también
    const code = req.params.code as string; 
    
    const match = await joinMatchByCode({
      code: code,
      guestId: parsed.data.guestId,
      guestName: parsed.data.guestName,
    });
    return res.json({ success: true, data: match });
  } catch (error) {
    if (error instanceof LobbyError) {
      return res.status(error.statusCode).json({ error: error.message });
    }
    console.error('Error al unirse a partida:', error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
});

export default router;