/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X } from 'lucide-react';

const testimonials = [
  {
    id: 'EIdukxrY1xg',
    title: 'A Vision Realized',
    client: 'The Sharma Family',
    role: 'Luxury Villa Project'
  },
  {
    id: 'zXztBI2klU4',
    title: 'Unparalleled Craftsmanship',
    client: 'Mr. & Mrs. Reddy',
    role: 'Penthouse Renovation'
  },
  {
    id: 'AIKdR6PDJj8',
    title: 'Beyond Expectations',
    client: 'The Patel Residence',
    role: 'Turnkey Interior Design'
  }
];

export default function TestimonialAccordion() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="relative w-full bg-[#050505] text-white py-32 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="max-w-[1600px] mx-auto flex flex-col items-center">
        
        {/* Header Typography */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full mb-16 flex flex-col md:flex-row justify-between items-end gap-8"
        >
          <div>
            <p className="font-sans text-xs uppercase tracking-[0.3em] text-[#888] mb-4">
              Real Stories
            </p>
            <h2 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tighter leading-none">
              Client Testimonials
            </h2>
          </div>
          <p className="font-sans text-sm text-[#aaa] max-w-sm font-light leading-relaxed">
            Listen to the experiences of those who entrusted us with their dream homes.
          </p>
        </motion.div>

        {/* Accordion Gallery */}
        <div className="w-full h-[60vh] min-h-[500px] max-h-[700px] flex flex-col md:flex-row gap-4">
          {testimonials.map((test, index) => {
            // Determine the flex grow state based on hover
            const isHovered = hoveredIndex === index;
            const isAnyHovered = hoveredIndex !== null;
            
            return (
              <motion.div
                key={test.id}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setActiveVideo(test.id)}
                animate={{
                  flex: isHovered ? 4 : isAnyHovered ? 1 : 2
                }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-full rounded-3xl overflow-hidden cursor-pointer group bg-neutral-900 border border-white/10"
              >
                {/* Thumbnail Background */}
                <img 
                  src={`https://img.youtube.com/vi/${test.id}/maxresdefault.jpg`} 
                  alt={test.title}
                  className="absolute inset-0 w-full h-full object-cover filter brightness-[0.6] group-hover:brightness-[0.8] group-hover:scale-105 transition-all duration-700"
                  onError={(e) => {
                    e.currentTarget.src = `https://img.youtube.com/vi/${test.id}/hqdefault.jpg`;
                  }}
                />

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-white transition-all duration-500 group-hover:scale-110">
                    <Play className="w-8 h-8 text-white group-hover:text-black ml-1" fill="currentColor" />
                  </div>
                </div>

                {/* Text Content Overlay */}
                <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end">
                  <motion.div
                    animate={{
                      opacity: isHovered || !isAnyHovered ? 1 : 0,
                      y: isHovered || !isAnyHovered ? 0 : 20
                    }}
                    transition={{ duration: 0.4 }}
                  >
                    <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-[10px] uppercase tracking-widest font-semibold mb-4">
                      {test.role}
                    </span>
                    <h3 className="font-sans text-2xl lg:text-3xl font-medium tracking-tight mb-1 whitespace-nowrap overflow-hidden text-ellipsis">
                      {test.client}
                    </h3>
                    <p className="font-sans text-sm text-[#ccc] whitespace-nowrap overflow-hidden text-ellipsis">
                      "{test.title}"
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Lightbox Modal (Reused concept for extreme performance) */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div 
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(16px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-12"
          >
            <button 
              onClick={() => setActiveVideo(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="w-full max-w-6xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10"
            >
              <iframe 
                width="100%" 
                height="100%" 
                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&rel=0`} 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
