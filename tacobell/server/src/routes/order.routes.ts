import { Router } from 'express';
import { createOrder, getMyOrders } from '../controllers/order.controller';
import { authenticate } from '../middlewares/authMiddleware';
import { optionalAuth } from '../middlewares/optionalAuth';

const router = Router();

// POST /orders - Público (acepta invitados y usuarios autenticados)
router.post('/', optionalAuth, createOrder);
router.get('/my', authenticate, getMyOrders);

export default router;