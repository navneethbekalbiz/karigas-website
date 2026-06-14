/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, ArrowLeft } from 'lucide-react';

export default function NewHeroSection() {
  return (
    <section className="relative w-full h-screen bg-black overflow-hidden flex flex-col">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video 
          src="/KaragasBGVID.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full h-full flex flex-col justify-end px-6 md:px-12 lg:px-24 pb-12 sm:pb-16 pt-32">
        
        {/* Main Headline */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full mb-12 sm:mb-20"
        >
          <h1 className="font-sans font-medium text-white text-5xl sm:text-6xl md:text-7xl lg:text-[100px] leading-[1.1] tracking-tight">
            The Karighars.
          </h1>
        </motion.div>

        {/* Horizontal Divider Line */}
        <motion.div 
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-[1px] bg-white/30 origin-left mb-8 sm:mb-12"
        />

        {/* Bottom Section */}
        <div className="w-full flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10">
          
          {/* Bottom Left: Empty to maintain balance */}
          <div className="lg:w-1/4"></div>

          {/* Bottom Middle: Text Only */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
             className="flex flex-col gap-6 lg:w-2/4 lg:px-12"
          >
            <p className="text-white/80 font-sans text-sm leading-relaxed max-w-md">
              The KariGhars. Meaningful Interiors Designed for a Balanced Modern Lifestyle. Crafted from premium materials, each space brings calm, elegance, and harmony into your home.
            </p>
          </motion.div>

          {/* Bottom Right: Empty to maintain balance */}
          <div className="lg:w-1/4"></div>

        </div>

      </div>
    </section>
  );
}
