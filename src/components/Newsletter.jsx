import React from 'react'
import { motion } from 'motion/react'
import toast from 'react-hot-toast'

const Newsletter = () => {

  const handleSubscribe = (e) => {
    e.preventDefault();
    toast.success("Subscribed successfully!");
    e.target.reset();
  }

  return (
    <motion.div 
      initial={{opacity: 0, scale: 0.95}}
      whileInView={{opacity: 1, scale: 1}}
      transition={{duration: 0.5}}
      viewport={{once: true}}
      className='px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 pb-10'
    >
      <div className='bg-primary/10 dark:bg-gray-900 border border-primary/20 dark:border-gray-700 rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8'>
        <div className='md:w-1/2'>
          <h2 className='text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2'>Stay in the loop</h2>
          <p className='text-sm text-gray-600 dark:text-gray-400'>Get the latest updates on our services, new features, and industry news directly to your inbox.</p>
        </div>
        
        <form onSubmit={handleSubscribe} className='w-full md:w-1/2 flex flex-col sm:flex-row gap-3'>
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className='flex-1 p-3 text-sm outline-none rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-black dark:text-white px-6' 
            required
          />
          <button type="submit" className='bg-primary text-white text-sm px-8 py-3 rounded-full cursor-pointer hover:scale-105 transition-all whitespace-nowrap'>
            Subscribe Now
          </button>
        </form>
      </div>
    </motion.div>
  )
}

export default Newsletter