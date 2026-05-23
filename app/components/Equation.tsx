'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import styles from './Equation.module.css';

const PARTS = [
  { text: 'Cremoso Helado', accent: false },
  { text: '+', accent: false, op: true },
  { text: 'Proteína Top', accent: false },
  { text: '+', accent: false, op: true },
  { text: 'Tagatosa', accent: false },
  { text: '=', accent: true, op: true },
  { text: 'ICEPRO', accent: true },
];

export default function Equation() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-20%' });

  return (
    <section className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <div className={styles.eq}>
          {PARTS.map((part, i) => (
            <motion.span
              key={i}
              className={`${styles.part} ${part.accent ? styles.accent : ''} ${part.op ? styles.op : ''}`}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ delay: i * 0.14, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
            >
              {part.text}
            </motion.span>
          ))}
        </div>
        <motion.p
          className={styles.sub}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ delay: PARTS.length * 0.14 + 0.1, duration: 0.7 }}
        >
          Nunca nadie lo había mezclado con sentido. Hasta ahora.
        </motion.p>
      </div>
    </section>
  );
}
