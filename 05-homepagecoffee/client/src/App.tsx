import { useState, useCallback } from 'react';
import SiteHeader from './components/SiteHeader';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import ProductGrid from './components/ProductGrid';
import PromoBand from './components/PromoBand';
import Specials from './components/Specials';
import QualitySplit from './components/QualitySplit';
import Newsletter from './components/Newsletter';
import SiteFooter from './components/SiteFooter';
import Toast from './components/Toast';
import type { CartItem } from './data/home';
import { products, specialProducts } from './data/home';

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setToastVisible(true);
  }, []);

  const handleAddToCart = (id: number) => {
    const allProducts = [...products, ...specialProducts];
    const product = allProducts.find((p) => p.id === id);
    if (!product) return;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { id, name: product.name, price: product.price, quantity: 1 }];
    });
  };

  return (
    <div>
      <SiteHeader cartItems={cartItems} onToast={showToast} />
      <main id="main">
        <Hero onAddToCart={function (): void {
          throw new Error('Function not implemented.');
        } } />
        <Marquee />
        <ProductGrid onAddToCart={handleAddToCart} />
        <PromoBand />
        <Specials onAddToCart={handleAddToCart} />
        <QualitySplit />
        <Newsletter />
      </main>
      <SiteFooter onToast={showToast} />
      <Toast
        message={toastMessage}
        visible={toastVisible}
        onClose={() => setToastVisible(false)}
      />
    </div>
  );
}

export default App;