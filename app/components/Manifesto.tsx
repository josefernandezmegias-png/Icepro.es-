'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import styles from './Manifesto.module.css';

export default function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15%' });

  return (
    <section id="manifiesto" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <span className={styles.bigQuote} aria-hidden>&ldquo;</span>
        <motion.blockquote
          className={styles.quote}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          Normalmente escondes el helado en el fondo del congelador.
          <br />
          Detrás de los guisantes. Detrás de las excusas.
          <br />
          En ICEPRO jugamos a otra cosa.
        </motion.blockquote>

        <motion.a
          href="#"
          className={styles.link}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          Lee nuestro manifiesto completo
        </motion.a>
      </div>
    </section>
  );
}
