import React from 'react';
import styles from './newpage.module.css';  // relative to cards.jsx in same folder

const Cards = () => {
  return (
    <div className={styles.pageWrapper}>
      <h2 className={styles.sectionTitle}>Welcome to Aditya University</h2>

      <div className={styles.card}>
        <p>This section reflects the official Aditya University color palette.</p>
        <button className={styles.btn}>Learn More</button>
      </div>

      <div className={styles.card}>
        <p>Experience the consistency of branding across all pages.</p>
        <button className={styles.btn}>Explore Blocks</button>
      </div>
    </div>
  );
};

export default Cards;
