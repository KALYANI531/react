import React from 'react';

import { Link } from 'react-router-dom';

import styles from './Header.module.css';



const Header = () => {

  return (

    <>

    <header className={styles.header}>

      <h1 className={styles.title}>🎓 College Exam Navigator</h1>

      <nav>

        <Link to="/findblock" className={styles.navLink}>Find Block</Link>

      </nav>

    

    </header>

    <div className={styles.mainpage}>

         
          <div className={styles.centerMessage}>
  <h3>if you want to see in your exam center deatils with route map click find block</h3>
</div>

          <div className={styles.instructions}>
  <h1 className={styles.ins}>📋 Exam Instructions</h1>

  <section className={styles.instructionBlock}>
    <h2>📌 General Instructions for Government Exams</h2>
    <ul>
      <li>⏰ Arrive at the exam center 30-60 minutes early.</li>
      <li>🪪 Bring your admit card and a valid photo ID (Aadhaar, Voter ID, PAN, etc.).</li>
      <li>📵 No electronic devices allowed (phones, calculators, smartwatches).</li>
      <li>👔 Follow the dress code if mentioned in admit card instructions.</li>
      <li>😷 Follow COVID-19 protocols (if applicable).</li>
    </ul>
  </section>

  <section className={styles.instructionBlock}>
    <h2>📝 Exam Conduct Guidelines</h2>

    <article>
      <h3>➤ Seating</h3>
      <p>Locate your assigned seat by roll number/registration number.</p>
    </article>

    <article>
      <h3>➤ OMR Sheets</h3>
      <ul>
        <li>Fill using blue/black ballpoint pen only.</li>
        <li>Fill details (name, roll number, question booklet code) carefully and accurately.</li>
      </ul>
    </article>

    <article>
      <h3>➤ Rough Work</h3>
      <p>Use only the provided margins/rough sheets—no external papers.</p>
    </article>

    <article>
      <h3>➤ Maintain Discipline</h3>
      <ul>
        <li>No talking or exchanging items with other candidates.</li>
        <li>Raise your hand to ask for invigilator assistance.</li>
      </ul>
    </article>

    <article>
      <h3>➤ Submit</h3>
      <ul>
        <li>Do not leave without handing over the OMR answer sheet.</li>
        <li>Take only personal belongings and question paper if allowed.</li>
      </ul>
    </article>
  </section>

  <section className={styles.instructionBlock}>
    <h2>🚫 Items NOT Allowed</h2>
    <ul>
      <li>❌ Bags, books, notes, written materials.</li>
      <li>❌ Mobile phones, earphones, smartwatches, calculators.</li>
      <li>❌ Food items (unless permitted for medical reasons).</li>
    </ul>
  </section>

  <section className={styles.instructionBlock}>
    <h2>🕒 Exam Timings</h2>
    <p><strong>Exam Duration:</strong> As mentioned in your admit card.</p>
    <p>No extra time will be given after the scheduled end time.</p>

    <p>The map shows your exact block location inside the college, highlighting:</p>
    <ul>
      <li>🚪 Correct gate to enter.</li>
      <li>🧭 Shortest path from entrance to your exam block.</li>
      <li>🗺 You can use the map on your mobile device.</li>
    </ul>
  </section>
</div>


    </div>

    </>

  );

};



export default Header;