import { useEffect, useState, useCallback } from 'react';
import { api } from '../services/api';
import { ProductFormModal } from '../components/admin/ProductFormModal';
import { 
  Package, 
  Plus, 
  Edit, 
  Trash2, 
  ToggleLeft, 
  ToggleRight,
  AlertCircle,
  CheckCircle,
  Tag
} from 'lucide-react';

// Interfaces tipadas (reemplazan los `any`)
interface Category {
  id: number;
  name: string;
  slug: string;
  imageUrl: string;
  sortOrder: number;
}

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  badge?: string | null;
  rating: number;
  isAvailable: boolean;
  isFeatured: boolean;
  categoryId: number;
  category?: Category;
}

interface OrderItem {
  id: number;
  quantity: number;
  unitPrice: number;
  product: Product;
}

interface Order {
  id: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress: string;
  paymentMethod: string;
  status: string;
  total: number;
  createdAt: string;
  items: OrderItem[];
}

interface Coupon {
  id: number;
  code: string;
  discountType: 'PERCENTAGE' | 'FIXED';
  discountValue: number;
  minOrderAmount: number;
  maxUses: number;
  usedCount: number;
  expiresAt: string | null;
  isActive: boolean;
  createdAt: string;
}

type ActiveTab = 'products' | 'orders' | 'coupons';

export default function Admin() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // ✅ SOLUCIÓN 1: fetchData se declara ANTES del useEffect usando useCallback
  const fetchData = useCallback(async () => {
    try {
      const [prodRes, ordRes, catRes, coupRes] = await Promise.all([
        api.get('/products'),
        api.get('/admin/orders'),
        api.get('/categories'),
        api.get('/coupons'),
      ]);
      setProducts(prodRes.data);
      setOrders(ordRes.data);
      setCategories(catRes.data);
      setCoupons(coupRes.data);
    } catch (_err) {
      // ✅ SOLUCIÓN 3: Renombrar a _err para indicar que se ignora intencionalmente
      showToast('Error al cargar datos', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleToggleAvailability = async (productId: number) => {
    try {
      await api.patch(`/admin/products/${productId}/toggle-availability`);
      fetchData();
      showToast('Disponibilidad actualizada', 'success');
    } catch (_err) {
      showToast('Error al actualizar disponibilidad', 'error');
    }
  };

  const handleDeleteProduct = async (productId: number) => {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return;
    
    try {
      await api.delete(`/admin/products/${productId}`);
      fetchData();
      showToast('Producto eliminado', 'success');
    } catch (_err) {
      showToast('Error al eliminar producto', 'error');
    }
  };

  const handleUpdateOrderStatus = async (orderId: number, status: string) => {
    try {
      await api.patch(`/admin/orders/${orderId}/status`, { status });
      fetchData();
      showToast('Estado del pedido actualizado', 'success');
    } catch (_err) {
      showToast('Error al actualizar estado', 'error'); 
    }
  };

  const handleToggleCoupon = async (couponId: number) => {
    try {
      await api.patch(`/coupons/${couponId}/toggle`);
      fetchData();
      showToast('Estado actualizado', 'success');
    } catch (_err) {
      showToast('Error al actualizar', 'error');
    }
  };

  const handleDeleteCoupon = async (couponId: number) => {
    if (!confirm('¿Eliminar este cupón?')) return;
    try {
      await api.delete(`/coupons/${couponId}`);
      fetchData();
      showToast('Cupón eliminado', 'success');
    } catch (_err) {
      showToast('Error al eliminar', 'error');
    }
  };

  // ✅ SOLUCIÓN 5: Función getStatusText ahora se usa en el JSX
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

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="animate-pulse text-brand-purple font-display font-bold text-2xl">
          Cargando panel...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pb-20 md:pb-0">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-slide-in ${
          toast.type === 'success' ? 'bg-status-success text-white' : 'bg-status-error text-white'
        }`}>
          {toast.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          {toast.message}
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
        <h1 className="font-display font-bold text-3xl text-text-primary mb-6">
          Panel de Administración
        </h1>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          <button
            onClick={() => setActiveTab('products')}
            className={`flex items-center gap-2 px-6 py-3 rounded-pill font-medium transition-all ${
              activeTab === 'products'
                ? 'bg-brand-purple text-white shadow-md'
                : 'bg-surface text-text-secondary hover:bg-support-lavender'
            }`}
          >
            <Package className="w-4 h-4" />
            Productos ({products.length})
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
            Pedidos ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('coupons')}
            className={`flex items-center gap-2 px-6 py-3 rounded-pill font-medium transition-all ${
              activeTab === 'coupons'
                ? 'bg-brand-purple text-white shadow-md'
                : 'bg-surface text-text-secondary hover:bg-support-lavender'
            }`}
          >
            <Tag className="w-4 h-4" />
            Cupones ({coupons.length})
          </button>
        </div>

        {/* Tab de Productos */}
        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-display font-bold text-xl text-text-primary">
                Gestión de Productos
              </h2>
              <button
                onClick={() => {
                  setEditingProduct(null);
                  setShowProductForm(true);
                }}
                className="flex items-center gap-2 bg-brand-orange text-white font-bold py-2 px-4 rounded-pill hover:bg-orange-600 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Nuevo Producto
              </button>
            </div>

            <div className="bg-surface rounded-card shadow-soft overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead className="bg-cream border-b border-gray-100">
                  <tr>
                    <th className="text-left p-4 text-sm font-semibold text-text-secondary">Producto</th>
                    <th className="text-left p-4 text-sm font-semibold text-text-secondary">Categoría</th>
                    <th className="text-left p-4 text-sm font-semibold text-text-secondary">Precio</th>
                    <th className="text-left p-4 text-sm font-semibold text-text-secondary">Estado</th>
                    <th className="text-right p-4 text-sm font-semibold text-text-secondary">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b border-gray-100 hover:bg-cream/50">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div>
                            <p className="font-medium text-text-primary">{product.name}</p>
                            <p className="text-xs text-text-secondary line-clamp-1">{product.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-text-secondary">{product.category?.name}</td>
                      <td className="p-4 font-bold text-text-primary">${product.price.toFixed(2)}</td>
                      <td className="p-4">
                        <button
                          onClick={() => handleToggleAvailability(product.id)}
                          className="flex items-center gap-2"
                        >
                          {product.isAvailable ? (
                            <>
                              <ToggleRight className="w-6 h-6 text-status-success" />
                              <span className="text-sm text-status-success">Disponible</span>
                            </>
                          ) : (
                            <>
                              <ToggleLeft className="w-6 h-6 text-status-soldout" />
                              <span className="text-sm text-status-soldout">Agotado</span>
                            </>
                          )}
                        </button>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => {
                              setEditingProduct(product);
                              setShowProductForm(true);
                            }}
                            className="p-2 text-brand-purple hover:bg-support-lavender rounded-lg transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="p-2 text-status-error hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab de Pedidos */}
        {activeTab === 'orders' && (
          <div>
            <h2 className="font-display font-bold text-xl text-text-primary mb-4">
              Gestión de Pedidos
            </h2>

            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="bg-surface rounded-card shadow-soft p-12 text-center">
                  <Package className="w-16 h-16 text-text-secondary mx-auto mb-4" />
                  <p className="text-text-secondary">No hay pedidos aún</p>
                </div>
              ) : (
                orders.map((order) => (
                  <div key={order.id} className="bg-surface rounded-card shadow-soft p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4 pb-4 border-b border-gray-100">
                      <div>
                        <p className="text-text-secondary text-sm">Pedido #{order.id}</p>
                        <p className="font-display font-bold text-lg text-text-primary">
                          ${order.total.toFixed(2)}
                        </p>
                        <p className="text-text-secondary text-sm">
                          {order.customerName} • {order.customerEmail}
                        </p>
                      </div>
                      <div className="flex flex-col md:items-end gap-2">
                        <select
                          value={order.status}
                          onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                          className={`px-3 py-1 rounded-pill text-xs font-bold border-0 cursor-pointer ${getStatusColor(order.status)}`}
                        >
                          <option value="PENDING">{getStatusText('PENDING')}</option>
                          <option value="PREPARING">{getStatusText('PREPARING')}</option>
                          <option value="COMPLETED">{getStatusText('COMPLETED')}</option>
                          <option value="CANCELLED">{getStatusText('CANCELLED')}</option>
                        </select>
                        <p className="text-text-secondary text-xs">
                          {new Date(order.createdAt).toLocaleDateString('es-MX')}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex items-center gap-3 text-sm">
                          <img
                            src={item.product.imageUrl}
                            alt={item.product.name}
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <p className="font-medium text-text-primary">{item.product.name}</p>
                            <p className="text-text-secondary text-xs">
                              {item.quantity} × ${item.unitPrice.toFixed(2)}
                            </p>
                          </div>
                          <p className="font-bold text-text-primary">
                            ${(item.quantity * item.unitPrice).toFixed(2)}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-100 text-sm text-text-secondary">
                      <p><strong>Dirección:</strong> {order.deliveryAddress}</p>
                      <p><strong>Pago:</strong> {order.paymentMethod === 'CASH' ? 'Efectivo' : 'Tarjeta'}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Tab de Cupones */}
        {activeTab === 'coupons' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-display font-bold text-xl text-text-primary">
                Gestión de Cupones
              </h2>
              <button
                onClick={() => {
                  // Aquí podrías abrir un modal de cupón en el futuro
                  showToast('Funcionalidad de crear cupón próximamente', 'success');
                }}
                className="flex items-center gap-2 bg-brand-orange text-white font-bold py-2 px-4 rounded-pill hover:bg-orange-600 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Nuevo Cupón
              </button>
            </div>

            <div className="bg-surface rounded-card shadow-soft overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead className="bg-cream border-b border-gray-100">
                  <tr>
                    <th className="text-left p-4 text-sm font-semibold text-text-secondary">Código</th>
                    <th className="text-left p-4 text-sm font-semibold text-text-secondary">Descuento</th>
                    <th className="text-left p-4 text-sm font-semibold text-text-secondary">Usos</th>
                    <th className="text-left p-4 text-sm font-semibold text-text-secondary">Expira</th>
                    <th className="text-left p-4 text-sm font-semibold text-text-secondary">Estado</th>
                    <th className="text-right p-4 text-sm font-semibold text-text-secondary">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {coupons.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-12 text-center text-text-secondary">
                        No hay cupones creados aún
                      </td>
                    </tr>
                  ) : (
                    coupons.map((coupon) => (
                      <tr key={coupon.id} className="border-b border-gray-100 hover:bg-cream/50">
                        <td className="p-4 font-bold text-brand-purple">{coupon.code}</td>
                        <td className="p-4 text-text-secondary">
                          {coupon.discountType === 'PERCENTAGE' 
                            ? `${coupon.discountValue}%` 
                            : `$${coupon.discountValue.toFixed(2)}`}
                        </td>
                        <td className="p-4 text-text-secondary">
                          {coupon.usedCount} / {coupon.maxUses === -1 ? '∞' : coupon.maxUses}
                        </td>
                        <td className="p-4 text-text-secondary">
                          {coupon.expiresAt 
                            ? new Date(coupon.expiresAt).toLocaleDateString('es-MX')
                            : 'Sin expiración'}
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() => handleToggleCoupon(coupon.id)}
                            className="flex items-center gap-2"
                          >
                            {coupon.isActive ? (
                              <>
                                <ToggleRight className="w-6 h-6 text-status-success" />
                                <span className="text-sm text-status-success">Activo</span>
                              </>
                            ) : (
                              <>
                                <ToggleLeft className="w-6 h-6 text-status-soldout" />
                                <span className="text-sm text-status-soldout">Inactivo</span>
                              </>
                            )}
                          </button>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => handleDeleteCoupon(coupon.id)}
                            className="p-2 text-status-error hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Product Form Modal */}
      <ProductFormModal
        isOpen={showProductForm}
        onClose={() => {
          setShowProductForm(false);
          setEditingProduct(null);
        }}
        onSuccess={fetchData}
        product={editingProduct}
        categories={categories}
      />
    </div>
  );
}