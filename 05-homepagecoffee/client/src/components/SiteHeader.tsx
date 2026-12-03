import { useState, useEffect, useCallback } from 'react';
import { navItems } from '../data/home';
import type { CartItem } from '../data/home';
import CartPanel from './CartPanel';
import styles from './SiteHeader.module.css';
interface SiteHeaderProps {
  cartItems: CartItem[];
  onToast: (message: string) => void;
}

// Iconos SVG inline
const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const CartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="8" cy="21" r="1" />
    <circle cx="19" cy="21" r="1" />
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
  </svg>
);

const MenuIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);
export default function SiteHeader({ cartItems, onToast }: SiteHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const closeMenu = useCallback(() => setIsOpen(false), []);

  // Cerrar con Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (cartOpen) setCartOpen(false);
        else if (isOpen) closeMenu();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, cartOpen, closeMenu]);

  // Cerrar menú al redimensionar a desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 960) closeMenu();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [closeMenu]);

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
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <button
            className={styles.iconBtn}
            aria-label="Search"
            onClick={() => onToast('Search coming soon')}
          >
            <SearchIcon />
          </button>
          <button
            className={styles.iconBtn}
            aria-label="Account"
            onClick={() => onToast('Account coming soon')}
          >
            <UserIcon />
          </button>
          <button
            className={styles.iconBtn}
            aria-label={`Cart, ${cartItems.length} items`}
            onClick={() => setCartOpen(true)}
          >
            <CartIcon />
            {cartItems.length > 0 && (
              <span className={styles.cartCount} aria-hidden="true">
                {cartItems.length}
              </span>
            )}
          </button>
          <a
            href="#"
            className={styles.loginBtn}
            onClick={(e) => {
              e.preventDefault();
              onToast('Login coming soon');
            }}
          >
            Log in / Sign up
          </a>
          <button
            className={styles.menuToggle}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <CloseIcon /> : <MenuIcon />}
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
                onClick={closeMenu}
              >
               {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#"
              className={styles.mobileMenuLink}
              onClick={(e) => {
                e.preventDefault();
                onToast('Login coming soon');
                closeMenu();
              }}
            >
              Log in / Sign up
            </a>
          </li>
        </ul>
      </div>

      <CartPanel
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
      />
    </header>
  );
}