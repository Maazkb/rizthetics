import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-white to-ivory" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-sand/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div initial={{ opacity: 0, x: -60 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }} className="relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden glow-soft">
              <div className="absolute inset-0 bg-gradient-to-br from-blush-light via-sand/50 to-gold-light/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto border-2 border-gold/20 rounded-full flex items-center justify-center mb-4">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.5"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2Z" /><path d="M12 8v4l3 3" strokeLinecap="round" /></svg>
                  </div>
                  <p className="font-accent text-lg text-gold/60 tracking-widest">EST. 2020</p>
                </div>
              </div>
            </div>
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="absolute -bottom-6 -right-6 md:right-8 glass rounded-2xl p-6 glow-gold">
              <p className="font-display text-4xl font-semibold text-gradient-gold">5K+</p>
              <p className="font-body text-xs tracking-[0.15em] text-graphite/70 uppercase mt-1">Happy Clients</p>
            </motion.div>
            <div className="absolute -top-4 -left-4 w-16 h-16 border-t border-l border-gold/20 rounded-tl-xl" />
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 60 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 1, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}>
            <div className="flex items-center gap-3 mb-6">
              <span className="section-divider" />
              <span className="font-accent text-[12px] tracking-[0.35em] text-gold uppercase">Our Story</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-charcoal leading-[1.1]">
              Where Science Meets<br /><span className="text-gradient-gold italic">Artistry</span>
            </h2>
            <p className="font-body text-base text-slate leading-relaxed mt-8 font-light">
              Founded by Dr. M. Rizwan, Rizthetics has emerged as Lahore's most trusted aesthetic clinic. We combine cutting-edge medical technology with an artist's eye for detail, delivering transformations that enhance your natural beauty.
            </p>
            <p className="font-body text-base text-slate leading-relaxed mt-4 font-light">
              Every treatment is personalized. Every procedure is precise. We don't believe in one-size-fits-all — we believe in results that are uniquely, unmistakably you.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-10">
              {[
                { label: 'Board Certified', sub: 'Expert team' },
                { label: 'Advanced Tech', sub: 'Latest equipment' },
                { label: 'Personalized', sub: 'Custom plans' },
                { label: 'Non-Invasive', sub: 'Minimal downtime' },
              ].map((item, i) => (
                <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}>
                  <span className="text-gold text-[10px]">◆</span>
                  <p className="font-body text-sm font-medium text-charcoal mt-1">{item.label}</p>
                  <p className="font-body text-xs text-slate/60 mt-0.5">{item.sub}</p>
                </motion.div>
              ))}
            </div>
            <motion.a href="#services" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-flex items-center gap-3 mt-10 px-8 py-3.5 border border-charcoal/15 text-charcoal text-[12px] tracking-[0.2em] uppercase font-body rounded-full hover:border-gold hover:text-gold transition-all duration-500 group">
              Learn More
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:translate-x-1 transition-transform"><path d="m5 12h14m-7-7 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
