import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Results', href: '#results' },
  { label: 'Reviews', href: '#testimonials' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 2.8, ease: [0.76, 0, 0.24, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? 'py-3 glass shadow-lg shadow-black/[0.03]' : 'py-6 bg-transparent'}`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-9 h-9 border border-gold/50 rotate-45 flex items-center justify-center group-hover:border-gold transition-colors duration-500">
              <div className="w-1.5 h-1.5 bg-gold rounded-full rotate-[-45deg]" />
            </div>
            <span className="font-display text-lg tracking-[0.2em] text-charcoal uppercase">Rizthetics</span>
          </a>

          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="font-body text-[13px] tracking-[0.15em] text-graphite/80 uppercase hover:text-gold transition-colors duration-300 relative group">
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <a href="#cta" className="hidden md:inline-flex items-center gap-2 px-6 py-2.5 bg-charcoal text-cream text-[12px] tracking-[0.2em] uppercase font-body font-medium rounded-full hover:bg-gold-dark transition-all duration-500 btn-shimmer">
              Book Now
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12h14m-7-7 7 7-7 7" /></svg>
            </a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden flex flex-col gap-1.5 p-2">
              <motion.span animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }} className="w-6 h-[1.5px] bg-charcoal block" />
              <motion.span animate={menuOpen ? { opacity: 0 } : { opacity: 1 }} className="w-4 h-[1.5px] bg-charcoal block ml-auto" />
              <motion.span animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }} className="w-6 h-[1.5px] bg-charcoal block" />
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-cream/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8">
            {navLinks.map((link, i) => (
              <motion.a key={link.label} href={link.href} onClick={() => setMenuOpen(false)} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ delay: i * 0.08, duration: 0.5 }} className="font-display text-3xl tracking-[0.15em] text-charcoal hover:text-gold transition-colors">
                {link.label}
              </motion.a>
            ))}
            <motion.a href="#cta" onClick={() => setMenuOpen(false)} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.5 }} className="mt-6 px-10 py-3 bg-charcoal text-cream text-sm tracking-[0.2em] uppercase rounded-full">
              Book Consultation
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
