// client/src/services/api.ts
import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

export interface CreateMatchPayload {
  hostId: string
  hostName: string // 👈 Agregado
  hostFormation: string
  restrictionNation: string | null
  restrictionLeague: string | null
  timePerTurn: number
}

export interface CreateMatchResponse {
  success: boolean
  data: {
    matchId: string
    code: string
    roundsGenerated: number
    hostStarts: boolean
  }
}

export async function createMatch(payload: CreateMatchPayload): Promise<CreateMatchResponse> {
  const response = await api.post<CreateMatchResponse>('/matches', payload)
  return response.data
}
export interface JoinMatchPayload {
  guestId: string
  guestName: string
}

export async function getMatchByCode(code: string) {
  const { data } = await api.get(`/matches/${code}`)
  return data
}

export async function joinMatch(code: string, payload: JoinMatchPayload) {
  const { data } = await api.post(`/matches/${code}/join`, payload)
  return data
}
export default api