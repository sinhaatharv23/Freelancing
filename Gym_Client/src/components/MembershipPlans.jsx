import React,{useState} from 'react'
import {motion} from 'framer-motion';
const plans = [
    {
        name:"Basic",
        price: "₹799 / month",
        features: [
            "Access to all gym equipment",
            "Locker facilities",
            "1 free personal training session",
        ],
        highlight: false,
    },
    {
        name:"Standard",
        price: "₹1299 / month",
        features: [
            "Everything in Basic",
            "Group classes (Zumba, Yoga, HIIT)",
            "Nutrition consultation",
            "Extended gym hours",
        ],
        highlight: true,
    },
    {
        name:"Premium",
        price: "₹1999 / month",
        features: [
            "Everything in Standard",
            "Unlimited personal training sessions",
            "Access to VIP lounge",
            "Monthly fitness assessments",
            "Cutomized diet and workout plan",
            "Priority support and special events",
        ],
        highlight: false,
    },
];
const MembershipPlans = ({darkMode}) => {
  return (
    <section
    id='plans'
    className={`py-20 px-8 md:px-20 transition-colors duration-500 ${
        darkMode ? "bg-gray-950 text-white" : "bg-gray-100 text-black"
    }`}
    >
        <h2 className='text-4xl font-bold text-center mb-12'>
            Membership <span className='text-red-500'>Plans</span>
        </h2>
        <div className='grid md:grid-cols-3 gap-10'>
            {plans.map((plan,index)=>(
                <motion.div
                key={index}
                initial={{opacity:0,y:50}}
                whileInView={{opacity:1,y:0}}
                transition={{duration:0.5,delay:index*0.2}}
                className={`p-8 rounded-2xl shadow-lg border ${
                    plan.highlight ? "border-red-500 bg-red-600/10" : darkMode?"border-gray-700 bg-gray-900":"border-gray-300 bg-white"
                }`}
                >
                    <h3 className='text-2xl font-bold mb-4 text-center'>
                        {plan.name}
                    </h3>
                    <p className='text-xl font-semibold mb-6 text-center text-red-500'>
                        {plan.price}
                    </p>
                    <ul className='space-y-3 mb-8'>
                        {plan.features.map((features,i)=>(
                            <li key={i} className='flex items-center'>
                                ✅ <span className="ml-2">{features}</span>
                            </li>
                        ))}
                    </ul>
                    <button className={`w-full py-3 rounded-lg font-semibold transition ${
                        plan.highlight? "bg-red-600 hover:bg-red-700 text-white"
                  : darkMode
                  ? "bg-gray-700 hover:bg-gray-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300 text-black"
                    }`}>
                        Choose Plan
                    </button>
                </motion.div>
            ))}
        </div>
    </section>
  );
};

export default MembershipPlans;