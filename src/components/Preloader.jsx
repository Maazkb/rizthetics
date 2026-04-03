import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Preloader() {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-charcoal"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="w-[400px] h-[400px] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(201,169,110,0.15) 0%, transparent 70%)' }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
        <div className="relative text-center">
          <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.76, 0, 0.24, 1] }} className="mb-8">
            <div className="w-16 h-16 mx-auto border border-gold/40 rotate-45 flex items-center justify-center">
              <div className="w-8 h-8 border border-gold/60 flex items-center justify-center">
                <div className="w-2 h-2 bg-gold rounded-full" />
              </div>
            </div>
          </motion.div>
          <motion.h1 className="font-display text-3xl md:text-4xl tracking-[0.3em] text-cream/90 uppercase" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}>
            Rizthetics
          </motion.h1>
          <motion.p className="font-accent text-sm tracking-[0.25em] text-gold-light/60 mt-3 uppercase" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.0 }}>
            Premium Aesthetics
          </motion.p>
          <motion.div className="mt-10 w-48 h-[1px] bg-white/10 mx-auto overflow-hidden rounded-full">
            <motion.div className="h-full bg-gradient-to-r from-gold-dark via-gold to-gold-light" initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 2.2, delay: 0.5, ease: [0.76, 0, 0.24, 1] }} />
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
