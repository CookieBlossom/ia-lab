import { Router } from 'express';
import { 
  getFavorites, 
  addFavorite, 
  removeFavorite, 
  checkFavorite 
} from '../controllers/favorite.controller';
import { authenticate } from '../middlewares/authMiddleware';

const router = Router();

router.use(authenticate); // Todas las rutas de favoritos requieren autenticación

router.get('/', getFavorites);
router.get('/:productId/check', checkFavorite);
router.post('/:productId', addFavorite);
router.delete('/:productId', removeFavorite);

export default router;