import { X } from 'lucide-react';
import type { CartItem } from '../data/home';
import styles from './CartPanel.module.css';

interface CartPanelProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
}

export default function CartPanel({ open, items, onClose }: CartPanelProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <div
        className={`${styles.overlay} ${open ? styles.open : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`${styles.panel} ${open ? styles.open : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <div className={styles.header}>
          <h2 className={styles.title}>Your cart ({items.length})</h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close cart">
            <X size={18} />
          </button>
        </div>

        <div className={styles.body}>
          {items.length === 0 ? (
            <p className={styles.empty}>Your cart is empty.</p>
          ) : (
            items.map((item) => (
              <div key={item.id} className={styles.item}>
                <span className={styles.itemName}>{item.name}</span>
                <span className={styles.itemPrice}>${item.price.toFixed(2)}</span>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.total}>
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className={styles.checkoutBtn}>Checkout</button>
          </div>
        )}
      </div>
    </>
  );
}