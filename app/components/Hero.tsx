'use client';

import { motion, Variants } from 'framer-motion';
import styles from './Hero.module.css';

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.18, duration: 0.8, ease: EASE },
  }),
};

const TICKER_TEXT =
  'PROTEÍNA TOP · TAGATOSA · SIN DRAMA · HELADO CREMOSO · EL HELADO QUE NO SE ESCONDE · VENDER DICIENDO LA VERDAD · ';

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        {/* Left copy */}
        <div className={styles.copy}>
          <motion.h1
            className={styles.line1}
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            El helado
          </motion.h1>
          <motion.div
            className={styles.line2}
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            que NO se esconde.
          </motion.div>
          <motion.p
            className={styles.sub}
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            Cremoso Helado + Proteína Top + Tagatosa
          </motion.p>
          <motion.button
            className={styles.cta}
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            onClick={() => scrollTo('sabores')}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
          >
            Descúbrelo
          </motion.button>
        </div>

        {/* Right abstract blob */}
        <motion.div
          className={styles.blob}
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.4, duration: 1.2, ease: EASE }}
          aria-hidden
        >
          <BlobShape />
        </motion.div>
      </div>

      {/* Ticker */}
      <div className={styles.tickerWrap} aria-hidden>
        <div className={styles.tickerTrack}>
          <span className={styles.tickerText}>{TICKER_TEXT}</span>
          <span className={styles.tickerText}>{TICKER_TEXT}</span>
          <span className={styles.tickerText}>{TICKER_TEXT}</span>
        </div>
      </div>
    </section>
  );
}

function BlobShape() {
  return (
    <svg
      viewBox="0 0 480 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.blobSvg}
    >
      {/* Main scoop blob */}
      <path
        d="M240 60
           C340 60 420 130 420 220
           C420 290 370 340 310 370
           L290 450
           C285 470 275 480 260 480
           L220 480
           C205 480 195 470 190 450
           L170 370
           C110 340 60 290 60 220
           C60 130 140 60 240 60Z"
        fill="#99D6C8"
        opacity="0.9"
      />
      {/* Shine highlight */}
      <ellipse cx="185" cy="150" rx="35" ry="55" fill="white" opacity="0.18" transform="rotate(-20 185 150)" />
      {/* Decorative dot cluster */}
      <circle cx="350" cy="420" r="18" fill="#99D6C8" opacity="0.4" />
      <circle cx="380" cy="450" r="10" fill="#99D6C8" opacity="0.3" />
      <circle cx="330" cy="455" r="7" fill="#99D6C8" opacity="0.25" />
      {/* Small accent dots */}
      <circle cx="90" cy="180" r="12" fill="#99D6C8" opacity="0.35" />
      <circle cx="68" cy="205" r="7" fill="#99D6C8" opacity="0.25" />
    </svg>
  );
}
