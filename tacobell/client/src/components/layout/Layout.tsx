import { useState } from 'react';
import { Navbar } from './Navbar';
import { BottomNav } from './BottomNav';
import { CartDrawer } from '../cart/CartDrawer';

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cream">
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      <main>{children}</main>
      <BottomNav onCartClick={() => setIsCartOpen(true)} />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
};