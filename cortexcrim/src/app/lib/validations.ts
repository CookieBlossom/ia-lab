import { z } from 'zod';

export const incidentSchema = z.object({
  caseCode: z.string().min(3, 'El código de caso es obligatorio'),
  occurredAt: z.string().or(z.date()),
  regionId: z.string().min(2, 'La región es obligatoria'),
  categoryId: z.string().min(2, 'La categoría es obligatoria'),
  severity: z.enum(['LOW', 'MEDIUM', 'HIGH']).default('MEDIUM'),
  status: z.enum(['OPEN', 'INVESTIGATING', 'RESOLVED']).default('OPEN'),
  estimatedLoss: z.number().min(0).optional().nullable(),
  source: z.enum(['MANUAL', 'CSV_IMPORT', 'SYNTHETIC']).default('MANUAL'),
});

export const incidentUpdateSchema = incidentSchema.partial();

export const incidentFilterSchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(20),
  regionId: z.string().optional(),
  categoryId: z.string().optional(),
  status: z.string().optional(),
  search: z.string().optional(),
});

export const importBatchSchema = z.object({
  fileName: z.string(),
  totalRows: z.number().min(1),
  incidents: z.array(incidentSchema.omit({ source: true })).max(5000, 'Máximo 5000 filas por carga'),
});