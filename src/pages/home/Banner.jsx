import React from 'react';
import { motion } from "motion/react"
import team1 from '../../assets/team/team1.jpg'
import team2 from '../../assets/team/team2.jpg'

const Banner = () => {
    return (
       <div className="hero bg-base-200 min-h-96">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className='flex-1'>
      <motion.img 
        src={team1} 
        animate={{y: [0, 50, 0]}}
        transition={{duration: 7, repeat: Infinity}}
        
       className='max-w-sm border-blue-500 border-s-8 border-b-8 rounded-t-[40px] rounded-bl-[40px] shadow-2xl' />
    </div>
    <div className=''>
      <motion.img 
        src={team2} 
        animate={{x: [0, 50, 0]}}
        transition={{duration: 10, repeat: Infinity}}
        
       className='max-w-sm border-blue-500 border-s-8 border-b-8 rounded-t-[40px] rounded-br-[40px] shadow-2xl' />
    </div>
    <div className='flex-1'>

      <motion.h1 animate={{
        // rotate: 360, 
        scale: 1,
    transition: { duration: 2 }

      }} className="text-5xl font-bold">Latest <motion.span animate={
        {color: ['#ff5733', '#ffbd33', '#dbff33', '#75ff33', '#33ffbd'], transition: {duration: 2,  repeat: Infinity}}
        }>Jobs</motion.span> For you!</motion.h1>
      {/* <motion.h1 
      initial={{ scale: 0 }} animate={{ scale: 1, transition:{duration: 2}  }}
       className="text-5xl font-bold">Remote Job For you!</motion.h1> */}
      <p className="py-6">
        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
        quasi. In deleniti eaque aut repudiandae et a id nisi.
      </p>
      <button className="btn btn-primary">Get Started</button>
    </div>
  </div>
</div>
    );
};

export default Banner;