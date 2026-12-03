import { useState } from 'react';
import { Search, User, ShoppingCart, Menu, X, ChevronDown } from 'lucide-react';
import { navItems } from '../data/home';
import styles from './SiteHeader.module.css';

interface SiteHeaderProps {
  cartCount: number;
}

export default function SiteHeader({ cartCount }: SiteHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className={styles.header}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className={styles.headerInner}>
        <a href="/" className={styles.logo} aria-label="Coffeo home">
          <span className={styles.logoMark} aria-hidden="true" />
          Coffeo
        </a>

        <nav className={styles.nav} aria-label="Main navigation">
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li key={item.label}>
                <a href={item.href} className={styles.navLink}>
                  {item.label}
                  {item.label === 'Product' && <ChevronDown aria-hidden="true" />}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <button className={styles.iconBtn} aria-label="Search">
            <Search size={18} />
          </button>
          <button className={styles.iconBtn} aria-label="Account">
            <User size={18} />
          </button>
          <button className={styles.iconBtn} aria-label={`Cart, ${cartCount} items`}>
            <ShoppingCart size={18} />
            {cartCount > 0 && (
              <span className={styles.cartCount} aria-hidden="true">
                {cartCount}
              </span>
            )}
          </button>
          <a href="#" className={styles.loginBtn}>
            Log in / Sign up
          </a>
          <button
            className={styles.menuToggle}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        className={`${styles.mobileMenu} ${isOpen ? styles.mobileMenuOpen : ''}`}
        role="region"
        aria-label="Mobile menu"
      >
        <ul className={styles.mobileMenuList}>
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className={styles.mobileMenuLink}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#" className={styles.mobileMenuLink}>
              Log in / Sign up
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}