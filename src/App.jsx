import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedBy from './components/TrustedBy'
import Services from './components/Services'
import OurWork from './components/OurWork'
import Teams from './components/Teams'
import Testimonials from './components/Testimonials' // NEW
import Pricing from './components/Pricing' // NEW
import FAQ from './components/FAQ' // NEW
import ContactUs from './components/ContactUs'
import Newsletter from './components/Newsletter' // NEW
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer'

const App = () => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light')

  // Save scroll position before refresh / navigation away
  useEffect(() => {
    const saveScrollPosition = () => {
      localStorage.setItem('scrollPosition', window.scrollY.toString())
    }

    window.addEventListener('pagehide', saveScrollPosition)
    window.addEventListener('beforeunload', saveScrollPosition)

    return () => {
      window.removeEventListener('pagehide', saveScrollPosition)
      window.removeEventListener('beforeunload', saveScrollPosition)
    }
  }, [])

  // Restore scroll position after page load
  useEffect(() => {
    const storedScroll = localStorage.getItem('scrollPosition')
    if (storedScroll) {
      setTimeout(() => {
        window.scrollTo({
          top: parseInt(storedScroll, 10),
          behavior: 'instant' 
        })
      }, 0) 
    }
  }, [])

  return (
    <div className='dark:bg-black relative overflow-hidden'>
      <Toaster />
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero />
      <TrustedBy />
      <Services />
      <OurWork />
      <Pricing /> {/* NEW */}
      <Teams />
      <Testimonials /> {/* NEW */}
      <FAQ /> {/* NEW */}
      <ContactUs />
      <Newsletter /> {/* NEW */}
      <Footer theme={theme} />
    </div>
  )
}

export default App