import React, { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const services = [
  { title: 'Face Treatments', subtitle: 'Sculpt & Refine', description: 'Advanced facial contouring, fillers, and rejuvenation therapies for a naturally youthful appearance.', icon: 'M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Z', accent: 'from-blush-light to-blush/30' },
  { title: 'Skin Treatments', subtitle: 'Glow & Restore', description: 'Chemical peels, laser therapy, hydrafacials, and PRP treatments for radiant, flawless skin.', icon: 'M12 3v1m0 16v1m8.66-13.5-.87.5M4.21 16.5l-.87.5M20.66 16.5l-.87-.5M4.21 7.5l-.87-.5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z', accent: 'from-gold-light/20 to-gold/10' },
  { title: 'Hair Transplant', subtitle: 'Permanent Results', description: 'State-of-the-art FUE and FUT procedures delivering natural, dense hair restoration with minimal scarring.', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4', accent: 'from-sand/50 to-ivory' },
  { title: 'Hair Treatments', subtitle: 'Strengthen & Revive', description: 'PRP therapy, mesotherapy, and advanced hair loss solutions to restore volume and vitality.', icon: 'M7 20l4-16m2 16 4-16M3 8h18M3 16h18', accent: 'from-blush-light/40 to-sand/30' },
  { title: 'IV Infusion', subtitle: 'Rejuvenate Within', description: 'Customized vitamin drips and wellness infusions for energy, immunity, and inner radiance.', icon: 'M12 2v6m0 0L9 5m3 3 3-3M5 12h14M5 12a7 7 0 0 0 14 0M5 12a7 7 0 0 1 14 0', accent: 'from-gold-light/15 to-blush-light/30' },
  { title: 'Physiotherapy', subtitle: 'Heal & Recover', description: 'Expert physiotherapy at home or in-clinic — injury recovery, pain management, and mobility restoration.', icon: 'M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14M2 20h20M14 12H10M12 10v4', accent: 'from-sand/40 to-ivory' },
]

function ServiceCard({ service, index, isInView }) {
  const [hovered, setHovered] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.76, 0, 0.24, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative"
    >
      <motion.div
        animate={hovered ? { scale: 1.02, y: -8 } : { scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
        className="relative h-full p-8 md:p-10 rounded-2xl bg-white/80 backdrop-blur-sm border border-white/60 overflow-hidden cursor-pointer"
      >
        <motion.div animate={hovered ? { opacity: 1 } : { opacity: 0 }} transition={{ duration: 0.4 }} className={`absolute inset-0 bg-gradient-to-br ${service.accent} rounded-2xl`} />
        <motion.div animate={hovered ? { opacity: 1 } : { opacity: 0 }} transition={{ duration: 0.4 }} className="absolute inset-0 rounded-2xl" style={{ boxShadow: '0 20px 60px rgba(201,169,110,0.12), 0 8px 24px rgba(201,169,110,0.08)' }} />
        <div className="relative z-10">
          <motion.div animate={hovered ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }} transition={{ duration: 0.3 }} className="w-14 h-14 rounded-xl bg-cream flex items-center justify-center text-gold mb-6 border border-gold/10 group-hover:border-gold/30 transition-colors">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><path d={service.icon} /></svg>
          </motion.div>
          <p className="font-accent text-[11px] tracking-[0.3em] text-gold uppercase mb-2">{service.subtitle}</p>
          <h3 className="font-display text-xl md:text-2xl font-medium text-charcoal">{service.title}</h3>
          <p className="font-body text-sm text-slate/70 leading-relaxed mt-3 font-light">{service.description}</p>
          <motion.div animate={hovered ? { x: 5, opacity: 1 } : { x: 0, opacity: 0.4 }} transition={{ duration: 0.3 }} className="mt-6 flex items-center gap-2 text-gold">
            <span className="font-body text-[11px] tracking-[0.2em] uppercase">Learn More</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m5 12h14m-7-7 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="services" ref={ref} className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-ivory via-cream to-ivory" />
      <motion.div className="absolute top-20 right-10 w-40 h-40 border border-gold/5 rounded-full" animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 10, repeat: Infinity }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="flex items-center justify-center gap-3 mb-6">
            <span className="section-divider" /><span className="font-accent text-[12px] tracking-[0.35em] text-gold uppercase">What We Offer</span><span className="section-divider" />
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }} className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-charcoal leading-[1.1]">
            Premium <span className="text-gradient-gold italic">Treatments</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }} className="font-body text-base text-slate mt-6 font-light leading-relaxed">
            Each treatment is a curated experience — blending cutting-edge medical science with an unwavering commitment to natural-looking results.
          </motion.p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((s, i) => <ServiceCard key={s.title} service={s} index={i} isInView={isInView} />)}
        </div>
      </div>
    </section>
  )
}
