import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';

export const getCategories = async (req: Request, res: Response) => {
  const categories = await prisma.category.findMany({ orderBy: { sortOrder: 'asc' } });
  res.json(categories);
};

export const getProducts = async (req: Request, res: Response) => {
  const { category, search, featured } = req.query;
  const where: any = { isAvailable: true };

  if (category && category !== 'all') {
    where.category = { slug: category as string };
  }
  
  if (featured === 'true') {
    where.isFeatured = true;
  }
  
  if (search && (search as string).trim()) {
    // SQLite no soporta 'mode: insensitive', así que usamos contains sin mode
    // Esto hace búsquedas case-sensitive, pero funciona correctamente
    where.OR = [
      { name: { contains: search as string } },
      { description: { contains: search as string } },
    ];
  }

  const products = await prisma.product.findMany({ 
    where, 
    include: { category: true },
    orderBy: { createdAt: 'desc' }
  });
  
  res.json(products);
};

export const getProductById = async (req: Request, res: Response) => {
  const product = await prisma.product.findUnique({ 
    where: { id: parseInt(req.params.id) },
    include: { category: true }
  });
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
};