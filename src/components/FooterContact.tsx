/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight } from 'lucide-react';

export default function FooterContact() {
  return (
    <section className="bg-[var(--color-bg-primary)] px-4 sm:px-8 md:px-12 py-20 pb-8">
      <div className="max-w-screen-xl mx-auto">
        
        <div className="bg-white rounded-[40px] p-8 sm:p-12 md:p-16 flex flex-col md:flex-row gap-12 shadow-sm border border-black/5 mb-12">
          
          {/* Left: Contact Text */}
          <div className="md:w-1/2 flex flex-col justify-between">
            <div>
              <div className="inline-block border border-black/20 px-3 py-1 rounded-full w-max text-xs font-semibold mb-6">
                Consultation
              </div>
              <h2 className="font-sans font-bold text-4xl sm:text-5xl lg:text-6xl text-black tracking-tight leading-tight mb-4">
                Reach out today to discuss your vision!
              </h2>
              <p className="font-sans text-sm text-[#555] font-medium max-w-sm mb-8">
                Get Instant Quotes with No Hidden Fees. We provide turnkey home interior solutions for properties located in Bangalore.
              </p>
            </div>
            
            <div className="mt-8">
              <h4 className="font-sans font-bold text-lg text-black mb-2">Visit Our Studio</h4>
              <p className="font-sans text-sm text-[#555] max-w-xs leading-relaxed">
                1st floor, 2798, 27th Main Rd, Agara Village, 1st Sector, HSR Layout, Bengaluru
              </p>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="md:w-1/2 bg-[#f9f8f6] rounded-[24px] p-6 sm:p-8 border border-black/5">
            <h3 className="font-sans font-bold text-2xl text-black tracking-tight mb-6">Book A Free Consultation</h3>
            
            <form className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="text" 
                  placeholder="Name" 
                  className="bg-white border border-black/10 rounded-xl px-4 py-3 font-sans text-sm outline-none focus:border-black/30 w-full"
                />
                <input 
                  type="email" 
                  placeholder="Email ID" 
                  className="bg-white border border-black/10 rounded-xl px-4 py-3 font-sans text-sm outline-none focus:border-black/30 w-full"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                 <input 
                  type="tel" 
                  placeholder="Phone No" 
                  className="bg-white border border-black/10 rounded-xl px-4 py-3 font-sans text-sm outline-none focus:border-black/30 w-full"
                />
                <select className="bg-white border border-black/10 rounded-xl px-4 py-3 font-sans text-sm outline-none focus:border-black/30 w-full text-[#555]">
                  <option value="">Choose Project</option>
                  <option value="2bhk">2 BHK</option>
                  <option value="3bhk">3 BHK</option>
                  <option value="4bhk">4 BHK</option>
                  <option value="villa">Villa</option>
                </select>
              </div>
              <input 
                type="text" 
                placeholder="Project Name" 
                className="bg-white border border-black/10 rounded-xl px-4 py-3 font-sans text-sm outline-none focus:border-black/30 w-full"
              />
              <button 
                type="button" 
                className="mt-2 bg-black text-white rounded-xl px-6 py-4 font-sans text-sm font-semibold flex items-center justify-center gap-2 hover:bg-neutral-800 transition-colors w-full"
              >
                Submit Inquiry <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
          
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-black/10">
           <p className="font-sans text-xs font-semibold text-black tracking-tighter text-xl">The KariGhars.</p>
           <p className="font-sans text-xs text-[#555] font-medium">© 2024 The KariGhars. All Rights Reserved.</p>
        </div>

      </div>
    </section>
  );
}
