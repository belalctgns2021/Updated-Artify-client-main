

import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

const MyGallery = () => {
  const { User } = useContext(AuthContext);
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedArt, setSelectedArt] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (User) {
      fetch(`https://artify-server-main.vercel.app/my-artworks?email=${User.email}`)
        .then((res) => res.json())
        .then((data) => {
          setModels(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [User]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      background: 'rgba(255, 255, 255, 0.95)',
      backdrop: 'rgba(0, 0, 0, 0.4)'
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(`https://artify-server-main.vercel.app/artifys/${id}`, {
          method: "DELETE",
        });
        const data = await res.json();

        if (data.deletedCount > 0) {
          setModels(models.filter((art) => art._id !== id));
          Swal.fire("Deleted!", "Your artwork has been deleted.", "success");
        }
      } catch (err) {
        console.error(err);
        Swal.fire("Error!", "Failed to delete artwork.", "error");
      }
    }
  };

  const openModal = (art) => {
    setSelectedArt(art);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedArt(null);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const title = e.target.title.value;
    const medium = e.target.medium.value;
    const image = e.target.image.value;
    const description = e.target.description.value;

    try {
      const res = await fetch(
        `https://artify-server-main.vercel.app/artifys/${selectedArt._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, medium, image, description }),
        }
      );
      const data = await res.json();

      if (data.modifiedCount > 0) {
        setModels(
          models.map((a) =>
            a._id === selectedArt._id ? { ...a, title, medium, image, description } : a
          )
        );
        Swal.fire("Updated!", "Your artwork has been updated.", "success");
        closeModal();
      }
    } catch (err) {
      console.error(err);
      Swal.fire("Error!", "Failed to update artwork.", "error");
    }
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
          <p className="text-lg text-gray-600">Loading your gallery...</p>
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
        <motion.h1 
          className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 sm:mb-12 text-indigo-400 text-center drop-shadow-lg"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          whileHover={{ scale: 1.05, rotateY: 5 }}
        >
          🎨 My Gallery
        </motion.h1>

        {models.length === 0 ? (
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
              🖼️
            </motion.div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">No artworks yet</h2>
            <p className="text-gray-500 mb-8">Start building your gallery by adding your first artwork!</p>
            <motion.a
              href="/addart"
              className="btn bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-8 py-3 rounded-full btn-3d"
              whileHover={{ scale: 1.05, rotateZ: 2 }}
              whileTap={{ scale: 0.95 }}
            >
              Add Your First Artwork
            </motion.a>
          </motion.div>
        ) : (
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {models.map((art, index) => (
              <motion.div
                key={art._id}
                className="card-3d glass-morphism rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl stagger-item"
                initial={{ opacity: 0, y: 50, rotateY: -10 }}
                animate={{ opacity: 1, y: 0, rotateY: 0 }}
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
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-white text-sm font-medium truncate">
                        {art.title}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <motion.div 
                  className="p-4 sm:p-6 bg-white/90 backdrop-blur-sm"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <h2 className="text-lg sm:text-xl font-semibold mb-2 text-gray-800 line-clamp-2">
                    {art.title}
                  </h2>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-1">
                    {art.medium}
                  </p>

                  {/* Action Buttons */}
                  <div className="flex gap-2 sm:gap-3">
                    <motion.button
                      onClick={() => openModal(art)}
                      className="flex-1 px-3 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg hover:from-indigo-500 hover:to-blue-500 transition-all duration-300 btn-3d text-sm font-medium"
                      whileHover={{ scale: 1.05, rotateZ: 1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      ✏️ Edit
                    </motion.button>
                    <motion.button
                      onClick={() => handleDelete(art._id)}
                      className="flex-1 px-3 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg hover:from-pink-500 hover:to-red-500 transition-all duration-300 btn-3d text-sm font-medium"
                      whileHover={{ scale: 1.05, rotateZ: -1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      🗑️ Delete
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Update Modal */}
        <AnimatePresence>
          {isModalOpen && selectedArt && (
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
            >
              <motion.div
                className="glass-morphism rounded-2xl p-6 sm:p-8 w-full max-w-md shadow-2xl"
                initial={{ opacity: 0, scale: 0.8, rotateY: -10 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.8, rotateY: 10 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                onClick={(e) => e.stopPropagation()}
              >
                <motion.h3 
                  className="font-bold text-xl sm:text-2xl mb-6 text-gray-800 text-center"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  ✨ Update Artwork
                </motion.h3>

                <form onSubmit={handleUpdate} className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      🎨 Title
                    </label>
                    <input
                      type="text"
                      name="title"
                      defaultValue={selectedArt?.title}
                      placeholder="Artwork title"
                      className="input input-bordered w-full glass-morphism focus:ring-4 focus:ring-indigo-300"
                      required
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      🖌️ Medium
                    </label>
                    <input
                      type="text"
                      name="medium"
                      defaultValue={selectedArt?.medium}
                      placeholder="Medium/Tools used"
                      className="input input-bordered w-full glass-morphism focus:ring-4 focus:ring-indigo-300"
                      required
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      🖼️ Image URL
                    </label>
                    <input
                      type="url"
                      name="image"
                      defaultValue={selectedArt?.image}
                      placeholder="Image URL"
                      className="input input-bordered w-full glass-morphism focus:ring-4 focus:ring-indigo-300"
                      required
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      📝 Description
                    </label>
                    <textarea
                      name="description"
                      defaultValue={selectedArt?.description}
                      placeholder="Artwork description"
                      rows={3}
                      className="textarea textarea-bordered w-full glass-morphism focus:ring-4 focus:ring-indigo-300 resize-none"
                    />
                  </motion.div>

                  <motion.div 
                    className="flex gap-3 pt-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <motion.button
                      type="submit"
                      className="flex-1 btn bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-emerald-500 hover:to-green-500 btn-3d"
                      whileHover={{ scale: 1.05, rotateZ: 1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      💾 Update
                    </motion.button>
                    <motion.button
                      type="button"
                      onClick={closeModal}
                      className="flex-1 btn bg-gradient-to-r from-gray-500 to-slate-500 text-white hover:from-slate-500 hover:to-gray-500 btn-3d"
                      whileHover={{ scale: 1.05, rotateZ: -1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      ❌ Cancel
                    </motion.button>
                  </motion.div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MyGallery;
