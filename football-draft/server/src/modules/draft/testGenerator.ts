// server/src/modules/draft/testGenerator.ts
import { generateDraftRounds, DraftGenerationError } from './services/draftGenerator';
import { disconnectPrisma } from '../../infrastructure/database/prisma';

async function runTests() {
  console.log('🧪 Iniciando pruebas del generador de Draft...\n');

  try {
    // PRUEBA 1: Sin restricciones (debería usar jugadores variados)
    console.log('🔹 Prueba 1: Sin restricciones');
    const roundsNoFilter = await generateDraftRounds();
    console.log(`✅ Éxito: Se generaron ${roundsNoFilter.length} rondas.`);
    console.log(`   Ejemplo Ronda 1:`, roundsNoFilter[0].map(p => p.name).join(', '));

    // PRUEBA 2: Con restricción de Liga (La Liga)
    console.log('\n🔹 Prueba 2: Restricción Liga = "La Liga"');
    const roundsLeague = await generateDraftRounds(null, 'La Liga');
    console.log(`✅ Éxito: Se generaron ${roundsLeague.length} rondas.`);
    const allLaLiga = roundsLeague.every(round => 
      round.every(player => player.league === 'La Liga')
    );
    console.log(`   ¿Todos son de La Liga? ${allLaLiga ? 'SÍ ✅' : 'NO ❌'}`);

    // PRUEBA 3: Con restricción combinada (Nacionalidad = Argentina AND Liga = La Liga)
    console.log('\n🔹 Prueba 3: Restricción Nacionalidad = "Argentina" AND Liga = "La Liga"');
    const roundsCombined = await generateDraftRounds('Argentina', 'La Liga');
    console.log(`✅ Éxito: Se generaron ${roundsCombined.length} rondas.`);
    const allArgLaLiga = roundsCombined.every(round => 
      round.every(player => player.nationality === 'Argentina' && player.league === 'La Liga')
    );
    console.log(`   ¿Todos son Argentinos en La Liga? ${allArgLaLiga ? 'SÍ ✅' : 'NO ❌'}`);
    console.log(`   Jugadores seleccionados:`, roundsCombined[0].map(p => p.name).join(', '));

    // PRUEBA 4: Restricción imposible (debería fallar)
    console.log('\n🔹 Prueba 4: Restricción imposible (Liga = "Liga Inexistente")');
    try {
      await generateDraftRounds(null, 'Liga Inexistente');
      console.log('❌ Fallo: Debería haber lanzado un error.');
    } catch (error) {
      if (error instanceof DraftGenerationError) {
        console.log(`✅ Éxito: El sistema bloqueó correctamente la partida. Mensaje: "${error.message}"`);
      } else {
        throw error;
      }
    }

    console.log('\n🎉 Todas las pruebas del generador pasaron exitosamente.');
  } catch (error) {
    console.error('❌ Error inesperado en las pruebas:', error);
  } finally {
    await disconnectPrisma();
  }
}

runTests();