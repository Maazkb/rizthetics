import React from 'react'
import { motion } from 'framer-motion'

const footerLinks = {
  Services: ['Face Treatments', 'Skin Treatments', 'Hair Transplant', 'Hair Treatments', 'IV Infusion', 'Physiotherapy'],
  Company: ['About Us', 'Our Team', 'Blog', 'Courses', 'Products', 'Contact'],
  Connect: ['Instagram', 'Facebook', 'WhatsApp', 'YouTube', 'TikTok'],
}

export default function Footer() {
  return (
    <footer className="relative bg-charcoal pt-20 pb-8 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 border border-gold/40 rotate-45 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-gold rounded-full rotate-[-45deg]" />
              </div>
              <span className="font-display text-lg tracking-[0.2em] text-cream uppercase">Rizthetics</span>
            </div>
            <p className="font-body text-sm text-cream/40 leading-relaxed font-light">
              Lahore's premier aesthetic clinic. Where clinical precision meets artful transformation.
            </p>
            <div className="mt-6">
              <p className="font-body text-xs text-cream/30 tracking-wide">Habitat 137, Shadman 2</p>
              <p className="font-body text-xs text-cream/30 tracking-wide">Jail Road, Lahore</p>
              <p className="font-body text-sm text-gold mt-2">0300-8111232</p>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-body text-[12px] tracking-[0.25em] text-cream/60 uppercase mb-6">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="font-body text-sm text-cream/35 hover:text-gold transition-colors duration-300">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-cream/8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-cream/20 tracking-wide">
            © 2024 Rizthetics. All rights reserved.
          </p>
          <p className="font-body text-xs text-cream/20 tracking-wide">
            Redesign concept by <span className="text-gold/50">Infinity Studios</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
