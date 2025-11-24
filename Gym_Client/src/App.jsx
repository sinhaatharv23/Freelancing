import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MembershipPlans from './components/MembershipPlans';
import Trainers from './components/Trainers';
import Gallery from './components/Gallery';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

const App = () => {
  const [darkMode, setDarkMode] = useState(true);

  // Gym owner's WhatsApp number (with country code, no +)
  const gymPhoneNumber = "918919901722"; 

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        darkMode ? "text-white bg-gray-900" : "text-black bg-gray-100"
      }`}
    >
      <Navbar darkMode={darkMode} toggleMode={() => setDarkMode(!darkMode)} />
      
      <div id="home">
        <Hero darkMode={darkMode} />
      </div>
      <div id='plans'>
        <MembershipPlans darkMode={darkMode} />
      </div>
      <Trainers darkMode={darkMode} />
      <Gallery darkMode={darkMode} />
      
      {/* Modern ContactForm with WhatsApp + Call buttons */}
      <div id='contact'>
        <ContactForm darkMode={darkMode} gymPhoneNumber={gymPhoneNumber} />
      </div>
      

      <Footer />
    </div>
  );
};

export default App;
