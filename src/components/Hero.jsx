import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Hero() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -80])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95])

  return (
    <section ref={sectionRef} id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-ivory to-blush-light" />
        <motion.div className="absolute top-[15%] right-[10%] w-[500px] h-[500px] rounded-full opacity-30" style={{ background: 'radial-gradient(circle, rgba(201,169,110,0.2) 0%, transparent 70%)', y: y1 }} animate={{ scale: [1, 1.1, 1], x: [0, 20, 0] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.div className="absolute bottom-[10%] left-[5%] w-[600px] h-[600px] rounded-full opacity-20" style={{ background: 'radial-gradient(circle, rgba(232,196,184,0.3) 0%, transparent 70%)', y: y2 }} animate={{ scale: [1, 1.15, 1], x: [0, -15, 0] }} transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.div className="absolute top-[50%] left-[40%] w-[300px] h-[300px] rounded-full opacity-20" style={{ background: 'radial-gradient(circle, rgba(201,169,110,0.15) 0%, transparent 70%)' }} animate={{ scale: [1, 1.2, 1], y: [0, -30, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} />
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.04]" style={{ background: 'linear-gradient(225deg, #C9A96E 0%, transparent 60%)' }} />
      </div>

      <motion.div className="absolute top-[20%] left-[8%] w-20 h-20 border border-gold/10 rotate-45" animate={{ rotate: [45, 135, 45], y: [0, -10, 0] }} transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div className="absolute bottom-[25%] right-[12%] w-3 h-3 bg-gold/20 rounded-full" animate={{ y: [0, -20, 0], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div className="absolute top-[60%] left-[15%] w-1.5 h-1.5 bg-blush/30 rounded-full" animate={{ y: [0, -15, 0], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }} />
      <motion.div className="absolute top-[30%] right-[25%] w-24 h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent rotate-[-30deg]" animate={{ opacity: [0.1, 0.3, 0.1] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} />

      <motion.div style={{ opacity, scale }} className="relative z-10 text-center max-w-5xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 3.0 }} className="flex items-center justify-center gap-4 mb-8">
          <span className="w-8 h-[1px] bg-gold/40" />
          <span className="font-accent text-[13px] tracking-[0.35em] text-gold uppercase">Lahore's Premier Aesthetic Clinic</span>
          <span className="w-8 h-[1px] bg-gold/40" />
        </motion.div>

        <div className="overflow-hidden">
          <motion.h1 initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.0, delay: 3.2, ease: [0.76, 0, 0.24, 1] }} className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium leading-[0.95] tracking-[-0.02em] text-charcoal">
            Redefining
          </motion.h1>
        </div>
        <div className="overflow-hidden mt-1">
          <motion.h1 initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.0, delay: 3.4, ease: [0.76, 0, 0.24, 1] }} className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium leading-[0.95] tracking-[-0.02em]">
            <span className="text-gradient-gold italic">Beauty</span>
            <span className="text-charcoal"> Standards</span>
          </motion.h1>
        </div>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 3.8 }} className="font-body text-base md:text-lg text-slate max-w-xl mx-auto mt-8 leading-relaxed font-light">
          Where clinical precision meets artful transformation. Advanced aesthetics, personalized care, and results that speak for themselves.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 4.1 }} className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
          <motion.a href="#cta" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="group relative px-10 py-4 bg-charcoal text-cream text-[13px] tracking-[0.2em] uppercase font-body font-medium rounded-full overflow-hidden btn-shimmer">
            <span className="relative z-10 flex items-center gap-3">
              Book Free Consultation
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><path d="m5 12h14m-7-7 7 7-7 7" /></svg>
            </span>
          </motion.a>
          <motion.a href="#services" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="group px-10 py-4 border border-charcoal/20 text-charcoal text-[13px] tracking-[0.2em] uppercase font-body rounded-full hover:border-gold hover:text-gold transition-all duration-500">
            <span className="flex items-center gap-3">
              Explore Services
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 5v14m0 0-5-5m5 5 5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4.5 }} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <span className="font-body text-[10px] tracking-[0.3em] text-slate/50 uppercase">Scroll</span>
        <motion.div className="w-[1px] h-10 bg-gold/20 overflow-hidden">
          <motion.div className="w-full h-full bg-gold" animate={{ y: ['-100%', '100%'] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} />
        </motion.div>
      </motion.div>
    </section>
  )
}
