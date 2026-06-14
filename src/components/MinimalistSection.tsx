/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export default function MinimalistSection() {
  return (
    <section className="bg-[var(--color-bg-primary)] px-4 sm:px-8 md:px-12 py-20">
      <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row gap-6 md:gap-8">
        
        {/* Left massive block */}
        <div className="flex-1 lg:w-2/3 h-[500px] sm:h-[600px] md:h-[700px] relative bg-gray-200 overflow-hidden bento-cutout image-zoom-container">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80" 
            alt="Modern Minimalist Lounge" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          
          <div className="absolute bottom-8 left-8 sm:bottom-12 sm:left-12">
            <div className="inline-block px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md mb-4">
               <span className="font-sans text-xs font-semibold text-black">The KariGhars</span>
            </div>
            <h2 className="font-sans font-bold text-5xl sm:text-6xl md:text-8xl text-white tracking-tighter leading-[0.9]">
              Luxury<br/>Made Easy
            </h2>
          </div>
        </div>

        {/* Right side pieces */}
        <div className="lg:w-1/3 flex flex-col gap-6 md:gap-8">
          
          {/* Aesthetic text box */}
          <div className="bg-[#fcfbf9] rounded-[40px] p-8 sm:p-10 flex-1 flex flex-col justify-center border border-black/5">
             <div className="inline-block border border-black/20 px-3 py-1 rounded-full w-max text-xs font-semibold mb-6">
               About Us
             </div>
             <p className="font-sans text-sm text-[#555] mb-2 font-medium">15+ years of expertise in making home design a stress-free, personalized journey.</p>
             <h3 className="font-sans font-bold text-3xl sm:text-4xl text-black leading-tight tracking-tight">
               As Original<br/>As You
             </h3>
          </div>

          {/* Picture box */}
          <div className="bg-gray-200 rounded-[40px] flex-1 relative overflow-hidden image-zoom-container">
             <img 
                src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80"
                alt="Furniture piece"
                className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
             <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <div className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-medium w-max">
                  Expert Craftsmen
                </div>
                <div className="flex justify-between items-end">
                   <p className="text-white font-sans text-lg md:text-xl font-medium max-w-[200px] leading-tight">
                     The name KariGhars means expert craftsmen building homes.
                   </p>
                   <button className="w-12 h-12 rounded-full bg-black flex items-center justify-center hover:scale-105 transition-transform project-card-interactive">
                     <ArrowUpRight className="w-5 h-5 text-white" />
                   </button>
                </div>
             </div>
          </div>

        </div>

      </div>
    </section>
  );
}
