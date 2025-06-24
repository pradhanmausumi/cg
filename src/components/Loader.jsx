import React from 'react';
import '../loader.css'; // Update path if needed

const Loader = () => {
  return (
    <div
      style={{
        position: 'fixed', 
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        //background: 'rgba(255,255,255,0.7)', // Optional: semi-transparent background
        zIndex: 9999, 
      }}
    >
      <div className="loader">Loading...</div>
    </div>
  );
};

export default Loader;