/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight } from 'lucide-react';

export default function PoojaRoomSection() {
  return (
    <section className="bg-[#fcfbf9] px-4 sm:px-8 md:px-12 py-12 sm:py-24">
      <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
        
        {/* Left massive image */}
        <div className="w-full lg:w-3/5 h-[400px] sm:h-[500px] md:h-[600px] rounded-[40px] overflow-hidden bg-gray-200 image-zoom-container">
          <img 
            src="/portfolio/Pooja1Small.jpg" 
            alt="Beautiful Pooja Room by The KariGhars" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right content */}
        <div className="w-full lg:w-2/5 flex flex-col items-start pr-0 lg:pr-12">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#555] mb-6">
            <span className="tracking-widest uppercase text-xs">Aesthetics</span>
            <span className="w-1 h-1 rounded-full bg-black/40" />
            <span className="tracking-widest uppercase text-xs">Faith</span>
          </div>

          <h2 className="font-sans font-bold text-5xl md:text-6xl text-black leading-[1.05] tracking-tight mb-8">
            A Pooja Room<br/>For The Soul
          </h2>

          <p className="font-sans text-[#555] text-base md:text-lg leading-relaxed font-medium mb-10 max-w-md">
            Where Faith Meets Aesthetics. A pooja room is the spiritual core of your home. We craft serene, beautiful, and deeply personal sacred spaces that honor tradition while seamlessly integrating into your modern luxury lifestyle.
          </p>

          <button className="interactive-card bg-black text-white px-8 py-4 rounded-full font-sans text-sm font-medium flex items-center gap-3 hover:bg-neutral-800 transition-colors">
            View Pooja Rooms <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
