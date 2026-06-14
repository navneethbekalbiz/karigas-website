/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

const logos = [
  { id: 1, name: 'The Times Of India', src: '/brand-logos/cropped_Times Of India.png' },
  { id: 2, name: 'ABP', src: '/brand-logos/ABP_logo.svg' },
  { id: 3, name: 'Architecture + Design', src: '/brand-logos/cropped_architecture + design.webp' },
  { id: 4, name: 'GoodHomes', src: '/brand-logos/cropped_GoodHomes.png' },
  { id: 5, name: 'Hindustan Times', src: '/brand-logos/cropped_Hindustan_Times_logo.svg.png' },
  { id: 6, name: 'India Art and Designs', src: '/brand-logos/cropped_iandlogooptions-v3-1.png' },
];

// Duplicate the array to create a seamless loop
const marqueeLogos = [...logos, ...logos, ...logos];

export default function BrandsMarquee() {
  return (
    <section className="w-full bg-[#fcfbf9] py-8 md:py-10 flex flex-col items-center overflow-hidden border-b border-black/5">
      
      <p className="font-sans text-[10px] font-semibold uppercase tracking-widest text-[#555] mb-6 sm:mb-8">
        As Seen In
      </p>

      <div className="relative w-full max-w-[100vw] overflow-hidden flex items-center">
        
        {/* Left/Right Fading Gradients for smooth entrance/exit */}
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-r from-[#fcfbf9] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-l from-[#fcfbf9] to-transparent z-10 pointer-events-none" />

        {/* Scrolling Track */}
        <motion.div 
          className="flex items-center gap-16 sm:gap-24 w-max px-8"
          animate={{ x: ['0%', '-33.33%'] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        >
          {marqueeLogos.map((logo, index) => (
            <div key={`${logo.id}-${index}`} className="flex-shrink-0 flex items-center justify-center">
              <img 
                src={logo.src} 
                alt={logo.name} 
                className={`${logo.customHeight || 'h-8 sm:h-10'} w-auto object-contain filter grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer`}
              />
            </div>
          ))}
        </motion.div>

      </div>

    </section>
  );
}
