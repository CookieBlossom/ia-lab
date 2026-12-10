import { useEffect, useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';

interface Notification {
  id: string;
  type: string;
  message: string;
  orderId?: number;
  status?: string;
  timestamp: number;
}

export const useNotifications = (isAdmin = false) => {
  const { isAuthenticated, user } = useAuthStore();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || !user) return;

    const endpoint = isAdmin 
      ? '/notifications/admin/subscribe' 
      : '/notifications/subscribe';

    const eventSource = new EventSource(
      `${import.meta.env.VITE_API_URL || 'http://localhost:4000/api'}${endpoint}`,
      { withCredentials: true }
    );

    // Agregar token de autenticación
    const token = localStorage.getItem('token');
    if (token) {
      // EventSource no soporta headers personalizados, así que usamos query params
      // O mejor, usamos fetch con ReadableStream (más complejo)
      // Por simplicidad, el backend puede validar el token de otra forma
    }

    eventSource.onopen = () => {
      setIsConnected(true);
      console.log('🔔 Conectado a notificaciones');
    };

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        
        if (data.type === 'heartbeat' || data.type === 'connected') {
          return; // Ignorar heartbeats y mensajes de conexión
        }

        const notification: Notification = {
          id: `${Date.now()}-${Math.random()}`,
          type: data.type,
          message: data.message,
          orderId: data.orderId,
          status: data.status,
          timestamp: Date.now(),
        };

        setNotifications((prev) => [notification, ...prev].slice(0, 10)); // Mantener solo las últimas 10
      } catch (error) {
        console.error('Error parsing notification:', error);
      }
    };

    eventSource.onerror = (error) => {
      console.error('SSE error:', error);
      setIsConnected(false);
      eventSource.close();
      
      // Reintentar conexión después de 5 segundos
      setTimeout(() => {
        window.location.reload(); // Simple retry
      }, 5000);
    };

    return () => {
      eventSource.close();
      setIsConnected(false);
    };
  }, [isAuthenticated, user, isAdmin]);

  const clearNotifications = () => {
    setNotifications([]);
  };

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return {
    notifications,
    isConnected,
    clearNotifications,
    removeNotification,
  };
};