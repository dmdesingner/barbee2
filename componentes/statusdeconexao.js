import React, { useState, useEffect } from "react";
import { AlertTriangle, Wifi, WifiOff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ConnectionStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showMessage, setShowMessage] = useState(false);
  const [isReconnecting, setIsReconnecting] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setIsReconnecting(false);
      setShowMessage(true);
      setTimeout(() => setShowMessage(false), 3000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowMessage(true);
      setIsReconnecting(true);
      
      // Tentar reconectar automaticamente
      const reconnectInterval = setInterval(() => {
        if (navigator.onLine) {
          clearInterval(reconnectInterval);
          handleOnline();
        }
      }, 5000);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!showMessage) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -100 }}
        className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50"
      >
        <div className={`px-6 py-3 rounded-lg shadow-lg backdrop-blur-sm ${
          isOnline 
            ? 'bg-green-500/90 text-white' 
            : 'bg-amber-500/90 text-black'
        }`}>
          <div className="flex items-center gap-3">
            {isOnline ? (
              <>
                <Wifi className="w-5 h-5" />
                <span className="font-semibold">Conexão restaurada!</span>
              </>
            ) : (
              <>
                <WifiOff className="w-5 h-5" />
                <div>
                  <p className="font-semibold">Sem conexão com a internet</p>
                  {isReconnecting && (
                    <p className="text-sm">Reconectando à Barbearia Digão...</p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}