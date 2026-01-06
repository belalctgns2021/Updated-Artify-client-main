import React from 'react';
import { Outlet } from 'react-router';
import { motion } from 'framer-motion';

const AdminLayout = () => {
  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Outlet />
    </motion.div>
  );
};

export default AdminLayout;