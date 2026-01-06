import React, { use, useEffect, useState } from 'react';
import { NavLink } from 'react-router';
import { AuthContext } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

const Navbar = () => {
  const { User, signOutUser } = use(AuthContext);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const html = document.querySelector("html");
    html.setAttribute("data-theme", theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleTheme = (checked) => {
    setTheme(checked ? 'dark' : 'light');
  };

  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "Logged Out!",
          text: "You have successfully logged out.",
          timer: 1500,
          showConfirmButton: false,
          timerProgressBar: true,
        });
      });
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/exploreartworks', label: 'Explore Artworks' },
    ...(User ? [
      { to: '/addart', label: 'Add Artwork' },
      { to: '/gallery', label: 'My Gallery' },
      { to: '/favorites', label: 'My Favorites' }
    ] : [])
  ];

  return (
    <motion.nav 
      className="perspective-container relative"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
    >
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="bg-orb"></div>
        <div className="bg-orb"></div>
        <div className="bg-orb"></div>
      </div>

      <div className="navbar glass-morphism bg-gradient-to-r from-indigo-700/90 via-purple-700/90 to-pink-600/90 text-white shadow-2xl relative z-10">
        <div className="navbar-start">
          {/* Mobile menu button */}
          <motion.div 
            className="dropdown lg:hidden"
            whileTap={{ scale: 0.95 }}
          >
            <motion.button
              tabIndex={0}
              className="btn btn-ghost btn-circle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              whileHover={{ rotateZ: 5 }}
              whileTap={{ rotateZ: -5 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
              </svg>
            </motion.button>
            
            {/* Mobile dropdown menu */}
            <motion.ul
              tabIndex={0}
              className={`menu menu-sm dropdown-content glass-morphism rounded-box z-50 mt-3 w-64 p-4 shadow-2xl ${isMenuOpen ? 'block' : 'hidden'}`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: isMenuOpen ? 1 : 0, y: isMenuOpen ? 0 : -20 }}
              transition={{ duration: 0.2 }}
            >
              {navLinks.map((link, index) => (
                <motion.li 
                  key={link.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <NavLink
                    to={link.to}
                    className="text-white hover:text-pink-300 hover:bg-white/10 rounded-lg transition-all duration-300 py-3 px-4"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05, rotateY: 5 }}
            whileTap={{ scale: 0.95 }}
            className="btn btn-ghost text-2xl font-bold bg-gradient-to-r from-yellow-300 to-pink-400 bg-clip-text text-transparent"
          >
            Artify 3D
          </motion.div>
        </div>

        {/* Desktop menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 space-x-2">
            {navLinks.map((link, index) => (
              <motion.li 
                key={link.to}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <NavLink
                  to={link.to}
                  className={({ isActive }) => 
                    `btn-3d px-4 py-2 rounded-full transition-all duration-300 ${
                      isActive 
                        ? 'bg-white/20 text-yellow-300 shadow-lg' 
                        : 'hover:text-pink-300 hover:bg-white/10'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Right side controls */}
        <div className="navbar-end gap-3">
          {/* Theme toggle */}
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            <motion.input
              type="checkbox"
              checked={theme === 'dark'}
              onChange={(e) => handleTheme(e.target.checked)}
              className="toggle toggle-primary"
              whileTap={{ scale: 0.9 }}
            />
            <span className="text-sm">🌙</span>
          </motion.div>

          {/* User section */}
          {User ? (
            <motion.div 
              className="relative group"
              whileHover={{ scale: 1.05 }}
            >
              <motion.img
                src={User.photoURL || "https://i.ibb.co/3rYVZ7H/default-user.png"}
                alt="User"
                className="w-12 h-12 rounded-full cursor-pointer border-3 border-purple-400 shadow-lg"
                whileHover={{ rotateY: 10, rotateX: 5 }}
                transition={{ type: "spring", stiffness: 200 }}
              />

              {/* User dropdown */}
              <motion.div 
                className="absolute right-0 mt-2 w-48 glass-morphism rounded-xl p-4 opacity-0 group-hover:opacity-100 transition-all duration-300 z-50 shadow-2xl"
                initial={{ opacity: 0, y: -10, rotateX: -10 }}
                whileHover={{ opacity: 1, y: 0, rotateX: 0 }}
              >
                <p className="font-semibold text-center text-white mb-3 text-sm">
                  {User.displayName || "Unnamed User"}
                </p>
                <motion.button
                  onClick={handleSignOut}
                  className="btn btn-sm w-full rounded-full text-white bg-gradient-to-r from-red-500 to-pink-500 hover:from-pink-500 hover:to-red-500 btn-3d"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Logout
                </motion.button>
              </motion.div>
            </motion.div>
          ) : (
            <div className="flex gap-2">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <NavLink
                  to="/auth/login"
                  className="btn btn-sm rounded-full text-white bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-purple-500 hover:to-indigo-500 btn-3d border-0"
                >
                  Login
                </NavLink>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <NavLink
                  to="/auth/register"
                  className="btn btn-sm rounded-full text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:from-pink-500 hover:to-purple-500 btn-3d border-0"
                >
                  Register
                </NavLink>
              </motion.div>
            </div>
          )}

          {/* Admin Access Button */}
          <motion.div 
            whileHover={{ scale: 1.05 }} 
            whileTap={{ scale: 0.95 }}
            className="ml-2"
          >
            <NavLink
              to="/admin/login"
              className="btn btn-sm rounded-full text-white bg-gradient-to-r from-slate-600 to-gray-600 hover:from-gray-600 hover:to-slate-600 btn-3d border-0 flex items-center gap-1"
              title="Admin Access"
            >
              <span className="text-xs">🛡️</span>
              <span className="hidden sm:inline text-xs">Admin</span>
            </NavLink>
          </motion.div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;