import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { CheckCircle, Package, MapPin, CreditCard } from 'lucide-react';

export default function OrderConfirmation() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setOrder({ id: orderId });
      } catch (error) {
        console.error('Error fetching order:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="animate-pulse text-brand-purple font-display font-bold text-2xl">
          Cargando...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pb-20 md:pb-0">
      <div className="max-w-2xl mx-auto px-4 md:px-8 py-12">
        <div className="bg-surface rounded-card shadow-soft p-8 text-center">
          {/* Icono de éxito */}
          <div className="w-20 h-20 bg-status-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-status-success" />
          </div>

          <h1 className="font-display font-bold text-3xl text-text-primary mb-2">
            ¡Pedido Confirmado!
          </h1>
          <p className="text-text-secondary mb-6">
            Tu pedido ha sido recibido y está siendo preparado
          </p>

          {/* Número de orden */}
          <div className="bg-cream rounded-lg p-4 mb-8">
            <p className="text-text-secondary text-sm mb-1">Número de pedido</p>
            <p className="font-display font-bold text-2xl text-brand-purple">
              #{orderId}
            </p>
          </div>

          {/* Información del pedido */}
          <div className="space-y-4 text-left mb-8">
            <div className="flex items-start gap-3">
              <Package className="w-5 h-5 text-brand-purple mt-0.5" />
              <div>
                <p className="font-medium text-text-primary">Estado del pedido</p>
                <p className="text-text-secondary text-sm">Pendiente de preparación</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brand-purple mt-0.5" />
              <div>
                <p className="font-medium text-text-primary">Entrega</p>
                <p className="text-text-secondary text-sm">Te enviaremos actualizaciones por email</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CreditCard className="w-5 h-5 text-brand-purple mt-0.5" />
              <div>
                <p className="font-medium text-text-primary">Pago</p>
                <p className="text-text-secondary text-sm">Al momento de la entrega</p>
              </div>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="space-y-3">
            <button
              onClick={() => navigate('/')}
              className="w-full bg-brand-orange text-white font-bold py-3 rounded-pill hover:bg-orange-600 transition-colors"
            >
              Volver al Inicio
            </button>
            <button
              onClick={() => navigate('/menu')}
              className="w-full bg-surface text-brand-purple font-bold py-3 rounded-pill border-2 border-brand-purple hover:bg-brand-purple hover:text-white transition-colors"
            >
              Hacer otro pedido
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}