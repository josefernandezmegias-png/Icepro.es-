'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, FormEvent, useState } from 'react';
import styles from './WaitList.module.css';

export default function WaitList() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15%' });
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email) setSent(true);
  };

  return (
    <section id="donde-comprar" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <motion.h2
            className={styles.title}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            Dónde encontrarnos.
          </motion.h2>
          <motion.p
            className={styles.body}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.7 }}
          >
            Granada y Málaga — gimnasios y tiendas especializadas.
          </motion.p>
          <motion.p
            className={styles.body}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.7 }}
          >
            ¿No estás cerca? Dinos dónde y lo anotamos.
          </motion.p>
        </div>

        <motion.div
          className={styles.right}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          {sent ? (
            <div className={styles.success}>
              <p className={styles.successText}>Anotado. Te avisamos en cuanto llegue a tu zona.</p>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <label className={styles.label} htmlFor="email-input">
                Tu email
              </label>
              <div className={styles.inputRow}>
                <input
                  id="email-input"
                  className={styles.input}
                  type="email"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button className={styles.btn} type="submit">
                  Avísame
                </button>
              </div>
              <p className={styles.fine}>Sin spam. Sin boletines de empresa. Solo el aviso.</p>
            </form>
          )}
        </motion.div>
      </div>

      {/* Location badges */}
      <motion.div
        className={styles.locations}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.5, duration: 0.7 }}
      >
        <div className={styles.locationInner}>
          <span className={styles.badge}>📍 Granada</span>
          <span className={styles.badge}>📍 Málaga</span>
          <span className={styles.badgeMore}>+ Tu ciudad pronto</span>
        </div>
      </motion.div>
    </section>
  );
}
