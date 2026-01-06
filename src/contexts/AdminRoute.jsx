import React, { useContext } from 'react';
import { Navigate } from 'react-router';
import { AdminContext } from './AdminContext';
import { motion } from 'framer-motion';

const AdminRoute = ({ children }) => {
  const { isAdminAuthenticated, adminUser } = useContext(AdminContext);

  // Check localStorage as fallback
  const storedAdmin = localStorage.getItem('adminUser');
  
  if (!isAdminAuthenticated && !storedAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  if (!adminUser && storedAdmin) {
    // Show loading while context is being updated
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <motion.div
          className="text-center text-white"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="loading loading-spinner loading-lg mb-4"></div>
          <p className="text-xl">Verifying admin access...</p>
        </motion.div>
      </div>
    );
  }

  return children;
};

export default AdminRoute;