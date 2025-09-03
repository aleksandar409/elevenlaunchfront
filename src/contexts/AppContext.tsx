import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AppContextType {
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
//   walletConnected: boolean;
//   setWalletConnected: (connected: boolean) => void;
//   walletAddress: string;
//   setWalletAddress: (address: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
//   const [walletConnected, setWalletConnected] = useState(true);
//   const [walletAddress, setWalletAddress] = useState('7k9L...x8mN');

  return (
    <AppContext.Provider
      value={{
        sidebarCollapsed,
        setSidebarCollapsed,
        // walletConnected,
        // setWalletConnected,
        // walletAddress,
        // setWalletAddress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};