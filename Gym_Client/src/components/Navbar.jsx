import React from 'react'
import logo from '../assets/images/logo.png'
const Navbar = ({darkMode,toggleMode}) => {
    const scrollToSection = (id)=>{
        const section = document.getElementById(id);
        if(section){
            section.scrollIntoView({behavior:'smooth'});
        }
    };
  return (
    <nav
    className={`flex justify-between items-center px-8 py-5 fixed w-full z-10 transition-all duration-300 ${
        darkMode
          ? "bg-black/70 backdrop-blur-md text-white"
          : "bg-gray-100/70 backdrop-blur-md text-black"
    }`}
    >
        <div className='flex items-center space-x-3'>\
            <img src={logo} alt="Revivee Fitness" className='w-10 h-10 rounded-full'/>
            <h1 className={`text-2xl font-bold ${
                darkMode ? "text-red-500" : "text-red-600"
            }`}>
                Revivee Fitness
            </h1>
        </div>
        <ul className='hidden md:flex space-x-8 font-medium'>
            {["home","trainers","gallery","contact"].map((section)=>(
                <li key={section} onClick={()=>scrollToSection(section)} className='hover:text-red-500 cursor-pointer capitalize'>{section}</li>
            ))}
        </ul>
        <div className='flex items-center space-x-4'>
            <button onClick={toggleMode} className={`p-2 rounded-full transition-full duration-300 ${
                darkMode ? "bg-red-600 hover:bg-red-700":"bg-red-400 hover:bg-red-500"
            }`}>
                {darkMode ? "🌙" : "☀️"}
            </button>
            <button onClick={()=>scrollToSection("contact")} className={`px-4 py-2 rounded-lg font-semibold transition ${
                darkMode ? "bg-red-600 hover:bg-red-700 text-white" : "bg-red-500 hover:bg-red-600 text-white"
            }`}>Join Now</button>
        </div>
    </nav>
  );
};

export default Navbar;