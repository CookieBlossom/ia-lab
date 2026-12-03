import { useState } from 'react';
import { Mail } from 'lucide-react';
import styles from './Newsletter.module.css';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const validateEmail = (value: string): boolean => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setStatus('error');
      setMessage('Please enter your email address.');
      return;
    }

    if (!validateEmail(email)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    // Simulación de éxito (no envía nada)
    setStatus('success');
    setMessage('Thanks! Check your inbox for the 25% OFF code.');
    setEmail('');
  };

  return (
    <section className={styles.section} aria-labelledby="newsletter-title">
      <div className={styles.inner}>
        {/* Imagen izquierda: latte art */}
        <div className={styles.imageLeft}>
          <svg
            width="180"
            height="180"
            viewBox="0 0 180 180"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Latte art in a cup"
            role="img"
          >
            {/* Plato */}
            <ellipse cx="90" cy="150" rx="75" ry="15" fill="#F4EBE6" />
            {/* Taza */}
            <path d="M40 80 C40 130 140 130 140 80 Z" fill="#FFFFFF" />
            {/* Café */}
            <ellipse cx="90" cy="80" rx="50" ry="12" fill="#8B6F47" />
            {/* Latte art (corazón) */}
            <path d="M90 75 C85 70 75 70 75 78 C75 85 90 95 90 95 C90 95 105 85 105 78 C105 70 95 70 90 75 Z" fill="#F4EBE6" opacity="0.9" />
            {/* Asa */}
            <path d="M140 90 C155 90 155 110 140 110" stroke="#FFFFFF" strokeWidth="6" fill="none" strokeLinecap="round" />
          </svg>
        </div>

        {/* Contenido central */}
        <div className={styles.content}>
          <h2 id="newsletter-title" className={styles.title}>
            Join in and get %25 OFF!
          </h2>
          <p className={styles.subtitle}>
            Subscribe to our newsletter and get %25 OFF discount code.
          </p>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.inputWrapper}>
              <Mail size={18} className={styles.inputIcon} aria-hidden="true" />
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                className={`${styles.input} ${status === 'error' ? styles.error : ''} ${status === 'success' ? styles.success : ''}`}
                placeholder="Email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                aria-invalid={status === 'error'}
                aria-describedby="newsletter-message"
              />
            </div>
            <button type="submit" className={styles.submitBtn}>
              Subscribe
            </button>
          </form>

          {message && (
            <p
              id="newsletter-message"
              className={`${styles.message} ${status === 'error' ? styles.error : styles.success}`}
              role="alert"
            >
              {message}
            </p>
          )}
        </div>

        {/* Imagen derecha: granos decorativos */}
        <div className={styles.imageRight}>
          <svg
            width="180"
            height="180"
            viewBox="0 0 180 180"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <ellipse cx="60" cy="60" rx="14" ry="9" fill="#4E2617" transform="rotate(-20 60 60)" />
            <ellipse cx="100" cy="50" rx="12" ry="8" fill="#4E2617" transform="rotate(30 100 50)" />
            <ellipse cx="130" cy="80" rx="14" ry="9" fill="#4E2617" transform="rotate(-10 130 80)" />
            <ellipse cx="80" cy="100" rx="13" ry="8" fill="#4E2617" transform="rotate(45 80 100)" />
            <ellipse cx="120" cy="120" rx="14" ry="9" fill="#4E2617" transform="rotate(-30 120 120)" />
            <ellipse cx="50" cy="130" rx="12" ry="8" fill="#4E2617" transform="rotate(15 50 130)" />
            <ellipse cx="140" cy="140" rx="13" ry="8" fill="#4E2617" transform="rotate(-25 140 140)" />
          </svg>
        </div>
      </div>
    </section>
  );
}