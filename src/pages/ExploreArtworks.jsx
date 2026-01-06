


import React, { useState, useEffect } from 'react';
import { NavLink, useLoaderData } from 'react-router';
import { motion } from 'framer-motion';

const ExploreArtworks = () => {
  const data = useLoaderData();
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const categories = [
    'All',
    'Abstract',
    'Digital',
    'Watercolor',
    'Illustration',
    'Oil Painting',
    'Sketch',
  ];

  const filteredArtworks = data.filter((art) => {
    const matchesSearch =
      art.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.artistName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'All' || art.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="py-8 sm:py-16 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="bg-orb"></div>
        <div className="bg-orb"></div>
        <div className="bg-orb"></div>
      </div>

      <div className="relative z-10">
        {/* Header Section */}
        <motion.div 
          className="text-center mb-8 sm:mb-12 px-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-indigo-400 drop-shadow-lg mb-6"
            whileHover={{ scale: 1.05, rotateX: 5 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            Explore Artworks
          </motion.h2>

          {/* Search Input */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-6"
          >
            <input
              type="text"
              placeholder="Search by title or artist..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full max-w-md px-6 py-3 border-2 border-purple-200 rounded-full focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:border-indigo-500 transition-all duration-300 glass-morphism text-gray-700 placeholder-gray-500"
            />
          </motion.div>

          {/* Category Filters */}
          <motion.div 
            className="flex flex-wrap justify-center gap-2 sm:gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            {categories.map((cat, index) => (
              <motion.button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium border-2 transition-all duration-300 btn-3d ${
                  category === cat
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg scale-105 border-transparent'
                    : 'glass-morphism text-gray-700 hover:bg-indigo-100 border-indigo-200 hover:border-indigo-400'
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.3 }}
                whileHover={{ scale: 1.05, rotateZ: 1 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat}
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        {/* Artworks Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {filteredArtworks.length > 0 ? (
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              {filteredArtworks.map((art, index) => (
                <motion.div
                  key={art._id}
                  className="card-3d glass-morphism rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl stagger-item"
                  initial={{ opacity: 0, y: 50, rotateY: -10 }}
                  animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 50, rotateY: 0 }}
                  transition={{ 
                    delay: index * 0.1, 
                    duration: 0.6,
                    type: "spring",
                    stiffness: 100 
                  }}
                  whileHover={{ 
                    scale: 1.05, 
                    rotateY: 5, 
                    rotateX: 5,
                    y: -10,
                    transition: { duration: 0.3 }
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Image Container */}
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={art.image}
                      alt={art.title}
                      className="w-full h-48 sm:h-56 object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  {/* Content */}
                  <motion.div 
                    className="p-4 sm:p-6 text-left bg-white/90 backdrop-blur-sm"
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2 line-clamp-2">
                      {art.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3">
                      By {art.artistName}
                    </p>

                    <motion.span 
                      className="inline-block bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 text-xs px-3 py-1 rounded-full mb-4 font-medium"
                      whileHover={{ scale: 1.05 }}
                    >
                      {art.category}
                    </motion.span>

                    <div className="flex justify-center">
                      <NavLink to={`/artDetail/${art._id}`}>
                        <motion.button 
                          className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-sm px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 btn-3d"
                          whileHover={{ scale: 1.05, rotateZ: 1 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          View Details
                        </motion.button>
                      </NavLink>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              className="text-center py-16"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                className="text-6xl mb-4"
                animate={{ rotateY: [0, 360] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                🎨
              </motion.div>
              <p className="text-xl text-gray-500 mb-4">No artworks found</p>
              <p className="text-gray-400">Try adjusting your search or category filter</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ExploreArtworks;
