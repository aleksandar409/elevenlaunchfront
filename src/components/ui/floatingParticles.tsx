import React from 'react';

const FloatingParticles: React.FC = () => {
  return (
    <>
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className={`particle fixed bg-[#00ffcc] rounded-full pointer-events-none opacity-40`}
          style={{
            width: `${3 + Math.random() * 4}px`,
            height: `${3 + Math.random() * 4}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${i}s`,
            animation: 'float 6s ease-in-out infinite'
          }}
        />
      ))}
    </>
  );
};

export default FloatingParticles;