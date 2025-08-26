import React from 'react';
import styles from './ParkingSlot.module.css';

/**
 * ParkingSlot
 * - Displays a single slot tile.
 * - Visual state depends on `occupied` boolean.
 * - Calls `onToggle(id)` when clicked to flip occupied/free.
 */
export default function ParkingSlot({ id, occupied, onToggle }) {
  const label = occupied ? 'Occupied' : 'Free';
  return (
    <button
      className={`${styles.slot} ${occupied ? styles.occupied : styles.free}`}
      onClick={() => onToggle(id)}
      aria-pressed={occupied}
      aria-label={`Slot ${id + 1} is ${label}. Toggle status.`}
    >
      <span className={styles.name}>Slot {id + 1}</span>
      <span className={styles.badge} data-status={occupied ? 'occupied' : 'free'}>
        {label}
      </span>
    </button>
  );
}
