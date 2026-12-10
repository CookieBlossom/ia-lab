import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';

export async function GET() {
  try {
    const categories = await prisma.crimeCategory.findMany({
      select: { id: true, name: true, colorToken: true },
      orderBy: { name: 'asc' },
    });
    return NextResponse.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json({ error: 'Error al cargar categorías' }, { status: 500 });
  }
}