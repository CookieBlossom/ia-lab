import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { Link } from 'react-router-dom';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer = ({ isOpen, onClose }: CartDrawerProps) => {
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCartStore();

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div 
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-surface z-50 shadow-2xl transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="font-display font-bold text-2xl text-text-primary">Tu Carrito</h2>
            <button 
              onClick={onClose}
              className="p-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <ShoppingBag className="w-16 h-16 text-text-secondary mb-4" />
                <p className="text-text-secondary mb-2">Tu carrito está vacío</p>
                <p className="text-sm text-text-secondary mb-6">Agrega algunos tacos deliciosos</p>
                <button 
                  onClick={onClose}
                  className="bg-brand-orange text-white font-bold py-2 px-6 rounded-pill hover:bg-orange-600 transition-colors"
                >
                  Ver Menú
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 bg-cream rounded-card p-3">
                    <img 
                      src={item.imageUrl} 
                      alt={item.name}
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                    <div className="flex-1 flex flex-col">
                      <h3 className="font-display font-bold text-text-primary">{item.name}</h3>
                      <p className="text-text-secondary text-sm mb-2">${item.price.toFixed(2)}</p>
                      
                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 rounded-full bg-surface border border-gray-200 flex items-center justify-center hover:border-brand-orange transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-bold text-text-primary w-6 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 rounded-full bg-surface border border-gray-200 flex items-center justify-center hover:border-brand-orange transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="text-text-secondary hover:text-status-error transition-colors text-sm"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-gray-100 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Subtotal</span>
                <span className="font-display font-bold text-2xl text-text-primary">
                  ${getTotal().toFixed(2)}
                </span>
              </div>
              <Link 
                to="/checkout"
                onClick={onClose}
                className="block w-full bg-brand-orange text-white font-bold py-3 rounded-pill text-center hover:bg-orange-600 transition-colors active:scale-95"
              >
                Pedir Ahora
              </Link>
              <button 
                onClick={clearCart}
                className="w-full text-text-secondary hover:text-status-error transition-colors text-sm"
              >
                Vaciar carrito
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};