import React, { useState, useEffect } from 'react';
import { FaMapMarkedAlt, FaBars, FaTimes, FaArrowUp } from 'react-icons/fa';
import styles from './maphead.module.css';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Maphead = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const closeMenu = () => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    const handleScroll = () => {
      setShowScrollBtn(window.scrollY > 150);
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <div className={styles.header}>
        <div className={styles.logo}>
          <img src="logo.jpeg" alt="Logo" />
          <h4>
            ADITYA <FaMapMarkedAlt className={styles.mapIcon} /> UNIVERSITY
          </h4>
        </div>

        <div className={styles.menuIcon} onClick={toggleMenu}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

        {isMobile ? (
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                className={styles.mobileMenu}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
              >
                <ul className={styles.mobileOpt}>
                  <li className={styles.optItem}><Link to="/home" onClick={closeMenu}>Home</Link></li>
                  <li className={styles.optItem}><Link to="/findmap" onClick={closeMenu}>Find Map</Link></li>
                  <li className={styles.optItem}><Link to="/examblocks" onClick={closeMenu}>ExamBlocks</Link></li>
                  <li className={styles.optItem}><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        ) : (
          <div className={styles.desktopMenu}>
            <ul className={styles.desktopOpt}>
              <li className={styles.optItem}><Link to="/home" onClick={scrollToTop}>Home</Link></li>
              <li className={styles.optItem}><Link to="/findmap" onClick={scrollToTop}>Find Route</Link></li>
              <li className={styles.optItem}><Link to="/examblocks" onClick={scrollToTop}>ExamBlocks</Link></li>
              <li className={styles.optItem}><Link to="/contact" onClick={scrollToTop}>Contact</Link></li>
            </ul>
          </div>
        )}
      </div>

      {showScrollBtn && (
        <button className={styles.scrollToTopBtn} onClick={scrollToTop}>
          <FaArrowUp />
        </button>
      )}
    </>
  );
};

export default Maphead;