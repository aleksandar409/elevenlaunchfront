import React, { ReactNode, useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import FloatingParticles from '../ui/floatingParticles';
import { useApp } from '../../contexts/AppContext';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { sidebarCollapsed } = useApp();
  const [isMobile, setIsMobile] = useState(false);

  // Check if device is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white relative overflow-hidden">
      <FloatingParticles />
      <Sidebar />
      <main 
        className={`min-h-screen transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          isMobile 
            ? 'ml-0 p-4' // Mobile: no margin, smaller padding
            : sidebarCollapsed 
              ? 'ml-20 p-8' // Desktop collapsed: small margin
              : 'ml-[280px] p-8' // Desktop expanded: full margin
        }`}
      >
        {children}
      </main>
    </div>
  );
};

export default Layout;