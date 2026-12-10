import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, User, Heart } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { useState } from 'react';
import { NotificationBell } from '../notifications/NotificationBell';

export const Navbar = ({ onCartClick }: { onCartClick: () => void }) => {
  const location = useLocation();
  const itemCount = useCartStore((state) => state.getItemCount());
  const [searchQuery, setSearchQuery] = useState('');

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="hidden md:block bg-surface border-b border-gray-100 sticky top-0 z-40 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-purple rounded-full flex items-center justify-center">
            <span className="text-white font-display font-bold text-lg">TB</span>
          </div>
          <span className="font-display font-bold text-xl text-brand-purple">Taco Bell</span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          <Link 
            to="/" 
            className={`font-medium transition-colors ${
              isActive('/') ? 'text-brand-purple' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Inicio
          </Link>
          <Link 
            to="/menu" 
            className={`font-medium transition-colors ${
              isActive('/menu') ? 'text-brand-purple' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Menú
          </Link>
          <Link 
            to="/offers" 
            className={`font-medium transition-colors ${
              isActive('/offers') ? 'text-brand-purple' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Ofertas
          </Link>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Buscar tacos, burritos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-cream rounded-pill border border-transparent focus:border-brand-orange focus:outline-none transition-colors"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="p-2 text-text-secondary hover:text-brand-orange transition-colors">
            <Heart className="w-5 h-5" />
          </button>
          <Link to="/profile" className="p-2 text-text-secondary hover:text-brand-purple transition-colors">
            <User className="w-5 h-5" />
          </Link>
          <NotificationBell />
          <button 
            onClick={onCartClick}
            className="relative p-2 text-text-secondary hover:text-brand-orange transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-orange text-white text-xs font-bold rounded-full flex items-center justify-center animate-bounce">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};