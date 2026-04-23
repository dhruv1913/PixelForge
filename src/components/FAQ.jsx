import React, { useState } from 'react'
import Title from './Title'
import { motion, AnimatePresence } from 'motion/react'

const faqData = [
  { question: "How long does it take to build a website?", answer: "Typically, a standard website takes 2-4 weeks from design to launch, depending on the complexity and revisions." },
  { question: "Do you offer post-launch support?", answer: "Yes! We offer 30 days of free support after launch, and extended maintenance packages if needed." },
  { question: "Is my website going to be mobile-friendly?", answer: "Absolutely. All our projects are built mobile-first and are fully responsive across all devices." },
  { question: "What do you need from me to get started?", answer: "We usually need your brand assets (logo, colors), general content or copy, and examples of websites you like." }
]

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <motion.div 
      initial="hidden"
      whileInView="visible"
      viewport={{once: true}}
      id='faq' 
      className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'
    >
      <Title title='Frequently Asked Questions' desc='Everything you need to know about our process and services.'/>
      
      <div className='w-full max-w-3xl flex flex-col gap-4 mt-6'>
        {faqData.map((item, index) => (
          <div key={index} className='border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden'>
            <button 
              onClick={() => toggleFAQ(index)}
              className='w-full text-left p-5 font-semibold flex justify-between items-center bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors'
            >
              {item.question}
              <span className='text-xl'>{openIndex === index ? '-' : '+'}</span>
            </button>
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className='overflow-hidden bg-white dark:bg-gray-900'
                >
                  <p className='p-5 text-sm text-gray-600 dark:text-gray-400'>
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default FAQ