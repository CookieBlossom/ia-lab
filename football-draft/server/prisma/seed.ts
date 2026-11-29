// server/prisma/seed.ts
import { PrismaClient, PlayerStatus, AdminStatus } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('❌ DATABASE_URL no está definida en el archivo .env');
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

function generateStrategicMockPlayers() {
  const players = [];
    // Grupo 1: 85 jugadores ARGENTINOS en LA LIGA
  for (let i = 0; i < 85; i++) {
    players.push({
      name: `Argentino La Liga ${i + 1}`,
      nationality: 'Argentina',
      birthYear: 1980 + (i % 40),
      primaryPositions: 'CF', // ✅ Array de un string
      secondaryPositions: '',
      club: `Club Español ${i + 1}`,
      league: 'La Liga',
      status: PlayerStatus.ACTIVE,
      adminStatus: AdminStatus.AVAILABLE,
      imageUrl: null,
    });
  }

  // Grupo 2: 85 jugadores de LA LIGA (NO argentinos)
  for (let i = 0; i < 85; i++) {
    players.push({
      name: `Otro La Liga ${i + 1}`,
      nationality: ['España', 'Francia', 'Brasil', 'Uruguay'][i % 4],
      birthYear: 1980 + (i % 40),
      primaryPositions: 'CF', // ✅ Array de un string
      secondaryPositions: '',
      club: `Club Español B ${i + 1}`,
      league: 'La Liga',
      status: PlayerStatus.ACTIVE,
      adminStatus: AdminStatus.AVAILABLE,
      imageUrl: null,
    });
  }

  // Grupo 3: 85 jugadores de PREMIER LEAGUE
  for (let i = 0; i < 85; i++) {
    players.push({
      name: `Premier Player ${i + 1}`,
      nationality: ['Inglaterra', 'Escocia', 'Gales', 'Irlanda'][i % 4],
      birthYear: 1980 + (i % 40),
      primaryPositions: 'GK', // ✅ Array de un string
      secondaryPositions: '',
      club: `English Club ${i + 1}`,
      league: 'Premier League',
      status: PlayerStatus.ACTIVE,
      adminStatus: AdminStatus.AVAILABLE,
      imageUrl: null,
    });
  }


  return players;
}

async function main() {
  console.log('🌱 Iniciando seed estratégico de futbolistas...');

  await prisma.matchPlayer.deleteMany();
  await prisma.match.deleteMany();
  await prisma.player.deleteMany();
  await prisma.user.deleteMany();

  // 1. Jugadores reales específicos
  const realPlayers = [
    { name: 'Lionel Messi', nationality: 'Argentina', birthYear: 1987, primaryPositions: 'RW', secondaryPositions: 'AM', club: 'Inter Miami', league: 'MLS' },
    { name: 'Julián Álvarez', nationality: 'Argentina', birthYear: 2000, primaryPositions: 'CF', secondaryPositions: 'AM', club: 'Atlético de Madrid', league: 'La Liga' },
    { name: 'Kylian Mbappé', nationality: 'Francia', birthYear: 1998, primaryPositions: 'ST', secondaryPositions: 'RW', club: 'Real Madrid', league: 'La Liga' },
    { name: 'Thibaut Courtois', nationality: 'Bélgica', birthYear: 1992, primaryPositions: 'GK', secondaryPositions: '', club: 'Real Madrid', league: 'La Liga' },
  ];

  for (const p of realPlayers) {
    await prisma.player.create({
      data: { ...p, status: PlayerStatus.ACTIVE, adminStatus: AdminStatus.AVAILABLE, imageUrl: null },
    });
  }

  // 2. Generar jugadores estratégicos (Total: 255 jugadores)
  const mockPlayers = generateStrategicMockPlayers();
  await prisma.player.createMany({ data: mockPlayers });

  // 3. Usuario admin
  await prisma.user.create({
    data: {
      name: 'Admin Principal',
      email: 'admin@footballdraft.test',
      password: 'hashed_password_mock',
      role: 'ADMIN',
      isVerified: true,
    },
  });

  console.log('✅ Seed completado exitosamente (4 reales + 255 generados estratégicamente).');
}

main()
  .catch((e) => {
    console.error('❌ Error en el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });