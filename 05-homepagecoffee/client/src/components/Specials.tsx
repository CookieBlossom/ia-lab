import { useState } from 'react';
import { ArrowRight, Heart } from 'lucide-react';
import { specialCategories, specialProducts } from '../data/home';
import styles from './Specials.module.css';

interface SpecialsProps {
  onAddToCart: (id: number) => void;
}

export default function Specials({ onAddToCart }: SpecialsProps) {
  const [activeCategory, setActiveCategory] = useState('Accessories');

  return (
    <section className={styles.section} aria-labelledby="specials-title">
      <div className={styles.header}>
        <h2 id="specials-title" className={styles.title}>
          Weekend special products
        </h2>
        <p className={styles.subtitle}>
          Check out our daily special product that you can get with +%20 OFF!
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

      <div className={styles.grid}>
        {specialProducts.map((product) => (
          <article key={product.id} className={styles.card}>
            <div className={styles.imageWrapper}>
              {product.isNew ? (
                <span className={`${styles.badge} ${styles.badgeNew}`}>New</span>
              ) : (
                <span className={styles.badge}>-{product.discount}%</span>
              )}
              {/* Placeholder SVG para accesorios */}
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                <rect x="20" y="20" width="40" height="40" rx="8" fill="#4E2617" opacity="0.8" />
                <rect x="30" y="10" width="20" height="10" rx="2" fill="#261E1B" />
              </svg>
            </div>
            
            <span className={styles.productName}>Product name</span>
            <h3 className={styles.name}>{product.name}</h3>
            
            <div className={styles.priceRow}>
              <span className={styles.originalPrice}>${product.originalPrice}</span>
              <span className={styles.price}>${product.price}</span>
            </div>

            <div className={styles.actions}>
              <button
                className={styles.addToCart}
                onClick={() => onAddToCart(product.id)}
                aria-label={`Add ${product.name} to cart`}
              >
                Add to cart <ArrowRight size={14} />
              </button>
              <button className={styles.heart} aria-label={`Add ${product.name} to favorites`}>
                <Heart size={16} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}