import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { ProductCard } from '../components/ProductCard';
import { Search, Filter } from 'lucide-react';

export default function Menu() {
  const [categories, setCategories] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Cargar categorías al inicio
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('/categories');
        setCategories(res.data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

  // Cargar productos cuando cambian los filtros
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let url = '/products?';
        if (selectedCategory !== 'all') {
          url += `category=${selectedCategory}&`;
        }
        if (searchQuery.trim()) {
          url += `search=${encodeURIComponent(searchQuery)}&`;
        }
        
        const res = await api.get(url);
        setProducts(res.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    // Debounce para la búsqueda
    const timeoutId = setTimeout(() => {
      fetchProducts();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-cream pb-20 md:pb-0">
      {/* Header */}
      <div className="bg-surface border-b border-gray-100 sticky top-0 md:top-[73px] z-30">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-4">
          <h1 className="font-display font-bold text-2xl md:text-3xl text-text-primary mb-4">
            Nuestro Menú
          </h1>

          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Buscar tacos, burritos, bebidas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-cream rounded-pill border border-transparent focus:border-brand-orange focus:outline-none transition-colors"
            />
          </div>

          {/* Category Filters */}
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-pill font-medium text-sm whitespace-nowrap transition-all ${
                selectedCategory === 'all'
                  ? 'bg-brand-orange text-white shadow-md'
                  : 'bg-support-peach text-text-primary hover:bg-brand-orange/20'
              }`}
            >
              Todos
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-4 py-2 rounded-pill font-medium text-sm whitespace-nowrap transition-all ${
                  selectedCategory === cat.slug
                    ? 'bg-brand-orange text-white shadow-md'
                    : 'bg-support-peach text-text-primary hover:bg-brand-orange/20'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-surface rounded-card shadow-soft overflow-hidden animate-pulse">
                <div className="aspect-video bg-cream" />
                <div className="p-4 space-y-3">
                  <div className="h-5 bg-cream rounded" />
                  <div className="h-4 bg-cream rounded w-3/4" />
                  <div className="h-6 bg-cream rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Filter className="w-16 h-16 text-text-secondary mb-4" />
            <p className="text-text-secondary text-lg mb-2">No se encontraron productos</p>
            <p className="text-text-secondary text-sm">Intenta con otra búsqueda o categoría</p>
          </div>
        ) : (
          <>
            <p className="text-text-secondary mb-6">
              {products.length} {products.length === 1 ? 'producto encontrado' : 'productos encontrados'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}