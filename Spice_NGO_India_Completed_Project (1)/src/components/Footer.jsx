import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span>© Spice NGO India</span>
        <span className={styles.separator} aria-hidden="true">•</span>
        <span>Community-first initiatives</span>
        <span className={styles.separator} aria-hidden="true">•</span>
        <a href="mailto:hello@spicengo.example">Contact</a>
      </div>
    </footer>
  );
}
