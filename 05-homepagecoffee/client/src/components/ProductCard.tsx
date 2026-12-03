import { useState } from 'react';
import { ArrowRight, Heart } from 'lucide-react';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  id: number;
  name: string;
  type: string;
  price: number;
  image?: string;
  onAddToCart: (id: number) => void;
}

export default function ProductCard({
  id,
  name,
  type,
  price,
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
      <div className={styles.imageWrapper}>
        <div className={styles.imagePlaceholder}>
          {image ? (
            <img src={image} alt={name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          ) : (
            // Placeholder SVG del saco de café
            <svg
              width="120"
              height="120"
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect x="30" y="20" width="60" height="80" rx="4" fill="#4E2617" opacity="0.9" />
              <rect x="35" y="15" width="50" height="10" rx="2" fill="#261E1B" />
              <circle cx="60" cy="50" r="8" fill="#F4EBE6" opacity="0.3" />
              <text x="60" y="75" textAnchor="middle" fill="#F4EBE6" fontSize="10" fontFamily="sans-serif">
                {name.split(' ')[0]}
              </text>
            </svg>
          )}
        </div>
      </div>
      <span className={styles.type}>{type}</span>
      <h3 className={styles.name}>{name}</h3>
      <span className={styles.price}>${price}</span>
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