import { ArrowRight, Users, Package, Award, Layers } from 'lucide-react';
import { qualityFeatures } from '../data/home';
import styles from './QualitySplit.module.css';

// Mapeo de iconos (usando lucide-react)
const iconMap: Record<string, React.ReactNode> = {
  users: <Users size={22} />,
  award: <Award size={22} />,
  coffee: <Package size={22} />,
  layers: <Layers size={22} />,
};

export default function QualitySplit() {
  return (
    <section className={styles.section} aria-labelledby="quality-title">
      <div className={styles.inner}>
        {/* Columna izquierda: imagen + testimonio */}
        <div className={styles.imageColumn}>
          <div className={styles.imageWrapper}>
            {/* SVG placeholder de granos de café */}
            <svg
              width="280"
              height="280"
              viewBox="0 0 280 280"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Coffee beans"
              role="img"
            >
              {/* Granos dispersos */}
              <ellipse cx="80" cy="100" rx="18" ry="12" fill="#4E2617" transform="rotate(-30 80 100)" />
              <ellipse cx="120" cy="80" rx="16" ry="10" fill="#4E2617" transform="rotate(20 120 80)" />
              <ellipse cx="160" cy="110" rx="18" ry="12" fill="#4E2617" transform="rotate(-15 160 110)" />
              <ellipse cx="100" cy="140" rx="17" ry="11" fill="#4E2617" transform="rotate(45 100 140)" />
              <ellipse cx="140" cy="150" rx="16" ry="10" fill="#4E2617" transform="rotate(-25 140 150)" />
              <ellipse cx="180" cy="140" rx="18" ry="12" fill="#4E2617" transform="rotate(30 180 140)" />
              <ellipse cx="90" cy="180" rx="17" ry="11" fill="#4E2617" transform="rotate(-40 90 180)" />
              <ellipse cx="130" cy="190" rx="16" ry="10" fill="#4E2617" transform="rotate(15 130 190)" />
              <ellipse cx="170" cy="180" rx="18" ry="12" fill="#4E2617" transform="rotate(-20 170 180)" />
              <ellipse cx="110" cy="220" rx="17" ry="11" fill="#4E2617" transform="rotate(35 110 220)" />
              <ellipse cx="150" cy="230" rx="16" ry="10" fill="#4E2617" transform="rotate(-10 150 230)" />
              <ellipse cx="190" cy="210" rx="18" ry="12" fill="#4E2617" transform="rotate(25 190 210)" />
              {/* Línea central del grano */}
              <path d="M 72 95 Q 80 100 88 105" stroke="#261E1B" strokeWidth="1.5" fill="none" />
              <path d="M 113 76 Q 120 80 127 84" stroke="#261E1B" strokeWidth="1.5" fill="none" />
              <path d="M 152 106 Q 160 110 168 114" stroke="#261E1B" strokeWidth="1.5" fill="none" />
            </svg>
          </div>

          {/* Testimonio flotante */}
          <div className={styles.testimonial}>
            <div className={styles.testimonialAvatar} aria-hidden="true">
              👤
            </div>
            <div className={styles.testimonialContent}>
              <span className={styles.testimonialName}>Brooklyn Simmons</span>
              <span className={styles.testimonialText}>
                Coffeo is one of the most successful company... customer relationship is very good.
              </span>
            </div>
          </div>
        </div>

        {/* Columna derecha: contenido */}
        <div className={styles.contentColumn}>
          <h2 id="quality-title" className={styles.title}>
            We care about the quality of our products
          </h2>
          <p className={styles.description}>
            Drinking coffee is one of the most global things you do each day. Here I can spend a long and comfortable time with this workspace facilities.
          </p>

          <div className={styles.featuresGrid}>
            {qualityFeatures.map((feature) => (
              <div key={feature.title} className={styles.feature}>
                <div className={styles.featureIcon} aria-hidden="true">
                  {iconMap[feature.icon]}
                </div>
                <div className={styles.featureContent}>
                  <h3 className={styles.featureTitle}>{feature.title}</h3>
                  <p className={styles.featureDescription}>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div>
            <button className="btn btn-primary">
              Explore our products
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}