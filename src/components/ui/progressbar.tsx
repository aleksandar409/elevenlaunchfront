import React from 'react';

interface ProgressBarProps {
  progress: number;
  current: number;
  total: number;
  label?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress, current, total, label }) => {
  return (
    <div className="my-4">
      <div className="w-full h-2 bg-white/10 rounded-md overflow-hidden">
        <div 
          className="h-full bg-primary-gradient transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="flex justify-between mt-2 text-sm text-gray-300">
        <span>{label || `${current} / ${total} Slots`}</span>
        <span>{Math.round(progress)}%</span>
      </div>
    </div>
  );
};

export default ProgressBar;