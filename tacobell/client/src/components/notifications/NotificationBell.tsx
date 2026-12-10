import { useState } from 'react';
import { Bell, X, CheckCircle, Package } from 'lucide-react';
import { useNotifications } from '../../hooks/useNotifications';
import { useAuthStore } from '../../store/useAuthStore';

export const NotificationBell = () => {
  const { user } = useAuthStore();
  const isAdmin = user?.role === 'ADMIN';
  const { notifications, isConnected, removeNotification } = useNotifications(isAdmin);
  const [isOpen, setIsOpen] = useState(false);

  const unreadCount = notifications.length;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-text-secondary hover:text-brand-purple transition-colors"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-orange text-white text-xs font-bold rounded-full flex items-center justify-center animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-80 bg-surface rounded-card shadow-2xl z-50 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-display font-bold text-text-primary">Notificaciones</h3>
              <div className="flex items-center gap-2">
                {isConnected && (
                  <span className="w-2 h-2 bg-status-success rounded-full animate-pulse" />
                )}
              </div>
            </div>

            <div className="max-h-96 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-text-secondary">
                  <Bell className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No hay notificaciones</p>
                </div>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className="px-4 py-3 border-b border-gray-100 hover:bg-cream transition-colors relative"
                  >
                    <button
                      onClick={() => removeNotification(notification.id)}
                      className="absolute top-2 right-2 p-1 text-text-secondary hover:text-text-primary"
                    >
                      <X className="w-3 h-3" />
                    </button>
                    <div className="flex items-start gap-3">
                      {notification.type === 'order_created' || notification.type === 'new_order' ? (
                        <Package className="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle className="w-5 h-5 text-status-success flex-shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1 pr-6">
                        <p className="text-sm text-text-primary">{notification.message}</p>
                        <p className="text-xs text-text-secondary mt-1">
                          {new Date(notification.timestamp).toLocaleTimeString('es-MX', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};