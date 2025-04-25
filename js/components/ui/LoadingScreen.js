import React from 'react';

const LoadingScreen = () => {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      flexDirection: 'column'
    }}>
      <h1>HOA Simulator</h1>
      <p>Loading neighborhood data...</p>
      <div style={{
        width: '200px',
        height: '20px',
        background: '#eee',
        borderRadius: '10px',
        overflow: 'hidden',
        marginTop: '20px'
      }}>
        <div style={{
          width: '70%',
          height: '100%',
          background: 'var(--primary-color)',
          animation: 'loading 2s infinite'
        }}></div>
      </div>
      <style jsx>{`
        @keyframes loading {
          0% { width: 0; }
          50% { width: 100%; }
          100% { width: 0; }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;

