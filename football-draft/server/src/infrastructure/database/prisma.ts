// server/src/infrastructure/database/prisma.ts
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('❌ DATABASE_URL no está definida en el archivo .env');
}

// Usamos un Pool para manejar múltiples conexiones de forma eficiente en el servidor
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

// Instancia singleton de PrismaClient
export const prisma = new PrismaClient({ adapter });

// Helper para cerrar conexiones limpiamente en scripts o shutdown
export const disconnectPrisma = async () => {
  await prisma.$disconnect();
  await pool.end();
};