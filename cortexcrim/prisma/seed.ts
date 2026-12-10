import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// 50 estados + DC. Los IDs son FIPS codes (coinciden con us-states.json de us-atlas).
const REGIONS: { id: string; name: string; population: number }[] = [
  { id: '01', name: 'Alabama', population: 5074296 },
  { id: '02', name: 'Alaska', population: 733583 },
  { id: '04', name: 'Arizona', population: 7359197 },
  { id: '05', name: 'Arkansas', population: 3045637 },
  { id: '06', name: 'California', population: 38965193 },
  { id: '08', name: 'Colorado', population: 5877610 },
  { id: '09', name: 'Connecticut', population: 3617176 },
  { id: '10', name: 'Delaware', population: 1018396 },
  { id: '11', name: 'District of Columbia', population: 671803 },
  { id: '12', name: 'Florida', population: 22610726 },
  { id: '13', name: 'Georgia', population: 11029227 },
  { id: '15', name: 'Hawaii', population: 1435138 },
  { id: '16', name: 'Idaho', population: 1964726 },
  { id: '17', name: 'Illinois', population: 12549689 },
  { id: '18', name: 'Indiana', population: 6862199 },
  { id: '19', name: 'Iowa', population: 3207004 },
  { id: '20', name: 'Kansas', population: 2940546 },
  { id: '21', name: 'Kentucky', population: 4526154 },
  { id: '22', name: 'Louisiana', population: 4573749 },
  { id: '23', name: 'Maine', population: 1395722 },
  { id: '24', name: 'Maryland', population: 6180253 },
  { id: '25', name: 'Massachusetts', population: 7001399 },
  { id: '26', name: 'Michigan', population: 10037261 },
  { id: '27', name: 'Minnesota', population: 5737915 },
  { id: '28', name: 'Mississippi', population: 2939690 },
  { id: '29', name: 'Missouri', population: 6196156 },
  { id: '30', name: 'Montana', population: 1132812 },
  { id: '31', name: 'Nebraska', population: 1978379 },
  { id: '32', name: 'Nevada', population: 3194176 },
  { id: '33', name: 'New Hampshire', population: 1402054 },
  { id: '34', name: 'New Jersey', population: 9290841 },
  { id: '35', name: 'New Mexico', population: 2114371 },
  { id: '36', name: 'New York', population: 19571216 },
  { id: '37', name: 'North Carolina', population: 10835491 },
  { id: '38', name: 'North Dakota', population: 783926 },
  { id: '39', name: 'Ohio', population: 11785935 },
  { id: '40', name: 'Oklahoma', population: 4019800 },
  { id: '41', name: 'Oregon', population: 4233358 },
  { id: '42', name: 'Pennsylvania', population: 12961683 },
  { id: '44', name: 'Rhode Island', population: 1095962 },
  { id: '45', name: 'South Carolina', population: 5373555 },
  { id: '46', name: 'South Dakota', population: 919318 },
  { id: '47', name: 'Tennessee', population: 7126489 },
  { id: '48', name: 'Texas', population: 30503301 },
  { id: '49', name: 'Utah', population: 3417734 },
  { id: '50', name: 'Vermont', population: 647464 },
  { id: '51', name: 'Virginia', population: 8642274 },
  { id: '53', name: 'Washington', population: 7812880 },
  { id: '54', name: 'West Virginia', population: 1770071 },
  { id: '55', name: 'Wisconsin', population: 5910955 },
  { id: '56', name: 'Wyoming', population: 584057 },
];

const CATEGORIES: { id: string; name: string; colorToken: string; weight: number }[] = [
  { id: 'theft',     name: 'Hurto',              colorToken: '#7C3AED', weight: 28 },
  { id: 'fraud',     name: 'Fraude',             colorToken: '#A855F7', weight: 20 },
  { id: 'cyber',     name: 'Ciberdelito',        colorToken: '#2DD4BF', weight: 15 },
  { id: 'injury',    name: 'Lesiones',           colorToken: '#FB7185', weight: 12 },
  { id: 'vandalism', name: 'Vandalismo',         colorToken: '#FBBF24', weight: 10 },
  { id: 'burglary',  name: 'Robo con fuerza',    colorToken: '#C4B5FD', weight: 9 },
  { id: 'drugs',     name: 'Tráfico de drogas',  colorToken: '#EDE9FE', weight: 6 },
];

