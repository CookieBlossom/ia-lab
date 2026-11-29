// client/src/composables/useSocket.ts
import { ref, onMounted, onUnmounted } from 'vue'
import { io, Socket } from 'socket.io-client'

const socket = ref<Socket | null>(null)
const isConnected = ref(false)

export function useSocket() {
  function connect() {
    if (socket.value?.connected) return

    socket.value = io('http://localhost:3000', {
      transports: ['websocket'],
      reconnection: true,
      reconnectionDelay: 1000,
    })

    socket.value.on('connect', () => {
      console.log('✅ Conectado al servidor Socket.IO')
      isConnected.value = true
    })

    socket.value.on('disconnect', () => {
      console.log('❌ Desconectado del servidor Socket.IO')
      isConnected.value = false
    })

    socket.value.on('connect_error', (error) => {
      console.error('Error de conexión Socket.IO:', error)
    })
  }

  function disconnect() {
    if (socket.value) {
      socket.value.disconnect()
      socket.value = null
      isConnected.value = false
    }
  }

  function emit(event: string, data: any) {
    if (socket.value) {
      socket.value.emit(event, data)
    }
  }

  function on(event: string, callback: (...args: any[]) => void) {
    if (socket.value) {
      socket.value.on(event, callback)
    }
  }

  function off(event: string, callback: (...args: any[]) => void) {
    if (socket.value) {
      socket.value.off(event, callback)
    }
  }

  return {
    isConnected,
    connect,
    disconnect,
    emit,
    on,
    off,
  }
}