import React, { createContext, useContext, useEffect, useState } from 'react';

interface WebSocketProps {
    socket: any
}
const WebSocketContext = createContext<WebSocketProps | null>(null);

export const WebSocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wsSocket, setWsSocket] = useState<WebSocket | null>(null);

  useEffect(() => {
    const ws = new WebSocket(import.meta.env.VITE_PUBLIC_SOCKET_URL);
    // console.log("import.meta.env.VITE_PUBLIC_SOCKET_URL === ", import.meta.env.VITE_PUBLIC_SOCKET_URL)

    ws.onopen = () => {
      // console.log('WebSocket connection opened');
    };

    ws.onclose = () => {
      // console.log('WebSocket connection closed');
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    setWsSocket(ws)

    return () => {
      ws.close();
    };
  }, []);

  return (
    <WebSocketContext.Provider value={{socket: wsSocket}}>
      {children}
    </WebSocketContext.Provider>
  );
};

export const useWebSocket = (): WebSocketProps => {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error('useWebSocket must be used inside a WebSocketProvider');
  }
  return context;
};
