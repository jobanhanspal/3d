import { useEffect, useState } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import TechGridPattern from './components/TechGridPattern'
import Hero from './components/Hero'
import Certificate from './components/Certificate'
import Skills from './components/Skills'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  
  useEffect(()=>{
    AOS.init({
      duration: 1000,
      once: true,
    })
  }, [])

  return (
    <div className='relative w-full min-h-screen bg-neutral-950 text-neutral-200 overflow-hidden'>
      <div className='fixed inset-0 z-0 pointer-events-none'>
        <TechGridPattern color='rgba(255, 255, 255, 0.04)' backgroundColor='transparent' className={"custom"}/>
      </div>
      <div className='relative z-10'>
        <Hero />
        <Certificate />
        <Skills />
        <About />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}

export default App
