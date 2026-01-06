

import React from 'react';
import { motion } from 'framer-motion';
import ImageGallery from 'react-image-gallery';
import "react-image-gallery/styles/css/image-gallery.css";

const Banner = () => {
  const images = [
    {
      original: 'https://images.unsplash.com/photo-1532004296989-85c25ce3f6aa?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      thumbnail: 'https://images.unsplash.com/photo-1532004296989-85c25ce3f6aa?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      description: 'Discover Amazing Artworks'
    },
    {
      original: 'https://images.unsplash.com/photo-1532062493181-1b3cff68c8fd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      thumbnail: 'https://images.unsplash.com/photo-1532062493181-1b3cff68c8fd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      description: 'Express Your Creativity'
    },
    {
      original: 'https://images.unsplash.com/photo-1529335368860-022a22e0a944?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      thumbnail: 'https://images.unsplash.com/photo-1529335368860-022a22e0a944?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      description: 'Join Our Art Community'
    },
  ];
  
  return (
    <section className="relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="bg-orb"></div>
        <div className="bg-orb"></div>
        <div className="bg-orb"></div>
      </div>

      {/* Hero Content Overlay */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <motion.div 
          className="text-center px-4 sm:px-6 lg:px-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.h1 
            className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white drop-shadow-2xl mb-4 sm:mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            whileHover={{ scale: 1.05, rotateY: 5 }}
          >
            <span className="bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Artify 3D
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-lg sm:text-xl lg:text-2xl text-white/90 drop-shadow-lg mb-6 sm:mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            Discover, Create, and Share Amazing Artworks in a Stunning 3D Experience
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <motion.a
              href="/exploreartworks"
              className="btn bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-2xl btn-3d border-0"
              whileHover={{ scale: 1.05, rotateZ: 2 }}
              whileTap={{ scale: 0.95 }}
            >
              🎨 Explore Gallery
            </motion.a>
            
            <motion.a
              href="/addart"
              className="btn bg-gradient-to-r from-pink-500 to-red-500 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-2xl btn-3d border-0"
              whileHover={{ scale: 1.05, rotateZ: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              ✨ Add Artwork
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Enhanced Image Gallery */}
      <motion.div 
        className="banner-slider relative z-0"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="perspective-container">
          <motion.div
            whileHover={{ scale: 1.02, rotateY: 1 }}
            transition={{ duration: 0.3 }}
          >
            <ImageGallery 
              items={images} 
              showThumbnails={false} 
              showFullscreenButton={false}
              showPlayButton={false}
              showNav={true}
              slideInterval={5000}
              slideDuration={800}
              autoPlay={true}
              renderItem={(item) => (
                <div className="relative">
                  <img 
                    src={item.original} 
                    alt={item.description}
                    className="w-full h-[400px] sm:h-[500px] lg:h-[600px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>
                </div>
              )}
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Floating Elements */}
      <motion.div
        className="absolute top-10 left-10 text-white/20 text-6xl pointer-events-none z-5"
        animate={{ 
          rotate: [0, 360],
          y: [0, -20, 0]
        }}
        transition={{ 
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        🎨
      </motion.div>

      <motion.div
        className="absolute bottom-10 right-10 text-white/20 text-4xl pointer-events-none z-5"
        animate={{ 
          rotate: [360, 0],
          y: [0, 15, 0]
        }}
        transition={{ 
          rotate: { duration: 15, repeat: Infinity, ease: "linear" },
          y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        ✨
      </motion.div>

      <motion.div
        className="absolute top-1/2 left-5 text-white/15 text-5xl pointer-events-none z-5"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360]
        }}
        transition={{ 
          scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 25, repeat: Infinity, ease: "linear" }
        }}
      >
        🖼️
      </motion.div>
    </section>
  );
};

export default Banner;
