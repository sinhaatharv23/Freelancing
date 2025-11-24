import React from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gray-900 text-white py-8 mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} Revivee Fitness. All rights reserved.</p>
        <p className="text-sm">Designed by <a href="https://www.instagram.com/sinhaatharv23" target="_blank" rel="noreferrer" className="hover:text-blue-400">Atharva</a></p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="https://www.instagram.com/revivee_fitness?igsh=M215eHowbGR5N3Nw" target="_blank" rel="noreferrer" className="hover:text-blue-400">
            Instagram
          </a>
          <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" className="hover:text-blue-400">
            Facebook
          </a>
          <a href="mailto:contact@gym.com" className="hover:text-blue-400">
            Email
          </a>
        </div>
        {/* Right:Location (Clickable Google Maps link)*/}
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <span className="text-red-500 text-lg">📍</span>
          <a href="https://maps.app.goo.gl/GJFBBd6sDXsDEFQ47" target="_blank" rel="noreferrer" className="hover:text-red-400 underline-offset-4 hover:underline">Revivee Fitness,Near XYZ Chowk,Giridih,Jharkhand</a>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
