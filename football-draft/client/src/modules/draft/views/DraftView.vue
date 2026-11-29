<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useMatchStore } from '../../../stores/matchStore'
import { useSocket } from '../../../composables/useSocket'
import { 
  FORMATIONS, BENCH_SLOTS, getAvailableSlots, getUsedSlots, 
  getPositionName, getPositionCategoryLabel, getPositionsSpanishOnly,
  positionToCategory
} from '../../../shared/constants/formations'

interface PlayerData {
  id: string
  name: string
  nationality: string
  imageUrl: string | null
  primaryPositions: string
  club?: string
}

interface MatchPlayer {
  id: string
  playerId: string
  userId: string | null
  roundNumber: number
  isStarter: boolean
  position: string | null
  player: PlayerData
}

const route = useRoute()
const router = useRouter()
const matchStore = useMatchStore()
const { connect, disconnect, emit, on } = useSocket()

const matchCode = route.params.code as string
const matchId = computed(() => matchStore.currentMatch?.id || '')
const myUserId = computed(() => matchStore.myUserId || '')
const myRole = computed(() => matchStore.myRole || 'GUEST')

const draftState = ref<any>(null)
const selectedPlayerId = ref<string | null>(null)
const showPlayerModal = ref(false)
const isProcessing = ref(false)

// Estado para el modal de reorganización
const showReorganizeModal = ref(false)
const reorganizeTarget = ref<MatchPlayer | null>(null)
const swapMode = ref(false)
const swapFirstPlayer = ref<MatchPlayer | null>(null)

const amIHost = computed(() => myRole.value === 'HOST')
const isMyTurn = computed(() => draftState.value?.turnOf === myRole.value)
const currentRound = computed(() => draftState.value?.currentRound || 1)

const currentRoundPlayers = computed<PlayerData[]>(() => draftState.value?.currentRoundPlayers || [])
const myTeam = computed<MatchPlayer[]>(() => draftState.value?.myTeam || [])
const opponentTeam = computed<MatchPlayer[]>(() => draftState.value?.opponentTeam || [])

const myStarters = computed(() => myTeam.value.filter((p: MatchPlayer) => p.isStarter))
const myBench = computed(() => myTeam.value.filter((p: MatchPlayer) => !p.isStarter))
const opponentStarters = computed(() => opponentTeam.value.filter((p: MatchPlayer) => p.isStarter))
const opponentBench = computed(() => opponentTeam.value.filter((p: MatchPlayer) => !p.isStarter))

const selectedPlayer = computed<PlayerData | null>(() => {
  return currentRoundPlayers.value.find((p: PlayerData) => p.id === selectedPlayerId.value) || null
})

// Computed para slots de formación
const currentFormation = computed(() => draftState.value?.hostFormation || '4-3-3')
const availableSlots = computed(() => getAvailableSlots(currentFormation.value, myStarters.value))
const usedSlots = computed(() => getUsedSlots(myStarters.value))
const benchUsed = computed(() => myBench.value.length)

function selectPlayer(playerId: string) {
  if (!isMyTurn.value || isProcessing.value) return
  selectedPlayerId.value = playerId
  showPlayerModal.value = true
}

function confirmPick(position: string | null) {
  if (!selectedPlayerId.value || isProcessing.value) return
  
  isProcessing.value = true
  emit('pick_player', {
    matchId: matchId.value,
    userId: myUserId.value,
    playerId: selectedPlayerId.value,
    position: position,
  })
  
  showPlayerModal.value = false
  selectedPlayerId.value = null
  
  setTimeout(() => { isProcessing.value = false }, 1000)
}

function openReorganizeModal(player: MatchPlayer) {
  reorganizeTarget.value = player
  showReorganizeModal.value = true
  swapMode.value = false
  swapFirstPlayer.value = null
}

function closeReorganizeModal() {
  showReorganizeModal.value = false
  reorganizeTarget.value = null
  swapMode.value = false
  swapFirstPlayer.value = null
}

function reorganize(action: string, payload: any) {
  emit('reorganize_team', {
    matchId: matchId.value,
    userId: myUserId.value,
    action,
    payload,
  })
  closeReorganizeModal()
}

function startSwapMode() {
  swapMode.value = true
  swapFirstPlayer.value = reorganizeTarget.value
  showReorganizeModal.value = false
}

