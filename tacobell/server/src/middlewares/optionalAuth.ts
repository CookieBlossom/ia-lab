import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { prisma } from '../utils/prisma';

export interface OptionalAuthRequest extends Request {
  userId?: number;
  userRole?: string;
}

export const optionalAuth = async (req: OptionalAuthRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    
    // Si no hay token, continuar como invitado
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next();
    }
    const token = authHeader.split(' ')[1];
    // Si el token es inválido o está vacío, continuar como invitado
    if (!token) {
      return next();
    }
    // Intentar verificar el token
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: number; role: string };
    // Verificar que el usuario existe
    const user = await prisma.user.findUnique({ where: { id: decoded.userId } });
    if (user) {
      req.userId = decoded.userId;
      req.userRole = decoded.role;
    }
    
    next();
  } catch (error) {
    // Si hay cualquier error con el token, continuar como invitado (no bloquear)
    next();
  }
};