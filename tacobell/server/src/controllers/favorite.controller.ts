import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middlewares/authMiddleware';

export const getFavorites = async (req: AuthRequest, res: Response) => {
  try {
    const favorites = await prisma.favorite.findMany({
      where: { userId: req.userId! },
      include: {
        product: {
          include: { category: true },
        },
      },
      orderBy: { id: 'desc' },
    });

    // Transformar para que el frontend pueda usar los productos directamente
    const products = favorites.map((fav) => ({
      ...fav.product,
      isFavorite: true,
    }));

    res.json(products);
  } catch (error) {
    console.error('Error fetching favorites:', error);
    res.status(500).json({ error: 'Failed to fetch favorites' });
  }
};

export const addFavorite = async (req: AuthRequest, res: Response) => {
  try {
    const productId = parseInt(req.params.productId);

    // Verificar que el producto existe
    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Verificar si ya es favorito
    const existing = await prisma.favorite.findUnique({
      where: {
        userId_productId: {
          userId: req.userId!,
          productId,
        },
      },
    });

    if (existing) {
      return res.status(400).json({ error: 'Product already in favorites' });
    }

    // Crear favorito
    const favorite = await prisma.favorite.create({
      data: {
        userId: req.userId!,
        productId,
      },
      include: { product: true },
    });

    res.status(201).json({ message: 'Favorite added', favorite });
  } catch (error) {
    console.error('Error adding favorite:', error);
    res.status(500).json({ error: 'Failed to add favorite' });
  }
};

export const removeFavorite = async (req: AuthRequest, res: Response) => {
  try {
    const productId = parseInt(req.params.productId);

    await prisma.favorite.delete({
      where: {
        userId_productId: {
          userId: req.userId!,
          productId,
        },
      },
    });

    res.json({ message: 'Favorite removed' });
  } catch (error) {
    console.error('Error removing favorite:', error);
    res.status(500).json({ error: 'Failed to remove favorite' });
  }
};

export const checkFavorite = async (req: AuthRequest, res: Response) => {
  try {
    const productId = parseInt(req.params.productId);

    const favorite = await prisma.favorite.findUnique({
      where: {
        userId_productId: {
          userId: req.userId!,
          productId,
        },
      },
    });

    res.json({ isFavorite: !!favorite });
  } catch (error) {
    console.error('Error checking favorite:', error);
    res.status(500).json({ error: 'Failed to check favorite' });
  }
};