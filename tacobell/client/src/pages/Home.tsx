import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { ProductCard } from '../components/ProductCard';
import { ChevronRight } from 'lucide-react';

export default function Home() {
  const [categories, setCategories] = useState<any[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catsRes, prodsRes] = await Promise.all([
          api.get('/categories'),
          api.get('/products?featured=true')
        ]);
        setCategories(catsRes.data);
        setFeaturedProducts(prodsRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="animate-pulse text-brand-purple font-display font-bold text-2xl">Cargando tacos... 🌮</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pb-20 md:pb-0">
      {/* Hero Banner */}
      <section className="bg-brand-purple text-white px-6 py-12 md:py-20 text-center md:text-left md:px-12 lg:px-24 relative overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 relative z-10">
          <div className="flex-1 space-y-4">
            <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl tracking-tight leading-tight">
              Bold Flavors. <br/>
              <span className="text-brand-orange">Epic Cravings.</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl max-w-md">
              Descubre los tacos, burritos y especialidades que te encantan, listos para pedir en un clic.
            </p>
            <button className="bg-brand-orange text-white font-bold py-3 px-8 rounded-pill hover:bg-orange-600 transition-all active:scale-95 shadow-lg mt-4">
              Pedir Ahora
            </button>
          </div>
          <div className="flex-1 w-full max-w-md">
            <img 
              src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=400&fit=crop" 
              alt="Tacos" 
              className="rounded-banner shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-4 md:px-8 py-8">
        <h2 className="font-display font-bold text-2xl text-text-primary mb-4">Categorías</h2>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          <div className="flex flex-col items-center gap-2 min-w-[80px] cursor-pointer group">
            <div className="w-16 h-16 rounded-full bg-support-peach flex items-center justify-center border-2 border-brand-orange group-hover:scale-105 transition-transform">
              <span className="text-2xl">🌮</span>
            </div>
            <span className="text-sm font-medium text-text-primary">Todos</span>
          </div>
          {categories.map((cat: any) => (
            <div key={cat.id} className="flex flex-col items-center gap-2 min-w-[80px] cursor-pointer group">
              <div className="w-16 h-16 rounded-full bg-surface shadow-soft flex items-center justify-center overflow-hidden border-2 border-transparent group-hover:border-brand-orange transition-all">
                <img src={cat.imageUrl} alt={cat.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-sm font-medium text-text-secondary group-hover:text-text-primary">{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Picks */}
      <section className="max-w-6xl mx-auto px-4 md:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-bold text-2xl text-text-primary">Los más populares</h2>
          <a href="/menu" className="text-brand-purple font-semibold text-sm flex items-center gap-1 hover:underline">
            Ver todo <ChevronRight className="w-4 h-4" />
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredProducts.map((product: any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Secondary Promo Banner */}
      <section className="max-w-6xl mx-auto px-4 md:px-8 py-8">
        <div className="bg-support-lavender rounded-banner p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="bg-brand-orange text-white text-xs font-bold px-2 py-1 rounded-pill mb-2 inline-block">OFERTA DEL DÍA</span>
            <h3 className="font-display font-bold text-2xl text-brand-purple mb-2">Combo Familiar BellGrande</h3>
            <p className="text-text-secondary mb-4">4 Tacos, 2 Burritos, Nachos y 4 Bebidas por un precio increíble.</p>
            <button className="bg-brand-purple text-white font-bold py-2 px-6 rounded-pill hover:bg-purple-900 transition-colors">
              Ver Combo
            </button>
          </div>
          <img 
            src="https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=400&h=300&fit=crop" 
            alt="Combo" 
            className="rounded-card shadow-soft w-full md:w-64"
          />
        </div>
      </section>
    </div>
  );
}