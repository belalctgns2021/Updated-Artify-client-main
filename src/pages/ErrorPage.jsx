import React from "react";
import { Link, useRouteError } from "react-router";
import { motion } from "framer-motion";

const ErrorPage = () => {
  const error = useRouteError();
  
  // Determine error type and message
  const getErrorInfo = () => {
    if (error?.status === 404) {
      return {
        title: "404 - Page Not Found",
        message: "The page you're looking for doesn't exist.",
        emoji: "🔍"
      };
    } else if (error?.message?.includes('JSON')) {
      return {
        title: "Connection Error",
        message: "Unable to connect to the server. Please check your internet connection.",
        emoji: "🌐"
      };
    } else if (error?.message) {
      return {
        title: "Something went wrong",
        message: error.message,
        emoji: "⚠️"
      };
    } else {
      return {
        title: "Unexpected Error",
        message: "An unexpected error occurred. Please try again.",
        emoji: "💥"
      };
    }
  };

  const errorInfo = getErrorInfo();

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-pink-50 to-orange-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="bg-orb opacity-20"></div>
        <div className="bg-orb opacity-20"></div>
        <div className="bg-orb opacity-20"></div>
      </div>

      <motion.div 
        className="glass-morphism rounded-3xl p-8 w-full max-w-2xl shadow-2xl text-center relative z-10"
        initial={{ opacity: 0, y: 50, rotateY: -10 }}
        animate={{ opacity: 1, y: 0, rotateY: 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
      >
        <motion.div
          className="text-8xl mb-6"
          animate={{ 
            rotateY: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            rotateY: { duration: 4, repeat: Infinity, ease: "linear" },
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          {errorInfo.emoji}
        </motion.div>

        <motion.h1 
          className="text-3xl sm:text-4xl font-bold text-red-600 mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {errorInfo.title}
        </motion.h1>

        <motion.p 
          className="text-gray-600 mb-8 text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {errorInfo.message}
        </motion.p>

        {/* Error details for development */}
        {process.env.NODE_ENV === 'development' && error && (
          <motion.details 
            className="mb-6 text-left bg-gray-100 rounded-lg p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <summary className="cursor-pointer font-semibold text-gray-700 mb-2">
              🔍 Error Details (Development Mode)
            </summary>
            <div className="text-sm text-gray-600">
              <div className="mb-2">
                <strong>Status:</strong> {error.status || 'Unknown'}
              </div>
              <div className="mb-2">
                <strong>Status Text:</strong> {error.statusText || 'Unknown'}
              </div>
              {error.data && (
                <div>
                  <strong>Details:</strong> {JSON.stringify(error.data, null, 2)}
                </div>
              )}
            </div>
          </motion.details>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Link to="/">
              <motion.button
                className="btn bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-6 py-3 rounded-full btn-3d"
                whileHover={{ scale: 1.05, rotateZ: 1 }}
                whileTap={{ scale: 0.95 }}
              >
                🏠 Go Home
              </motion.button>
            </Link>
          </motion.div>

          <motion.button
            onClick={() => window.location.reload()}
            className="btn bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-full btn-3d"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.05, rotateZ: -1 }}
            whileTap={{ scale: 0.95 }}
          >
            🔄 Try Again
          </motion.button>
        </div>

        <motion.div 
          className="mt-8 flex justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <Link to="/exploreartworks">
            <motion.button
              className="btn btn-sm bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full"
              whileHover={{ scale: 1.05 }}
            >
              🎨 Explore Art
            </motion.button>
          </Link>
          
          <Link to="/auth/login">
            <motion.button
              className="btn btn-sm bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full"
              whileHover={{ scale: 1.05 }}
            >
              👤 Login
            </motion.button>
          </Link>
        </motion.div>

        <motion.p 
          className="text-sm text-gray-500 mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Need help? Contact our support team.
        </motion.p>
      </motion.div>
    </div>
  );
};

export default ErrorPage;
