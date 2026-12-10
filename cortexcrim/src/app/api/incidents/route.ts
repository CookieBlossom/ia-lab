import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../lib/prisma';
import { incidentFilterSchema, incidentSchema } from '../../lib/validations';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const filters = incidentFilterSchema.parse(Object.fromEntries(searchParams));

    const where: any = {};
    if (filters.regionId) where.regionId = filters.regionId;
    if (filters.categoryId) where.categoryId = filters.categoryId;
    if (filters.status) where.status = filters.status;
    if (filters.search) {
      where.OR = [
        { caseCode: { contains: filters.search } },
        { region: { name: { contains: filters.search } } },
      ];
    }

    const [incidents, total] = await Promise.all([
      prisma.crimeIncident.findMany({
        where,
        include: { region: { select: { name: true } }, category: { select: { name: true, colorToken: true } } },
        orderBy: { occurredAt: 'desc' },
        skip: (filters.page - 1) * filters.limit,
        take: filters.limit,
      }),
      prisma.crimeIncident.count({ where }),
    ]);

    return NextResponse.json({ incidents, total, page: filters.page, totalPages: Math.ceil(total / filters.limit) });
  } catch (error) {
    return NextResponse.json({ error: 'Error al obtener incidentes' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = incidentSchema.parse({ ...body, source: 'MANUAL' });

    const incident = await prisma.crimeIncident.create({
      data: {
        ...validated,
        occurredAt: new Date(validated.occurredAt as string),
      },
      include: { region: true, category: true },
    });

    return NextResponse.json(incident, { status: 201 });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return NextResponse.json({ error: 'Datos inválidos', details: error.errors }, { status: 400 });
    }
    return NextResponse.json({ error: 'Error al crear incidente' }, { status: 500 });
  }
}