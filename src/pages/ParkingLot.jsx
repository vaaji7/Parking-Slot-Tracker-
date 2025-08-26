import React, { useMemo, useState } from 'react';
import ParkingSlot from '../components/ParkingSlot.jsx';
import Summary from '../components/Summary.jsx';
import styles from './ParkingLot.module.css';

/**
 * ParkingLot (Page)
 * - Holds the array of slot states in React state.
 * - Provides a grid of <ParkingSlot/> components.
 * - Computes a live availability summary.
 */
export default function ParkingLot() {
  // You can change the initial number of slots here
  const INITIAL_SLOTS = 12;

  // Boolean state per slot: false=free, true=occupied
  const [occupiedMap, setOccupiedMap] = useState(() => Array.from({ length: INITIAL_SLOTS }, () => false));

  // Toggle a single slot by index
  const handleToggle = (idx) => {
    setOccupiedMap(prev => {
      const next = [...prev];
      next[idx] = !next[idx];
      return next;
    });
  };

  // Derived summary values (memoized for efficiency)
  const summary = useMemo(() => {
    const occupied = occupiedMap.filter(Boolean).length;
    const total = occupiedMap.length;
    const free = total - occupied;
    return { total, occupied, free };
  }, [occupiedMap]);

  return (
    <section className={styles.wrapper}>
      <Summary total={summary.total} occupied={summary.occupied} free={summary.free} />

      {/* Grid of slots */}
      <div className={styles.grid} role="grid" aria-label="Parking slots grid">
        {occupiedMap.map((isOccupied, idx) => (
          <div role="row" key={idx} className={styles.cell}>
            <ParkingSlot id={idx} occupied={isOccupied} onToggle={handleToggle} />
          </div>
        ))}
      </div>
    </section>
  );
}
