import React from 'react';
import styles from './mapfooter.module.css';
import { FaFacebookF, FaTwitter, FaInstagram, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerTop}>
        <h2 className={styles.footerTitle}>Campus Navigator</h2>
        <p className={styles.footerTagline}>Explore your campus with ease and confidence.</p>
      </div>

      <div className={styles.footerLinks}>
        <div className={styles.footerColumn}>
          <h4>Resources</h4>
          <ul>
            <li>Map</li>
            <li>Buildings</li>
            <li>Help</li>
          </ul>
        </div>

        <div className={styles.footerColumn}>
          <h4>Company</h4>
          <ul>
            <li>About</li>
            <li>Contact</li>
            <li>Careers</li>
          </ul>
        </div>

        <div className={styles.footerColumn}>
          <h4>Connect</h4>
          <div className={styles.footerIcons}>
            <FaFacebookF />
            <FaTwitter />
            <FaInstagram />
            <FaEnvelope />
          </div>
        </div>
      </div>

      <div className={styles.footerBottom}>
        © {new Date().getFullYear()} Campus Navigator. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
