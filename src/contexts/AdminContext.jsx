import React, { createContext, useState, useEffect } from 'react';

export const AdminContext = createContext();

const AdminProvider = ({ children }) => {
  const [adminUser, setAdminUser] = useState(null);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  useEffect(() => {
    // Check if admin is logged in on app start
    const storedAdmin = localStorage.getItem('adminUser');
    if (storedAdmin) {
      try {
        const adminData = JSON.parse(storedAdmin);
        setAdminUser(adminData);
        setIsAdminAuthenticated(true);
      } catch (error) {
        console.error('Error parsing admin data:', error);
        localStorage.removeItem('adminUser');
      }
    }
  }, []);

  const loginAdmin = (adminData) => {
    setAdminUser(adminData);
    setIsAdminAuthenticated(true);
    localStorage.setItem('adminUser', JSON.stringify(adminData));
  };

  const logoutAdmin = () => {
    setAdminUser(null);
    setIsAdminAuthenticated(false);
    localStorage.removeItem('adminUser');
  };

  const value = {
    adminUser,
    setAdminUser,
    isAdminAuthenticated,
    loginAdmin,
    logoutAdmin
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};

export default AdminProvider;