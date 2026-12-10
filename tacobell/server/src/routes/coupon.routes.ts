import { Router } from 'express';
import {
  validateCoupon,
  createCoupon,
  getAllCoupons,
  updateCoupon,
  deleteCoupon,
  toggleCouponActive,
} from '../controllers/coupon.controller';
import { authenticate, requireAdmin } from '../middlewares/authMiddleware';

const router = Router();

// Público: validar cupón
router.post('/validate', validateCoupon);

// Admin: gestión de cupones
router.get('/', authenticate, requireAdmin, getAllCoupons);
router.post('/', authenticate, requireAdmin, createCoupon);
router.patch('/:id', authenticate, requireAdmin, updateCoupon);
router.delete('/:id', authenticate, requireAdmin, deleteCoupon);
router.patch('/:id/toggle', authenticate, requireAdmin, toggleCouponActive);

export default router;