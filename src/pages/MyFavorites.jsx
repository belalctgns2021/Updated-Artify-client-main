import React, { useEffect, useState, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";
import { AuthContext } from "../contexts/AuthContext";

const MyFavorites = () => {
  const { User } = useContext(AuthContext);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!User) return;
    fetch(`https://artify-server-main.vercel.app/favorites?email=${User.email}`)
      .then((res) => res.json())
      .then((data) => {
        setFavorites(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [User]);

  const handleRemove = (id) => {
    Swal.fire({
      title: "Remove Favorite?",
      text: "Are you sure you want to unfavorite this artwork?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, remove it!",
      background: 'rgba(255, 255, 255, 0.95)',
      backdrop: 'rgba(0, 0, 0, 0.4)'
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://artify-server-main.vercel.app/favorites/${id}`, 
          { method: "DELETE" })
          .then((res) => res.json())
          .then(() => {
            setFavorites(favorites.filter((fav) => fav._id !== id));
            Swal.fire("Removed!", "This artwork has been removed.", "success");
          })
          .catch((err) => {
            console.error(err);
            Swal.fire("Error!", "Failed to remove artwork.", "error");
          });
      }
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="loading loading-spinner loading-lg text-indigo-500 mb-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <p className="text-lg text-gray-600">Loading your favorites...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="bg-orb"></div>
        <div className="bg-orb"></div>
        <div className="bg-orb"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto py-8 sm:py-12 px-4 sm:px-6">
        <motion.h2 
          className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 sm:mb-12 text-indigo-400 text-center drop-shadow-lg"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          whileHover={{ scale: 1.05, rotateY: 5 }}
        >
          💖 My Favorites
        </motion.h2>

        {favorites.length === 0 ? (
          <motion.div 
            className="text-center py-16"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="text-8xl mb-6"
              animate={{ 
                rotateY: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                rotateY: { duration: 3, repeat: Infinity, ease: "linear" },
                scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              💔
            </motion.div>
            <h3 className="text-2xl font-semibold text-gray-700 mb-4">No favorites yet</h3>
            <p className="text-gray-500 mb-8">Start exploring artworks and add them to your favorites!</p>
            <motion.a
              href="/exploreartworks"
              className="btn bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-8 py-3 rounded-full btn-3d"
              whileHover={{ scale: 1.05, rotateZ: 2 }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Artworks
            </motion.a>
          </motion.div>
        ) : (
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <AnimatePresence>
              {favorites.map((fav, index) => (
                <motion.div
                  key={fav._id}
                  className="card-3d glass-morphism rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl"
                  initial={{ opacity: 0, y: 50, rotateY: -10 }}
                  animate={{ opacity: 1, y: 0, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.8, rotateY: 10 }}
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
                  layout
                >
                  {/* Image Container */}
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={fav.image}
                      alt={fav.title}
                      className="w-full h-48 sm:h-56 object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute top-4 right-4">
                        <motion.div
                          className="text-red-500 text-2xl"
                          animate={{ 
                            scale: [1, 1.2, 1],
                          }}
                          transition={{ 
                            duration: 2, 
                            repeat: Infinity, 
                            ease: "easeInOut" 
                          }}
                        >
                          💖
                        </motion.div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <motion.div 
                    className="p-4 sm:p-6 bg-white/90 backdrop-blur-sm"
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2 line-clamp-2">
                      {fav.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      Artist: {fav.artistName}
                    </p>

                    <motion.button
                      onClick={() => handleRemove(fav._id)}
                      className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-pink-500 hover:to-red-500 text-white font-semibold py-2 px-4 rounded-full transition-all duration-300 btn-3d"
                      whileHover={{ scale: 1.05, rotateZ: 1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      💔 Unfavorite
                    </motion.button>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Stats Section */}
        {favorites.length > 0 && (
          <motion.div 
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <motion.div 
              className="glass-morphism rounded-2xl p-6 inline-block"
              whileHover={{ scale: 1.05, rotateY: 5 }}
            >
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                Your Collection
              </h3>
              <p className="text-3xl font-bold text-indigo-500">
                {favorites.length} {favorites.length === 1 ? 'Artwork' : 'Artworks'}
              </p>
              <p className="text-gray-500 text-sm mt-1">
                Keep discovering amazing art!
              </p>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default MyFavorites;
