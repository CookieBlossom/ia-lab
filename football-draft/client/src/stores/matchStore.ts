// client/src/stores/matchStore.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface MatchState {
  id: string
  code: string
  hostId: string
  guestId: string | null
  status: 'WAITING' | 'DRAFTING' | 'FINISHED' | 'CANCELLED'
  hostFormation: string
  guestFormation: string | null
  restrictionNation: string | null
  restrictionLeague: string | null
  timePerTurn: number
  currentRound: number
  turnOf: 'HOST' | 'GUEST'
}

export const useMatchStore = defineStore('match', () => {
  const currentMatch = ref<MatchState | null>(null)
  const myUserId = ref<string>('')
  const myRole = ref<'HOST' | 'GUEST'>('GUEST')

  function setMyUser(id: string, role: 'HOST' | 'GUEST') {
    myUserId.value = id
    myRole.value = role
  }

  function setMatch(match: MatchState) {
    currentMatch.value = match
  }

  function updateMatchState(data: any) {
    if (currentMatch.value) {
      currentMatch.value = {
        ...currentMatch.value,
        status: data.status,
        hostFormation: data.hostFormation,
        guestFormation: data.guestFormation,
        // Puedes agregar más campos si el servidor los envía
      }
    }
  }

  function clearMatch() {
    currentMatch.value = null
    myUserId.value = ''
    myRole.value = 'GUEST'
  }

  return {
    currentMatch,
    myUserId,
    myRole,
    setMyUser,
    setMatch,
    updateMatchState,
    clearMatch,
  }
})