import { Heart, Plus } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { api } from '../services/api';
import { useState, useEffect } from 'react';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  badge?: string | null;
  isAvailable: boolean;
  isFavorite?: boolean;
}

export const ProductCard = ({ product }: { product: Product }) => {
  const addItem = useCartStore((state) => state.addItem);
  const { isAuthenticated } = useAuthStore();
  const [isFavorite, setIsFavorite] = useState(product.isFavorite || false);
  const [loadingFavorite, setLoadingFavorite] = useState(false);

  // Verificar si es favorito al montar el componente (si el usuario está autenticado)
  useEffect(() => {
    if (isAuthenticated && !product.isFavorite) {
      api.get(`/favorites/${product.id}/check`)
        .then((res) => setIsFavorite(res.data.isFavorite))
        .catch(() => {});
    }
  }, [isAuthenticated, product.id, product.isFavorite]);

  const toggleFavorite = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (!isAuthenticated) {
      // Si no está autenticado, mostrar mensaje (por ahora solo alert, después podemos usar un toast)
      alert('Inicia sesión para guardar favoritos');
      return;
    }

    setLoadingFavorite(true);
    try {
      if (isFavorite) {
        await api.delete(`/favorites/${product.id}`);
        setIsFavorite(false);
      } else {
        await api.post(`/favorites/${product.id}`);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    } finally {
      setLoadingFavorite(false);
    }
  };

  return (
    <div className="bg-surface rounded-card shadow-soft overflow-hidden flex flex-col relative group transition-shadow hover:shadow-lg">
      {/* Badge */}
      {product.badge && (
        <span className={`absolute top-3 left-3 px-2 py-1 rounded-pill text-xs font-bold text-white z-10 ${
          product.badge === 'BESTSELLER' ? 'bg-brand-purple' : 
          product.badge === 'POPULAR' ? 'bg-brand-orange' : 'bg-status-success'
        }`}>
          {product.badge}
        </span>
      )}

      {/* Favorite Button */}
      <button 
        onClick={toggleFavorite}
        disabled={loadingFavorite}
        className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors z-10 disabled:opacity-50"
      >
        <Heart 
          className={`w-4 h-4 transition-all ${
            isFavorite 
              ? 'text-brand-orange fill-brand-orange' 
              : 'text-text-secondary hover:text-brand-orange'
          }`}
        />
      </button>

      {/* Image */}
      <div className="aspect-video w-full overflow-hidden bg-cream">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-display font-bold text-text-primary text-lg mb-1">{product.name}</h3>
        <p className="text-text-secondary text-sm line-clamp-2 mb-3 flex-1">{product.description}</p>
        
        <div className="flex items-center justify-between mt-auto">
          <span className="font-display font-bold text-xl text-text-primary">
            ${product.price.toFixed(2)}
          </span>
          <button 
            onClick={() => product.isAvailable && addItem({
              id: product.id,
              name: product.name,
              price: product.price,
              imageUrl: product.imageUrl
            })}
            disabled={!product.isAvailable}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-90 ${
              product.isAvailable 
                ? 'bg-brand-orange text-white hover:bg-orange-600 shadow-md' 
                : 'bg-status-soldout text-white cursor-not-allowed'
            }`}
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};