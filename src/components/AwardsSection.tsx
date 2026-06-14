/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

const awards = [
  {
    name: 'National Architecture and Interior Design Excellence Awards',
    img: '/assets/BrandLogos/NATIONAL-ARCHITECTURE-AND-INTERIOR-DESIGN-EXCELLENCE-AWARDS.webp'
  },
  {
    name: 'Best Interior Design Company - Luxury Lifestyle Awards New York',
    img: '/assets/BrandLogos/Best-Interior-Design-Company-Awarded-by-Luxury-Lifestyle-Awards-New-York.webp'
  },
  {
    name: 'Company of the Year Award by Silicon India',
    img: '/assets/BrandLogos/Company-of-the-Year-Award-by-Silicon-India.webp'
  }
];

export default function AwardsSection() {
  return (
    <section className="w-full bg-white text-black py-32 px-6 md:px-12 lg:px-24 overflow-hidden border-t border-[#eee]">
      <div className="max-w-[1600px] mx-auto flex flex-col items-center justify-center">
        
        {/* Typography */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center flex flex-col items-center mb-24"
        >
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-[#888] mb-6">Excellence Recognized</span>
          <h2 className="font-sans text-4xl sm:text-5xl lg:text-7xl font-semibold tracking-tighter leading-tight max-w-5xl">
            AWARD WINNING INTERIOR DESIGN STUDIO
          </h2>
          <div className="w-24 h-[1px] bg-black/20 mt-12" />
        </motion.div>

        {/* Logos Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24 items-center justify-center">
          {awards.map((award, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
              className="flex flex-col items-center justify-center group cursor-pointer"
            >
              <div className="relative w-full max-w-[280px] aspect-square flex items-center justify-center p-8 bg-transparent transition-all duration-500 group-hover:-translate-y-4">
                <img 
                  src={award.img} 
                  alt={award.name}
                  className="w-full h-auto max-h-[200px] object-contain filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 drop-shadow-sm group-hover:drop-shadow-2xl"
                />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
