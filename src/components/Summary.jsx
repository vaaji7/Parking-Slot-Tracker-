import React from 'react';
import styles from './Summary.module.css';

/**
 * Summary
 * - Shows the count of total, occupied, and free slots.
 */
export default function Summary({ total, occupied, free }) {
  return (
    <section className={styles.summary} aria-live="polite">
      <div className={styles.card}>
        <div className={styles.item}>
          <span className={styles.label}>Total Slots</span>
          <span className={styles.value}>{total}</span>
        </div>
        <div className={styles.item}>
          <span className={styles.label}>Occupied</span>
          <span className={styles.value}>{occupied}</span>
        </div>
        <div className={styles.item}>
          <span className={styles.label}>Free</span>
          <span className={styles.value}>{free}</span>
        </div>
      </div>
    </section>
  );
}
