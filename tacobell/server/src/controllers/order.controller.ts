import { Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../utils/prisma';
import { OptionalAuthRequest } from '../middlewares/optionalAuth';
import { sendNotificationToUser, sendNotificationToAdmins } from './notification.controller';

const orderSchema = z.object({
  customerName: z.string().min(2, 'Name is required'),
  customerEmail: z.string().email('Invalid email'),
  customerPhone: z.string().min(3, 'Phone is required'),
  deliveryAddress: z.string().min(3, 'Address is required'),
  paymentMethod: z.enum(['CASH', 'CARD_ON_DELIVERY']),
  couponCode: z.string().optional(),
  items: z.array(z.object({
    productId: z.number(),
    quantity: z.number().min(1),
    notes: z.string().optional(),
  })).min(1, 'At least one item is required'),
});
export const createOrder = async (req: OptionalAuthRequest, res: Response) => {
  try {
    const validated = orderSchema.parse(req.body);
    
    // 1. Obtener productos reales y calcular subtotal
    const productIds = validated.items.map(item => item.productId);
    const products = await prisma.product.findMany({ where: { id: { in: productIds } } });
    
    let subtotal = 0;
    const orderItemsData = validated.items.map(item => {
      const product = products.find(p => p.id === item.productId);
      if (!product || !product.isAvailable) {
        throw new Error(`Product ${item.productId} is unavailable`);
      }
      subtotal += product.price * item.quantity;
      return {
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: product.price,
        notes: item.notes || '',
      };
    });

    // 2. Aplicar cupón si existe
    let discount = 0;
    if (validated.couponCode) {
      const coupon = await prisma.coupon.findUnique({
        where: { code: validated.couponCode.toUpperCase() },
      });

      if (coupon && coupon.isActive) {
        // Validar cupón
        if (!coupon.expiresAt || new Date(coupon.expiresAt) > new Date()) {
          if (coupon.maxUses === -1 || coupon.usedCount < coupon.maxUses) {
            if (subtotal >= coupon.minOrderAmount) {
              // Calcular descuento
              if (coupon.discountType === 'PERCENTAGE') {
                discount = subtotal * (coupon.discountValue / 100);
              } else {
                discount = coupon.discountValue;
              }
              discount = Math.round(discount * 100) / 100;

              // Incrementar contador de usos
              await prisma.coupon.update({
                where: { id: coupon.id },
                data: { usedCount: { increment: 1 } },
              });
            }
          }
        }
      }
    }

    const total = Math.max(0, subtotal - discount);

    // 3. Crear el pedido
    const order = await prisma.order.create({
      data: {
        userId: req.userId || null,
        customerName: validated.customerName,
        customerEmail: validated.customerEmail,
        customerPhone: validated.customerPhone,
        deliveryAddress: validated.deliveryAddress,
        paymentMethod: validated.paymentMethod,
        total,
        items: { create: orderItemsData },
      },
      include: { items: { include: { product: true } } },
    });
    if (order.userId) {
      sendNotificationToUser(order.userId, {
        type: 'order_created',
        message: 'Tu pedido ha sido recibido y está siendo preparado',
        orderId: order.id,
      });
    }
    sendNotificationToAdmins({
      type: 'new_order',
      message: `Nuevo pedido #${order.id} de ${order.customerName}`,
      orderId: order.id,
      total: order.total,
    });
    res.status(201).json({ message: 'Order created successfully', order });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: error.errors });
    }
    res.status(400).json({ error: error.message || 'Failed to create order' });
  }
};

export const getMyOrders = async (req: OptionalAuthRequest, res: Response) => {
  if (!req.userId) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  
  const orders = await prisma.order.findMany({
    where: { userId: req.userId },
    include: { items: { include: { product: true } } },
    orderBy: { createdAt: 'desc' },
  });
  res.json(orders);
};