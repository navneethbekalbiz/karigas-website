/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUpRight, ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Epitome Elan',
    image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80',
    className: 'col-span-1 row-span-1 h-[400px]'
  },
  {
    id: 2,
    title: 'Balaji Urban Retreat',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80',
    className: 'col-span-1 row-span-1 h-[400px]'
  },
  {
    id: 3,
    title: 'La Palazzo',
    image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=800&q=80',
    className: 'col-span-1 row-span-1 h-[400px]'
  },
  {
    id: 4,
    title: 'Living Wall Secret Soil',
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=80',
    className: 'col-span-1 row-span-2 h-full min-h-[400px] lg:min-h-[830px]'
  },
  {
    id: 5,
    title: 'Embassy Lake Terrace',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    className: 'col-span-1 row-span-1 h-[400px]'
  },
  {
    id: 6,
    title: 'Aspen Greens',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
    className: 'col-span-1 row-span-1 h-[400px]'
  }
];

export default function CollectionGrid() {
  return (
    <section className="bg-[var(--color-bg-primary)] px-4 sm:px-8 md:px-12 py-12 sm:py-24">
      <div className="max-w-screen-2xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <h2 className="font-sans font-bold text-5xl md:text-7xl text-black tracking-tight leading-[1.05] max-w-2xl">
            Our Home Interior Design Portfolio
          </h2>
          <div className="flex flex-col items-end gap-6 md:w-1/3">
             <button className="interactive-card bg-black text-white px-8 py-3 rounded-full font-sans text-sm font-medium flex items-center gap-3 hover:bg-neutral-800 transition-colors self-start md:self-end">
               View Gallery <ArrowRight className="w-4 h-4" />
             </button>
             <p className="font-sans text-sm font-medium text-[#555] text-left md:text-right">
                The KariGhars presents our acclaimed portfolio of luxury interior designs, redefining the essence of chic living in Bangalore.
             </p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
          
          {/* Item 1 */}
          <div className={`col-span-1 relative rounded-[32px] overflow-hidden bg-gray-200 image-zoom-container group h-[400px]`}>
             <img src={projects[0].image} alt={projects[0].title} className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
             <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center">
                 <h3 className="text-white font-sans text-2xl font-bold">{projects[0].title}</h3>
                 <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity project-card-interactive">
                    <ArrowUpRight className="w-4 h-4" />
                 </div>
             </div>
          </div>

          {/* Item 4 (Tall centerpiece) */}
          <div className={`col-span-1 lg:row-span-2 relative rounded-[32px] overflow-hidden bg-gray-200 image-zoom-container group h-[400px] lg:h-auto`}>
             <img src={projects[3].image} alt={projects[3].title} className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
             <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center">
                 <h3 className="text-white font-sans text-2xl font-bold">{projects[3].title}</h3>
                 <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity project-card-interactive">
                    <ArrowUpRight className="w-4 h-4" />
                 </div>
             </div>
          </div>

          {/* Item 2 */}
          <div className={`col-span-1 relative rounded-[32px] overflow-hidden bg-gray-200 image-zoom-container group h-[400px]`}>
             <img src={projects[1].image} alt={projects[1].title} className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
             <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center">
                 <h3 className="text-white font-sans text-2xl font-bold">{projects[1].title}</h3>
                 <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity project-card-interactive">
                    <ArrowUpRight className="w-4 h-4" />
                 </div>
             </div>
          </div>

          {/* Item 3 */}
          <div className={`col-span-1 relative rounded-[32px] overflow-hidden bg-gray-200 image-zoom-container group h-[400px]`}>
             <img src={projects[2].image} alt={projects[2].title} className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
             <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center">
                 <h3 className="text-white font-sans text-2xl font-bold">{projects[2].title}</h3>
                 <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity project-card-interactive">
                    <ArrowUpRight className="w-4 h-4" />
                 </div>
             </div>
          </div>

          {/* Item 5 */}
          <div className={`col-span-1 relative rounded-[32px] overflow-hidden bg-gray-200 image-zoom-container group h-[400px]`}>
             <img src={projects[4].image} alt={projects[4].title} className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
             <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center">
                 <h3 className="text-white font-sans text-2xl font-bold">{projects[4].title}</h3>
                 <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity project-card-interactive">
                    <ArrowUpRight className="w-4 h-4" />
                 </div>
             </div>
          </div>

          {/* Item 6 */}
          <div className={`col-span-1 relative rounded-[32px] overflow-hidden bg-gray-200 image-zoom-container group h-[400px] lg:col-start-3`}>
             <img src={projects[5].image} alt={projects[5].title} className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
             <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center">
                 <h3 className="text-white font-sans text-2xl font-bold">{projects[5].title}</h3>
                 <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity project-card-interactive">
                    <ArrowUpRight className="w-4 h-4" />
                 </div>
             </div>
          </div>

        </div>

      </div>
    </section>
  );
}
