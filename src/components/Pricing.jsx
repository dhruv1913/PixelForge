import React from 'react'
import Title from './Title'
import { motion } from 'motion/react'

const Pricing = () => {
  return (
    <motion.div 
      initial="hidden"
      whileInView="visible"
      transition={{staggerChildren: 0.2}}
      viewport={{once: true}}
      id='pricing' 
      className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'
    >
      <Title title='Transparent Pricing' desc='Choose the plan that fits your business needs.'/>
      
      <div className='grid sm:grid-cols-3 gap-8 w-full max-w-5xl mt-6'>
        
        {/* Basic Plan */}
        <motion.div 
          initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}}
          className='border border-gray-300 dark:border-gray-700 rounded-2xl p-8 flex flex-col items-center text-center'
        >
          <h3 className='text-xl font-semibold mb-2'>Basic</h3>
          <p className='text-4xl font-bold mb-6'>$499</p>
          <ul className='text-sm space-y-4 mb-8 text-gray-600 dark:text-gray-400 flex-1'>
            <li>Single Page Website</li>
            <li>Mobile Responsive</li>
            <li>Basic SEO Setup</li>
            <li>1 Week Delivery</li>
          </ul>
          <button className='w-full py-3 rounded-full border border-primary text-primary font-medium hover:bg-primary hover:text-white transition-all'>Get Started</button>
        </motion.div>

        {/* Pro Plan (Highlighted) */}
        <motion.div 
          initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}}
          className='border-2 border-primary bg-primary/5 dark:bg-primary/10 rounded-2xl p-8 flex flex-col items-center text-center relative transform sm:-translate-y-4 shadow-lg'
        >
          <div className='absolute top-0 transform -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full text-xs font-bold uppercase'>Most Popular</div>
          <h3 className='text-xl font-semibold mb-2'>Professional</h3>
          <p className='text-4xl font-bold mb-6'>$999</p>
          <ul className='text-sm space-y-4 mb-8 text-gray-600 dark:text-gray-400 flex-1'>
            <li>Up to 5 Pages</li>
            <li>Custom Animations</li>
            <li>Advanced SEO</li>
            <li>Priority Support</li>
          </ul>
          <button className='w-full py-3 rounded-full bg-primary text-white font-medium hover:scale-105 transition-transform cursor-pointer'>Get Started</button>
        </motion.div>

        {/* Enterprise Plan */}
        <motion.div 
          initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}}
          className='border border-gray-300 dark:border-gray-700 rounded-2xl p-8 flex flex-col items-center text-center'
        >
          <h3 className='text-xl font-semibold mb-2'>Enterprise</h3>
          <p className='text-4xl font-bold mb-6'>Custom</p>
          <ul className='text-sm space-y-4 mb-8 text-gray-600 dark:text-gray-400 flex-1'>
            <li>Unlimited Pages</li>
            <li>Full Stack Development</li>
            <li>Custom Integrations</li>
            <li>Dedicated Manager</li>
          </ul>
          <button className='w-full py-3 rounded-full border border-primary text-primary font-medium hover:bg-primary hover:text-white transition-all'>Contact Us</button>
        </motion.div>

      </div>
    </motion.div>
  )
}

export default Pricing