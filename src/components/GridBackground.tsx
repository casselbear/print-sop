import React from 'react';

const GridBackground: React.FC = () => {
  return (
    <div 
      className="fixed inset-0 z-[-1] bg-[#fafafa]"
      style={{
        backgroundImage: `radial-gradient(#e5e7eb 1px, transparent 1px)`,
        backgroundSize: '24px 24px'
      }}
    />
  );
};

export default GridBackground;