function completeSwap(secondPlayer: MatchPlayer) {
  if (!swapFirstPlayer.value || swapFirstPlayer.value.id === secondPlayer.id) return
  reorganize('swap', {
    matchPlayerId1: swapFirstPlayer.value.id,
    matchPlayerId2: secondPlayer.id,
  })
}

function getCategoryRepresentative(cat: string): string {
  const map: Record<string, string> = { GK: 'GK', DEF: 'CB', MID: 'CM', FWD: 'ST' }
  return map[cat] || 'CM'
}

function getCategoryLabel(cat: string): string {
  const map: Record<string, string> = { 
    GK: '🥅 Portero', 
    DEF: '🛡️ Defensa', 
    MID: '⚽ Mediocampo', 
    FWD: '🎯 Delantero' 
  }
  return map[cat] || cat
}

onMounted(() => {
  connect()
  setTimeout(() => {
    if (matchId.value && myUserId.value) {
      emit('join_draft', { matchId: matchId.value, userId: myUserId.value })
    }
  }, 500)

  on('draft_state_updated', (data: any) => {
    draftState.value = data
    matchStore.updateMatchState(data)
  })

  on('draft_finished', () => {
    alert('¡Draft finalizado! La partida ha terminado.')
  })

  on('error', (error: any) => {
    alert(error.message)
  })
})

onUnmounted(() => { disconnect() })
</script>