const SEVERITIES = ['LOW', 'MEDIUM', 'HIGH'] as const;
const STATUSES = ['OPEN', 'INVESTIGATING', 'RESOLVED'] as const;
const SOURCES = ['MANUAL', 'CSV_IMPORT', 'SYNTHETIC'] as const;

function weightedPick<T extends { id: string; weight: number }>(items: T[]): string {
  const total = items.reduce((acc, i) => acc + i.weight, 0);
  let r = Math.random() * total;
  for (const item of items) {
    r -= item.weight;
    if (r <= 0) return item.id;
  }
  return items[0].id;
}

function randomDateWithinLastYears(years: number): Date {
  const now = Date.now();
  const span = years * 365 * 24 * 60 * 60 * 1000;
  return new Date(now - Math.random() * span);
}

function buildCaseCode(year: number, seq: number): string {
  return `CRM-${year}-${String(seq).padStart(5, '0')}`;
}

async function main() {
  console.log('🧹 Limpiando base de datos...');
  await prisma.crimeIncident.deleteMany();
  await prisma.importBatch.deleteMany();
  await prisma.region.deleteMany();
  await prisma.crimeCategory.deleteMany();

  console.log('📍 Insertando regiones (EE.UU.)...');
  await prisma.region.createMany({ data: REGIONS });

  console.log('🏷️  Insertando categorías delictivas...');
  await prisma.crimeCategory.createMany({
    data: CATEGORIES.map((c) => ({
      id: c.id,
      name: c.name,
      colorToken: c.colorToken,
    })),
  });

  const TOTAL = 1000;
  const currentYear = new Date().getFullYear();

  console.log(`📥 Generando ${TOTAL} incidentes sintéticos...`);
  const data = Array.from({ length: TOTAL }, (_, i) => {
    const date = randomDateWithinLastYears(3);
    const categoryId = weightedPick(CATEGORIES);

    // Severidad correlacionada con categoría
    let severity: (typeof SEVERITIES)[number];
    if (categoryId === 'injury' || categoryId === 'burglary') {
      severity = Math.random() > 0.4 ? 'HIGH' : 'MEDIUM';
    } else if (categoryId === 'vandalism' || categoryId === 'theft') {
      severity = Math.random() > 0.6 ? 'LOW' : 'MEDIUM';
    } else {
      severity = SEVERITIES[Math.floor(Math.random() * SEVERITIES.length)];
    }

    // Estimación de pérdida según categoría
    const lossByCategory: Record<string, [number, number]> = {
      theft: [50, 800],
      fraud: [500, 25000],
      cyber: [200, 15000],
      injury: [0, 500],
      vandalism: [100, 3000],
      burglary: [300, 10000],
      drugs: [1000, 50000],
    };
    const [min, max] = lossByCategory[categoryId] ?? [0, 1000];
    const estimatedLoss = Math.round(min + Math.random() * (max - min));

    return {
      caseCode: buildCaseCode(date.getFullYear(), i + 1),
      occurredAt: date,
      regionId: REGIONS[Math.floor(Math.random() * REGIONS.length)].id,
      categoryId,
      severity,
      status: STATUSES[Math.floor(Math.random() * STATUSES.length)],
      estimatedLoss,
      source: SOURCES[Math.floor(Math.random() * SOURCES.length)],
    };
  });

  await prisma.crimeIncident.createMany({ data });

  // Batch de auditoría
  await prisma.importBatch.create({
    data: {
      fileName: 'seed-synthetic-1000.tsv',
      totalRows: TOTAL,
    },
  });

  console.log('✅ Seed completado: 51 regiones, 7 categorías, 1000 incidentes.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });