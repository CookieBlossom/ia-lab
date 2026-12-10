import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { api } from '../services/api';
import { ShoppingBag, CreditCard, Banknote, MapPin, User as UserIcon, AlertCircle } from 'lucide-react';
import type { Coupon } from '../types';

export default function Checkout() {
  const navigate = useNavigate();
  const { items, getTotal, clearCart } = useCartStore();
  const { user, isAuthenticated } = useAuthStore();
  
  const [formData, setFormData] = useState({
    customerName: user?.name || '',
    customerEmail: user?.email || '',
    customerPhone: user?.phone || '',
    deliveryAddress: user?.address || '',
    paymentMethod: 'CASH' as 'CASH' | 'CARD_ON_DELIVERY',
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
  const [couponError, setCouponError] = useState('');
  const [validatingCoupon, setValidatingCoupon] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // Validar nombre
    if (!formData.customerName.trim()) {
      newErrors.customerName = 'El nombre es requerido';
    } else if (formData.customerName.trim().length < 2) {
      newErrors.customerName = 'El nombre debe tener al menos 2 caracteres';
    }
    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.customerEmail.trim()) {
      newErrors.customerEmail = 'El email es requerido';
    } else if (!emailRegex.test(formData.customerEmail)) {
      newErrors.customerEmail = 'Ingresa un email válido (ej: usuario@dominio.com)';
    }
    // Validar teléfono
    const phoneRegex = /^[+]?[\d\s-()]{7,20}$/;
    if (!formData.customerPhone.trim()) {
      newErrors.customerPhone = 'El teléfono es requerido';
    } else if (!phoneRegex.test(formData.customerPhone)) {
      newErrors.customerPhone = 'Ingresa un teléfono válido (ej: +52 555 123 4567)';
    }
    // Validar dirección
    if (!formData.deliveryAddress.trim()) {
      newErrors.deliveryAddress = 'La dirección es requerida';
    } else if (formData.deliveryAddress.trim().length < 3) {
      newErrors.deliveryAddress = 'Ingresa una dirección válida (mínimo 3 caracteres)';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    
    setValidatingCoupon(true);
    setCouponError('');
    
    try {
      const res = await api.post('/coupons/validate', {
        code: couponCode,
        orderTotal: getTotal(),
      });
      
      if (res.data.valid) {
        setAppliedCoupon(res.data.coupon as Coupon);
        setCouponError('');
      }
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'response' in err) {
        const axiosError = err as { response?: { data?: { error?: string } } };
        setCouponError(axiosError.response?.data?.error || 'Error al validar el cupón');
      } else {
        setCouponError('Error al validar el cupón');
      }
      setAppliedCoupon(null);
    } finally {
      setValidatingCoupon(false);
    }
  };

  const handleRemoveCoupon = () => {
    setCouponCode('');
    setAppliedCoupon(null);
    setCouponError('');
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setErrors({});

    // Validar formulario antes de enviar
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const orderData = {
        customerName: formData.customerName.trim(),
        customerEmail: formData.customerEmail.trim(),
        customerPhone: formData.customerPhone.trim(),
        deliveryAddress: formData.deliveryAddress.trim(),
        paymentMethod: formData.paymentMethod,
        couponCode: appliedCoupon?.code || undefined,
        items: items.map(item => ({
          productId: item.id,
          quantity: item.quantity,
          notes: item.notes || '',
        })),
      };
      console.log('Enviando pedido:', orderData); // Debug
      const res = await api.post('/orders', orderData);
      const orderId = res.data.order.id;
      clearCart();
      navigate(`/order-confirmation/${orderId}`);
    } catch (err: any) {
      console.error('Error completo:', err);
      console.error('Respuesta del servidor:', err.response?.data);
      
      // Mostrar errores específicos del backend
      if (err.response?.data?.error) {
        if (Array.isArray(err.response.data.error)) {
          // Errores de validación de Zod
          const backendErrors: Record<string, string> = {};
          err.response.data.error.forEach((e: any) => {
            if (e.path && e.path[0]) {
              backendErrors[e.path[0]] = e.message;
            }
          });
          setErrors(backendErrors);
        } else if (typeof err.response.data.error === 'string') {
          setError(err.response.data.error);
        }
      } else {
        setError('Error al crear el pedido. Por favor, intenta nuevamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    // Limpiar error del campo cuando el usuario empieza a escribir
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center p-4">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-text-secondary mx-auto mb-4" />
          <h2 className="font-display font-bold text-2xl text-text-primary mb-2">
            Tu carrito está vacío
          </h2>
          <p className="text-text-secondary mb-6">Agrega algunos productos antes de continuar</p>
          <button
            onClick={() => navigate('/menu')}
            className="bg-brand-orange text-white font-bold py-3 px-8 rounded-pill hover:bg-orange-600 transition-colors"
          >
            Ver Menú
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pb-20 md:pb-0">
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
        <h1 className="font-display font-bold text-3xl text-text-primary mb-8">
          Finalizar Pedido
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Formulario */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Datos del Cliente */}
            <div className="bg-surface rounded-card shadow-soft p-6">
              <h2 className="font-display font-bold text-xl text-text-primary mb-4 flex items-center gap-2">
                <UserIcon className="w-5 h-5 text-brand-purple" />
                Datos de Contacto
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1">
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    value={formData.customerName}
                    onChange={(e) => handleChange('customerName', e.target.value)}
                    placeholder="Ej: Juan Pérez"
                    className={`w-full px-4 py-2 bg-cream rounded-lg border transition-colors focus:outline-none ${
                      errors.customerName 
                        ? 'border-status-error focus:border-status-error' 
                        : 'border-transparent focus:border-brand-orange'
                    }`}
                  />
                  {errors.customerName && (
                    <p className="text-status-error text-sm mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.customerName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={formData.customerEmail}
                    onChange={(e) => handleChange('customerEmail', e.target.value)}
                    placeholder="Ej: usuario@dominio.com"
                    className={`w-full px-4 py-2 bg-cream rounded-lg border transition-colors focus:outline-none ${
                      errors.customerEmail 
                        ? 'border-status-error focus:border-status-error' 
                        : 'border-transparent focus:border-brand-orange'
                    }`}
                  />
                  {errors.customerEmail && (
                    <p className="text-status-error text-sm mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.customerEmail}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1">
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    value={formData.customerPhone}
                    onChange={(e) => handleChange('customerPhone', e.target.value)}
                    placeholder="Ej: +52 555 123 4567"
                    className={`w-full px-4 py-2 bg-cream rounded-lg border transition-colors focus:outline-none ${
                      errors.customerPhone 
                        ? 'border-status-error focus:border-status-error' 
                        : 'border-transparent focus:border-brand-orange'
                    }`}
                  />
                  {errors.customerPhone && (
                    <p className="text-status-error text-sm mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.customerPhone}
                    </p>
                  )}
                  <p className="text-text-secondary text-xs mt-1">
                    Te contactaremos aquí si hay algún problema con tu pedido
                  </p>
                </div>
              </div>
            </div>

            {/* Dirección de Entrega */}
            <div className="bg-surface rounded-card shadow-soft p-6">
              <h2 className="font-display font-bold text-xl text-text-primary mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-purple" />
                Dirección de Entrega
              </h2>
              <textarea
                value={formData.deliveryAddress}
                onChange={(e) => handleChange('deliveryAddress', e.target.value)}
                rows={3}
                placeholder="Calle, número exterior e interior, colonia, ciudad, código postal..."
                className={`w-full px-4 py-2 bg-cream rounded-lg border transition-colors focus:outline-none resize-none ${
                  errors.deliveryAddress 
                    ? 'border-status-error focus:border-status-error' 
                    : 'border-transparent focus:border-brand-orange'
                }`}
              />
              {errors.deliveryAddress && (
                <p className="text-status-error text-sm mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.deliveryAddress}
                </p>
              )}
            </div>

            {/* Método de Pago */}
            <div className="bg-surface rounded-card shadow-soft p-6">
              <h2 className="font-display font-bold text-xl text-text-primary mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-brand-purple" />
                Método de Pago
              </h2>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-3 bg-cream rounded-lg cursor-pointer hover:bg-support-peach transition-colors">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="CASH"
                    checked={formData.paymentMethod === 'CASH'}
                    onChange={(e) => handleChange('paymentMethod', e.target.value)}
                    className="w-4 h-4 text-brand-orange focus:ring-brand-orange"
                  />
                  <Banknote className="w-5 h-5 text-text-secondary" />
                  <div className="flex-1">
                    <span className="font-medium text-text-primary block">Efectivo al recibir</span>
                    <span className="text-text-secondary text-xs">Paga cuando recibas tu pedido</span>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-3 bg-cream rounded-lg cursor-pointer hover:bg-support-peach transition-colors">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="CARD_ON_DELIVERY"
                    checked={formData.paymentMethod === 'CARD_ON_DELIVERY'}
                    onChange={(e) => handleChange('paymentMethod', e.target.value)}
                    className="w-4 h-4 text-brand-orange focus:ring-brand-orange"
                  />
                  <CreditCard className="w-5 h-5 text-text-secondary" />
                  <div className="flex-1">
                    <span className="font-medium text-text-primary block">Tarjeta al recibir</span>
                    <span className="text-text-secondary text-xs">Paga con tarjeta cuando llegue tu pedido</span>
                  </div>
                </label>
              </div>
            </div>

            {/* Error general */}
            {error && (
              <div className="bg-status-error/10 border border-status-error text-status-error px-4 py-3 rounded-lg flex items-start gap-2">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Error al crear el pedido</p>
                  <p className="text-sm mt-1">{error}</p>
                </div>
              </div>
            )}
            {/* Cupón de descuento */}
            <div className="bg-surface rounded-card shadow-soft p-6">
              <h2 className="font-display font-bold text-xl text-text-primary mb-4">
                ¿Tienes un cupón?
              </h2>
              {appliedCoupon ? (
                <div className="bg-status-success/10 border border-status-success rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-status-success">
                        ✓ Cupón aplicado: {appliedCoupon.code}
                      </p>
                      <p className="text-text-secondary text-sm">
                        Descuento: {appliedCoupon.discountType === 'PERCENTAGE' 
                          ? `${appliedCoupon.discountValue}%` 
                          : `$${appliedCoupon.discountValue.toFixed(2)}`}
                      </p>
                    </div>
                    <button
                      onClick={handleRemoveCoupon}
                      className="text-status-error hover:underline text-sm"
                    >
                      Quitar
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="Ingresa tu código"
                    className="flex-1 px-4 py-2 bg-cream rounded-lg border border-transparent focus:border-brand-orange focus:outline-none"
                  />
                  <button
                    onClick={handleApplyCoupon}
                    disabled={validatingCoupon}
                    className="bg-brand-purple text-white font-bold px-6 py-2 rounded-pill hover:bg-purple-900 transition-colors disabled:opacity-50"
                  >
                    {validatingCoupon ? 'Validando...' : 'Aplicar'}
                  </button>
                </div>
              )}
              {couponError && (
                <p className="text-status-error text-sm mt-2">{couponError}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-orange text-white font-bold py-4 rounded-pill hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Procesando...
                </>
              ) : (
                `Confirmar Pedido ($${getTotal().toFixed(2)})`
              )}
            </button>
          </form>

          {/* Resumen del Pedido */}
          <div className="md:sticky md:top-24 h-fit">
            <div className="bg-surface rounded-card shadow-soft p-6">
              <h2 className="font-display font-bold text-xl text-text-primary mb-4">
                Resumen del Pedido
              </h2>
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-text-primary text-sm">{item.name}</p>
                      <p className="text-text-secondary text-xs">Cantidad: {item.quantity}</p>
                    </div>
                    <p className="font-bold text-text-primary">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-text-secondary">Subtotal</span>
                  <span className="font-bold text-text-primary">${getTotal().toFixed(2)}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex items-center justify-between mb-2 text-status-success">
                    <span>Descuento ({appliedCoupon.code})</span>
                    <span className="font-bold">-${appliedCoupon.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-text-secondary">Envío</span>
                  <span className="font-bold text-status-success">Gratis</span>
                </div>
                <div className="flex items-center justify-between text-lg mt-4 pt-4 border-t border-gray-100">
                  <span className="font-display font-bold text-text-primary">Total</span>
                  <span className="font-display font-bold text-brand-orange text-2xl">
                    ${(getTotal() - (appliedCoupon?.discount || 0)).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}