import { ArrowRight } from 'lucide-react';
import { heroStats } from '../data/home';
import styles from './Hero.module.css';

interface HeroProps {
  onAddToCart: () => void;
}

export default function Hero({ onAddToCart }: HeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.heroInner}>
        <div className={styles.content}>
          <h1 id="hero-title" className={styles.title}>
            COFFEO
          </h1>
          <h2 className={styles.subtitle}>
            An online coffee store
          </h2>
          <p className={styles.description}>
            Straight to your doorstep. We don't roast our beans until we have your order.
            Every order is roasted and shipped the same day.
          </p>
          <div className={styles.actions}>
            <a href="#products" className="btn btn-primary">
              Explore our products
              <ArrowRight size={16} />
            </a>
            <a href="#" className="btn btn-secondary">
              Log in / Sign up
            </a>
          </div>
          <div className={styles.stats}>
            {heroStats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <span className={styles.statLabel}>{stat.label}</span>
                <span className={styles.statValue}>{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.imageWrapper}>
          <div className={styles.imagePlaceholder}>
            <img
              src="https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=600&fit=crop"
              alt="Coffee cup with splash"
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius-card)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}