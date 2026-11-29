import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../modules/lobby/views/HomeView.vue'
import LobbyView from '../modules/lobby/views/LobbyView.vue' // <--- Asegúrate de importar LobbyView
import DraftView from '../modules/draft/views/DraftView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/match/:code',
      name: 'match-lobby',
      component: LobbyView, // <--- AQUÍ: Usa LobbyView, no MatchLobbyView
      props: true,
    },
    {
      path: '/draft/:code',
      name: 'draft',
      component: DraftView,
      props: true,
      meta: { requiresMatch: true },
    },
  ],
})

export default router