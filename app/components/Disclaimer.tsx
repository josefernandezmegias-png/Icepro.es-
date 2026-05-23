'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import styles from './Disclaimer.module.css';

const CLAIMS = [
  {
    question: '¿Vas a ponerte como Thor comiendo ICEPRO?',
    answer: 'No.',
    icon: '⚡',
  },
  {
    question: '¿Es el helado más sano del mundo?',
    answer: 'No.',
    icon: '🌍',
  },
  {
    question: '¿Es mejor que los demás helados?',
    answer: 'Sí. Y te lo demostramos.',
    icon: '✓',
    highlight: true,
  },
];

export default function Disclaimer() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15%' });

  return (
    <section className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <motion.h2
          className={styles.title}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Solo por aclarar.
        </motion.h2>

        <div className={styles.grid}>
          {CLAIMS.map((c, i) => (
            <motion.div
              key={i}
              className={`${styles.card} ${c.highlight ? styles.highlight : ''}`}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.icon} aria-hidden>{c.icon}</div>
              <p className={styles.question}>{c.question}</p>
              <p className={`${styles.answer} ${c.highlight ? styles.answerHighlight : ''}`}>
                {c.answer}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          className={styles.tagline}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          Aquí lo que hay es lo que ves. Y lo que no ves, te lo contamos.
        </motion.p>
      </div>
    </section>
  );
}
