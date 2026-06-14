/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUpRight } from 'lucide-react';

const services = [
  { id: 1, title: 'Modular Kitchens', desc: 'Tastefully Designed For You' },
  { id: 2, title: 'Restful Retreats', desc: 'Beyond Beds, Bespoke Bliss' },
  { id: 3, title: 'Foyer', desc: 'A Space of Graceful Gatherings' },
  { id: 4, title: 'Outdoors & Balcony', desc: 'Tailored For You' }
];

export default function ServicesSection() {
  return (
    <section className="bg-black px-4 sm:px-8 md:px-12 py-20 sm:py-32">
      <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16">
        
        {/* Left side text */}
        <div className="lg:w-1/3 flex flex-col">
          <div className="inline-block border border-white/20 text-white px-3 py-1 rounded-full w-max text-xs font-semibold mb-8">
            What We Offer
          </div>
          <h2 className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl text-white tracking-tighter leading-tight mb-6">
            We specialize in a wide range of Home interior design services.
          </h2>
          <p className="font-sans text-[#aaa] font-medium text-sm sm:text-base leading-relaxed mb-10 max-w-sm">
            We handle everything for your dream home, from design to flawless completion, on time and on budget.
          </p>
          <div className="mt-auto hidden lg:flex items-center gap-4">
             <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                <span className="text-white font-bold font-sans">4</span>
             </div>
             <p className="text-white font-sans text-sm font-medium">Simple steps to your<br/>dream home</p>
          </div>
        </div>

        {/* Right side bento services */}
        <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {services.map((service, idx) => (
             <div 
                key={service.id}
                className="bg-[#111] border border-white/10 rounded-[32px] p-8 flex flex-col justify-between min-h-[280px] group hover:bg-[#1a1a1a] transition-colors cursor-pointer"
             >
                <div className="flex justify-between items-start mb-12">
                   <span className="text-white/40 font-sans text-sm font-bold">0{idx + 1}</span>
                   <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white group-hover:text-black text-white transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                   </div>
                </div>
                <div>
                   <p className="text-[#888] font-sans text-xs font-semibold uppercase tracking-wider mb-2">{service.desc}</p>
                   <h3 className="text-white font-sans text-2xl sm:text-3xl font-bold tracking-tight">{service.title}</h3>
                </div>
             </div>
          ))}
        </div>

      </div>
    </section>
  );
}
