// server/src/modules/admin/services/playerImporter.ts
import { prisma } from '../../../infrastructure/database/prisma';
import { fetchAllPages } from '../../../infrastructure/football-api/apiFootballClient';
import { PlayerStatus, AdminStatus } from '@prisma/client';
import { randomUUID } from 'crypto';

// 1. Cambiar la función para que devuelva un String
function mapPosition(apiPosition: string | null | undefined): string {
  if (!apiPosition) return 'CM';
  const pos = apiPosition.toLowerCase();
  if (pos.includes('goalkeeper')) return 'GK';
  if (pos.includes('defender') || pos.includes('back')) return 'CB, LB, RB';
  if (pos.includes('midfielder')) return 'CM, DM, AM';
  if (pos.includes('attacker') || pos.includes('forward')) return 'ST, LW, RW, CF';
  return 'CM';
}

interface ApiPlayerResponse {
  player: {
    id: number;
    name: string | null;
    nationality: string | null;
    birth: { date: string | null; country: string | null } | null;
    photo: string | null;
  };
  statistics: Array<{
    team: { name: string } | null;
    league: { name: string; season: number } | null;
    games: { position: string | null } | null;
  }>;
}

export async function importPlayersFromApi() {
  console.log('🌍 Iniciando importación con depuración extrema...\n');

  const targetLeagues = [
    //{ id: 39, name: 'Premier League', season: 2024 },      // READY
     { id: 140, name: 'La Liga' },            // ⏳ Pendiente
    // { id: 135, name: 'Serie A' },            // ⏳ Pendiente
    // { id: 78, name: 'Bundesliga' },            // ⏳ Pendiente
     { id: 61, name: 'Ligue 1' },               // ⏳ Pendiente
     { id: 71, name: 'Brasileirão' },           // ⏳ Pendiente
    //{ id: 128, name: 'Argentina Liga Profesional', season: 2025 }, // READY
    //{ id: 264, name: 'Chile Primera División', season: 2025 },     // READY
  ];

  const season = 2024;
  let totalProcessed = 0;
  let totalSkipped = 0;

  for (const league of targetLeagues) {
    console.log(`📥 Obteniendo jugadores de: ${league.name} (${season})...`);
    
    try {
      const playersData = await fetchAllPages<ApiPlayerResponse>('/players', {
        league: league.id,
        season: season,
      });

      if (playersData.length === 0) {
        console.warn(`   ⚠️ La API devolvió 0 jugadores para ${league.name}.`);
        continue;
      }

      console.log(`   ↳ Encontrados ${playersData.length} registros. Procesando...`);

      for (const data of playersData) {
        const { player, statistics } = data;
        
        // Validación estricta
        if (!player.name || !player.nationality || player.name.trim() === '' || player.nationality.trim() === '') {
          totalSkipped++;
          continue;
        }

        const primaryStat = statistics[0] || {};
        const clubName = primaryStat.team?.name || 'Sin club';
        const leagueName = primaryStat.league?.name || league.name;
        const position = primaryStat.games?.position || 'Midfielder';
        
        let birthYear: number | null = null;
        if (player.birth?.date) {
          const yearStr = player.birth.date.split('-')[0];
          const parsed = parseInt(yearStr, 10);
          if (!isNaN(parsed)) birthYear = parsed;
        }

        const payload = {
          id: randomUUID(),
          apiId: player.id.toString(),
          name: player.name.trim(),
          nationality: player.nationality.trim(),
          birthYear,
          primaryPositions: mapPosition(position),
          secondaryPositions: '',
          club: clubName,
          league: leagueName,
          status: PlayerStatus.ACTIVE,
          adminStatus: AdminStatus.AVAILABLE,
          imageUrl: player.photo || null,
        };

        try {
          // 1. Buscar si ya existe
          const existing = await prisma.player.findUnique({
            where: { apiId: payload.apiId },
          });

          if (existing) {
            // 2. Si existe, actualizamos TODOS los campos para evitar conflictos de null
            await prisma.player.update({
              where: { apiId: payload.apiId },
              data: {
                name: payload.name,
                nationality: payload.nationality,
                birthYear: payload.birthYear,
                primaryPositions: payload.primaryPositions,
                secondaryPositions: payload.secondaryPositions,
                club: payload.club,
                league: payload.league,
                status: payload.status,
                adminStatus: payload.adminStatus,
                imageUrl: payload.imageUrl,
              },
            });
          } else {
            // 3. Si no existe, lo creamos
            await prisma.player.create({
              data: payload,
            });
          }
          
          totalProcessed++;
        } catch (dbError: any) {
          console.error(`\n      ❌ Fallo en BASE DE DATOS para jugador API ID: ${player.id}`);
          console.error(`      Mensaje de Prisma: ${dbError.message}`);
          console.error(`      📦 Payload que causó el error:`);
          console.error(JSON.stringify(payload, null, 2));
          console.error('      ---------------------------------------------------\n');
          totalSkipped++;
        }
      }
    } catch (error: any) {
      console.error(`   ❌ Error crítico al procesar ${league.name}:`, error.message);
    }
  }

  console.log('\n✅ Importación finalizada.');
  console.log(`   📊 Total de jugadores procesados exitosamente: ${totalProcessed}`);
  console.log(`   ⏭️ Total de registros saltados (datos incompletos o error DB): ${totalSkipped}`);
  
  const totalAvailable = await prisma.player.count({
    where: { adminStatus: AdminStatus.AVAILABLE }
  });
  console.log(`   🗄️ Total de jugadores disponibles en BD: ${totalAvailable}`);
}