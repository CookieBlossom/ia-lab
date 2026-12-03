import { useState } from 'react';
import SiteHeader from './components/SiteHeader';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import ProductGrid from './components/ProductGrid';
import PromoBand from './components/PromoBand';
import Specials from './components/Specials';
import QualitySplit from './components/QualitySplit';
import Newsletter from './components/Newsletter';
import SiteFooter from './components/SiteFooter';

function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = (_id: number) => {
    setCartCount((c) => c + 1);
  };

  return (
    <div>
      <SiteHeader cartCount={cartCount} />
      <main id="main">
        <Hero onAddToCart={() => handleAddToCart(0)} />
        <Marquee />
        <ProductGrid onAddToCart={handleAddToCart} />
        <PromoBand />
        <Specials onAddToCart={handleAddToCart} />
        <QualitySplit />
        <Newsletter />
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;