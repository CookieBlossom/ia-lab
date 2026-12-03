import ProductCard from './ProductCard';
import { products } from '../data/home';
import styles from './ProductGrid.module.css';

interface ProductGridProps {
  onAddToCart: (id: number) => void;
}

export default function ProductGrid({ onAddToCart }: ProductGridProps) {
  return (
    <section className={styles.section} aria-labelledby="products-title">
      <div className={styles.header}>
        <h2 id="products-title" className={styles.title}>
          Explore the recent products
        </h2>
        <p className={styles.subtitle}>
          Our delectable drink options, including classic espresso choices, house specialities, fruit smoothies and frozen treats.
        </p>
      </div>
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            type={product.process}
            price={product.price}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}