import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router';
import Banner from './Banner';
import Artists from './Artists';
import CommunityHighlights from './CommunityHighlights';
import FeaturedArtworks from './FeaturedArtworks';
import { artifyAPI, handleApiError } from '../utils/apiHelpers';

const Home = () => {
  const [featuredArtworks, setFeaturedArtworks] = useState([]);
  const [allArtworks, setAllArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    totalArtworks: 0,
    totalArtists: 0,
    totalUsers: 0,
    totalLikes: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [featuredResult, allResult] = await Promise.all([
          artifyAPI.getLatestArtworks(),
          artifyAPI.getAllArtworks()
        ]);
        
        if (featuredResult.success) {
          setFeaturedArtworks(featuredResult.data.slice(0, 8));
        }
        
        if (allResult.success) {
          const artworks = allResult.data;
          setAllArtworks(artworks);
          
          // Calculate statistics
          const uniqueArtists = [...new Set(artworks.map(art => art.artistName))];
          const uniqueUsers = [...new Set(artworks.map(art => art.userEmail))];
          const totalLikes = artworks.reduce((sum, art) => sum + (art.likes || 0), 0);
          
          setStats({
            totalArtworks: artworks.length,
            totalArtists: uniqueArtists.length,
            totalUsers: uniqueUsers.length,
            totalLikes
          });
          
          if (!featuredResult.success) {
            setFeaturedArtworks(artworks.slice(0, 8));
          }
        } else {
          setError(handleApiError(allResult, 'Failed to load artworks'));
        }
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Unable to load content. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const categories = [
    { name: 'Abstract', icon: '🎨', count: allArtworks.filter(art => art.category === 'Abstract').length },
    { name: 'Digital', icon: '💻', count: allArtworks.filter(art => art.category === 'Digital').length },
    { name: 'Watercolor', icon: '🖌️', count: allArtworks.filter(art => art.category === 'Watercolor').length },
    { name: 'Oil Painting', icon: '🖼️', count: allArtworks.filter(art => art.category === 'Oil Painting').length },
    { name: 'Sketch', icon: '✏️', count: allArtworks.filter(art => art.category === 'Sketch').length }
  ];

  const popularArtworks = allArtworks
    .sort((a, b) => (b.likes || 0) - (a.likes || 0))
    .slice(0, 4);

  return (
    <motion.div 
      className="relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Background orbs for the entire page */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="bg-orb"></div>
        <div className="bg-orb"></div>
        <div className="bg-orb"></div>
      </div>

      {/* Page content */}
      <div className="relative z-10">
        {/* Section 1: Hero Banner */}
        <Banner />
        
        {/* Section 2: Platform Statistics */}
        <motion.section
          className="py-16 bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Platform at a Glance
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Join thousands of artists and art enthusiasts in our thriving creative community
              </p>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Artworks', value: stats.totalArtworks, icon: '🎨', color: 'from-blue-500 to-indigo-600' },
                { label: 'Artists', value: stats.totalArtists, icon: '👨‍🎨', color: 'from-purple-500 to-pink-600' },
                { label: 'Community', value: stats.totalUsers, icon: '👥', color: 'from-green-500 to-emerald-600' },
                { label: 'Total Likes', value: stats.totalLikes, icon: '❤️', color: 'from-red-500 to-rose-600' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className={`glass-morphism rounded-2xl p-6 text-center card-3d bg-gradient-to-r ${stat.color}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                >
                  <div className="text-4xl mb-2">{stat.icon}</div>
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-white/80 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Section 3: Featured Artworks */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {loading ? (
            <div className="py-16 text-center">
              <div className="loading loading-spinner loading-lg text-indigo-500 mb-4"></div>
              <p className="text-gray-600">Loading featured artworks...</p>
            </div>
          ) : error ? (
            <div className="py-16 text-center">
              <div className="text-6xl mb-4">😔</div>
              <p className="text-red-500 mb-4">{error}</p>
              <button 
                onClick={() => window.location.reload()} 
                className="btn bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
              >
                Try Again
              </button>
            </div>
          ) : (
            <FeaturedArtworks artworks={featuredArtworks} />
          )}
        </motion.div>

        {/* Section 4: Art Categories Overview */}
        <motion.section
          className="py-16 bg-white"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Explore Art Categories
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover diverse artistic styles and mediums from our talented community
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {categories.map((category, index) => (
                <motion.div
                  key={category.name}
                  className="glass-morphism rounded-xl p-6 text-center card-3d hover:shadow-2xl transition-all duration-300"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                >
                  <div className="text-4xl mb-3">{category.icon}</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.name}</h3>
                  <p className="text-sm text-gray-600">{category.count} artworks</p>
                  <NavLink
                    to="/exploreartworks"
                    className="btn btn-sm bg-gradient-to-r from-indigo-500 to-purple-500 text-white mt-3 border-0"
                  >
                    Explore
                  </NavLink>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Section 5: Popular This Week */}
        <motion.section
          className="py-16 bg-gradient-to-br from-purple-50 to-indigo-50"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                🔥 Popular This Week
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Most loved artworks by our community
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {popularArtworks.map((artwork, index) => (
                <motion.div
                  key={artwork._id}
                  className="glass-morphism rounded-xl overflow-hidden card-3d hover:shadow-2xl transition-all duration-300"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                >
                  <div className="aspect-w-4 aspect-h-3">
                    <img
                      src={artwork.image}
                      alt={artwork.title}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">{artwork.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">by {artwork.artistName}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
                        {artwork.category}
                      </span>
                      <div className="flex items-center gap-1 text-red-500">
                        <span>❤️</span>
                        <span className="text-sm">{artwork.likes || 0}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Section 6: Artist Spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Artists />
        </motion.div>
        
        {/* Section 7: Community Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <CommunityHighlights />
        </motion.div>

        {/* Section 8: Newsletter Signup */}
        <motion.section
          className="py-16 bg-gradient-to-r from-indigo-600 to-purple-600"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Stay Inspired
            </h2>
            <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
              Get weekly updates on new artworks, featured artists, and exclusive content
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-full border-0 focus:ring-2 focus:ring-white/50 outline-none"
              />
              <button className="btn bg-white text-indigo-600 hover:bg-gray-100 rounded-full px-8 border-0 btn-3d">
                Subscribe
              </button>
            </div>
          </div>
        </motion.section>

        {/* Section 9: Art Techniques Guide */}
        <motion.section
          className="py-16 bg-white"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Learn Art Techniques
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Master different artistic techniques with our comprehensive guides
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Digital Art Mastery",
                  description: "Learn professional digital painting techniques and tools",
                  icon: "💻",
                  color: "from-blue-500 to-indigo-600"
                },
                {
                  title: "Watercolor Basics",
                  description: "Master the flowing beauty of watercolor painting",
                  icon: "🎨",
                  color: "from-green-500 to-emerald-600"
                },
                {
                  title: "Abstract Expression",
                  description: "Explore emotions through abstract art forms",
                  icon: "🌈",
                  color: "from-purple-500 to-pink-600"
                }
              ].map((technique, index) => (
                <motion.div
                  key={technique.title}
                  className={`glass-morphism rounded-xl p-6 card-3d bg-gradient-to-r ${technique.color}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                >
                  <div className="text-4xl mb-4">{technique.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{technique.title}</h3>
                  <p className="text-white/90 mb-4">{technique.description}</p>
                  <button className="btn bg-white/20 text-white hover:bg-white/30 border-0 rounded-full">
                    Learn More
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Section 10: Success Stories */}
        <motion.section
          className="py-16 bg-gradient-to-br from-gray-50 to-blue-50"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Success Stories
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Hear from artists who've found success and inspiration in our community
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  name: "Sarah Chen",
                  role: "Digital Artist",
                  quote: "Artify 3D helped me showcase my work and connect with collectors worldwide.",
                  avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
                },
                {
                  name: "Michael Rodriguez",
                  role: "Watercolor Artist",
                  quote: "The community feedback and exposure here transformed my artistic journey.",
                  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
                },
                {
                  name: "Emma Thompson",
                  role: "Abstract Artist",
                  quote: "I've sold more artwork through Artify than any other platform.",
                  avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
                }
              ].map((story, index) => (
                <motion.div
                  key={story.name}
                  className="glass-morphism rounded-xl p-6 card-3d"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                >
                  <div className="flex items-center mb-4">
                    <img
                      src={story.avatar}
                      alt={story.name}
                      className="w-12 h-12 rounded-full mr-4"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900">{story.name}</h3>
                      <p className="text-sm text-gray-600">{story.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 italic">"{story.quote}"</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
}; 

export default Home;