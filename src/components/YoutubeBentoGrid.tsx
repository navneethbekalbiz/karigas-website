/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X } from 'lucide-react';

const videoIds = [
  'apEaPk6Qy4U',
  'n-WM6xHwHxw',
  'iE0kGoh-2zU',
  'fij4jMQWdgo',
  'Tpvs0CoZ1n0',
  'IzjjFlpw_1I',
  'FMKTv53ZBZM',
  'V2-gpbhBdCg'
];

export default function YoutubeBentoGrid() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  // We duplicate the original 4 videos twice (total 3 sets) to guarantee a flawless, seamless infinite loop
  const originalCol1 = videoIds.slice(0, 4);
  const col1 = [...originalCol1, ...originalCol1, ...originalCol1];
  
  const originalCol2 = videoIds.slice(4, 8);
  const col2 = [...originalCol2, ...originalCol2, ...originalCol2];

  return (
    <section className="relative w-full bg-[#050505] text-white py-32 overflow-hidden border-t border-white/5">
      
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-0 items-center">
        
        {/* Left Side: Typography */}
        <div className="flex flex-col gap-8 z-10 lg:col-span-4 lg:pr-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <p className="font-sans text-xs uppercase tracking-[0.3em] text-[#888] mb-4">
              The KariGhars Experience
            </p>
            <h2 className="font-sans text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tighter leading-[1.1] mb-6">
              Hear from our <br/> delighted clients.
            </h2>
            <p className="font-sans text-lg text-[#aaa] max-w-md font-light leading-relaxed mb-12">
              Every space we design tells a story. Watch these walkthroughs and testimonials to see how we turn ambitious visions into breathtaking realities.
            </p>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-[1px] bg-white/30" />
              <span className="font-sans text-xs uppercase tracking-widest text-white/50">Explore Stories</span>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Animated Bento Grid */}
        <div className="relative h-[800px] lg:h-[950px] w-full overflow-hidden rounded-3xl lg:col-span-7 lg:col-start-6 [mask-image:linear-gradient(to_bottom,transparent,black_5%,black_95%,transparent)]">
          
          <div className="flex gap-6 sm:gap-8 h-full w-full relative">
            
            {/* Column 1 (Scrolls Up) */}
            <motion.div 
              animate={{ y: ["0%", "-33.333333%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
              className="flex-1 flex flex-col gap-6 sm:gap-8"
            >
              {[1, 2, 3].map((set) => (
                <div key={`set1-${set}`} className="flex flex-col gap-6 sm:gap-8">
                  {originalCol1.map((id, index) => (
                    <div 
                      key={`${id}-${index}`} 
                      onClick={() => setActiveVideo(id)}
                      className="relative w-full aspect-video rounded-2xl overflow-hidden cursor-pointer group bg-neutral-900 border border-white/10"
                    >
                      <img 
                        src={`https://img.youtube.com/vi/${id}/maxresdefault.jpg`} 
                        alt="Client Testimonial"
                        className="w-full h-full object-cover filter brightness-[0.7] group-hover:brightness-100 group-hover:scale-105 transition-all duration-700"
                        onError={(e) => {
                          e.currentTarget.src = `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
                        }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-white/20 transition-all duration-300 group-hover:scale-110">
                          <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </motion.div>

            {/* Column 2 (Scrolls Down) */}
            <motion.div 
              animate={{ y: ["-33.333333%", "0%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
              className="flex-1 flex flex-col gap-6 sm:gap-8"
            >
              {[1, 2, 3].map((set) => (
                <div key={`set2-${set}`} className="flex flex-col gap-6 sm:gap-8">
                  {originalCol2.map((id, index) => (
                    <div 
                      key={`${id}-${index}`} 
                      onClick={() => setActiveVideo(id)}
                      className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden cursor-pointer group bg-neutral-900 border border-white/10"
                    >
                      <img 
                        src={`https://img.youtube.com/vi/${id}/maxresdefault.jpg`} 
                        alt="Client Testimonial"
                        className="w-full h-full object-cover filter brightness-[0.7] group-hover:brightness-100 group-hover:scale-105 transition-all duration-700"
                        onError={(e) => {
                          e.currentTarget.src = `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
                        }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-white/20 transition-all duration-300 group-hover:scale-110">
                          <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </motion.div>

          </div>
        </div>

      </div>

      {/* Lightbox Modal */}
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
