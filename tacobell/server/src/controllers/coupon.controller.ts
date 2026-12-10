import { Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middlewares/authMiddleware';

const couponSchema = z.object({
  code: z.string().min(3).max(20).toUpperCase(),
  discountType: z.enum(['PERCENTAGE', 'FIXED']),
  discountValue: z.number().positive(),
  minOrderAmount: z.number().min(0).optional(),
  maxUses: z.number().int().min(-1).optional(),
  expiresAt: z.string().optional(),
  isActive: z.boolean().optional(),
});

// Validar y aplicar cupón
export const validateCoupon = async (req: Request, res: Response) => {
  try {
    const { code, orderTotal } = req.body;

    if (!code) {
      return res.status(400).json({ error: 'Coupon code is required' });
    }

    const coupon = await prisma.coupon.findUnique({
      where: { code: code.toUpperCase() },
    });

    if (!coupon) {
      return res.status(404).json({ error: 'Cupón no encontrado' });
    }

    if (!coupon.isActive) {
      return res.status(400).json({ error: 'Este cupón ya no está activo' });
    }

    if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
      return res.status(400).json({ error: 'Este cupón ha expirado' });
    }

    if (coupon.maxUses !== -1 && coupon.usedCount >= coupon.maxUses) {
      return res.status(400).json({ error: 'Este cupón ha alcanzado el límite de usos' });
    }

    if (orderTotal && orderTotal < coupon.minOrderAmount) {
      return res.status(400).json({ 
        error: `El pedido mínimo para este cupón es $${coupon.minOrderAmount}` 
      });
    }

    // Calcular descuento
    let discount = 0;
    if (coupon.discountType === 'PERCENTAGE') {
      discount = (orderTotal || 0) * (coupon.discountValue / 100);
    } else {
      discount = coupon.discountValue;
    }

    res.json({
      valid: true,
      coupon: {
        id: coupon.id,
        code: coupon.code,
        discountType: coupon.discountType,
        discountValue: coupon.discountValue,
        discount: Math.round(discount * 100) / 100,
      },
    });
  } catch (error) {
    console.error('Error validating coupon:', error);
    res.status(500).json({ error: 'Error al validar el cupón' });
  }
};

// Crear cupón (admin)
export const createCoupon = async (req: AuthRequest, res: Response) => {
  try {
    const validated = couponSchema.parse(req.body);

    // Verificar si el código ya existe
    const existing = await prisma.coupon.findUnique({
      where: { code: validated.code.toUpperCase() },
    });

    if (existing) {
      return res.status(400).json({ error: 'Este código de cupón ya existe' });
    }

    const coupon = await prisma.coupon.create({
      data: {
        ...validated,
        code: validated.code.toUpperCase(),
        expiresAt: validated.expiresAt ? new Date(validated.expiresAt) : null,
      },
    });

    res.status(201).json({ message: 'Cupón creado', coupon });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: error.errors });
    }
    console.error('Error creating coupon:', error);
    res.status(500).json({ error: 'Error al crear el cupón' });
  }
};

// Obtener todos los cupones (admin)
export const getAllCoupons = async (req: AuthRequest, res: Response) => {
  try {
    const coupons = await prisma.coupon.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(coupons);
  } catch (error) {
    console.error('Error fetching coupons:', error);
    res.status(500).json({ error: 'Error al obtener los cupones' });
  }
};

// Actualizar cupón (admin)
export const updateCoupon = async (req: AuthRequest, res: Response) => {
  try {
    const couponId = parseInt(req.params.id);
    const validated = couponSchema.partial().parse(req.body);

    const coupon = await prisma.coupon.update({
      where: { id: couponId },
      data: {
        ...validated,
        code: validated.code ? validated.code.toUpperCase() : undefined,
        expiresAt: validated.expiresAt ? new Date(validated.expiresAt) : undefined,
      },
    });

    res.json({ message: 'Cupón actualizado', coupon });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: error.errors });
    }
    console.error('Error updating coupon:', error);
    res.status(500).json({ error: 'Error al actualizar el cupón' });
  }
};

// Eliminar cupón (admin)
export const deleteCoupon = async (req: AuthRequest, res: Response) => {
  try {
    const couponId = parseInt(req.params.id);

    await prisma.coupon.delete({
      where: { id: couponId },
    });

    res.json({ message: 'Cupón eliminado' });
  } catch (error) {
    console.error('Error deleting coupon:', error);
    res.status(500).json({ error: 'Error al eliminar el cupón' });
  }
};

// Toggle activo/inactivo (admin)
export const toggleCouponActive = async (req: AuthRequest, res: Response) => {
  try {
    const couponId = parseInt(req.params.id);

    const coupon = await prisma.coupon.findUnique({ where: { id: couponId } });
    if (!coupon) {
      return res.status(404).json({ error: 'Cupón no encontrado' });
    }

    const updated = await prisma.coupon.update({
      where: { id: couponId },
      data: { isActive: !coupon.isActive },
    });

    res.json({ message: 'Estado del cupón actualizado', coupon: updated });
  } catch (error) {
    console.error('Error toggling coupon:', error);
    res.status(500).json({ error: 'Error al actualizar el estado del cupón' });
  }
};