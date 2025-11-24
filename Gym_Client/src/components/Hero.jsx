import React from "react";
import { motion } from "framer-motion";
import darkGym from "../assets/images/dark_gym_background.jpg";
import lightGym from "../assets/images/bright_gym_background.jpg";

const Hero = ({ darkMode }) => {
  return (
    <section
      id="home"
      className="relative flex flex-col md:flex-row items-center justify-between px-10 md:px-20 pt-28 md:pt-36 pb-24 min-h-screen bg-cover bg-center transition-all duration-500"
      style={{
        backgroundImage: `url(${darkMode ? darkGym : lightGym})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundBlendMode: "overlay",
        backgroundColor: darkMode
          ? "rgba(0, 0, 0, 0.75)"
          : "rgba(255, 255, 255, 0.85)",
      }}
    >
      {/* Red gradient accent */}
      <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-red-600/20 to-transparent pointer-events-none"></div>

      {/* Content */}
      <motion.div
        className="max-w-xl z-10"
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight"
        >
          Push. <span className="text-red-500">Persist.</span> <br />
          <span className="text-red-500">Prevail.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className={`mb-8 text-lg ${
            darkMode ? "text-gray-300" : "text-gray-700"
          }`}
        >
          Welcome to{" "}
          <span className="text-red-500 font-semibold">Revivee Fitness</span> —
          Giridih’s most advanced training zone. Modern equipment, certified
          trainers, and personalized programs built for your fitness goals.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="flex space-x-4"
        >
          <button
            className={`px-6 py-3 rounded-lg font-semibold transition ${
              darkMode
                ? "bg-red-600 hover:bg-red-700 text-white"
                : "bg-red-500 hover:bg-red-600 text-white"
            }`}
          >
            Join Now
          </button>

          <button
          onClick={()=>
            document.getElementById("plans")?.scrollIntoView({behavior:"smooth"})
          }
            className={`border px-6 py-3 rounded-lg font-semibold transition ${
              darkMode
                ? "border-red-500 hover:bg-red-500/20 text-red-400"
                : "border-red-400 hover:bg-red-400/10 text-red-600"
            }`}
          >
            View Plans
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
