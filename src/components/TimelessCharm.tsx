/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight } from 'lucide-react';

export default function TimelessCharm() {
  return (
    <section className="bg-[var(--color-bg-primary)] px-4 sm:px-8 md:px-12 py-12 sm:py-24">
      <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
        
        {/* Left massive image */}
        <div className="w-full lg:w-3/5 h-[400px] sm:h-[500px] md:h-[600px] rounded-[40px] overflow-hidden bg-gray-200 image-zoom-container">
          <img 
            src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1600&q=80" 
            alt="Timeless Charm Interior" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right content */}
        <div className="w-full lg:w-2/5 flex flex-col items-start pr-0 lg:pr-12">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#555] mb-6">
            <span>Elegance</span>
            <span className="w-1 h-1 rounded-full bg-black/40" />
            <span>Timeless</span>
          </div>

          <h2 className="font-sans font-bold text-5xl md:text-7xl text-black leading-[1.05] tracking-tight mb-8">
            Modern Style<br/>Timeless Charm
          </h2>

          <p className="font-sans text-[#555] text-base md:text-lg leading-relaxed font-medium mb-10 max-w-md">
            Discover Poliform's 2024 preview, featuring sofas, chairs, and armchairs embodying diverse lifestyle concepts, alongside striking tables, coffee tables, and sideboards.
          </p>

          <button className="interactive-card bg-black text-white px-8 py-4 rounded-full font-sans text-sm font-medium flex items-center gap-3 hover:bg-neutral-800 transition-colors">
            About Us <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
