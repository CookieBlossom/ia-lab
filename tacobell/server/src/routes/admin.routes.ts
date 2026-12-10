import { Router } from 'express';
import {
  getAllOrders,
  updateOrderStatus,
  createProduct,
  updateProduct,
  deleteProduct,
  toggleProductAvailability,
} from '../controllers/admin.controller';
import { authenticate, requireAdmin } from '../middlewares/authMiddleware';

const router = Router();

// Todas las rutas de admin requieren autenticación y rol ADMIN
router.use(authenticate);
router.use(requireAdmin);

// Pedidos
router.get('/orders', getAllOrders);
router.patch('/orders/:id/status', updateOrderStatus);

// Productos
router.post('/products', createProduct);
router.patch('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);
router.patch('/products/:id/toggle-availability', toggleProductAvailability);

export default router;