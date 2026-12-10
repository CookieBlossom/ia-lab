import { PrismaClient } from '@prisma/client';

const REGIONS = [
  { id: '06', name: 'California' }, { id: '48', name: 'Texas' }, { id: '36', name: 'New York' },
  { id: '12', name: 'Florida' }, { id: '17', name: 'Illinois' }, { id: '42', name: 'Pennsylvania' },
  { id: '39', name: 'Ohio' }, { id: '13', name: 'Georgia' }, { id: '37', name: 'North Carolina' },
  { id: '26', name: 'Michigan' },
];

const CATEGORIES = [
  { id: 'theft', weight: 28 }, { id: 'fraud', weight: 20 }, { id: 'cyber', weight: 15 },
  { id: 'injury', weight: 12 }, { id: 'vandalism', weight: 10 }, { id: 'burglary', weight: 9 }, { id: 'drugs', weight: 6 },
];

const SEVERITIES = ['LOW', 'MEDIUM', 'HIGH'] as const;
const STATUSES = ['OPEN', 'INVESTIGATING', 'RESOLVED'] as const;

function weightedPick<T extends { id: string; weight: number }>(items: T[]): string {
  const total = items.reduce((acc, i) => acc + i.weight, 0);
  let r = Math.random() * total;
  for (const item of items) {
    r -= item.weight;
    if (r <= 0) return item.id;
  }
  return items[0].id;
}

export async function generateSyntheticData(prisma: PrismaClient, count: number = 500) {
  const currentYear = new Date().getFullYear();
  
  const incidents = Array.from({ length: count }, (_, i) => {
    const date = new Date(currentYear - Math.floor(Math.random() * 3), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
    const categoryId = weightedPick(CATEGORIES);
    const severity = categoryId === 'injury' || categoryId === 'burglary' ? (Math.random() > 0.4 ? 'HIGH' : 'MEDIUM') : SEVERITIES[Math.floor(Math.random() * SEVERITIES.length)];
    
    return {
      caseCode: `CRM-${date.getFullYear()}-${String(i + 1).padStart(5, '0')}`,
      occurredAt: date,
      regionId: REGIONS[Math.floor(Math.random() * REGIONS.length)].id,
      categoryId,
      severity,
      status: STATUSES[Math.floor(Math.random() * STATUSES.length)],
      estimatedLoss: Math.round(50 + Math.random() * 5000),
      source: 'SYNTHETIC' as const,
    };
  });

  await prisma.crimeIncident.createMany({ data: incidents });
  
  await prisma.importBatch.create({
    data: { fileName: `synthetic-seed-${Date.now()}.json`, totalRows: count },
  });

  return count;
}