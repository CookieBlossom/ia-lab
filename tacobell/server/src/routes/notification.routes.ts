import { Router } from 'express';
import { 
  subscribeToNotifications, 
  subscribeToAdminNotifications 
} from '../controllers/notification.controller';
import { authenticate, requireAdmin } from '../middlewares/authMiddleware';

const router = Router();

router.get('/subscribe', authenticate, subscribeToNotifications);
router.get('/admin/subscribe', authenticate, requireAdmin, subscribeToAdminNotifications);

export default router;