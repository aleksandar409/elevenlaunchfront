import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface BackButtonProps {
  to?: string;
  label?: string;
}

const BackButton: React.FC<BackButtonProps> = ({ to = '/', label = 'Back to Discover' }) => {
  return (
    <Link 
      to={to}
      className="inline-flex items-center gap-2 text-[#00ffcc] font-medium mb-6 md:mb-8 p-2 rounded-lg transition-all duration-300 hover:bg-cyan-400/10 hover:-translate-x-1 text-sm md:text-base"
    >
      <ArrowLeft size={16} />
      <span className="hidden sm:inline">{label}</span>
      <span className="sm:hidden">Back</span>
    </Link>
  );
};

export default BackButton;