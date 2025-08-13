import React from 'react';

const Logo: React.FC = () => {
  return (
    <div className="flex items-center gap-2.5 text-2xl font-bold text-primary-500">
      <div className="w-10 h-10 bg-conic-gradient rounded-full flex items-center justify-center p-0.5 relative">
        <div className="w-full h-full bg-dark-300 rounded-full flex items-center justify-center relative">
          <span className="text-primary-500 text-sm font-black absolute z-10">11</span>
          <span className="text-white text-xs absolute z-30 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-3/5">
            🚀
          </span>
          <div className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2 z-20">
            <div className="w-0.5 h-0.5 bg-white rounded-full mb-0.5 opacity-80"></div>
            <div className="w-0.5 h-0.5 bg-white rounded-full mb-0.5 opacity-60"></div>
            <div className="w-0.5 h-0.5 bg-white rounded-full opacity-40"></div>
          </div>
        </div>
      </div>
      <span className="hidden sm:block text-white">
        Launch<span className="bg-accent-gradient bg-clip-text text-transparent">Eleven</span>
      </span>
    </div>
  );
};

export default Logo;