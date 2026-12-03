import { footerLinks, socialLinks } from '../data/home';
import styles from './SiteFooter.module.css';

interface SiteFooterProps {
  onToast: (message: string) => void;
}

// SVGs inline para redes sociales (lucide-react no los incluye en versiones recientes)
const socialIcons: Record<string, React.ReactNode> = {
  twitter: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  instagram: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  facebook: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  youtube: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  ),
  linkedin: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
};

const columnTitles: Record<string, string> = {
  privacy: 'Privacy',
  services: 'Services',
  about: 'About us',
  information: 'Information',
};

export default function SiteFooter({ onToast }: SiteFooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className={styles.column}>
              <h3>{columnTitles[category] || category}</h3>
              <ul>
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        onToast('Coming soon');
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className={styles.column}>
            <h3>Social media</h3>
            <div className={styles.socialList}>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className={styles.socialBtn}
                  aria-label={social.label}
                  onClick={(e) => {
                    e.preventDefault();
                    onToast('Coming soon');
                  }}
                >
                  {socialIcons[social.icon]}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>Copyright © 2026, Coffeo.io</span>
          <div className={styles.bottomLinks}>
            <a href="#" onClick={(e) => { e.preventDefault(); onToast('Coming soon'); }}>Support</a>
            <span aria-hidden="true">•</span>
            <a href="#" onClick={(e) => { e.preventDefault(); onToast('Coming soon'); }}>Blog</a>
          </div>
        </div>
      </div>
    </footer>
  );
}