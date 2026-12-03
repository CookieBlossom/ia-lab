import { useState } from 'react';
import { ArrowRight, Heart } from 'lucide-react';
import styles from './ProductCard.module.css';

interface Badge {
  type: 'new' | 'discount';
  value?: string | number;
}

interface ProductCardProps {
  id: number;
  name: string;
  type?: string;          // proceso/origen (ProductGrid)
  category?: string;      // categoría (Specials)
  price: number;
  originalPrice?: number; // precio tachado (Specials)
  badge?: Badge;          // etiqueta superpuesta (Specials)
  imageShape?: 'square' | 'circle';
  image?: string;
  onAddToCart: (id: number) => void;
}

export default function ProductCard({
  id,
  name,
  type,
  category,
  price,
  originalPrice,
  badge,
  imageShape = 'square',
  image,
  onAddToCart,
}: ProductCardProps) {
  const [isAdded, setIsAdded] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const handleAddToCart = () => {
    if (!isAdded) {
      onAddToCart(id);
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 2000);
    }
  };

  return (
    <article className={styles.card}>
      <div className={`${styles.imageWrapper} ${styles[imageShape]}`}>
        {badge && (
          <span
            className={`${styles.badge} ${badge.type === 'new' ? styles.new : ''}`}
            aria-label={badge.type === 'new' ? 'New product' : `${badge.value}% discount`}
          >
            {badge.type === 'new' ? 'New' : `-${badge.value}%`}
          </span>
        )}
        <div className={styles.imagePlaceholder}>
          {image ? (
            <img src={image} alt={name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          ) : (
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" aria-hidden="true">
              <rect x="20" y="20" width="40" height="40" rx="4" fill="#4E2617" opacity="0.8" />
              <rect x="25" y="15" width="30" height="8" rx="2" fill="#261E1B" />
            </svg>
          )}
        </div>
      </div>

      {category && <span className={styles.category}>{category}</span>}
      {type && <span className={styles.type}>{type}</span>}

      <h3 className={styles.name}>{name}</h3>

      {originalPrice ? (
        <div className={styles.priceRow}>
          <span className={styles.originalPrice}>${originalPrice.toFixed(2)}</span>
          <span className={styles.price}>${price.toFixed(2)}</span>
        </div>
      ) : (
        <span className={styles.price}>${price}</span>
      )}

      <div className={styles.actions}>
        <button
          className={`${styles.addToCart} ${isAdded ? styles.added : ''}`}
          onClick={handleAddToCart}
          aria-label={isAdded ? `Added ${name} to cart` : `Add ${name} to cart`}
        >
          {isAdded ? 'Added' : 'Add to cart'}
          {!isAdded && <ArrowRight size={14} />}
        </button>
        <button
          className={`${styles.heart} ${isFavorite ? styles.active : ''}`}
          onClick={() => setIsFavorite(!isFavorite)}
          aria-label={isFavorite ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
          aria-pressed={isFavorite}
        >
          <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>
    </article>
  );
}