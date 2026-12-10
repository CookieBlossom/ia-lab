import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';
import { incidentUpdateSchema } from '../../../lib/validations';

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json();
    const validated = incidentUpdateSchema.parse(body);

    const incident = await prisma.crimeIncident.update({
      where: { id: parseInt(params.id) },
      data: {
        ...validated,
        occurredAt: validated.occurredAt ? new Date(validated.occurredAt as string) : undefined,
      },
      include: { region: true, category: true },
    });

    return NextResponse.json(incident);
  } catch (error: any) {
    if (error.code === 'P2025') return NextResponse.json({ error: 'Incidente no encontrado' }, { status: 404 });
    return NextResponse.json({ error: 'Error al actualizar' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await prisma.crimeIncident.delete({ where: { id: parseInt(params.id) } });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    if (error.code === 'P2025') return NextResponse.json({ error: 'Incidente no encontrado' }, { status: 404 });
    return NextResponse.json({ error: 'Error al eliminar' }, { status: 500 });
  }
}