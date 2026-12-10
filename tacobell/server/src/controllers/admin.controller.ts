import { Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middlewares/authMiddleware';
import { sendNotificationToUser } from './notification.controller';

// Schema para crear/editar productos
const productSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  description: z.string().min(5, 'Description is required'),
  price: z.number().positive('Price must be positive'),
  imageUrl: z.string().url('Invalid image URL'),
  badge: z.string().optional(),
  rating: z.number().min(0).max(5).optional(),
  isAvailable: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  categoryId: z.number().int().positive('Category is required'),
});

// Obtener todos los pedidos (admin)
export const getAllOrders = async (req: AuthRequest, res: Response) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        items: {
          include: { product: true },
        },
        user: {
          select: { name: true, email: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
};

// Actualizar estado de un pedido
export const updateOrderStatus = async (req: AuthRequest, res: Response) => {
  try {
    const orderId = parseInt(req.params.id);
    const { status } = req.body;

    const validStatuses = ['PENDING', 'PREPARING', 'COMPLETED', 'CANCELLED'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const order = await prisma.order.update({
      where: { id: orderId },
      data: { status },
      include: { items: { include: { product: true } } },
    });
    if (order.userId) {
      const statusMessages: Record<string, string> = {
        'PENDING': 'Tu pedido está pendiente',
        'PREPARING': 'Tu pedido está siendo preparado',
        'COMPLETED': 'Tu pedido está listo para entrega',
        'CANCELLED': 'Tu pedido ha sido cancelado',
      };

      sendNotificationToUser(order.userId, {
        type: 'order_status_changed',
        message: statusMessages[status] || 'Estado del pedido actualizado',
        orderId: order.id,
        status: status,
      });
    }
    res.json({ message: 'Order status updated', order });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ error: 'Failed to update order status' });
  }
};

// Crear producto
export const createProduct = async (req: AuthRequest, res: Response) => {
  try {
    const validated = productSchema.parse(req.body);

    const product = await prisma.product.create({
      data: validated,
      include: { category: true },
    });

    res.status(201).json({ message: 'Product created', product });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: error.errors });
    }
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Failed to create product' });
  }
};

// Actualizar producto
export const updateProduct = async (req: AuthRequest, res: Response) => {
  try {
    const productId = parseInt(req.params.id);
    const validated = productSchema.partial().parse(req.body);

    const product = await prisma.product.update({
      where: { id: productId },
      data: validated,
      include: { category: true },
    });

    res.json({ message: 'Product updated', product });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: error.errors });
    }
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Failed to update product' });
  }
};

// Eliminar producto
export const deleteProduct = async (req: AuthRequest, res: Response) => {
  try {
    const productId = parseInt(req.params.id);

    await prisma.product.delete({
      where: { id: productId },
    });

    res.json({ message: 'Product deleted' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ error: 'Failed to delete product' });
  }
};

// Toggle disponibilidad de producto
export const toggleProductAvailability = async (req: AuthRequest, res: Response) => {
  try {
    const productId = parseInt(req.params.id);

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const updated = await prisma.product.update({
      where: { id: productId },
      data: { isAvailable: !product.isAvailable },
      include: { category: true },
    });

    res.json({ message: 'Product availability toggled', product: updated });
  } catch (error) {
    console.error('Error toggling product availability:', error);
    res.status(500).json({ error: 'Failed to toggle availability' });
  }
};