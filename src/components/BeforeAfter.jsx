import React, { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function SliderCard({ title, beforeLabel, afterLabel, gradientBefore, gradientAfter, delay, isInView }) {
  const [sliderValue, setSliderValue] = useState(50)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.76, 0, 0.24, 1] }}
      className="relative"
    >
      <div className="relative aspect-[3/4] md:aspect-[4/5] rounded-2xl overflow-hidden glow-soft border border-white/40 before-after-slider">
        {/* "After" layer (background) */}
        <div className="absolute inset-0" style={{ background: gradientAfter }}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto border border-gold/30 rounded-full flex items-center justify-center mb-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round"><path d="M12 3v18M3 12h18" /></svg>
              </div>
              <p className="font-accent text-sm tracking-[0.3em] text-gold/80 uppercase">{afterLabel}</p>
            </div>
          </div>
        </div>

        {/* "Before" layer (foreground, clipped) */}
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)` }}>
          <div className="absolute inset-0" style={{ background: gradientBefore }}>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto border border-charcoal/20 rounded-full flex items-center justify-center mb-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B6B6B" strokeWidth="1.5" strokeLinecap="round"><path d="M5 12h14" /></svg>
                </div>
                <p className="font-accent text-sm tracking-[0.3em] text-slate/60 uppercase">{beforeLabel}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Slider line */}
        <div className="absolute top-0 bottom-0 z-20 pointer-events-none" style={{ left: `${sliderValue}%`, transform: 'translateX(-50%)' }}>
          <div className="w-[2px] h-full bg-gold/80" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border-2 border-gold flex items-center justify-center shadow-lg">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="2"><path d="m8 4-6 8 6 8M16 4l6 8-6 8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>

        {/* Range input */}
        <input
          type="range"
          min="0"
          max="100"
          value={sliderValue}
          onChange={(e) => setSliderValue(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
        />
      </div>
      <p className="font-display text-lg text-charcoal mt-4 text-center">{title}</p>
      <p className="font-body text-xs text-slate/50 text-center tracking-[0.15em] uppercase mt-1">Drag to compare</p>
    </motion.div>
  )
}

export default function BeforeAfter() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="results" ref={ref} className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-ivory via-white to-cream" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-sand/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="flex items-center justify-center gap-3 mb-6">
            <span className="section-divider" /><span className="font-accent text-[12px] tracking-[0.35em] text-gold uppercase">Transformations</span><span className="section-divider" />
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }} className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-charcoal leading-[1.1]">
            See the <span className="text-gradient-gold italic">Difference</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 0.6, delay: 0.2 }} className="font-body text-base text-slate mt-6 font-light">
            Real results from real patients. Drag the slider to reveal the transformation.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          <SliderCard title="Facial Rejuvenation" beforeLabel="Before" afterLabel="After" gradientBefore="linear-gradient(135deg, #E8E0D8 0%, #D4C4B4 100%)" gradientAfter="linear-gradient(135deg, #F5E6E0 0%, #E8C4B8 50%, #D4B896 100%)" delay={0} isInView={isInView} />
          <SliderCard title="Skin Restoration" beforeLabel="Before" afterLabel="After" gradientBefore="linear-gradient(135deg, #DDD5CC 0%, #C8BBAE 100%)" gradientAfter="linear-gradient(135deg, #FAF8F5 0%, #F5E6E0 50%, #E8C4B8 100%)" delay={0.15} isInView={isInView} />
          <SliderCard title="Hair Transplant" beforeLabel="Before" afterLabel="After" gradientBefore="linear-gradient(135deg, #D8D0C8 0%, #C4B8AA 100%)" gradientAfter="linear-gradient(135deg, #F0EBE5 0%, #E8DFD5 50%, #D4B896 100%)" delay={0.3} isInView={isInView} />
        </div>
      </div>
    </section>
  )
}
