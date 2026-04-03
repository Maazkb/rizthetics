import React, { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'

function AnimatedNumber({ target, suffix = '', duration = 2000, isInView }) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!isInView) return
    let start = 0
    const startTime = Date.now()
    const tick = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [isInView, target, duration])
  return <span>{value.toLocaleString()}{suffix}</span>
}

const stats = [
  { value: 5000, suffix: '+', label: 'Happy Clients', sub: 'And counting' },
  { value: 15, suffix: '+', label: 'Expert Doctors', sub: 'Board certified' },
  { value: 98, suffix: '%', label: 'Satisfaction Rate', sub: 'Client feedback' },
  { value: 50, suffix: '+', label: 'Treatments', sub: 'Available options' },
]

export default function Stats() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-charcoal" />
      {/* Decorative glow */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(201,169,110,0.08) 0%, transparent 60%)' }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 70% 50%, rgba(232,196,184,0.05) 0%, transparent 60%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.76, 0, 0.24, 1] }}
              className="text-center"
            >
              <p className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-gradient-gold">
                <AnimatedNumber target={stat.value} suffix={stat.suffix} isInView={isInView} />
              </p>
              <p className="font-body text-sm md:text-base text-cream/80 mt-2 tracking-wide">{stat.label}</p>
              <p className="font-body text-xs text-cream/30 mt-1 tracking-[0.1em] uppercase">{stat.sub}</p>
              {i < stats.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-[1px] h-16 bg-cream/10" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
