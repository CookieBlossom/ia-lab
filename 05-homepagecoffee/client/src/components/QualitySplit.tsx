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
    <section className={styles.section} id="about" aria-labelledby="quality-title">
      <div className={styles.inner}>
        {/* Columna izquierda: imagen + testimonio */}
        <div className={styles.imageColumn}>
          <div className={styles.imageWrapper}>
            {/* SVG placeholder de granos de café */}
            <img
              src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&h=500&fit=crop"
              alt="Coffee beans close-up"
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius-card)' }}
            />
          </div>

          {/* Testimonio flotante */}
          <div className={styles.testimonial}>
            <div className={styles.testimonialAvatar} aria-hidden="true">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face"
                alt=""
                style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                aria-hidden="true"
              />
            </div>
            <div className={styles.testimonialContent}>
              <span className={styles.testimonialName}>Brooklyn Simmons</span>
              <span className={styles.testimonialText}>
                Coffeo has the best customer relationship I've ever experienced. Highly recommended.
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
            Drinking coffee is one of the most global rituals you do each day. We source our beans directly from farmers and roast them fresh for every order.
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
            <a href="#products" className="btn btn-primary">
              Explore our products
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}