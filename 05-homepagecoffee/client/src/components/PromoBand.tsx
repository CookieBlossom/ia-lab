import { ArrowRight } from 'lucide-react';
import styles from './PromoBand.module.css';

export default function PromoBand() {
  return (
    <section className={styles.promo} id="process" aria-labelledby="promo-title">
      <div className={styles.inner}>
        <div className={styles.content}>
          <h2 id="promo-title" className={styles.title}>
            Check out our best coffee beans
          </h2>
          <a href="#products" className="btn btn-primary">
            Explore our products
            <ArrowRight size={16} />
          </a>
        </div>
        <div className={styles.imageWrapper}>
          <img
            src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=500&h=500&fit=crop"
            alt="Sack of coffee beans"
            style={{ width: '100%', maxWidth: '400px', height: 'auto', borderRadius: 'var(--radius-card)' }}
          />
        </div>
      </div>
    </section>
  );
}