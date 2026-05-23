import styles from './Footer.module.css';

function IconInstagram() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconTikTok() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34l-.01-8.37a8.22 8.22 0 004.8 1.55V5.05a4.85 4.85 0 01-1.02-.36z" />
    </svg>
  );
}

function IconX() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.63L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          {/* Logo */}
          <div className={styles.logoWrap}>
            <div className={styles.logo}>
              <span className={styles.logoIce}>Ice</span>
              <span className={styles.logoPro}>pro</span>
            </div>
            <p className={styles.tagline}>El helado que NO se esconde</p>
          </div>

          {/* Nav */}
          <nav className={styles.nav} aria-label="Footer navigation">
            <ul>
              <li><a href="#sabores">Sabores</a></li>
              <li><a href="#ingredientes">Ingredientes</a></li>
              <li><a href="#donde-comprar">Dónde comprar</a></li>
              <li><a href="#manifiesto">Manifiesto</a></li>
              <li><a href="mailto:hola@icepro.es">Contacto</a></li>
            </ul>
          </nav>

          {/* Social */}
          <div className={styles.social}>
            <a href="#" aria-label="Instagram de ICEPRO" className={styles.socialIcon}>
              <IconInstagram />
            </a>
            <a href="#" aria-label="TikTok de ICEPRO" className={styles.socialIcon}>
              <IconTikTok />
            </a>
            <a href="#" aria-label="Twitter/X de ICEPRO" className={styles.socialIcon}>
              <IconX />
            </a>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.legal}>© 2026 ICEPRO · Todos los derechos reservados</p>
          <p className={styles.made}>Producido en Granada. Sin filtros de Tinder.</p>
        </div>
      </div>
    </footer>
  );
}
