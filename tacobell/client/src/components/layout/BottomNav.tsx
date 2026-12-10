import { Link, useLocation } from 'react-router-dom';
import { Home, Menu, ShoppingBag, Tag, User } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';

export const BottomNav = ({ onCartClick }: { onCartClick: () => void }) => {
  const location = useLocation();
  const itemCount = useCartStore((state) => state.getItemCount());

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-100 z-40 shadow-lg">
      <div className="flex items-center justify-around py-3">
        <Link to="/" className={`flex flex-col items-center gap-1 ${isActive('/') ? 'text-brand-purple' : 'text-text-secondary'}`}>
          <Home className="w-5 h-5" />
          <span className="text-xs font-medium">Inicio</span>
        </Link>
        
        <Link to="/menu" className={`flex flex-col items-center gap-1 ${isActive('/menu') ? 'text-brand-purple' : 'text-text-secondary'}`}>
          <Menu className="w-5 h-5" />
          <span className="text-xs font-medium">Menú</span>
        </Link>
        
        <button 
          onClick={onCartClick}
          className="flex flex-col items-center gap-1 relative text-text-secondary"
        >
          <ShoppingBag className="w-5 h-5" />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-orange text-white text-xs font-bold rounded-full flex items-center justify-center">
              {itemCount}
            </span>
          )}
          <span className="text-xs font-medium">Carrito</span>
        </button>
        
        <Link to="/offers" className={`flex flex-col items-center gap-1 ${isActive('/offers') ? 'text-brand-purple' : 'text-text-secondary'}`}>
          <Tag className="w-5 h-5" />
          <span className="text-xs font-medium">Ofertas</span>
        </Link>
        
        <Link to="/profile" className={`flex flex-col items-center gap-1 ${isActive('/profile') ? 'text-brand-purple' : 'text-text-secondary'}`}>
          <User className="w-5 h-5" />
          <span className="text-xs font-medium">Perfil</span>
        </Link>
      </div>
    </nav>
  );
};