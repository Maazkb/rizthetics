import React, { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const testimonials = [
  { name: 'Aisha K.', role: 'Skin Rejuvenation Client', text: 'The results exceeded my expectations. My skin has never looked this radiant. The team made me feel comfortable throughout the entire process — truly world-class care.', rating: 5 },
  { name: 'Farhan M.', role: 'Hair Transplant Client', text: 'After years of struggling with hair loss, Rizthetics gave me my confidence back. The FUE procedure was painless and the results are incredibly natural-looking.', rating: 5 },
  { name: 'Sara A.', role: 'Facial Contouring Client', text: 'I was nervous about my first aesthetic procedure, but the doctors here are exceptional. They listened to exactly what I wanted and delivered perfection.', rating: 5 },
  { name: 'Hassan R.', role: 'IV Infusion Client', text: 'The vitamin drip therapy has been a game-changer for my energy levels. Premium service in a beautiful, relaxing environment. Highly recommend.', rating: 5 },
]

export default function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [active, setActive] = useState(0)

  const next = () => setActive((prev) => (prev + 1) % testimonials.length)
  const prev = () => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section id="testimonials" ref={ref} className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-ivory to-cream" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="flex items-center justify-center gap-3 mb-6">
            <span className="section-divider" /><span className="font-accent text-[12px] tracking-[0.35em] text-gold uppercase">Client Stories</span><span className="section-divider" />
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }} className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-charcoal leading-[1.1]">
            Trusted by <span className="text-gradient-gold italic">Thousands</span>
          </motion.h2>
        </div>

        {/* Testimonial card */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="max-w-3xl mx-auto">
          <div className="relative bg-white/60 backdrop-blur-sm rounded-3xl p-10 md:p-14 border border-white/60 glow-soft">
            {/* Quote mark */}
            <div className="absolute top-6 left-8 font-display text-7xl text-gold/10 leading-none">"</div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="relative z-10"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testimonials[active].rating }).map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#C9A96E" stroke="none">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                {/* Text */}
                <p className="font-accent text-lg md:text-xl lg:text-2xl text-charcoal leading-relaxed italic">
                  "{testimonials[active].text}"
                </p>

                {/* Author */}
                <div className="mt-8 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-light to-blush flex items-center justify-center">
                    <span className="font-display text-lg text-white font-medium">
                      {testimonials[active].name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-body text-sm font-medium text-charcoal">{testimonials[active].name}</p>
                    <p className="font-body text-xs text-slate/60">{testimonials[active].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-10">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => setActive(i)} className={`w-2 h-2 rounded-full transition-all duration-300 ${i === active ? 'bg-gold w-6' : 'bg-sand/60 hover:bg-sand'}`} />
                ))}
              </div>
              <div className="flex gap-3">
                <button onClick={prev} className="w-10 h-10 rounded-full border border-sand/50 flex items-center justify-center hover:border-gold hover:text-gold transition-all group">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
                <button onClick={next} className="w-10 h-10 rounded-full border border-sand/50 flex items-center justify-center hover:border-gold hover:text-gold transition-all group">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
