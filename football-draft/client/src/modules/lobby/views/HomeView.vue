<script setup lang="ts">
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { useMatchStore } from '../../../stores/matchStore'
  import { createMatch, joinMatch } from '../../../services/api' // Asegúrate de tener esta función en tu api.ts

  const router = useRouter()
  const matchStore = useMatchStore()

  const playerName = ref('')
  const matchCodeToJoin = ref('')
  const errorMessage = ref('')
  const isLoading = ref(false)

// Generar UUID compatible con todos los navegadores
  function generateUUID(): string {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return crypto.randomUUID()
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0
      const v = c === 'x' ? r : (r & 0x3) | 0x8
      return v.toString(16)
    })
  }

  async function handleCreateMatch() {
    if (!playerName.value.trim()) {
      errorMessage.value = 'Por favor, ingresa tu nombre de entrenador.'
      return
    }

    errorMessage.value = ''
    isLoading.value = true

    try {
      const userId = generateUUID()
      
      const response = await createMatch({
        hostId: userId,
        hostName: playerName.value.trim(),
        hostFormation: '4-3-3', // Valor por defecto
        restrictionNation: null,
        restrictionLeague: null,
        timePerTurn: 30, // Valor por defecto
      })

      // Guardar en el store
      matchStore.setMyUser(userId, 'HOST')
      matchStore.setMatch({
        id: response.data.matchId,
        code: response.data.code,
        hostId: userId,
        guestId: null,
        status: 'WAITING',
        hostFormation: '4-3-3',
        guestFormation: null,
        restrictionNation: null,
        restrictionLeague: null,
        timePerTurn: 30,
        currentRound: 1,
        turnOf: response.data.hostStarts ? 'HOST' : 'GUEST',
      })

      // Guardar en localStorage para reconexiones
      localStorage.setItem('playerName', playerName.value)
      localStorage.setItem('playerId', userId)

      // Redirigir al Lobby
      router.push({ name: 'match-lobby', params: { code: response.data.code } })
    } catch (error: any) {
      console.error('Error al crear partida:', error)
      errorMessage.value = error.response?.data?.error || 'Error al crear la partida. Intenta de nuevo.'
    } finally {
      isLoading.value = false
    }
  }
  async function handleJoinMatch() {
    if (!playerName.value.trim()) {
      errorMessage.value = 'Por favor, ingresa tu nombre de entrenador.'
      return
    }
    const code = matchCodeToJoin.value.trim().toUpperCase()
    if (code.length !== 6) {
      errorMessage.value = 'El código de la partida debe tener 6 caracteres.'
      return
    }

    errorMessage.value = ''
    isLoading.value = true

    try {
      const userId = generateUUID()

      // El backend crea el usuario invitado y lo asigna a la partida
      const response = await joinMatch(code, {
        guestId: userId,
        guestName: playerName.value.trim(),
      })

      const match = response.data

      matchStore.setMyUser(userId, 'GUEST')
      matchStore.setMatch({
        id: match.id,
        code: match.code,
        hostId: match.hostId,
        guestId: match.guestId,
        status: match.status,
        hostFormation: match.hostFormation,
        guestFormation: match.guestFormation,
        restrictionNation: match.restrictionNation,
        restrictionLeague: match.restrictionLeague,
        timePerTurn: match.timePerTurn,
        currentRound: match.currentRound,
        turnOf: match.turnOf,
      })

      localStorage.setItem('playerName', playerName.value.trim())
      localStorage.setItem('playerId', userId)

      router.push({ name: 'match-lobby', params: { code: match.code } })
    } catch (error: any) {
      console.error('Error al unirse a la partida:', error)
      errorMessage.value = error.response?.data?.error || 'No se pudo unir a la partida.'
    } finally {
      isLoading.value = false
    }
  }
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 text-white flex items-center justify-center p-4">
    <div class="max-w-md w-full bg-black/40 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/10">
      <div class="text-center mb-8">
        <h1 class="text-4xl font-extrabold mb-2 tracking-tight">⚽ Football Draft</h1>
        <p class="text-green-200">Construye tu equipo ideal, turno a turno.</p>
      </div>

      <div class="space-y-4 mb-8">
        <div>
          <label class="block text-sm font-medium text-green-200 mb-1">Tu nombre de entrenador</label>
          <input 
            v-model="playerName" 
            type="text" 
            placeholder="Ej: Míster_X" 
            class="w-full bg-black/30 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            maxlength="30"
          />
        </div>

        <div class="border-t border-white/10 pt-4">
          <label class="block text-sm font-medium text-green-200 mb-1">¿Tienes un código de invitación?</label>
          <input 
            v-model="matchCodeToJoin" 
            type="text" 
            placeholder="Ej: A3K9P2" 
            class="w-full bg-black/30 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 uppercase tracking-widest font-mono"
            maxlength="6"
          />
          <button 
            @click="handleJoinMatch"
            class="w-full mt-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-3 rounded-lg transition"
          >
            🔗 Unirse a una partida
          </button there>
        </div>

        <div class="relative py-2">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-white/20"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-2 bg-transparent text-green-200">O</span>
          </div>
        </div>

        <button 
          @click="handleCreateMatch"
          :disabled="isLoading"
          class="w-full bg-green-600 hover:bg-green-500 disabled:bg-green-800 disabled:cursor-not-allowed text-white font-bold py-4 rounded-lg transition shadow-lg"
        >
          {{ isLoading ? 'Creando...' : '🏟️ Crear nueva partida' }}
        </button>
      </div>

      <div v-if="errorMessage" class="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg text-sm text-center">
        {{ errorMessage }}
      </div>
    </div>
    </div>
</template>