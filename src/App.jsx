import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import BeforeAfter from './components/BeforeAfter'
import Stats from './components/Stats'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Footer from './components/Footer'
import Preloader from './components/Preloader'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 2800)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handleMouse = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  return (
    <>
      {!loaded && <Preloader />}
      
      {/* Custom cursor */}
      <div
        className="cursor-dot hidden lg:block"
        style={{
          left: cursorPos.x - 4,
          top: cursorPos.y - 4,
        }}
      />

      {/* Film grain overlay */}
      <div className="grain" />

      <div className={`transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
        <Navbar />
        <Hero />
        <About />
        <Services />
        <BeforeAfter />
        <Stats />
        <Testimonials />
        <CTA />
        <Footer />
      </div>
    </>
  )
}
