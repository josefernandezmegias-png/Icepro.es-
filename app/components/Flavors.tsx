'use client';

import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, MouseEvent } from 'react';
import styles from './Flavors.module.css';

const FLAVORS = [
  {
    name: 'Chocolate Maya con Cacao Nibs',
    ingredient: 'Cacao Extra Brute Barry + Nibs de Cacao',
    copy: 'Amargo de verdad. Dulce con criterio. Textura que no pide perdón.',
    bg: '#3D2010',
    text: '#F5DEB3',
    accent: '#C4813A',
    emoji: '🍫',
  },
  {
    name: 'Vainilla Bean con Flor de Hibiscus',
    ingredient: 'Vainilla Madagascar + Flor de Hibiscus',
    copy: 'Floral, pero no de esos. La vainilla que huele a lo que promete.',
    bg: '#F5E6C8',
    text: '#5C4A1E',
    accent: '#99D6C8',
    emoji: '🌸',
  },
  {
    name: 'Frutos Rojos con Bayas de Goji',
    ingredient: 'Mix de Bayas + Bayas de Goji',
    copy: 'Rojo intenso sin eufemismos. Con bayas que vienen de algún sitio real.',
    bg: '#8B1A2F',
    text: '#FFD6DF',
    accent: '#FFD6DF',
    emoji: '🍓',
  },
];

function FlavorCard({ flavor, index }: { flavor: typeof FLAVORS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [12, -12]);
  const rotateY = useTransform(x, [-100, 100], [-12, 12]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set(e.clientX - cx);
    y.set(e.clientY - cy);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-15%' });

  return (
    <motion.div
      ref={sectionRef}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        className={styles.card}
        style={{
          backgroundColor: flavor.bg,
          color: flavor.text,
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <div className={styles.cardEmoji} aria-hidden>{flavor.emoji}</div>
        <div className={styles.cardContent}>
          <h3 className={styles.cardName} style={{ color: flavor.text }}>{flavor.name}</h3>
          <p className={styles.cardIngredient} style={{ color: flavor.text, opacity: 0.7 }}>{flavor.ingredient}</p>
          <p className={styles.cardCopy} style={{ color: flavor.text }}>{flavor.copy}</p>
        </div>
        <div className={styles.cardAccent} style={{ background: flavor.accent, opacity: 0.15 }} aria-hidden />
      </motion.div>
    </motion.div>
  );
}

export default function Flavors() {
  return (
    <section id="sabores" className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.title}>
          Solo arrancamos con tres. Porque lo bueno entra poco a poco.
        </h2>

        <div className={styles.grid}>
          {FLAVORS.map((f, i) => (
            <FlavorCard key={f.name} flavor={f} index={i} />
          ))}
        </div>

        <p className={styles.callout}>
          ¿El tuyo no está? Dinos cuál es tu sabor soñado{' '}
          <span className={styles.arrow}>→</span>
        </p>
      </div>
    </section>
  );
}
