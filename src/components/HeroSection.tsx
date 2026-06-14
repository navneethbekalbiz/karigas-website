/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { useRef, useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';

const interiorStyles = [
  {
    id: 0,
    title: 'Contemporary',
    brief: 'Embrace the aesthetic of the present. Contemporary design focuses on clean lines, sophisticated color palettes, and a seamless blend of comfort and cutting-edge chic living.',
    adjectives: 'SLEEK • FLUID • REFINED • SLEEK • FLUID • REFINED •',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=80'
  },
  {
    id: 1,
    title: 'Minimalist',
    brief: 'Achieve ultimate clarity through intentional design. Our minimalist interiors strip away the excess, celebrating open spaces, natural light, and the pure essence of luxurious simplicity.',
    adjectives: 'PURE • ESSENTIAL • UNCLUTTERED • PURE • ESSENTIAL • UNCLUTTERED •',
    image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=2400&q=80'
  },
  {
    id: 2,
    title: 'Modern Luxury',
    brief: 'Indulge in unparalleled elegance. Modern luxury combines premium materials, bespoke craftsmanship, and opulent textures to create breathtaking, high-end residential masterpieces.',
    adjectives: 'OPULENT • SOPHISTICATED • EXQUISITE • OPULENT • SOPHISTICATED • EXQUISITE •',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2400&q=80'
  },
  {
    id: 3,
    title: 'Transitional',
    brief: 'The perfect harmony of classic and current. Transitional design marries traditional warmth with modern sleekness, resulting in timeless spaces that feel both familiar and fresh.',
    adjectives: 'TIMELESS • BALANCED • HARMONIOUS • TIMELESS • BALANCED • HARMONIOUS •',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=2400&q=80'
  },
  {
    id: 4,
    title: 'Bohemian',
    brief: 'Express your individuality. Bohemian style blends rich textures, vibrant colors, and global influences to create warm, inviting, and wonderfully eclectic interiors.',
    adjectives: 'ECLECTIC • VIBRANT • ARTISTIC • ECLECTIC • VIBRANT • ARTISTIC •',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=2400&q=80'
  },
  {
    id: 5,
    title: 'Industrial',
    brief: 'Raw, edgy, and profoundly urban. Industrial design celebrates exposed brick, raw metal, and open spaces, turning structural elements into striking aesthetic focal points.',
    adjectives: 'RAW • URBAN • BOLD • RAW • URBAN • BOLD •',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=2400&q=80'
  },
  {
    id: 6,
    title: 'Scandinavian',
    brief: 'Embrace functional beauty. Scandinavian design focuses on light woods, muted tones, and cozy textures to create spaces that are as inviting as they are flawlessly practical.',
    adjectives: 'BRIGHT • COZY • FUNCTIONAL • BRIGHT • COZY • FUNCTIONAL •',
    image: 'https://images.unsplash.com/photo-1593696140826-c58b021acf8b?auto=format&fit=crop&w=2400&q=80'
  },
  {
    id: 7,
    title: 'Mid-Century',
    brief: 'A nostalgic nod to the future. Mid-Century Modern combines organic curves with geometric forms, utilizing iconic furniture to create a timeless, retro-chic atmosphere.',
    adjectives: 'ICONIC • RETRO • ORGANIC • ICONIC • RETRO • ORGANIC •',
    image: 'https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=2400&q=80'
  }
];


export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStyle, setActiveStyle] = useState(0);

  const nextStyle = () => setActiveStyle((prev) => (prev + 1) % interiorStyles.length);
  const prevStyle = () => setActiveStyle((prev) => (prev - 1 + interiorStyles.length) % interiorStyles.length);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative w-full h-[100vh] max-h-[100vh] bg-[#f5f2eb] pt-[80px] pb-6 px-4 sm:px-6 md:px-8 flex flex-col overflow-hidden"
    >
      <motion.div 
        style={{ y, opacity }}
        className="mx-auto w-full max-w-screen-2xl h-full relative rounded-[2rem] overflow-hidden bg-gray-200 shadow-2xl flex flex-col"
      >
        <div className="absolute inset-0 image-zoom-container select-none z-0">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeStyle}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              src={interiorStyles[activeStyle].image}
              alt={interiorStyles[activeStyle].title}
              draggable="false"
              className="absolute inset-0 w-full h-full object-cover filter brightness-[0.8]"
            />
          </AnimatePresence>
        </div>

        {/* Headline Perfectly Centered to the Box */}
        <div className="absolute inset-0 flex justify-center items-center pointer-events-none z-10 px-4">
          <AnimatePresence mode="wait">
            <motion.h1 
              key={activeStyle}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.95 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-[12vw] sm:text-[14vw] lg:text-[120px] xl:text-[140px] font-sans font-bold text-white tracking-tighter leading-none m-0 text-center drop-shadow-lg"
            >
              {interiorStyles[activeStyle].title}
            </motion.h1>
          </AnimatePresence>
        </div>

        {/* Content Overlay for Cards */}
        <div className="relative z-10 flex flex-col w-full h-full p-6 sm:p-10 lg:p-12">
          
          {/* Bottom Area for Cards and Circle */}
          <div className="flex flex-row justify-between items-end w-full pointer-events-auto shrink-0 mt-auto">
            
            {/* Left side: Text + Video */}
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 w-full sm:w-auto">
              
              {/* Text Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="w-full sm:w-[320px] rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 p-5 shadow-xl"
              >
                <p className="text-white font-sans text-xs leading-relaxed font-light mb-4 h-24 overflow-y-auto">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activeStyle}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="block"
                    >
                      {interiorStyles[activeStyle].brief}
                    </motion.span>
                  </AnimatePresence>
                </p>
                <div className="flex gap-2">
                  <button 
                    onClick={prevStyle}
                    className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-neutral-800 transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={nextStyle}
                    className="flex-1 bg-black text-white px-5 py-2 rounded-full font-sans text-xs font-medium flex items-center justify-center gap-2 hover:bg-neutral-800 transition-colors"
                  >
                    Next Style <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>

            </div>

            {/* Right side: Rotating Text Circle */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="hidden lg:flex w-28 h-28 items-center justify-center pointer-events-none flex-shrink-0"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full text-white overflow-visible fill-current">
                <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none" />
                <text className="font-sans text-[9px] tracking-[0.2em] uppercase font-medium">
                  <textPath href="#circlePath" startOffset="0%">
                    <tspan>{interiorStyles[activeStyle].adjectives}</tspan>
                  </textPath>
                </text>
              </svg>
            </motion.div>

          </div>
        </div>

      </motion.div>
    </section>
  );
}
