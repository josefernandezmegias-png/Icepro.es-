'use client';

import styles from './Ingredients.module.css';

const INGREDIENTS = [
  {
    name: 'Proteína de Suero WPC80',
    benefit: 'Proteína de calidad',
    color: '#99D6C8',
  },
  {
    name: 'Tagatosa',
    benefit: 'Edulcorante de bajo índice glucémico',
    color: '#7ECFC0',
  },
  {
    name: 'Cacao Extra Brute Barry',
    benefit: 'Intensidad de verdad',
    color: '#3D2010',
  },
  {
    name: 'Nibs de Cacao',
    benefit: 'Textura y origen maya',
    color: '#6B3A1F',
  },
  {
    name: 'Bayas de Goji',
    benefit: 'Fruto rojo con historia',
    color: '#8B1A2F',
  },
  {
    name: 'Flor de Hibiscus',
    benefit: 'Delicadeza del Vainilla Bean',
    color: '#C97B9A',
  },
];

function IngredientCard({ item }: { item: typeof INGREDIENTS[0] }) {
  return (
    <div className={styles.card}>
      <div className={styles.icon} style={{ background: item.color }} aria-hidden>
        <svg viewBox="0 0 32 32" width="20" height="20" fill="none">
          <circle cx="16" cy="16" r="8" fill="white" opacity="0.7" />
        </svg>
      </div>
      <div>
        <p className={styles.name}>{item.name}</p>
        <p className={styles.benefit}>{item.benefit}</p>
      </div>
    </div>
  );
}

export default function Ingredients() {
  const doubled = [...INGREDIENTS, ...INGREDIENTS, ...INGREDIENTS];

  return (
    <section id="ingredientes" className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>Lo que hay dentro.</h2>
        <p className={styles.sub}>Ningún misterio. Ninguna letra pequeña.</p>
      </div>

      <div className={styles.carousel}>
        <div className={styles.track}>
          {doubled.map((item, i) => (
            <IngredientCard key={i} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
