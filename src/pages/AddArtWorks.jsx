

import React, { useContext, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { motion } from "framer-motion";
import { artifyAPI, handleApiError } from "../utils/apiHelpers";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

const AddArtWorks = () => {
  const { User } = useContext(AuthContext); 
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState("");

  const handleImageUrlChange = (e) => {
    const url = e.target.value;
    setImagePreview(url);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!User || !User.email) {
      Swal.fire("Error", "User not logged in properly or email not available.", "error");
      return;
    }

    setLoading(true);
    const form = e.target;

    const artwork = {
      image: form.image.value,
      title: form.title.value,
      artistName: form.artistName.value,
      category: form.category.value,
      medium: form.medium.value,
      description: form.description.value,
      dimensions: form.dimensions.value,
      price: form.price.value,
      visibility: form.visibility.value,
      userName: User.displayName || "Anonymous",
      userEmail: User.email,
      createdAt: new Date().toISOString(),
    };

    try {
      const result = await artifyAPI.createArtwork(artwork);
      
      if (result.success) {
        Swal.fire({
          icon: "success",
          title: "Artwork Added!",
          text: "Your artwork has been successfully uploaded to the gallery.",
          confirmButtonColor: "#3085d6",
        });
        form.reset();
        setImagePreview("");
      } else {
        Swal.fire({
          icon: "error",
          title: "Failed to Add",
          text: handleApiError(result, "Please try again later."),
        });
      }
    } catch (error) {
      console.error('Error creating artwork:', error);
      Swal.fire("Error", "An unexpected error occurred!", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="bg-orb"></div>
        <div className="bg-orb"></div>
        <div className="bg-orb"></div>
      </div>

      <motion.div 
        className="max-w-4xl w-full glass-morphism shadow-2xl rounded-3xl p-6 sm:p-8 relative z-10"
        initial={{ opacity: 0, y: 50, rotateX: -10 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
      >
        <motion.h2 
          className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-indigo-400 text-center mb-6 sm:mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          whileHover={{ scale: 1.05, rotateY: 5 }}
        >
          ✨ Add New Artwork
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <motion.form 
            onSubmit={handleSubmit} 
            className="space-y-4 sm:space-y-5"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            {/* Image URL Input */}
            <motion.div whileHover={{ scale: 1.02 }} whileFocus={{ scale: 1.02 }}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                🖼️ Image URL
              </label>
              <input
                type="url"
                name="image"
                placeholder="https://example.com/image.jpg"
                required
                onChange={handleImageUrlChange}
                className="input input-bordered w-full glass-morphism focus:ring-4 focus:ring-indigo-300 transition-all duration-300"
              />
            </motion.div>

            {/* Title */}
            <motion.div whileHover={{ scale: 1.02 }}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                🎨 Title
              </label>
              <input
                type="text"
                name="title"
                placeholder="Enter artwork title"
                required
                className="input input-bordered w-full glass-morphism focus:ring-4 focus:ring-indigo-300 transition-all duration-300"
              />
            </motion.div>

            {/* Artist Name */}
            <motion.div whileHover={{ scale: 1.02 }}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                👨‍🎨 Artist Name
              </label>
              <input
                type="text"
                name="artistName"
                placeholder="Enter artist name"
                required
                className="input input-bordered w-full glass-morphism focus:ring-4 focus:ring-indigo-300 transition-all duration-300"
              />
            </motion.div>

            {/* Category and Medium Row */}
            <div className="grid sm:grid-cols-2 gap-4">
              <motion.div whileHover={{ scale: 1.02 }}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  📂 Category
                </label>
                <select
                  name="category"
                  required
                  className="select select-bordered w-full glass-morphism focus:ring-4 focus:ring-indigo-300 transition-all duration-300"
                >
                  <option value="">Select Category</option>
                  <option value="Abstract">Abstract</option>
                  <option value="Digital">Digital</option>
                  <option value="Watercolor">Watercolor</option>
                  <option value="Illustration">Illustration</option>
                  <option value="Oil Painting">Oil Painting</option>
                  <option value="Sketch">Sketch</option>
                </select>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  🖌️ Medium
                </label>
                <input
                  type="text"
                  name="medium"
                  placeholder="e.g., Oil on canvas"
                  required
                  className="input input-bordered w-full glass-morphism focus:ring-4 focus:ring-indigo-300 transition-all duration-300"
                />
              </motion.div>
            </div>

            {/* Description */}
            <motion.div whileHover={{ scale: 1.02 }}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                📝 Description
              </label>
              <textarea
                name="description"
                placeholder="Describe your artwork..."
                rows={3}
                required
                className="textarea textarea-bordered w-full glass-morphism focus:ring-4 focus:ring-indigo-300 transition-all duration-300 resize-none"
              ></textarea>
            </motion.div>

            {/* Dimensions and Price Row */}
            <div className="grid sm:grid-cols-2 gap-4">
              <motion.div whileHover={{ scale: 1.02 }}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  📏 Dimensions (optional)
                </label>
                <input
                  type="text"
                  name="dimensions"
                  placeholder="e.g., 24x36 inches"
                  className="input input-bordered w-full glass-morphism focus:ring-4 focus:ring-indigo-300 transition-all duration-300"
                />
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  💰 Price (optional)
                </label>
                <input
                  type="number"
                  name="price"
                  placeholder="Enter price"
                  min="0"
                  step="0.01"
                  className="input input-bordered w-full glass-morphism focus:ring-4 focus:ring-indigo-300 transition-all duration-300"
                />
              </motion.div>
            </div>

            {/* Visibility */}
            <motion.div whileHover={{ scale: 1.02 }}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                👁️ Visibility
              </label>
              <select
                name="visibility"
                required
                className="select select-bordered w-full glass-morphism focus:ring-4 focus:ring-indigo-300 transition-all duration-300"
              >
                <option value="Public">🌍 Public</option>
                <option value="Private">🔒 Private</option>
              </select>
            </motion.div>

            {/* User Info (Read-only) */}
            <div className="grid sm:grid-cols-2 gap-4">
              <motion.div whileHover={{ scale: 1.02 }}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  👤 User Name
                </label>
                <input
                  type="text"
                  name="userName"
                  value={User?.displayName || ""}
                  readOnly
                  className="input input-bordered w-full bg-gray-100 cursor-not-allowed"
                />
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  📧 Email
                </label>
                <input
                  type="email"
                  name="userEmail"
                  value={User?.email || ""}
                  readOnly
                  className="input input-bordered w-full bg-gray-100 cursor-not-allowed"
                />
              </motion.div>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={loading}
              className="btn bg-gradient-to-r from-indigo-500 to-purple-500 text-white w-full hover:scale-105 transition-all duration-300 btn-3d text-lg py-3 mt-6"
              whileHover={{ scale: loading ? 1 : 1.05, rotateZ: 1 }}
              whileTap={{ scale: 0.95 }}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="loading loading-spinner loading-sm"></span>
                  Adding Artwork...
                </span>
              ) : (
                "🚀 Add Artwork"
              )}
            </motion.button>
          </motion.form>

          {/* Preview Section */}
          <motion.div 
            className="flex flex-col items-center justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <motion.div 
              className="w-full max-w-sm"
              whileHover={{ scale: 1.05, rotateY: 5 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
                🖼️ Image Preview
              </h3>
              
              {imagePreview ? (
                <motion.div 
                  className="card-3d glass-morphism rounded-2xl overflow-hidden shadow-xl"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-64 object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="hidden w-full h-64 bg-gray-200 items-center justify-center text-gray-500">
                    ❌ Invalid image URL
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  className="w-full h-64 glass-morphism rounded-2xl flex items-center justify-center text-gray-500 border-2 border-dashed border-gray-300"
                  animate={{ 
                    borderColor: ["#d1d5db", "#8b5cf6", "#d1d5db"],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="text-center">
                    <div className="text-4xl mb-2">🖼️</div>
                    <p>Enter image URL to see preview</p>
                  </div>
                </motion.div>
              )}
            </motion.div>

            {/* Tips */}
            <motion.div 
              className="mt-6 p-4 glass-morphism rounded-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <h4 className="font-semibold text-gray-700 mb-2">💡 Tips:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Use high-quality images (min 800px width)</li>
                <li>• Supported formats: JPG, PNG, WebP</li>
                <li>• Add detailed descriptions for better visibility</li>
                <li>• Choose appropriate categories for discoverability</li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default AddArtWorks;



