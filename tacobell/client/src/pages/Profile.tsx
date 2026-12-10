import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { useCartStore } from '../store/useCartStore';
import { api } from '../services/api';
import { ProductCard } from '../components/ProductCard';
import { 
  User as UserIcon, 
  Package, 
  Heart, 
  LogOut, 
  Mail, 
  Phone, 
  MapPin,
  Calendar,
  ShoppingBag
} from 'lucide-react';
import type { Product, Order, OrderItem } from '../types';

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const addItem = useCartStore((state) => state.addItem);
  
  const [activeTab, setActiveTab] = useState<'favorites' | 'orders'>('favorites');
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [favRes, ordRes] = await Promise.all([
          api.get('/favorites'),
          api.get('/orders/my'),
        ]);
        setFavorites(favRes.data);
        setOrders(ordRes.data);
      } catch (error) {
        console.error('Error fetching profile data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-100 text-yellow-800';
      case 'PREPARING': return 'bg-blue-100 text-blue-800';
      case 'COMPLETED': return 'bg-green-100 text-green-800';
      case 'CANCELLED': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'PENDING': return 'Pendiente';
      case 'PREPARING': return 'Preparando';
      case 'COMPLETED': return 'Completado';
      case 'CANCELLED': return 'Cancelado';
      default: return status;
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-cream pb-20 md:pb-0">
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
        {/* Header del Perfil */}
        <div className="bg-surface rounded-card shadow-soft p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-brand-purple rounded-full flex items-center justify-center">
                <span className="text-white font-display font-bold text-2xl">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <h1 className="font-display font-bold text-2xl text-text-primary">
                  {user.name}
                </h1>
                <p className="text-text-secondary text-sm flex items-center gap-1">
                  <Mail className="w-4 h-4" />
                  {user.email}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-status-error/10 text-status-error rounded-pill hover:bg-status-error/20 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Cerrar Sesión
            </button>
          </div>

          {/* Información adicional */}
          <div className="grid md:grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-100">
            {user.phone && (
              <div className="flex items-center gap-2 text-text-secondary">
                <Phone className="w-4 h-4" />
                <span className="text-sm">{user.phone}</span>
              </div>
            )}
            {user.address && (
              <div className="flex items-center gap-2 text-text-secondary">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{user.address}</span>
              </div>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('favorites')}
            className={`flex items-center gap-2 px-6 py-3 rounded-pill font-medium transition-all ${
              activeTab === 'favorites'
                ? 'bg-brand-purple text-white shadow-md'
                : 'bg-surface text-text-secondary hover:bg-support-lavender'
            }`}
          >
            <Heart className="w-4 h-4" />
            Favoritos ({favorites.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2 px-6 py-3 rounded-pill font-medium transition-all ${
              activeTab === 'orders'
                ? 'bg-brand-purple text-white shadow-md'
                : 'bg-surface text-text-secondary hover:bg-support-lavender'
            }`}
          >
            <Package className="w-4 h-4" />
            Mis Pedidos ({orders.length})
          </button>
        </div>

        {/* Contenido de Tabs */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-pulse text-brand-purple font-display font-bold text-xl">
              Cargando...
            </div>
          </div>
        ) : (
          <>
            {/* Tab de Favoritos */}
            {activeTab === 'favorites' && (
              <div>
                {favorites.length === 0 ? (
                  <div className="bg-surface rounded-card shadow-soft p-12 text-center">
                    <Heart className="w-16 h-16 text-text-secondary mx-auto mb-4" />
                    <h3 className="font-display font-bold text-xl text-text-primary mb-2">
                      No tienes favoritos aún
                    </h3>
                    <p className="text-text-secondary mb-6">
                      Guarda tus tacos y burritos favoritos para acceder rápidamente
                    </p>
                    <button
                      onClick={() => navigate('/menu')}
                      className="bg-brand-orange text-white font-bold py-3 px-8 rounded-pill hover:bg-orange-600 transition-colors"
                    >
                      Explorar Menú
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {favorites.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Tab de Pedidos */}
            {activeTab === 'orders' && (
              <div>
                {orders.length === 0 ? (
                  <div className="bg-surface rounded-card shadow-soft p-12 text-center">
                    <ShoppingBag className="w-16 h-16 text-text-secondary mx-auto mb-4" />
                    <h3 className="font-display font-bold text-xl text-text-primary mb-2">
                      No has realizado pedidos aún
                    </h3>
                    <p className="text-text-secondary mb-6">
                      ¡Haz tu primer pedido y descubre los mejores tacos de la ciudad!
                    </p>
                    <button
                      onClick={() => navigate('/menu')}
                      className="bg-brand-orange text-white font-bold py-3 px-8 rounded-pill hover:bg-orange-600 transition-colors"
                    >
                      Hacer un Pedido
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order: Order) => (
                      <div key={order.id} className="bg-surface rounded-card shadow-soft p-6">
                        {/* Header del pedido */}
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4 pb-4 border-b border-gray-100">
                          <div>
                            <p className="text-text-secondary text-sm">Pedido #{order.id}</p>
                            <p className="font-display font-bold text-lg text-text-primary">
                              ${order.total.toFixed(2)}
                            </p>
                          </div>
                          <div className="flex flex-col md:items-end gap-2">
                            <span className={`px-3 py-1 rounded-pill text-xs font-bold ${getStatusColor(order.status)}`}>
                              {getStatusText(order.status)}
                            </span>
                            <p className="text-text-secondary text-xs flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(order.createdAt).toLocaleDateString('es-MX', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </p>
                          </div>
                        </div>

                        {/* Items del pedido */}
                        <div className="space-y-2">
                          {order.items.map((item: OrderItem) => (
                            <div key={item.id} className="flex items-center gap-3">
                              <img
                                src={item.product.imageUrl}
                                alt={item.product.name}
                                className="w-12 h-12 rounded-lg object-cover"
                              />
                              <div className="flex-1">
                                <p className="font-medium text-text-primary text-sm">
                                  {item.product.name}
                                </p>
                                <p className="text-text-secondary text-xs">
                                  Cantidad: {item.quantity} × ${item.unitPrice.toFixed(2)}
                                </p>
                              </div>
                              <p className="font-bold text-text-primary">
                                ${(item.quantity * item.unitPrice).toFixed(2)}
                              </p>
                            </div>
                          ))}
                        </div>

                        {/* Información de entrega */}
                        <div className="mt-4 pt-4 border-t border-gray-100 grid md:grid-cols-2 gap-3 text-sm">
                          <div>
                            <p className="text-text-secondary text-xs mb-1">Dirección de entrega</p>
                            <p className="text-text-primary">{order.deliveryAddress}</p>
                          </div>
                          <div>
                            <p className="text-text-secondary text-xs mb-1">Método de pago</p>
                            <p className="text-text-primary">
                              {order.paymentMethod === 'CASH' ? 'Efectivo' : 'Tarjeta al recibir'}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}