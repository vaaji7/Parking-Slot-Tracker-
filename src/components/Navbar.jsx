import React from 'react';
import styles from './Navbar.module.css';

// Simple top navigation bar for the app
export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.brand}>
        <span className={styles.logo} aria-hidden="true">🅿️</span>
        <span className={styles.title}>Parking Slot Tracker</span>
      </div>
      <nav className={styles.links}>
        {/* Placeholder links for future expansion */}
        <a href="#" onClick={(e) => e.preventDefault()} className={styles.link}>Home</a>
        <a href="#" onClick={(e) => e.preventDefault()} className={styles.link}>About</a>
      </nav>
    </header>
  );
}
