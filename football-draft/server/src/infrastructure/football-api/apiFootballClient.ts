// server/src/infrastructure/football-api/apiFootballClient.ts
import axios from 'axios';
import dotenv from 'dotenv';

// Cargar variables de entorno de forma explícita (compatible con cualquier moduleResolution)
dotenv.config();

const API_KEY = process.env.API_FOOTBALL_KEY;
const BASE_URL = 'https://v3.football.api-sports.io';

if (!API_KEY) {
  throw new Error('❌ API_FOOTBALL_KEY no está definida en el archivo .env');
}

export const apiFootballClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'x-rapidapi-key': API_KEY,
    'x-rapidapi-host': 'v3.football.api-sports.io',
  },
  timeout: 15000, // 15 segundos de timeout
});

export async function fetchAllPages<T>(endpoint: string, params: Record<string, any>): Promise<T[]> {
  let allResults: T[] = [];
  let currentPage = 1;
  let totalPages = 1;

  do {
    try {
      const response = await apiFootballClient.get(endpoint, {
        params: { ...params, page: currentPage },
      });

      if (response.data.errors && response.data.errors.length > 0) {
        console.warn(`   ⚠️ Error de API en página ${currentPage}:`, response.data.errors);
        break; // Salir del bucle si hay error de API
      }

      const responseData = response.data.response || [];
      allResults = [...allResults, ...responseData];
      totalPages = response.data.paging?.total || 1;
      currentPage++;
      
      // ⚠️ PAUSA AGRESIVA: 1.5 segundos entre peticiones para evitar error 429
      await new Promise(resolve => setTimeout(resolve, 1500));
      
    } catch (error: any) {
      if (error.response?.status === 429) {
        console.error('   🚫 ERROR 429: Límite de peticiones alcanzado. Deteniendo importación para esta liga.');
        break;
      }
      console.error(`   ❌ Error de red en página ${currentPage}:`, error.message);
      break;
    }
  } while (currentPage <= totalPages);

  return allResults;
}