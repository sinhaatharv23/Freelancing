import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import gym1 from "../assets/images/Gym_1.jpg";
import gym2 from "../assets/images/Gym_2.jpg";
import gym3 from "../assets/images/Gym_3.jpg";
import gym4 from "../assets/images/Gym_4.jpg";

const Gallery = ({ darkMode }) => {
  const images = [gym1, gym2, gym3, gym4];
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section
      id="gallery"
      className={`py-20 px-8 md:px-20 transition-colors duration-500 ${
        darkMode ? "bg-gray-950 text-white" : "bg-gray-100 text-black"
      }`}
    >
      <h2 className="text-4xl font-bold text-center mb-12">
        Our <span className="text-red-500">Gallery</span>
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        {images.map((img, i) => (
          <motion.div
            key={i}
            className="overflow-hidden rounded-2xl"
            whileHover={{ scale: 1.05 }}
            onClick={() => setSelectedImage(img)}
          >
            <img
              src={img}
              alt={`Gym ${i + 1}`}
              className="w-full h-64 object-cover transition-transform duration-300 cursor-pointer"
            />
          </motion.div>
        ))}
      </div>

      {/* FullScreen Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.img
              src={selectedImage}
              alt="Expanded Gym"
              className="max-w-[90%] max-h-[80%] rounded-xl shadow-2xl"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ duration: 0.3 }}
            />
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-8 right-8 text-white hover:text-red-500 transition"
            >
              <X size={36} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
