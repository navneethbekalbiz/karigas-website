/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowLeft } from 'lucide-react';

const sliderImages = [
  { desktop: "/portfolio/poojaroom/P-1-B.jpg", mobile: "/portfolio/poojaroom/P-1-A.jpg" },
  { desktop: "/portfolio/poojaroom/P-3-B.jpg", mobile: "/portfolio/poojaroom/P-3-A.jpg" },
  { desktop: "/portfolio/poojaroom/P-4-B.jpg", mobile: "/portfolio/poojaroom/P-4-A.jpg" },
  { desktop: "/portfolio/poojaroom/P-5-B.jpg", mobile: "/portfolio/poojaroom/P-5-A.jpg" },
  { desktop: "/portfolio/poojaroom/P-6-B.jpg", mobile: "/portfolio/poojaroom/P-6-A.jpg" }
];

export default function PoojaRoomPortfolio() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
  };

  return (
    <div className="relative w-full bg-[#fcfbf9] text-[#111] overflow-x-hidden">
      
      {/* 1. HERO VIDEO (Matching NewHeroSection format) */}
      <section className="relative w-full h-screen bg-black overflow-hidden flex flex-col">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video 
            src="/portfolio/poojaroom/Mandir-Video.mp4" 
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
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full mb-12 sm:mb-20"
          >
            <p className="font-sans text-xs md:text-sm uppercase tracking-[0.3em] text-[#ccc] mb-4 drop-shadow-md">
              Portfolio
            </p>
            <h1 className="font-sans font-medium text-white text-5xl sm:text-6xl md:text-7xl lg:text-[100px] leading-[1.1] tracking-tight">
              Pooja Room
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
            <div className="lg:w-1/4"></div>

            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
               className="flex flex-col gap-6 lg:w-2/4 lg:px-12"
            >
              <p className="text-white/80 font-sans text-sm leading-relaxed max-w-md">
                A Pooja Room For The Soul. Where Faith Meets Aesthetics. Designed meticulously to be the spiritual core of your home, perfectly integrated into modern luxury living.
              </p>
            </motion.div>

            <div className="lg:w-1/4 flex justify-end">
              <span className="font-sans text-[10px] uppercase tracking-widest text-white/50">2026 Collection</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRO PARAGRAPH */}
      <section className="py-24 sm:py-32 px-6 md:px-12 flex justify-center">
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8 }}
          className="font-sans text-2xl sm:text-3xl md:text-4xl text-center max-w-4xl font-medium leading-[1.4] tracking-tight"
        >
          From a dated layout to a harmonious spiritual space, every detail was curated to enhance the room's inherent beauty and profound tranquility.
        </motion.p>
      </section>

      {/* 3. DESIGN ELEMENTS */}
      <section className="py-12 sm:py-24 px-6 md:px-12 lg:px-24">
        <div className="mb-16">
          <h2 className="font-sans text-3xl font-medium tracking-tight mb-4">DESIGN ELEMENTS</h2>
          <p className="font-sans text-sm text-[#555] max-w-xl leading-relaxed">
            Rich, warm wood finishes and bespoke metallic accents provide a luxurious foundation, complemented by custom-designed mandir structures for refined devotion.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          {/* Left Small Image */}
          <div className="w-full lg:w-1/3">
            <div className="aspect-[3/4] w-full max-w-[400px] bg-neutral-200 overflow-hidden">
              <img src="/portfolio/poojaroom/Pooja1Small.jpg" alt="Design Element" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
            </div>
          </div>

          {/* Right Data Table */}
          <div className="w-full lg:w-2/3 flex flex-col font-sans">
            {[
              { label: "Color Story", desc: "Deep teals, warm golds, and pure whites evoke a sense of calm and sophistication, adding subtle glamour." },
              { label: "Materials", desc: "Exotic wood veneers, hand-carved panels, and custom brass metalwork were selected for their quality and timeless appeal." },
              { label: "Architecture", desc: "Bespoke sacred geometric patterns designed for structural elegance, featuring clean lines and inviting spiritual spaces." },
              { label: "Lighting", desc: "Integrated ambient lighting solutions that highlight architectural details and create serenity, with dimmable options." }
            ].map((row, i) => (
              <div key={i} className="flex flex-col sm:flex-row border-t border-[#ddd] py-8 gap-4 sm:gap-12 group">
                <span className="sm:w-1/3 text-lg font-medium text-[#111]">{row.label}</span>
                <span className="sm:w-2/3 text-sm text-[#555] leading-relaxed group-hover:text-black transition-colors">{row.desc}</span>
              </div>
            ))}
            <div className="border-t border-[#ddd]"></div>
          </div>
        </div>
      </section>

      {/* 4. OUR WORK (100vh Slider) */}
      <section className="w-full py-12 flex flex-col">
        <div className="px-6 md:px-12 lg:px-24 mb-12 flex items-center justify-between">
          <h2 className="font-sans text-3xl font-medium tracking-tight uppercase">OUR WORK</h2>
        </div>

        {/* 100vh Slider Container */}
        <div className="relative w-full h-[85vh] sm:h-[100vh] bg-[#f0f0f0] overflow-hidden group">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full"
            >
              <picture className="w-full h-full">
                <source media="(min-width: 768px)" srcSet={sliderImages[currentSlide].desktop} />
                <img 
                  src={sliderImages[currentSlide].mobile} 
                  alt="Pooja Room Key Feature" 
                  className="w-full h-full object-cover"
                />
              </picture>
            </motion.div>
          </AnimatePresence>
          
          {/* Progress indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
            {sliderImages.map((_, i) => (
              <div key={i} className={`h-1 transition-all duration-500 rounded-full ${i === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/30'}`} />
            ))}
          </div>

          {/* Navigation Buttons over the image (Bottom Right) */}
          <div className="absolute bottom-8 right-8 z-20 flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button onClick={prevSlide} className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <button onClick={nextSlide} className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all">
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </section>



      {/* 6. MARQUEE & TESTIMONIAL */}
      <section className="w-full py-12 overflow-hidden border-y border-[#ddd] bg-[#fcfbf9]">
        <motion.div 
          animate={{ x: [0, -1035] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 15 }}
          className="flex whitespace-nowrap w-max"
        >
          {[1, 2, 3, 4].map((i) => (
            <span key={i} className="font-sans text-4xl sm:text-6xl md:text-8xl font-medium tracking-tighter mx-8 text-[#111]">
              CRAFTED INTERIOR SPACES <span className="font-light italic mx-4">/</span> TIMELESS DESIGN <span className="font-light italic mx-4">/</span> 
            </span>
          ))}
        </motion.div>
      </section>

      <section className="relative w-full py-32 px-6 md:px-12 lg:px-24 bg-[#111] text-white">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12">
          <div className="md:w-1/4">
            <span className="font-sans text-xs tracking-widest uppercase text-white/50">Testimonial</span>
          </div>
          <div className="md:w-3/4">
            <p className="font-sans text-2xl sm:text-3xl md:text-4xl font-medium leading-[1.4] tracking-tight mb-12">
              "The transformation of our pooja room by The KariGhars was remarkable. Their attention to detail and innovative design truly captured the essence of our devotion and luxury living."
            </p>
            <div className="flex flex-col">
              <span className="font-sans text-sm font-semibold uppercase tracking-widest">Rajesh K.</span>
              <span className="font-sans text-xs text-white/50">Villa Owner, Bangalore</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CTA (Completely Blacked Out) */}
      <section className="relative z-50 py-32 w-full overflow-hidden bg-black flex items-center justify-center">
          <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl">
            <h2 className="font-sans text-4xl sm:text-6xl font-medium tracking-tight mb-8 text-white">
              Bring Your Vision To Life
            </h2>
            <p className="font-sans text-lg text-white/70 font-light mb-12 max-w-2xl">
              Experience the unmatched luxury and deep spiritual resonance of a KariGhars crafted Pooja Room. 
              Let us design the sacred heart of your home.
            </p>
            <button className="bg-white text-black px-10 py-4 rounded-full font-sans font-medium hover:bg-neutral-200 transition-colors">
              Book A Consultation
            </button>
          </div>
      </section>

    </div>
  );
}
