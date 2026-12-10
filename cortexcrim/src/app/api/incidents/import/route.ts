import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';
import { importBatchSchema } from '../../../lib/validations';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = importBatchSchema.parse(body);

    // Transacción para garantizar integridad
    const result = await prisma.$transaction(async (tx) => {
      const incidentsData = validated.incidents.map(inc => ({
        ...inc,
        occurredAt: new Date(inc.occurredAt as string),
        source: 'CSV_IMPORT' as const,
      }));

      await tx.crimeIncident.createMany({ data: incidentsData });
      
      const batch = await tx.importBatch.create({
        data: { fileName: validated.fileName, totalRows: validated.totalRows },
      });

      return batch;
    });

    return NextResponse.json({ success: true, batchId: result.id, imported: validated.totalRows });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return NextResponse.json({ error: 'Esquema de importación inválido', details: error.errors }, { status: 400 });
    }
    console.error('Import Error:', error);
    return NextResponse.json({ error: 'Error durante la importación masiva' }, { status: 500 });
  }
}