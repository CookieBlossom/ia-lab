<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useMatchStore } from '../../../stores/matchStore'
import { useSocket } from '../../../composables/useSocket'

const route = useRoute()
const router = useRouter()
const matchStore = useMatchStore()
const { connect, disconnect, emit, on } = useSocket()

const matchCode = (route.params.code as string).toUpperCase()
const matchId = computed(() => matchStore.currentMatch?.id || '')
const myUserId = computed(() => matchStore.myUserId || '')
const amIHost = computed(() => matchStore.myRole === 'HOST')

// Estado local para edición (solo host)
const localSettings = ref({
  hostFormation: '4-3-3',
  timePerTurn: 30,
  restrictionNation: '',
  restrictionLeague: ''
})

const lobbyState = ref<any>(null)
const loadError = ref('')

const hostPlayer = computed(() => lobbyState.value?.host)
const guestPlayer = computed(() => lobbyState.value?.guest)
const hostIsReady = computed(() => lobbyState.value?.hostReady ?? false)
const guestIsReady = computed(() => lobbyState.value?.guestReady ?? false)

const canStart = computed(() => amIHost.value && hostIsReady.value && guestIsReady.value)

// Sincronizar estado local con el servidor
watch(lobbyState, (newState) => {
  if (!newState) return
  if (amIHost.value) {
    localSettings.value = {
      hostFormation: newState.hostFormation || '4-3-3',
      timePerTurn: newState.timePerTurn || 30,
      restrictionNation: newState.restrictionNation || '',
      restrictionLeague: newState.restrictionLeague || ''
    }
  }
}, { immediate: true })

function updateSetting(key: string, value: any) {
  if (!amIHost.value || guestIsReady.value) return
  localSettings.value = { ...localSettings.value, [key]: value }
  emit('update_settings', { 
    matchId: matchId.value, 
    userId: myUserId.value, 
    settings: { [key]: value === '' ? null : value } 
  })
}

function toggleReady() {
  if (!matchId.value) return
  const newReadyState = amIHost.value ? !hostIsReady.value : !guestIsReady.value
  emit('set_ready', { matchId: matchId.value, userId: myUserId.value, isReady: newReadyState })
}

function startMatch() {
  if (!canStart.value) return
  emit('start_match', { matchId: matchId.value, userId: myUserId.value })
}

function copyInviteLink() {
  const url = `${window.location.origin}/match/${matchCode}`
  navigator.clipboard.writeText(url)
  alert('¡Enlace copiado al portapapeles!')
}

onMounted(async () => {
  connect()
  setTimeout(() => {
    if (matchId.value && myUserId.value) {
      emit('join_lobby', { matchId: matchId.value, userId: myUserId.value })
    }
  }, 500)

  on('lobby_state_updated', (data) => {
    lobbyState.value = data
    matchStore.updateMatchState(data)
    if (data.status === 'DRAFTING') {
      router.push({ name: 'draft', params: { code: matchCode } })
    }
  })

  on('match_started', () => router.push({ name: 'draft', params: { code: matchCode } }))
  on('error', (error: any) => {
    loadError.value = error.message
  })
})

