import React from 'react';
import styles from './BlockDetails.module.css';
import img1 from './cotton_Bhavan1.jpg'
import img2 from './KLB1.jpeg'
import img3 from './Abdul Kalam Bhavan.png'
import img4 from './Bill Gates Bhavan1.jpg'

const studentData = [
  {
    hallticket: '24p31f0095',
    exam: 'icet',
    block: 'cotton bhavan',
    room: 'Room 101',
    imageUrl: img1,
  },
  {
    hallticket: '24p31f00e4',
    exam: 'NEET',
    block: 'kl rao bhavan',
    room: 'Room 202',
    imageUrl: img2,
  },
  {
    hallticket: '24M11MC094',
    exam: 'ecet',
    block: 'abdul kalam bhavan',
    room: 'Room 303',
    imageUrl:img3,
  },
  {
    hallticket: '24m11mc036',
    exam: 'EMACET',
    block: 'bill gates bhavan',
    room: 'Room 404',
    imageUrl: img4,
  }
];

const BlockDetails = ({ hallticket, block }) => {
  const result = studentData.find(
    (student) =>
      student.hallticket === hallticket && student.block.toLowerCase() === block.toLowerCase()
  );

  return (
    <div className={styles.detailsContainer}>
      {result ? (
        <>
          <h3>Exam Details</h3>
          <p><strong>Hallticket:</strong> {result.hallticket}</p>
          <p><strong>Exam:</strong> {result.exam}</p>
          <p><strong>Block:</strong> {result.block}</p>
          <p><strong>Room Number:</strong> {result.room}</p>
          <img src={result.imageUrl} alt="Reference Map" className={styles.referenceImage} />
        </>
      ) : (
        <p>No matching data found for <strong>{hallticket}</strong> and <strong>{block}</strong>.</p>
      )}
    </div>
  );
};

export default BlockDetails;