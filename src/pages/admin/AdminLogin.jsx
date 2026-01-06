import React, { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router';
import { AuthContext } from '../../contexts/AuthContext';
import Swal from 'sweetalert2';

const AdminLogin = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setAdminUser } = useContext(AuthContext);

  // Admin credentials
  const ADMIN_CREDENTIALS = {
    username: 'admin@artify.com',
    password: 'Artify@Admin2024'
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (credentials.username === ADMIN_CREDENTIALS.username && 
        credentials.password === ADMIN_CREDENTIALS.password) {
      
      // Set admin user in context
      const adminUser = {
        id: 'admin-001',
        username: 'admin@artify.com',
        role: 'admin',
        name: 'Artify Administrator',
        loginTime: new Date().toISOString()
      };
      
      localStorage.setItem('adminUser', JSON.stringify(adminUser));
      setAdminUser && setAdminUser(adminUser);
      
      Swal.fire({
        icon: 'success',
        title: 'Welcome Admin!',
        text: 'Successfully logged into admin dashboard',
        timer: 2000,
        showConfirmButton: false
      });
      
      navigate('/admin/dashboard');
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Access Denied',
        text: 'Invalid admin credentials',
        confirmButtonColor: '#d33'
      });
    }
    
    setLoading(false);
  };

  const handleInputChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="bg-orb opacity-20"></div>
        <div className="bg-orb opacity-20"></div>
        <div className="bg-orb opacity-20"></div>
      </div>

      <motion.div
        className="glass-morphism rounded-3xl p-8 w-full max-w-md shadow-2xl border border-white/20"
        initial={{ opacity: 0, y: 50, rotateY: -10 }}
        animate={{ opacity: 1, y: 0, rotateY: 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
      >
        {/* Header */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <motion.div
            className="text-6xl mb-4"
            animate={{ 
              rotateY: [0, 360],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              rotateY: { duration: 4, repeat: Infinity, ease: "linear" },
              scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }}
          >
            🔐
          </motion.div>
          <h1 className="text-3xl font-bold text-white mb-2">Admin Portal</h1>
          <p className="text-gray-300">Artify Dashboard Access</p>
        </motion.div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <label className="block text-sm font-medium text-gray-200 mb-2">
              👤 Admin Username
            </label>
            <input
              type="email"
              name="username"
              value={credentials.username}
              onChange={handleInputChange}
              placeholder="Enter admin email"
              required
              className="input input-bordered w-full glass-morphism text-white placeholder-gray-400 focus:ring-4 focus:ring-purple-500/50 transition-all duration-300"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <label className="block text-sm font-medium text-gray-200 mb-2">
              🔑 Admin Password
            </label>
            <input
              type="password"
              name="password"
              value={credentials.password}
              onChange={handleInputChange}
              placeholder="Enter admin password"
              required
              className="input input-bordered w-full glass-morphism text-white placeholder-gray-400 focus:ring-4 focus:ring-purple-500/50 transition-all duration-300"
            />
          </motion.div>

          <motion.button
            type="submit"
            disabled={loading}
            className="btn w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-indigo-600 hover:to-purple-600 text-white border-0 btn-3d text-lg py-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            whileHover={{ scale: loading ? 1 : 1.05, rotateZ: 1 }}
            whileTap={{ scale: 0.95 }}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="loading loading-spinner loading-sm"></span>
                Authenticating...
              </span>
            ) : (
              '🚀 Access Dashboard'
            )}
          </motion.button>
        </form>

        {/* Demo Credentials */}
        <motion.div 
          className="mt-8 p-4 glass-morphism rounded-xl border border-yellow-500/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <h3 className="text-yellow-300 font-semibold mb-2 flex items-center gap-2">
            ⚡ Demo Credentials
          </h3>
          <div className="text-sm text-gray-300 space-y-1">
            <p><strong>Username:</strong> admin@artify.com</p>
            <p><strong>Password:</strong> Artify@Admin2024</p>
          </div>
        </motion.div>

        {/* Back to Home */}
        <motion.div 
          className="text-center mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <motion.a
            href="/"
            className="text-gray-400 hover:text-white transition-colors duration-300 text-sm"
            whileHover={{ scale: 1.05 }}
          >
            ← Back to Home
          </motion.a>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;