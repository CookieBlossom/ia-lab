import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middlewares/authMiddleware';

// Almacenar conexiones SSE activas
const clientConnections = new Map<number, Response>();
const adminConnections = new Set<Response>();

// SSE para clientes (notificaciones de sus pedidos)
export const subscribeToNotifications = async (req: AuthRequest, res: Response) => {
  const userId = req.userId;
  if (!userId) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  // Configurar headers SSE
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  // Guardar conexión
  clientConnections.set(userId, res);

  // Enviar evento inicial de conexión
  res.write(`data: ${JSON.stringify({ type: 'connected', message: 'Conectado a notificaciones' })}\n\n`);

  // Heartbeat cada 30 segundos para mantener la conexión viva
  const heartbeat = setInterval(() => {
    res.write(`data: ${JSON.stringify({ type: 'heartbeat' })}\n\n`);
  }, 30000);

  // Limpiar cuando el cliente se desconecta
  req.on('close', () => {
    clearInterval(heartbeat);
    clientConnections.delete(userId);
  });
};

// SSE para admin (notificaciones de nuevos pedidos)
export const subscribeToAdminNotifications = async (req: AuthRequest, res: Response) => {
  if (req.userRole !== 'ADMIN') {
    return res.status(403).json({ error: 'Admin access required' });
  }

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  adminConnections.add(res);

  res.write(`data: ${JSON.stringify({ type: 'connected', message: 'Admin conectado' })}\n\n`);

  const heartbeat = setInterval(() => {
    res.write(`data: ${JSON.stringify({ type: 'heartbeat' })}\n\n`);
  }, 30000);

  req.on('close', () => {
    clearInterval(heartbeat);
    adminConnections.delete(res);
  });
};

// Enviar notificación a un cliente específico
export const sendNotificationToUser = (userId: number, data: any) => {
  const clientRes = clientConnections.get(userId);
  if (clientRes) {
    clientRes.write(`data: ${JSON.stringify(data)}\n\n`);
  }
};

// Enviar notificación a todos los admins
export const sendNotificationToAdmins = (data: any) => {
  adminConnections.forEach((res) => {
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  });
};