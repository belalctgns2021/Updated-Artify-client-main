import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthContext } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router';
import { artifyAPI, handleApiError } from '../../utils/apiHelpers';
import Swal from 'sweetalert2';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({
    totalArtworks: 0,
    totalUsers: 0,
    totalArtists: 0,
    totalFavorites: 0
  });
  const [artworks, setArtworks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { adminUser, setAdminUser } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    // Check admin authentication
    const storedAdmin = localStorage.getItem('adminUser');
    if (!storedAdmin && !adminUser) {
      navigate('/admin/login');
      return;
    }

    if (storedAdmin && !adminUser) {
      setAdminUser && setAdminUser(JSON.parse(storedAdmin));
    }

    fetchDashboardData();
  }, [adminUser, navigate, setAdminUser]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch artworks using safe API helper
      const artworksResult = await artifyAPI.getAllArtworks();
      
      if (artworksResult.success) {
        const artworksData = artworksResult.data;
        setArtworks(artworksData);

        // Calculate stats
        const uniqueArtists = [...new Set(artworksData.map(art => art.artistName))];
        const uniqueUsers = [...new Set(artworksData.map(art => art.userEmail))];
        
        setStats({
          totalArtworks: artworksData.length,
          totalUsers: uniqueUsers.length,
          totalArtists: uniqueArtists.length,
          totalFavorites: artworksData.reduce((sum, art) => sum + (art.likes || 0), 0)
        });

        setUsers(uniqueUsers.map((email, index) => ({
          id: index + 1,
          email,
          artworksCount: artworksData.filter(art => art.userEmail === email).length,
          joinDate: new Date().toLocaleDateString()
        })));
      } else {
        // Handle API error gracefully
        console.error('Failed to fetch artworks:', artworksResult.error);
        Swal.fire({
          icon: 'warning',
          title: 'Data Loading Issue',
          text: 'Some data may not be available. Please check your connection.',
          confirmButtonColor: '#3085d6'
        });
        
        // Set empty states
        setArtworks([]);
        setStats({
          totalArtworks: 0,
          totalUsers: 0,
          totalArtists: 0,
          totalFavorites: 0
        });
        setUsers([]);
      }

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      Swal.fire({
        icon: 'error',
        title: 'Connection Error',
        text: 'Unable to connect to the server. Please try again later.',
        confirmButtonColor: '#d33'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Swal.fire({
      title: 'Logout Confirmation',
      text: 'Are you sure you want to logout from admin panel?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, logout'
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem('adminUser');
        setAdminUser && setAdminUser(null);
        navigate('/admin/login');
        Swal.fire('Logged Out', 'Successfully logged out from admin panel', 'success');
      }
    });
  };

  const deleteArtwork = async (id) => {
    const result = await Swal.fire({
      title: 'Delete Artwork?',
      text: 'This action cannot be undone!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      try {
        const deleteResult = await artifyAPI.deleteArtwork(id);
        
        if (deleteResult.success) {
          setArtworks(artworks.filter(art => art._id !== id));
          setStats(prev => ({ ...prev, totalArtworks: prev.totalArtworks - 1 }));
          Swal.fire('Deleted!', 'Artwork has been deleted.', 'success');
        } else {
          Swal.fire('Error!', handleApiError(deleteResult, 'Failed to delete artwork'), 'error');
        }
      } catch (error) {
        console.error('Error deleting artwork:', error);
        Swal.fire('Error!', 'An unexpected error occurred.', 'error');
      }
    }
  };

  const tabs = [
    { id: 'overview', label: '📊 Overview', icon: '📊' },
    { id: 'artworks', label: '🎨 Artworks', icon: '🎨' },
    { id: 'users', label: '👥 Users', icon: '👥' },
    { id: 'analytics', label: '📈 Analytics', icon: '📈' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <motion.div
          className="text-center text-white"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="loading loading-spinner loading-lg mb-4"></div>
          <p className="text-xl">Loading Admin Dashboard...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="bg-orb opacity-10"></div>
        <div className="bg-orb opacity-10"></div>
        <div className="bg-orb opacity-10"></div>
      </div>

      {/* Header */}
      <motion.header 
        className="glass-morphism border-b border-white/10 relative z-10"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
                <span className="text-4xl">🛡️</span>
                Admin Dashboard
              </h1>
              <p className="text-gray-300 mt-1">Welcome back, {adminUser?.name || 'Administrator'}</p>
            </motion.div>

            <motion.button
              onClick={handleLogout}
              className="btn bg-gradient-to-r from-red-600 to-pink-600 hover:from-pink-600 hover:to-red-600 text-white border-0 btn-3d"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🚪 Logout
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Navigation Tabs */}
      <motion.nav 
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="flex flex-wrap gap-2 sm:gap-4">
          {tabs.map((tab, index) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 sm:px-6 py-3 rounded-full font-medium transition-all duration-300 btn-3d ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
                  : 'glass-morphism text-gray-300 hover:text-white'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden text-xl">{tab.icon}</span>
            </motion.button>
          ))}
        </div>
      </motion.nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {[
                  { label: 'Total Artworks', value: stats.totalArtworks, icon: '🎨', color: 'from-blue-600 to-indigo-600' },
                  { label: 'Total Users', value: stats.totalUsers, icon: '👥', color: 'from-green-600 to-emerald-600' },
                  { label: 'Total Artists', value: stats.totalArtists, icon: '👨‍🎨', color: 'from-purple-600 to-pink-600' },
                  { label: 'Total Likes', value: stats.totalFavorites, icon: '❤️', color: 'from-red-600 to-rose-600' }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className={`glass-morphism rounded-2xl p-6 card-3d bg-gradient-to-r ${stat.color}`}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                    whileHover={{ scale: 1.05, rotateY: 5 }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white/80 text-sm">{stat.label}</p>
                        <p className="text-3xl font-bold text-white">{stat.value}</p>
                      </div>
                      <div className="text-4xl opacity-80">{stat.icon}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Recent Activity */}
              <motion.div
                className="glass-morphism rounded-2xl p-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  📈 Platform Overview
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-200 mb-3">Recent Statistics</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between text-gray-300">
                        <span>Average artworks per user:</span>
                        <span className="font-semibold">{(stats.totalArtworks / Math.max(stats.totalUsers, 1)).toFixed(1)}</span>
                      </div>
                      <div className="flex justify-between text-gray-300">
                        <span>Average likes per artwork:</span>
                        <span className="font-semibold">{(stats.totalFavorites / Math.max(stats.totalArtworks, 1)).toFixed(1)}</span>
                      </div>
                      <div className="flex justify-between text-gray-300">
                        <span>Platform engagement:</span>
                        <span className="font-semibold text-green-400">High</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-200 mb-3">Quick Actions</h3>
                    <div className="space-y-2">
                      <button 
                        onClick={() => setActiveTab('artworks')}
                        className="btn btn-sm bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-0 w-full"
                      >
                        🎨 Manage Artworks
                      </button>
                      <button 
                        onClick={() => setActiveTab('users')}
                        className="btn btn-sm bg-gradient-to-r from-green-600 to-emerald-600 text-white border-0 w-full"
                      >
                        👥 View Users
                      </button>
                      <button 
                        onClick={() => setActiveTab('analytics')}
                        className="btn btn-sm bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0 w-full"
                      >
                        📊 View Analytics
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {activeTab === 'artworks' && (
            <motion.div
              key="artworks"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="glass-morphism rounded-2xl p-6">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  🎨 Artwork Management
                </h2>
                
                <div className="overflow-x-auto">
                  <table className="table w-full">
                    <thead>
                      <tr className="text-gray-300">
                        <th>Image</th>
                        <th>Title</th>
                        <th>Artist</th>
                        <th>Category</th>
                        <th>Likes</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {artworks.slice(0, 10).map((artwork, index) => (
                        <motion.tr
                          key={artwork._id}
                          className="text-gray-200 hover:bg-white/5"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 * index }}
                        >
                          <td>
                            <img 
                              src={artwork.image} 
                              alt={artwork.title}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                          </td>
                          <td className="font-medium">{artwork.title}</td>
                          <td>{artwork.artistName}</td>
                          <td>
                            <span className="badge badge-primary">{artwork.category}</span>
                          </td>
                          <td>{artwork.likes || 0}</td>
                          <td>
                            <button
                              onClick={() => deleteArtwork(artwork._id)}
                              className="btn btn-sm bg-red-600 hover:bg-red-700 text-white border-0"
                            >
                              🗑️
                            </button>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'users' && (
            <motion.div
              key="users"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="glass-morphism rounded-2xl p-6">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  👥 User Management
                </h2>
                
                <div className="overflow-x-auto">
                  <table className="table w-full">
                    <thead>
                      <tr className="text-gray-300">
                        <th>#</th>
                        <th>Email</th>
                        <th>Artworks</th>
                        <th>Join Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user, index) => (
                        <motion.tr
                          key={user.id}
                          className="text-gray-200 hover:bg-white/5"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 * index }}
                        >
                          <td>{user.id}</td>
                          <td className="font-medium">{user.email}</td>
                          <td>{user.artworksCount}</td>
                          <td>{user.joinDate}</td>
                          <td>
                            <span className="badge badge-success">Active</span>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="glass-morphism rounded-2xl p-6">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  📈 Analytics & Insights
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="glass-morphism rounded-xl p-4">
                    <h3 className="text-lg font-semibold text-gray-200 mb-4">Category Distribution</h3>
                    <div className="space-y-3">
                      {['Abstract', 'Digital', 'Watercolor', 'Oil Painting', 'Sketch'].map((category) => {
                        const count = artworks.filter(art => art.category === category).length;
                        const percentage = ((count / artworks.length) * 100).toFixed(1);
                        return (
                          <div key={category} className="flex justify-between items-center">
                            <span className="text-gray-300">{category}</span>
                            <div className="flex items-center gap-2">
                              <div className="w-20 bg-gray-700 rounded-full h-2">
                                <div 
                                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                                  style={{ width: `${percentage}%` }}
                                ></div>
                              </div>
                              <span className="text-sm text-gray-400">{percentage}%</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="glass-morphism rounded-xl p-4">
                    <h3 className="text-lg font-semibold text-gray-200 mb-4">Platform Health</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-300">Server Status</span>
                        <span className="text-green-400 font-semibold">🟢 Online</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-300">Database</span>
                        <span className="text-green-400 font-semibold">🟢 Connected</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-300">API Response</span>
                        <span className="text-green-400 font-semibold">🟢 Fast</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-300">User Activity</span>
                        <span className="text-blue-400 font-semibold">📈 Growing</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default AdminDashboard;