import { useState } from 'react';
import ProductCard from './ProductCard';
import { specialCategories, specialProducts } from '../data/home';
import styles from './Specials.module.css';

interface SpecialsProps {
  onAddToCart: (id: number) => void;
}

export default function Specials({ onAddToCart }: SpecialsProps) {
  const [activeCategory, setActiveCategory] = useState('Accessories');

  const filteredProducts = specialProducts.filter(
    (product) => product.category === activeCategory
  );

  return (
    <section className={styles.section} id="specials" aria-labelledby="specials-title">
      <div className={styles.header}>
        <h2 id="specials-title" className={styles.title}>
          Weekend special products
        </h2>
        <p className={styles.subtitle}>
          Check out our daily special product that you can get with 20% OFF!
        </p>
      </div>

      <div className={styles.filters} role="group" aria-label="Filter special products">
        {specialCategories.map((category) => (
          <button
            key={category}
            className={styles.chip}
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {filteredProducts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--color-muted)' }}>
          <p>No products found in this category.</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              category={product.category}
              price={product.price}
              originalPrice={product.originalPrice}
              badge={
                product.isNew
                  ? { type: 'new' }
                  : { type: 'discount', value: product.discount }
              }
              imageShape="circle"
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}