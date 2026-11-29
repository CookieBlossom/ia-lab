// server/src/modules/admin/importScript.ts
import { importPlayersFromApi } from './services/playerImporter';
import { disconnectPrisma } from '../../infrastructure/database/prisma';

async function runImport() {
  try {
    await importPlayersFromApi();
  } catch (error) {
    console.error('❌ Fallo crítico en la importación:', error);
  } finally {
    await disconnectPrisma();
    console.log('🔌 Conexión a base de datos cerrada.');
  }
}

runImport();