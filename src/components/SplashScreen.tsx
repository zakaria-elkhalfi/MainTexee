import React from 'react';

const SplashScreen = () => {
  return (
    <div className="fixed inset-0 bg-dark flex items-center justify-center z-[99999]">
      <div className="animate-bounce">
        <img 
          src="/radius.png" 
          alt="MenTech Logo" 
          className="w-40 drop-shadow-[0_10px_25px_rgba(99,102,241,0.6)]"
        />
      </div>
    </div>
  );
};

export default SplashScreen;