import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DemoModeNotification = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);

  useEffect(() => {
    // Check if we're in demo mode by testing server availability
    const checkServerStatus = async () => {
      try {
        const response = await fetch('https://artify-server-main.vercel.app/artifys', {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
        });
        
        if (!response.ok) {
          setIsDemoMode(true);
          setIsVisible(true);
        }
      } catch (error) {
        setIsDemoMode(true);
        setIsVisible(true);
      }
    };

    checkServerStatus();
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('demoNotificationDismissed', 'true');
  };

  // Don't show if user has dismissed it before
  useEffect(() => {
    const dismissed = localStorage.getItem('demoNotificationDismissed');
    if (dismissed === 'true') {
      setIsVisible(false);
    }
  }, []);

  if (!isDemoMode) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ duration: 0.5 }}
          className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 max-w-md w-full mx-4"
        >
          <div className="glass-morphism bg-gradient-to-r from-blue-600/90 to-indigo-600/90 text-white p-4 rounded-xl shadow-2xl border border-white/20">
            <div className="flex items-start gap-3">
              <div className="text-2xl">🔄</div>
              <div className="flex-1">
                <h3 className="font-semibold text-sm mb-1">Demo Mode Active</h3>
                <p className="text-xs text-blue-100 leading-relaxed">
                  Server is temporarily unavailable. You're viewing demo content with full functionality.
                </p>
              </div>
              <button
                onClick={handleDismiss}
                className="text-white/80 hover:text-white transition-colors ml-2"
                aria-label="Dismiss notification"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DemoModeNotification;