<template>
  <div class="h-screen bg-gradient-to-br from-slate-900 via-green-900 to-slate-900 text-white p-4 flex flex-col overflow-hidden">
    <div class="max-w-[1600px] w-full mx-auto flex flex-col h-full">
      
      <!-- Header Compacto -->
      <div class="text-center mb-4 shrink-0">
        <h1 class="text-3xl font-bold mb-2">⚽ Draft en Curso</h1>
        <div class="flex items-center justify-center gap-4">
          <div class="bg-black/40 backdrop-blur px-4 py-2 rounded-lg border border-green-500/30">
            <span class="text-xs text-gray-400 uppercase">Ronda</span>
            <span class="text-xl font-bold ml-2">{{ currentRound }} / 13</span>
          </div>
          <div 
            class="px-6 py-2 rounded-lg font-bold text-lg border-2 transition-all"
            :class="isMyTurn ? 'bg-green-600 border-green-400 text-white animate-pulse' : 'bg-yellow-600/80 border-yellow-400 text-yellow-100'"
          >
            {{ isMyTurn ? '🎯 TU TURNO' : '⏳ Turno del rival' }}
          </div>
        </div>
      </div>

      <!-- Layout Principal -->
      <div class="grid grid-cols-12 gap-4 flex-1 min-h-0">
        
        <!-- MI EQUIPO (Izquierda) -->
        <div class="col-span-3 flex flex-col min-h-0">
          <div class="bg-gradient-to-br from-blue-900/40 to-blue-800/20 backdrop-blur rounded-xl border border-blue-500/30 flex flex-col h-full">
            <h2 class="text-xl font-bold p-4 text-center text-blue-300 border-b border-white/10 shrink-0">👤 Mi Equipo</h2>
            
            <div class="flex-1 flex flex-col p-3 min-h-0 gap-3">
              <!-- TITULARES -->
              <div class="flex-[3] flex flex-col min-h-0">
                <div class="flex justify-between items-center mb-2 shrink-0">
                  <p class="text-sm font-bold text-blue-200 uppercase">Titulares</p>
                  <span class="text-sm font-bold bg-blue-600/60 px-3 py-1 rounded">{{ myStarters.length }}/11</span>
                </div>
                <div class="space-y-2 overflow-y-auto pr-2 custom-scrollbar flex-1">
                  <div 
                    v-for="player in myStarters" 
                    :key="player.id" 
                    @click="swapMode ? completeSwap(player) : openReorganizeModal(player)"
                    :class="[
                      'bg-black/40 p-3 rounded-lg border flex items-center gap-3 transition cursor-pointer',
                      swapMode 
                        ? 'border-yellow-400 hover:border-yellow-300 hover:bg-yellow-900/20' 
                        : 'border-blue-500/20 hover:border-blue-400/60 hover:bg-blue-900/20'
                    ]"
                  >
                    <img 
                      :src="player.player.imageUrl || 'https://via.placeholder.com/48'" 
                      class="w-12 h-12 rounded-full object-cover bg-gray-700 shrink-0 ring-2 ring-blue-500/30" 
                    />
                    <div class="min-w-0 flex-1">
                      <p class="font-bold text-sm truncate text-white leading-tight">{{ player.player.name }}</p>
                      <p class="text-xs text-blue-300 font-semibold mt-0.5">{{ getPositionName(player.position) }}</p>
                    </div>
                    <span v-if="swapMode" class="text-yellow-400 text-lg">⇄</span>
                  </div>
                  <div v-if="myStarters.length === 0" class="text-center text-gray-500 text-sm py-8">Sin titulares aún</div>
                </div>
              </div>

              <div class="border-t border-white/20 shrink-0"></div>

              <!-- SUPLENTES -->
              <div class="flex-[1] flex flex-col min-h-0">
                <div class="flex justify-between items-center mb-2 shrink-0">
                  <p class="text-sm font-bold text-yellow-200 uppercase">Suplentes</p>
                  <span class="text-sm font-bold bg-yellow-600/60 px-3 py-1 rounded">{{ myBench.length }}/2</span>
                </div>
                <div class="space-y-2 overflow-y-auto pr-2 custom-scrollbar flex-1">
                  <div 
                    v-for="player in myBench" 
                    :key="player.id" 
                    @click="swapMode ? completeSwap(player) : openReorganizeModal(player)"
                    :class="[
                      'bg-black/30 p-3 rounded-lg border flex items-center gap-3 transition cursor-pointer',
                      swapMode 
                        ? 'border-yellow-400 hover:border-yellow-300 hover:bg-yellow-900/20' 
                        : 'border-yellow-500/20 hover:border-yellow-400/60 hover:bg-yellow-900/20'
                    ]"
                  >
                    <img 
                      :src="player.player.imageUrl || 'https://via.placeholder.com/48'" 
                      class="w-12 h-12 rounded-full object-cover bg-gray-700 shrink-0 ring-2 ring-yellow-500/30 opacity-70" 
                    />
                    <div class="min-w-0 flex-1">
                      <p class="font-bold text-sm truncate text-white leading-tight">{{ player.player.name }}</p>
                      <p class="text-xs text-yellow-300 font-semibold mt-0.5">🪑 Banquillo</p>
                    </div>
                    <span v-if="swapMode" class="text-yellow-400 text-lg">⇄</span>
                  </div>
                  <div v-if="myBench.length === 0" class="text-center text-gray-500 text-sm py-4">Sin suplentes aún</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- TARJETAS DE LA RONDA (Centro) -->
        <div class="col-span-6 flex flex-col min-h-0">
          <div class="bg-gradient-to-br from-green-900/40 to-green-800/20 backdrop-blur rounded-xl border border-green-500/30 flex flex-col h-full p-4">
            <h2 class="text-xl font-bold mb-4 text-center text-green-300 shrink-0">🎴 Jugadores Disponibles</h2>
            <div class="grid grid-cols-3 gap-3 overflow-y-auto custom-scrollbar pr-2 flex-1 content-start">
              <div
                v-for="player in currentRoundPlayers"
                :key="player.id"
                @click="selectPlayer(player.id)"
                :class="[
                  'bg-gradient-to-br from-white/10 to-white/5 backdrop-blur rounded-xl p-3 cursor-pointer transition-all duration-200 border-2 hover:scale-[1.02]',
                  selectedPlayerId === player.id ? 'border-green-400 shadow-green-500/50 shadow-lg' : 'border-white/10 hover:border-green-500/50',
                  !isMyTurn && 'opacity-50 cursor-not-allowed'
                ]"
              >
                <div class="aspect-square mb-2">
                  <img :src="player.imageUrl || 'https://via.placeholder.com/100'" class="w-full h-full rounded-lg object-cover bg-gray-700 shadow-md" />
                </div>
                <p class="text-sm font-bold text-center leading-tight mb-1 truncate">{{ player.name }}</p>
                <p class="text-xs text-green-300 text-center font-semibold mb-1">
                  {{ getPositionCategoryLabel(player.primaryPositions) }}
                </p>
                <p class="text-[10px] text-gray-400 text-center truncate">{{ player.nationality }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- EQUIPO RIVAL (Derecha) -->
        <div class="col-span-3 flex flex-col min-h-0">
          <div class="bg-gradient-to-br from-red-900/40 to-red-800/20 backdrop-blur rounded-xl border border-red-500/30 flex flex-col h-full">
            <h2 class="text-xl font-bold p-4 text-center text-red-300 border-b border-white/10 shrink-0">🎮 Equipo Rival</h2>
            
            <div class="flex-1 flex flex-col p-3 min-h-0 gap-3">
              <!-- TITULARES RIVAL -->
              <div class="flex-[3] flex flex-col min-h-0">
                <div class="flex justify-between items-center mb-2 shrink-0">
                  <p class="text-sm font-bold text-red-200 uppercase">Titulares</p>
                  <span class="text-sm font-bold bg-red-600/60 px-3 py-1 rounded">{{ opponentStarters.length }}/11</span>
                </div>
                <div class="space-y-2 overflow-y-auto pr-2 custom-scrollbar flex-1">
                  <div 
                    v-for="player in opponentStarters" 
                    :key="player.id" 
                    class="bg-black/40 p-3 rounded-lg border border-red-500/20 flex items-center gap-3"
                  >
                    <img 
                      :src="player.player.imageUrl || 'https://via.placeholder.com/48'" 
                      class="w-12 h-12 rounded-full object-cover bg-gray-700 shrink-0 ring-2 ring-red-500/30" 
                    />
                    <div class="min-w-0 flex-1">
                      <p class="font-bold text-sm truncate text-white leading-tight">{{ player.player.name }}</p>
                      <p class="text-xs text-red-300 font-semibold mt-0.5">{{ getPositionName(player.position) }}</p>
                    </div>
                  </div>
                  <div v-if="opponentStarters.length === 0" class="text-center text-gray-500 text-sm py-8">Sin titulares aún</div>
                </div>
              </div>

              <div class="border-t border-white/20 shrink-0"></div>

              <!-- SUPLENTES RIVAL -->
              <div class="flex-[1] flex flex-col min-h-0">
                <div class="flex justify-between items-center mb-2 shrink-0">
                  <p class="text-sm font-bold text-yellow-200 uppercase">Suplentes</p>
                  <span class="text-sm font-bold bg-yellow-600/60 px-3 py-1 rounded">{{ opponentBench.length }}/2</span>
                </div>
                <div class="space-y-2 overflow-y-auto pr-2 custom-scrollbar flex-1">
                  <div 
                    v-for="player in opponentBench" 
                    :key="player.id" 
                    class="bg-black/30 p-3 rounded-lg border border-yellow-500/20 flex items-center gap-3"
                  >
                    <img 
                      :src="player.player.imageUrl || 'https://via.placeholder.com/48'" 
                      class="w-12 h-12 rounded-full object-cover bg-gray-700 shrink-0 ring-2 ring-yellow-500/30 opacity-70" 
                    />
                    <div class="min-w-0 flex-1">
                      <p class="font-bold text-sm truncate text-white leading-tight">{{ player.player.name }}</p>
                      <p class="text-xs text-yellow-300 font-semibold mt-0.5">🪑 Banquillo</p>
                    </div>
                  </div>
                  <div v-if="opponentBench.length === 0" class="text-center text-gray-500 text-sm py-4">Sin suplentes aún</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal de Selección -->
    <div v-if="showPlayerModal && selectedPlayer" class="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div class="bg-gradient-to-br from-green-900 to-green-800 border-2 border-green-500/50 rounded-2xl p-6 max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto custom-scrollbar">
        <div class="flex items-center gap-4 mb-5 pb-4 border-b border-green-500/30">
          <img :src="selectedPlayer.imageUrl || 'https://via.placeholder.com/80'" class="w-20 h-20 rounded-full object-cover bg-gray-700 border-2 border-green-400" />
          <div class="flex-1 min-w-0">
            <h3 class="text-2xl font-bold truncate">{{ selectedPlayer.name }}</h3>
            <p class="text-green-300 text-sm">{{ selectedPlayer.nationality }}</p>
            <p class="text-green-400 text-xs truncate">{{ selectedPlayer.club }}</p>
          </div>
        </div>

        <div class="mb-5">
          <p class="text-sm text-gray-300 mb-2">Posición natural:</p>
          <p class="text-base font-bold text-white bg-black/40 p-3 rounded-lg text-center border border-green-500/50 leading-relaxed">
            {{ getPositionsSpanishOnly(selectedPlayer.primaryPositions) }}
          </p>
        </div>

        <div class="mb-4 bg-black/30 rounded-lg p-3 border border-white/10">
          <p class="text-xs text-gray-400 uppercase mb-2 font-semibold">Formación {{ currentFormation }} — Slots disponibles</p>
          <div class="grid grid-cols-4 gap-2 text-center">
            <div class="bg-black/40 rounded p-2">
              <p class="text-[10px] text-gray-400">GK</p>
              <p class="text-sm font-bold" :class="availableSlots.GK > 0 ? 'text-green-400' : 'text-red-400'">
                {{ usedSlots.GK }}/{{ FORMATIONS[currentFormation]?.GK || 1 }}
              </p>
            </div>
            <div class="bg-black/40 rounded p-2">
              <p class="text-[10px] text-gray-400">DEF</p>
              <p class="text-sm font-bold" :class="availableSlots.DEF > 0 ? 'text-green-400' : 'text-red-400'">
                {{ usedSlots.DEF }}/{{ FORMATIONS[currentFormation]?.DEF || 4 }}
              </p>
            </div>
            <div class="bg-black/40 rounded p-2">
              <p class="text-[10px] text-gray-400">MID</p>
              <p class="text-sm font-bold" :class="availableSlots.MID > 0 ? 'text-green-400' : 'text-red-400'">
                {{ usedSlots.MID }}/{{ FORMATIONS[currentFormation]?.MID || 3 }}
              </p>
            </div>
            <div class="bg-black/40 rounded p-2">
              <p class="text-[10px] text-gray-400">FWD</p>
              <p class="text-sm font-bold" :class="availableSlots.FWD > 0 ? 'text-green-400' : 'text-red-400'">
                {{ usedSlots.FWD }}/{{ FORMATIONS[currentFormation]?.FWD || 3 }}
              </p>
            </div>
          </div>
          <p class="text-[10px] text-yellow-300 mt-2 text-center">
            🪑 Banquillo: {{ benchUsed }}/{{ BENCH_SLOTS }}
          </p>
        </div>

        <div class="mb-4">
          <p class="text-sm font-semibold text-yellow-300 mb-3">¿Dónde quieres colocarlo?</p>
          <div class="grid grid-cols-2 gap-2">
            <button 
              @click="confirmPick('GK')" 
              :disabled="isProcessing || availableSlots.GK <= 0"
              class="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed py-3 px-4 rounded-lg font-bold transition text-sm"
            >
              🥅 Portero ({{ availableSlots.GK }})
            </button>
            <button 
              @click="confirmPick('CB')" 
              :disabled="isProcessing || availableSlots.DEF <= 0"
              class="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed py-3 px-4 rounded-lg font-bold transition text-sm"
            >
              🛡️ Defensa ({{ availableSlots.DEF }})
            </button>
            <button 
              @click="confirmPick('CM')" 
              :disabled="isProcessing || availableSlots.MID <= 0"
              class="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed py-3 px-4 rounded-lg font-bold transition text-sm"
            >
              ⚽ Mediocampo ({{ availableSlots.MID }})
            </button>
            <button 
              @click="confirmPick('ST')" 
              :disabled="isProcessing || availableSlots.FWD <= 0"
              class="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed py-3 px-4 rounded-lg font-bold transition text-sm"
            >
              🎯 Delantero ({{ availableSlots.FWD }})
            </button>
          </div>

          <div class="border-t border-white/20 my-3"></div>

          <button 
            @click="confirmPick(null)" 
            :disabled="isProcessing || benchUsed >= BENCH_SLOTS"
            class="w-full bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed py-3 rounded-lg font-bold transition flex items-center justify-center gap-2 mb-2"
          >
            🪑 Mandar al Banquillo ({{ BENCH_SLOTS - benchUsed }} disponibles)
          </button>

          <button 
            @click="showPlayerModal = false; selectedPlayerId = null" 
            :disabled="isProcessing"
            class="w-full bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 py-2 rounded-lg text-sm transition"
          >
            Cancelar
          </button>
        </div>

        <div class="bg-blue-500/20 border border-blue-500/50 text-blue-200 px-3 py-2 rounded-lg text-xs text-center">
          💡 Los números entre paréntesis indican slots disponibles para esa posición.
        </div>
      </div>
    </div>

    <!-- Modal de Reorganización -->
    <div v-if="showReorganizeModal && reorganizeTarget" class="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div class="bg-gradient-to-br from-blue-900 to-blue-800 border-2 border-blue-500/50 rounded-2xl p-6 max-w-md w-full shadow-2xl">
        <div class="flex items-center gap-4 mb-4 pb-3 border-b border-blue-500/30">
          <img :src="reorganizeTarget.player.imageUrl || 'https://via.placeholder.com/60'" class="w-14 h-14 rounded-full object-cover bg-gray-700 border-2 border-blue-400" />
          <div class="flex-1 min-w-0">
            <h3 class="text-xl font-bold truncate">{{ reorganizeTarget.player.name }}</h3>
            <p class="text-blue-300 text-xs">
              {{ reorganizeTarget.isStarter ? `Titular: ${getPositionName(reorganizeTarget.position)}` : '🪑 En el banquillo' }}
            </p>
          </div>
        </div>

        <p class="text-sm font-semibold text-yellow-300 mb-3">¿Qué quieres hacer?</p>

        <div class="space-y-2">
          <template v-if="reorganizeTarget.isStarter">
            <button 
              v-for="cat in ['GK', 'DEF', 'MID', 'FWD']" 
              :key="cat"
              @click="reorganize('change_position', { 
                matchPlayerId: reorganizeTarget!.id, 
                newPosition: getCategoryRepresentative(cat) 
              })"
              :disabled="availableSlots[cat] <= 0 && positionToCategory(reorganizeTarget.position!) !== cat"
              class="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed py-2 px-4 rounded-lg font-bold transition text-sm flex justify-between"
            >
              <span>Cambiar a {{ getCategoryLabel(cat) }}</span>
              <span class="text-xs bg-blue-800 px-2 py-0.5 rounded">
                {{ usedSlots[cat] }}/{{ FORMATIONS[currentFormation]?.[cat] || 0 }}
              </span>
            </button>

            <div class="border-t border-white/20 my-2"></div>

            <button 
              @click="reorganize('to_bench', { matchPlayerId: reorganizeTarget!.id })"
              :disabled="myBench.length >= BENCH_SLOTS"
              class="w-full bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed py-2 rounded-lg font-bold transition text-sm"
            >
              🪑 Mover al banquillo ({{ BENCH_SLOTS - myBench.length }} espacios)
            </button>
          </template>

          <template v-else>
            <button 
              v-for="cat in ['GK', 'DEF', 'MID', 'FWD']" 
              :key="cat"
              @click="reorganize('to_starter', { 
                matchPlayerId: reorganizeTarget!.id, 
                newPosition: getCategoryRepresentative(cat) 
              })"
              :disabled="availableSlots[cat] <= 0 || myStarters.length >= 11"
              class="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed py-2 px-4 rounded-lg font-bold transition text-sm flex justify-between"
            >
              <span>Promover a {{ getCategoryLabel(cat) }}</span>
              <span class="text-xs bg-green-800 px-2 py-0.5 rounded">
                {{ availableSlots[cat] }} libres
              </span>
            </button>
          </template>

          <div class="border-t border-white/20 my-2"></div>

          <button 
            @click="startSwapMode()"
            class="w-full bg-purple-600 hover:bg-purple-700 py-2 rounded-lg font-bold transition text-sm"
          >
            ⇄ Intercambiar con otro jugador de mi equipo
          </button>

          <button 
            @click="closeReorganizeModal()"
            class="w-full bg-gray-700 hover:bg-gray-600 py-2 rounded-lg text-sm transition"
          >
            Cancelar
          </button>
        </div>

        <div class="mt-3 bg-blue-500/20 border border-blue-500/50 text-blue-200 px-3 py-2 rounded-lg text-xs text-center">
          💡 La reorganización no consume tu turno.
        </div>
      </div>
    </div>

    <!-- Banner de modo intercambio -->
    <div v-if="swapMode" class="fixed top-4 left-1/2 -translate-x-1/2 bg-yellow-600 text-white px-6 py-3 rounded-lg shadow-lg z-40 font-bold animate-pulse">
      ⇄ Modo intercambio: haz click en otro jugador de tu equipo para completar
      <button @click="closeReorganizeModal" class="ml-4 bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm">Cancelar</button>
    </div>
  </div>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.4);
}
</style>