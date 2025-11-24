import React, { useState } from "react";
import { motion } from "framer-motion";

const ContactForm = ({ gymPhoneNumber, darkMode }) => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Construct the WhatsApp URL
    const text = `Hello, my name is ${name}. ${message}`;
    const encodedText = encodeURIComponent(text);

    const whatsappURL = `https://api.whatsapp.com/send?phone=${gymPhoneNumber}&text=${encodedText}`;

    // Open WhatsApp in a new tab
    window.open(whatsappURL, "_blank");
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`max-w-3xl mx-auto p-8 rounded-2xl shadow-lg mt-16 ${
        darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"
      }`}
    >
      <h2 className="text-3xl font-bold text-center mb-6">Contact the Gym</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="p-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          className="p-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none h-32"
        ></textarea>
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-all"
        >
          Send Message
        </button>
      </form>
      <p className="text-sm mt-4 text-gray-500 dark:text-gray-400 text-center">
        Clicking send will redirect you to WhatsApp to contact the gym owner.
      </p>
    </motion.section>
  );
};

export default ContactForm;
