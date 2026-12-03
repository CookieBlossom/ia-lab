import { ArrowRight } from 'lucide-react';
import styles from './PromoBand.module.css';

export default function PromoBand() {
  return (
    <section className={styles.promo} aria-labelledby="promo-title">
      <div className={styles.inner}>
        <div className={styles.content}>
          <h2 id="promo-title" className={styles.title}>
            Check out our best coffee beans
          </h2>
          <button className="btn btn-primary">
            Explore our products
            <ArrowRight size={16} />
          </button>
        </div>
        <div className={styles.imageWrapper}>
          {/* SVG placeholder del saco de granos */}
          <svg
            width="240"
            height="240"
            viewBox="0 0 240 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Sack of coffee beans"
            role="img"
          >
            {/* Saco */}
            <path d="M70 160 C70 210 170 210 170 160 L155 90 C155 60 85 60 85 90 Z" fill="#FDF9F8" stroke="#D4C4B7" strokeWidth="2" />
            {/* Parte superior del saco */}
            <path d="M85 90 C85 50 155 50 155 90" fill="#FDF9F8" stroke="#D4C4B7" strokeWidth="2" />
            {/* Granos derramados */}
            <circle cx="95" cy="190" r="7" fill="#4E2617" />
            <circle cx="120" cy="205" r="6" fill="#4E2617" />
            <circle cx="145" cy="195" r="8" fill="#4E2617" />
            <circle cx="110" cy="180" r="5" fill="#4E2617" />
            <circle cx="130" cy="185" r="6" fill="#4E2617" />
            <circle cx="105" cy="200" r="5" fill="#4E2617" />
            <circle cx="135" cy="210" r="5" fill="#4E2617" />
          </svg>
        </div>
      </div>
    </section>
  );
}