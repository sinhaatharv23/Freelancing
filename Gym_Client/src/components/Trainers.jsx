import React from 'react';
import {motion} from 'framer-motion';
import Trainer_1 from '../assets/images/trainer_1.png';
import Trainer_2 from '../assets/images/trainer_2.png';
import Trainer_3 from '../assets/images/trainer_3.png';
const Trainers = ({darkMode}) => {
    const trainers = [
        {name:"Alex",role:"Strength Coach",img:Trainer_1},
        {name:"Anthony", role:"Yoga and Flexibility",img:Trainer_2},
        {name:"John", role:"Cardio Specialist",img:Trainer_3},
    ];
  return (
    <section id='trainers' className={`py-20 px-8 md:px-20 transition-colors duration-500 ${
        darkMode ? "bg-black text-white" : "bg-gray-100 text-black"
    }`}>
        <h2 className='text-4xl font-bold text-center mb-12'>
            Meet Our <span className='text-red-500'>Trainers</span>
        </h2>
        <div className='grid md:grid-cols-3 gap-10'>
            {trainers.map((trainer,index)=>(
                <motion.div
                key={index}
                className={`rounded-2xl overflow-hidden shadow-lg ${
                    darkMode ? "bg-gray-900" : "bg-white"
                }`}
                whileHover={{scale:1.05}}
                transition={{duration:0.3}}>
                    <img src={trainer.img} alt={trainer.name} className='w-full h-64 object-cover' />
                    <div className='p-6 text-center'>
                        <h3 className='text-2xl font-semibold'>{trainer.name}</h3>
                        <p className='text-red-500 font-medium'>{trainer.role}</p>
                    </div>
                </motion.div>
            ))}
        </div>
    </section>
  );
};

export default Trainers;