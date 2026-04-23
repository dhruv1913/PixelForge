import React from 'react'
import Title from './Title'
import { motion } from 'motion/react'

const testimonialsData = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechCorp",
    text: "This team completely transformed our digital presence. The new website is incredibly fast and responsive.",
    stars: "⭐⭐⭐⭐⭐"
  },
  {
    name: "Michael Chen",
    role: "Founder, StartupX",
    text: "Outstanding service from start to finish. They understood our vision perfectly and executed it flawlessly.",
    stars: "⭐⭐⭐⭐⭐"
  },
  {
    name: "Emma Davis",
    role: "Marketing Director",
    text: "We saw a 40% increase in conversion rates after launching the new landing page. Highly recommended!",
    stars: "⭐⭐⭐⭐⭐"
  }
]

const Testimonials = () => {
  return (
    <motion.div 
      initial="hidden"
      whileInView="visible"
      transition={{staggerChildren: 0.2}}
      viewport={{once: true}}
      id='testimonials' 
      className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'
    >
      <Title title='What Our Clients Say' desc='Hear from the people who have partnered with us to achieve their goals.'/>
      
      <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full'>
        {testimonialsData.map((item, index) => (
          <motion.div 
            key={index}
            initial={{opacity: 0, y: 30}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.5}}
            viewport={{once: true}}
            className='bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow'
          >
            <p className='text-sm mb-4 text-gray-600 dark:text-gray-300'>"{item.text}"</p>
            <p className='mb-4'>{item.stars}</p>
            <div>
              <p className='font-bold text-gray-900 dark:text-white'>{item.name}</p>
              <p className='text-xs text-gray-500 dark:text-gray-400'>{item.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default Testimonials