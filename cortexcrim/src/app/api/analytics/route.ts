import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../lib/prisma';
import { z } from 'zod';

const querySchema = z.object({
  range: z.enum(['1M', '3M', '6M', '1Y', '3Y']).default('1Y'),
  regionId: z.string().optional(),
});

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const { range, regionId } = querySchema.parse(Object.fromEntries(searchParams));

    const now = new Date();
    const monthsBack = range === '1M' ? 1 : range === '3M' ? 3 : range === '6M' ? 6 : range === '1Y' ? 12 : 36;
    
    const currentPeriodStart = new Date(now.getFullYear(), now.getMonth() - monthsBack + 1, 1);
    const previousPeriodStart = new Date(now.getFullYear(), now.getMonth() - (monthsBack * 2) + 1, 1);

    const baseWhere = regionId ? { regionId } : {};

    // 1. Totales y variación
    const currentTotal = await prisma.crimeIncident.count({
      where: { ...baseWhere, occurredAt: { gte: currentPeriodStart } },
    });
    const previousTotal = await prisma.crimeIncident.count({
      where: { ...baseWhere, occurredAt: { gte: previousPeriodStart, lt: currentPeriodStart } },
    });

    const variation = previousTotal === 0 ? 0 : ((currentTotal - previousTotal) / previousTotal) * 100;

    // 2. Por región (para el mapa coroplético)
    const regionCounts = await prisma.crimeIncident.groupBy({
      by: ['regionId'],
      where: { ...baseWhere, occurredAt: { gte: currentPeriodStart } },
      _count: { id: true },
    });
    
    const maxCount = Math.max(...regionCounts.map(r => r._count.id), 1);
    const regionData = regionCounts.map(r => ({
      regionId: r.regionId,
      count: r._count.id,
      percentage: Math.round((r._count.id / maxCount) * 100), // 0 a 100 para la escala de color
    }));

    // 3. Top categorías
    const categoryCounts = await prisma.crimeIncident.groupBy({
      by: ['categoryId'],
      where: { ...baseWhere, occurredAt: { gte: currentPeriodStart } },
      _count: { id: true },
      orderBy: { _count: { id: 'desc' } },
      take: 5,
    });

    const categoriesWithNames = await Promise.all(
      categoryCounts.map(async (c) => {
        const cat = await prisma.crimeCategory.findUnique({ where: { id: c.categoryId } });
        return { id: c.categoryId, name: cat?.name || c.categoryId, count: c._count.id, color: cat?.colorToken || '#7C3AED' };
      })
    );

    // 4. Donuts: Estado de resolución
    const statusCounts = await prisma.crimeIncident.groupBy({
      by: ['status'],
      where: { ...baseWhere, occurredAt: { gte: currentPeriodStart } },
      _count: { id: true },
    });

    const totalForDonut = statusCounts.reduce((acc, curr) => acc + curr._count.id, 0) || 1;
    const statusData = statusCounts.map(s => ({
      status: s.status,
      count: s._count.id,
      percentage: Math.round((s._count.id / totalForDonut) * 100),
    }));

    return NextResponse.json({
      total: currentTotal,
      variation: Number(variation.toFixed(1)),
      regionData,
      topCategories: categoriesWithNames,
      statusData,
    });
  } catch (error) {
    console.error('Analytics API Error:', error);
    return NextResponse.json({ error: 'Error al calcular métricas' }, { status: 500 });
  }
}