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
          <img
            src="https://images.unsplash.com/photo-1541167760496-1628856ab772?w=300&h=300&fit=crop"
            alt="Latte art in a cup"
            style={{ width: '100%', maxWidth: '200px', height: 'auto', borderRadius: 'var(--radius-circle)' }}
          />
        </div>

        {/* Contenido central */}
        <div className={styles.content}>
          <h2 id="newsletter-title" className={styles.title}>
            Join in and get 25% OFF!
          </h2>
          <p className={styles.subtitle}>
            Subscribe to our newsletter and get 25% OFF discount code.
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
          <img
            src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=200&h=200&fit=crop"
            alt=""
            aria-hidden="true"
            style={{ width: '100%', maxWidth: '180px', height: 'auto', opacity: 0.6 }}
          />
        </div>
      </div>
    </section>
  );
}