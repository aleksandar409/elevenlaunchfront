import React, { useEffect, useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import useIsMounted from '../useIsMounted';
import { useAnchorWallet } from '@solana/wallet-adapter-react';
import { useLogin } from '../../hooks/auth/useLogin';
import { useLogout } from '../../hooks/auth/useLogout';
import { getUserInfo, getCouponInfoByWallet } from '../../api/user';
import { useWallet } from '@solana/wallet-adapter-react';

const Sidebar: React.FC = () => {
  const { sidebarCollapsed, setSidebarCollapsed } = useApp();
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const wallet = useAnchorWallet();
  const { connected, wallet: walletInfo, select, connect } = useWallet();
  const { login } = useLogin();
  const { logout } = useLogout();
  const mounted = useIsMounted();
  const hiddenWalletButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const checkLogin = async () => {
      // console.log("checkLogin ::::: ")
      try {
        if (wallet?.publicKey?.toBase58()) {
          const ipaddress = await getClientIp();
          login(wallet?.publicKey.toBase58(), ipaddress);
        }
        if (!wallet) logout();
      } catch (error) {
        console.error("Error during checkLogin:", error);
      }
    }

    checkLogin();
  }, [wallet]);

  const getClientIp = async() => {
    try {
      const res = await fetch('https://api.ipify.org?format=json');
      const data = await res.json();
      return data.ip;
    } catch (err) {
      console.error('Failed to get IP address:', err);
      return null;
    }
  }

  // Check if device is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth <= 768) {
        setSidebarCollapsed(false);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [setSidebarCollapsed]);

  const navItems = [
    { icon: '🔍', label: 'Discover', path: '/' },
    { icon: 'ℹ️', label: 'About', path: '/about' },
    { icon: '🚀', label: 'Create Token', path: '/create' },
    { icon: '📚', label: 'Documentation', path: '/docs' },
  ];

  // const toggleWallet = () => {
  //   setWalletConnected(!walletConnected);
  // };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Custom wallet button component for collapsed state
  const CustomWalletButton = () => {
    if (sidebarCollapsed && !connected) {
      return (
        <div className="wallet-adapter-button-wrapper collapsed">
          {/* Hidden regular wallet button for functionality */}
          <div style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}>
            <WalletMultiButton />
          </div>
          
          {/* Custom circular button */}
          <button
            className="wallet-adapter-button"
            onClick={() => {
              // Use setTimeout to ensure the hidden button is rendered
              setTimeout(() => {
                const hiddenButton = document.querySelector('.wallet-adapter-button-wrapper.collapsed .wallet-adapter-button') as HTMLButtonElement;
                if (hiddenButton && hiddenButton !== event?.currentTarget) {
                  hiddenButton.click();
                }
              }, 10);
            }}
            style={{
              background: 'transparent',
              border: '2px solid #00ffcc',
              borderRadius: '50%',
              color: '#00ffcc',
              height: '40px',
              width: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            <img 
              src="crypto-wallet-bitcoin-icon.svg" 
              alt="Phantom Wallet" 
              style={{ width: '20px', height: '20px' }}
            />
          </button>
        </div>
      );
    }
    
    return (
      <div className={`wallet-adapter-button-wrapper ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <WalletMultiButton />
      </div>
    );
  };

  // Mobile overlay
  if (isMobile && isMobileMenuOpen) {
    return (
      <>
        {/* Mobile Overlay */}
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={closeMobileMenu}
        />
        
        {/* Mobile Sidebar */}
        <aside className="fixed left-0 top-0 h-full w-[280px] bg-gradient-to-b from-[rgba(20,20,30,0.98)] to-[rgba(10,10,15,0.98)] backdrop-blur-[20px] border-r border-white/30 z-50 lg:hidden">
          {/* Mobile Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/30">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00ffcc] to-[#7b3ff2] rounded-full blur-[15px] opacity-60" />
                <div className="relative w-full h-full bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] rounded-full border-2 border-[#00ffcc] flex items-center justify-center text-sm font-bold text-[#00ffcc]">
                  11
                </div>
              </div>
              <div>
                <div className="text-lg font-black bg-gradient-to-r from-[#00ffcc] to-[#7b3ff2] bg-clip-text text-transparent">
                  LaunchEleven
                </div>
                <div className="text-xs text-gray-400 uppercase tracking-widest">Next-Gen DeFi</div>
              </div>
            </div>
            <button
              onClick={closeMobileMenu}
              className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              ✕
            </button>
          </div>

          {/* Mobile Navigation */}
          <nav className="py-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeMobileMenu}
                className={`flex items-center mx-3 my-2 p-4 rounded-xl transition-all duration-300 relative group ${
                  location.pathname === item.path
                    ? 'bg-gradient-to-r from-cyan-400/10 to-purple-400/10 text-[#00ffcc] border border-cyan-400/30 shadow-lg shadow-cyan-400/20'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {/* <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#00ffcc] to-[#7b3ff2] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" /> */}
                <span className="text-xl flex-shrink-0">{item.icon}</span>
                <span className="ml-4 font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Mobile Wallet Section */}
          <div className="p-4 border-t border-white/30 bg-cyan-400/5 mt-auto">
            {mounted && <CustomWalletButton />}
            {/* <button
              onClick={toggleWallet}
              className="w-full p-3 bg-transparent border-2 border-[#00ffcc] rounded-xl text-[#00ffcc] font-bold transition-all duration-300 hover:bg-cyan-400/10"
            >
              {walletConnected ? walletAddress : 'Connect Wallet'}
            </button> */}
          </div>
        </aside>
      </>
    );
  }

  return (
    <>
      {/* Mobile Menu Button - Only show on mobile */}
      {isMobile && (
        <button
          onClick={toggleMobileMenu}
          className="fixed top-4 left-4 z-50 lg:hidden p-3 bg-gradient-to-br from-[#00ffcc] to-[#7b3ff2] rounded-lg shadow-lg"
        >
          <span className="text-white text-lg">☰</span>
        </button>
      )}

      {/* Desktop Sidebar */}
      <aside 
        className={`fixed left-0 top-0 h-full bg-gradient-to-b from-[rgba(20,20,30,0.95)] to-[rgba(10,10,15,0.95)] backdrop-blur-[20px] border-r border-white/30 z-50 transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] flex flex-col ${
          sidebarCollapsed ? 'w-20' : 'w-[280px]'
        } ${isMobile ? 'hidden lg:flex' : 'flex'}`}
      >
        {/* Toggle Button */}
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className={`absolute ${sidebarCollapsed ? '-right-6 top-32' : '-right-4 top-8'} w-11 h-11 bg-gradient-to-br from-[#00ffcc] to-[#7b3ff2] rounded-full flex items-center justify-center cursor-pointer z-50 transition-all duration-300 hover:scale-110 shadow-lg shadow-cyan-500/40`}
          style={{
            filter: 'drop-shadow(0 0 20px rgba(0, 255, 204, 0.6))',
            animation: 'neon-pulse 3s ease-in-out infinite',
          }}
        >
          <span 
            className={`text-[#0a0a0f] font-bold text-base transition-all duration-300`}
          >
            {sidebarCollapsed ? '▶' : '◀'}
          </span>
        </button>

        {/* Logo Section */}
        <div className={`border-b border-white/30 relative overflow-hidden transition-all duration-300 ${
          sidebarCollapsed ? 'p-4' : 'p-8'
        }`}>
          <div 
            className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent"
            style={{ animation: 'data-stream 8s linear infinite' }}
          />
          <div className={`flex items-center relative z-10 transition-all duration-300 ${
            sidebarCollapsed ? 'justify-center' : 'gap-4'
          }`}>
            <div className="relative w-12 h-12 flex-shrink-0">
              <div 
                className="absolute inset-0 bg-gradient-to-br from-[#00ffcc] to-[#7b3ff2] rounded-full blur-[15px] opacity-60"
                style={{ animation: 'gradient-shift 3s linear infinite' }}
              />
              <div 
                className="relative w-full h-full bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] rounded-full border-2 border-[#00ffcc] flex items-center justify-center text-lg font-bold text-[#00ffcc]"
                style={{ 
                  textShadow: '0 0 20px #00ffcc',
                  animation: 'neon-pulse 2s ease-in-out infinite'
                }}
              >
                11
              </div>
            </div>
            <div className={`transition-opacity duration-300 ${sidebarCollapsed ? 'opacity-0 w-0' : 'opacity-100'}`}>
              <div 
                className="text-xl font-black bg-gradient-to-r from-[#00ffcc] to-[#7b3ff2] bg-clip-text text-transparent"
                style={{ filter: 'drop-shadow(0 0 20px rgba(0, 255, 204, 0.5))' }}
              >
                LaunchEleven
              </div>
              <div className="text-xs text-gray-400 uppercase tracking-widest">Next-Gen DeFi</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-5 overflow-hidden">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center mx-2 my-1 rounded-xl transition-all duration-300 relative group ${
                sidebarCollapsed ? 'justify-center p-3' : 'p-4'
              } ${
                location.pathname === item.path
                  ? 'bg-gradient-to-r from-cyan-400/10 to-purple-400/10 text-[#00ffcc] border border-cyan-400/30 shadow-lg shadow-cyan-400/20'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 hover:pl-6'
              }`}
            >
              {/* <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#00ffcc] to-[#7b3ff2] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" /> */}
              <span className="text-xl flex-shrink-0">{item.icon}</span>
              {!sidebarCollapsed && (
                <span className="ml-4 font-medium whitespace-nowrap">
                  {item.label}
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* Wallet Section */}
        <div className="p-5 border-t border-white/30 bg-cyan-400/5">
          {mounted && <CustomWalletButton />}
          {/* <button
            onClick={toggleWallet}
            className="w-full p-3 bg-transparent border-2 border-[#00ffcc] rounded-xl text-[#00ffcc] font-bold transition-all duration-300 hover:bg-cyan-400/10 hover:shadow-lg hover:shadow-cyan-400/30 relative overflow-hidden group"
            style={{
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}
          >
            <div className="absolute top-1/2 left-1/2 w-0 h-0 bg-white/30 rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 group-hover:w-72 group-hover:h-72" />
            <span className="relative z-10">
              {walletConnected ? (sidebarCollapsed ? '7k9L...' : walletAddress) : 'Connect Wallet'}
            </span>
          </button> */}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;