onUnmounted(() => disconnect())
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 text-white flex flex-col items-center py-8 px-4">
    
    <!-- Header: Código de Sala -->
    <div class="text-center mb-8">
      <h1 class="text-3xl font-bold mb-4 tracking-wide">⚽ FOOTBALL DRAFT</h1>
      <div class="bg-black/40 backdrop-blur-md border-2 border-white/20 rounded-2xl p-6 inline-block min-w-[300px]">
        <p class="text-sm text-green-300 uppercase tracking-widest mb-1">Código de la sala</p>
        <div class="flex items-center justify-center gap-3">
          <span class="text-5xl font-black tracking-wider text-white">{{ matchCode }}</span>
          <button @click="copyInviteLink" class="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition" title="Copiar enlace">
            📋
          </button>
        </div>
      </div>
    </div>

    <div v-if="loadError" class="bg-red-500/20 border border-red-500/50 text-red-100 px-6 py-3 rounded-lg mb-6 text-center font-semibold">
      ⚠️ {{ loadError }}
    </div>

    <!-- Grid Principal: Jugadores + Configuración -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full max-w-6xl">
      
      <!-- Columna Izquierda: Jugadores (Estilo Gartic Phone) -->
      <div class="lg:col-span-1 space-y-4">
        <!-- Tarjeta Anfitrión -->
        <div class="bg-white/10 backdrop-blur rounded-xl p-5 border-2 transition-all" :class="hostIsReady ? 'border-green-400 shadow-lg shadow-green-500/20' : 'border-white/10'">
          <div class="flex items-center gap-4">
            <div class="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-2xl font-bold border-2 border-white/30">
              {{ hostPlayer?.name?.charAt(0) || 'A' }}
            </div>
            <div class="flex-1">
              <p class="text-xs text-blue-300 uppercase font-bold">Anfitrión</p>
              <p class="text-xl font-bold">{{ hostPlayer?.name || 'Esperando...' }}</p>
            </div>
            <div v-if="hostIsReady" class="text-3xl">✅</div>
          </div>
          <button v-if="amIHost" @click="toggleReady" class="w-full mt-4 py-2 rounded-lg font-bold transition" :class="hostIsReady ? 'bg-green-600 hover:bg-green-700' : 'bg-yellow-600 hover:bg-yellow-700'">
            {{ hostIsReady ? 'Cancelar' : 'Marcar como Listo' }}
          </button>
        </div>

        <!-- Tarjeta Invitado -->
        <div class="bg-white/10 backdrop-blur rounded-xl p-5 border-2 transition-all" :class="guestIsReady ? 'border-green-400 shadow-lg shadow-green-500/20' : 'border-white/10 border-dashed'">
          <div class="flex items-center gap-4">
            <div class="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-2xl font-bold border-2 border-white/30">
              {{ guestPlayer?.name?.charAt(0) || '?' }}
            </div>
            <div class="flex-1">
              <p class="text-xs text-purple-300 uppercase font-bold">Invitado</p>
              <p class="text-xl font-bold">{{ guestPlayer?.name || 'Esperando jugador...' }}</p>
            </div>
            <div v-if="guestIsReady" class="text-3xl">✅</div>
          </div>
          <button v-if="!amIHost && guestPlayer" @click="toggleReady" class="w-full mt-4 py-2 rounded-lg font-bold transition" :class="guestIsReady ? 'bg-green-600 hover:bg-green-700' : 'bg-yellow-600 hover:bg-yellow-700'">
            {{ guestIsReady ? 'Cancelar' : 'Marcar como Listo' }}
          </button>
        </div>
      </div>

      <!-- Columna Derecha: Configuración de la Partida -->
      <div class="lg:col-span-2">
        <div class="bg-black/30 backdrop-blur-md rounded-xl p-6 border border-white/10 h-full">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-2xl font-bold flex items-center gap-2">⚙️ Configuración de la Partida</h2>
            <span v-if="guestIsReady" class="text-xs bg-red-500/80 text-white px-3 py-1 rounded-full font-bold animate-pulse">
              🔒 BLOQUEADO (Invitado listo)
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Formación -->
            <div>
              <label class="block text-sm font-semibold text-green-300 mb-2">Formación (Compartida)</label>
              <select 
                v-model="localSettings.hostFormation" 
                @change="updateSetting('hostFormation', localSettings.hostFormation)"
                :disabled="!amIHost || guestIsReady"
                class="w-full bg-black/40 text-white px-4 py-3 rounded-lg border border-white/20 focus:ring-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option value="4-3-3">4-3-3</option>
                <option value="4-4-2">4-4-2</option>
                <option value="4-2-3-1">4-2-3-1</option>
                <option value="3-5-2">3-5-2</option>
                <option value="3-4-3">3-4-3</option>
                <option value="4-1-4-1">4-1-4-1</option>
              </select>
            </div>

            <!-- Tiempo por turno -->
            <div>
              <label class="block text-sm font-semibold text-green-300 mb-2">Tiempo por turno</label>
              <select 
                v-model="localSettings.timePerTurn" 
                @change="updateSetting('timePerTurn', localSettings.timePerTurn)"
                :disabled="!amIHost || guestIsReady"
                class="w-full bg-black/40 text-white px-4 py-3 rounded-lg border border-white/20 focus:ring-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option :value="15">15 segundos</option>
                <option :value="30">30 segundos</option>
                <option :value="45">45 segundos</option>
                <option :value="60">60 segundos</option>
              </select>
            </div>

            <!-- Restricción Nacionalidad -->
            <div>
              <label class="block text-sm font-semibold text-green-300 mb-2">Restricción: Nacionalidad (Opcional)</label>
              <input 
                v-model="localSettings.restrictionNation" 
                @input="updateSetting('restrictionNation', localSettings.restrictionNation)"
                :disabled="!amIHost || guestIsReady"
                placeholder="Ej: Argentina (Dejar vacío para sin restricción)"
                class="w-full bg-black/40 text-white px-4 py-3 rounded-lg border border-white/20 focus:ring-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed placeholder-gray-500"
              />
            </div>

            <!-- Restricción Liga -->
            <div>
              <label class="block text-sm font-semibold text-green-300 mb-2">Restricción: Liga (Opcional)</label>
              <input 
                v-model="localSettings.restrictionLeague" 
                @input="updateSetting('restrictionLeague', localSettings.restrictionLeague)"
                :disabled="!amIHost || guestIsReady"
                placeholder="Ej: Premier League (Dejar vacío para sin restricción)"
                class="w-full bg-black/40 text-white px-4 py-3 rounded-lg border border-white/20 focus:ring-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed placeholder-gray-500"
              />
            </div>
          </div>

          <!-- Nota para el invitado -->
          <div v-if="!amIHost" class="mt-6 bg-blue-900/30 border border-blue-500/30 rounded-lg p-4 text-sm text-blue-200">
            <p class="font-semibold mb-1">📋 Reglas de la partida:</p>
            <ul class="list-disc list-inside space-y-1 text-blue-300/80">
              <li>Formación obligatoria: <strong>{{ lobbyState?.hostFormation || '4-3-3' }}</strong></li>
              <li>Tiempo por turno: <strong>{{ lobbyState?.timePerTurn || 30 }} segundos</strong></li>
              <li v-if="lobbyState?.restrictionNation">Nacionalidad: <strong>{{ lobbyState.restrictionNation }}</strong></li>
              <li v-if="lobbyState?.restrictionLeague">Liga: <strong>{{ lobbyState.restrictionLeague }}</strong></li>
              <li v-if="!lobbyState?.restrictionNation && !lobbyState?.restrictionLeague">Sin restricciones de nacionalidad ni liga.</li>
            </ul>
          </div>

          <!-- Botón Iniciar (Solo Anfitrión) -->
          <div v-if="amIHost" class="mt-8 text-center">
            <button 
              @click="startMatch" 
              :disabled="!canStart"
              :class="canStart ? 'bg-green-500 hover:bg-green-400 text-green-900 shadow-lg shadow-green-500/30 scale-105' : 'bg-gray-600 text-gray-400 cursor-not-allowed'"
              class="w-full md:w-auto px-12 py-4 rounded-xl text-2xl font-black transition-all duration-300"
            >
              🚀 INICIAR PARTIDA
            </button>
            <p v-if="!canStart" class="text-sm text-yellow-300 mt-3">
              ⚠️ Ambos jugadores deben marcar "Listo" para iniciar.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>