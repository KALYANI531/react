import React, { useState } from 'react';
import BlockDetails from './BlockDetails';
import styles from './FindBlock.module.css';

const FindBlock = () => {
  const [hallticket, setHallticket] = useState('');
  const [block, setBlock] = useState('');
  const [submittedData, setSubmittedData] = useState({ hallticket: '', block: '' });
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData({ hallticket, block });
    setShowPopup(true);

    // Auto hide popup after 3 seconds
    setTimeout(() => setShowPopup(false), 3000);
  };

  return (
    <div className={styles.container} style={{ padding: '40px' }}>
      <h2>Find Your Exam Block</h2>
      <form
        onSubmit={handleSubmit}
        className={styles.form}
        style={{ display: 'flex', gap: '8px', alignItems: 'center' }}
      >
        <input
          type="text"
          placeholder="Enter Hallticket Number"
          value={hallticket}
          onChange={(e) => setHallticket(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Enter Block Name"
          value={block}
          onChange={(e) => setBlock(e.target.value)}
          required
        />
        <button type="submit">🔍 Submit</button>
      </form>

      {/* Container for BlockDetails and popup */}
      {submittedData.hallticket && (
        <div style={{ position: 'relative', marginTop: '30px' }}>
          <BlockDetails hallticket={submittedData.hallticket} block={submittedData.block} />

          {showPopup && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                right: 0,
                background: 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)',
                color: '#fff',
                borderRadius: '14px',
                padding: '16px 24px',
                fontWeight: '700',
                fontSize: '16px',
                fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
                boxShadow: '0 12px 30px rgba(101, 52, 255, 0.7), 0 0 12px 3px rgba(101, 52, 255, 0.5)',
                backdropFilter: 'blur(6px)',
                border: '1px solid rgba(255,255,255,0.2)',
                whiteSpace: 'nowrap',
                zIndex: 1000,
                userSelect: 'none',
                cursor: 'default',
              }}
            >
              📝 <strong>Submitted Successfully!</strong><br />
              Block: {submittedData.block}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FindBlock;
