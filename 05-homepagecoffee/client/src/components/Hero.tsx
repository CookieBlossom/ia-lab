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
            <button className="btn btn-primary" onClick={onAddToCart}>
              Explore our products
              <ArrowRight size={16} />
            </button>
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
            {/* SVG placeholder del vaso de café */}
            <svg
              width="300"
              height="300"
              viewBox="0 0 300 300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Coffee cup with splash"
              role="img"
            >
              {/* Taza */}
              <rect x="100" y="120" width="100" height="140" rx="8" fill="#4E2617" />
              {/* Tapa */}
              <rect x="95" y="110" width="110" height="20" rx="4" fill="#261E1B" />
              {/* Salpicaduras */}
              <circle cx="80" cy="100" r="15" fill="#4E2617" opacity="0.8" />
              <circle cx="220" cy="90" r="20" fill="#4E2617" opacity="0.6" />
              <circle cx="240" cy="130" r="12" fill="#4E2617" opacity="0.7" />
              <path d="M 60 120 Q 70 100 90 110" stroke="#4E2617" strokeWidth="8" fill="none" strokeLinecap="round" />
              {/* Logo en la taza */}
              <text x="150" y="200" textAnchor="middle" fill="#F4EBE6" fontSize="20" fontFamily="sans-serif" fontWeight="bold">
                Coffeo
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}