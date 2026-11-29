// server/src/modules/admin/debugApi.ts
import { apiFootballClient } from '../../infrastructure/football-api/apiFootballClient';
import { disconnectPrisma } from '../../infrastructure/database/prisma';

async function debugApi() {
  console.log('🔍 Obteniendo estructura de 1 jugador de la API (1 request)...');

  try {
    // Pedimos solo la página 1, con 1 resultado si la API lo permite, o tomamos el primero del array
    const response = await apiFootballClient.get('/players', {
      params: {
        league: 140, // La Liga
        season: 2024,
        page: 1
      }
    });

    if (response.data.errors && response.data.errors.length > 0) {
      console.error('❌ Errores de la API:', response.data.errors);
      return;
    }

    const players = response.data.response;
    
    if (!players || players.length === 0) {
      console.log('⚠️ La API devolvió 0 jugadores. Verifica tu plan o la temporada.');
      return;
    }

    console.log('\n✅ Éxito. Aquí está la estructura del PRIMER jugador devuelto:\n');
    console.log(JSON.stringify(players[0], null, 2));
    
    console.log('\n💡 Copia y pega esta estructura en el chat para que pueda corregir el mapeo.');

  } catch (error: any) {
    console.error('❌ Error en la petición:', error.message);
    if (error.response) {
      console.error('Detalles de la respuesta:', error.response.data);
    }
  } finally {
    await disconnectPrisma();
  }
}

debugApi();