import React from 'react';
import { Outlet } from 'react-router';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DemoModeNotification from '../components/DemoModeNotification';

const HomeLayout = () => {
  return (
    <motion.div 
      className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Demo Mode Notification */}
      <DemoModeNotification />

      {/* Navigation */}
      <motion.nav 
        className="sticky top-0 z-50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <Navbar />
      </motion.nav>

      {/* Main Content */}
      <motion.main 
        className="flex-1 relative"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <Outlet />
      </motion.main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <Footer />
      </motion.footer>
    </motion.div>
  );
};

export default HomeLayout;