'use client';

import { useEffect, useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <button className={styles.logo} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="ICEPRO inicio">
          <span className={styles.logoIce}>Ice</span>
          <span className={styles.logoPro}>pro</span>
        </button>

        <ul className={styles.links}>
          <li><button onClick={() => scrollTo('sabores')}>Sabores</button></li>
          <li><button onClick={() => scrollTo('ingredientes')}>Ingredientes</button></li>
          <li><button onClick={() => scrollTo('manifiesto')}>Manifiesto</button></li>
          <li><button onClick={() => scrollTo('donde-comprar')}>Dónde comprar</button></li>
        </ul>

        <button className={styles.cta} onClick={() => scrollTo('donde-comprar')}>
          Quiero el mío
        </button>
      </div>
    </nav>
  );
}
