import styles from './Marquee.module.css';

export default function Marquee() {
  const text = "Buy Coffeo coffee";
  const repeatCount = 10;

  return (
    <div className={styles.marquee} role="region" aria-label="Promotional banner">
      <div className={styles.track}>
        {/* Primera copia - visible para lectores de pantalla */}
        <div className={styles.content} aria-hidden="false">
          {Array.from({ length: repeatCount }).map((_, i) => (
            <span key={`first-${i}`} style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
              <span className={styles.text}>{text}</span>
              <span className={styles.dot} aria-hidden="true" />
            </span>
          ))}
        </div>
        {/* Segunda copia - duplicada para el bucle infinito */}
        <div className={styles.content} aria-hidden="true">
          {Array.from({ length: repeatCount }).map((_, i) => (
            <span key={`second-${i}`} style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
              <span className={styles.text}>{text}</span>
              <span className={styles.dot} aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}