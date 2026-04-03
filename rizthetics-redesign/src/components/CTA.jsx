import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function CTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="cta" ref={ref} className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 bg-charcoal" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(201,169,110,0.1) 0%, transparent 50%)' }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 20% 80%, rgba(232,196,184,0.06) 0%, transparent 50%)' }} />

      {[...Array(6)].map((_, i) => (
        <motion.div key={i} className="absolute w-1 h-1 bg-gold/20 rounded-full" style={{ left: `${15 + i * 14}%`, top: `${20 + (i % 3) * 25}%` }}
          animate={{ y: [0, -30, 0], opacity: [0.1, 0.4, 0.1] }} transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }} />
      ))}

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="flex items-center justify-center gap-3 mb-8">
          <span className="w-8 h-[1px] bg-gold/30" /><span className="font-accent text-[12px] tracking-[0.35em] text-gold/80 uppercase">Start Your Journey</span><span className="w-8 h-[1px] bg-gold/30" />
        </motion.div>

        <motion.h2 initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1, ease: [0.76, 0, 0.24, 1] }} className="font-display text-4xl md:text-5xl lg:text-6xl font-medium text-cream leading-[1.1]">
          Ready to Reveal<br /><span className="text-gradient-gold italic">Your Best Self?</span>
        </motion.h2>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.25 }} className="font-body text-base md:text-lg text-cream/50 mt-6 max-w-xl mx-auto font-light leading-relaxed">
          Book your complimentary consultation today. Our experts will create a personalized treatment plan tailored to your unique goals.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.4 }} className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
          <motion.a href="https://api.whatsapp.com/send?phone=03008111232" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
            className="group relative px-10 py-4 bg-gold text-charcoal text-[13px] tracking-[0.2em] uppercase font-body font-semibold rounded-full overflow-hidden btn-shimmer"
            style={{ boxShadow: '0 0 40px rgba(201,169,110,0.25), 0 0 80px rgba(201,169,110,0.1)' }}>
            <span className="relative z-10 flex items-center gap-3">
              Book Free Consultation
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:translate-x-1 transition-transform"><path d="m5 12h14m-7-7 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </motion.a>
          <motion.a href="tel:03008111232" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
            className="px-10 py-4 border border-cream/20 text-cream/80 text-[13px] tracking-[0.2em] uppercase font-body rounded-full hover:border-gold hover:text-gold transition-all duration-500">
            <span className="flex items-center gap-3">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" strokeLinecap="round" strokeLinejoin="round" /></svg>
              0300-8111232
            </span>
          </motion.a>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 0.6, delay: 0.6 }} className="flex items-center justify-center gap-8 mt-14 flex-wrap">
          {['Free Consultation', 'No Obligation', 'Expert Team'].map((badge) => (
            <div key={badge} className="flex items-center gap-2">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="2"><path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <span className="font-body text-[11px] tracking-[0.1em] text-cream/40 uppercase">{badge}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
