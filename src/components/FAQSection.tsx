/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  { q: "What Are The Interior Design Solutions Provided By The KariGhars For Home Interiors?", a: "The KariGhars specialize in delivering complete interior design solutions, including luxurious turnkey projects for villas and apartments. Our premium interior designers in Bangalore take care of everything from colour schemes to modular furnitures, space planning & smart storage solutions. We make it easy for clients to visualize their dream home, our approach blends modern styles with a touch of Indian culture. This ensures a smooth experience from start to end with lifetime warranty." },
  { q: "Do You Offer Turnkey Interior Design?", a: "Yes, we provide turnkey interior designs. Our expert designers take care of every phase from concept planning and design development to material sourcing and final handover. This approach ensures clients enjoy a fully functional and stunningly designed space without the stress of coordinating multiple vendors or managing timelines. Every design element is flawlessly integrated for a seamless and beautiful result." },
  { q: "Where Is The KariGhars Located?", a: "Our office is located at 1st floor, 2798, 27th Main Rd, Agara Village, 1st Sector, HSR Layout, Bengaluru. Serving clients across multiple locations including Whitefield, HSR Layout, Koramangala, Sarjapur, Electronic City, Indiranagar, and other prominent residential areas. Clients can connect with the team online or visit the studio for personalized interior consultations." },
  { q: "Bangalore?", a: "Yes, The KariGhars specializes in customized home interior design solutions tailored to individual preferences, lifestyle needs, and space requirements. Every project is thoughtfully designed with unique layouts, materials, colors, and furniture concepts to create homes that are made to fit the individual tastes and practical requirements of every customer. The team of luxury interior designers in Bangalore invites clients to contribute their ideas, which they then integrate into unified, customized designs." },
  { q: "What Is The Cost Of Interior Design In Bangalore?", a: "The cost of interior design in Bangalore depends on factors such as property size, design style, materials, customization level, and project scope. The KariGhars offers tailored interior solutions aligning with the requirements while maintaining quality craftsmanship, premium finishes, and efficient space utilization for every home." },
  { q: "Do You Offer Support After The Project Completion?", a: "Yes, The KariGhars offers post-completion support to ensure client satisfaction even after project handover. Their team assists with minor adjustments, maintenance guidance, and resolving any concerns related to the completed interiors, ensuring a smooth and reliable customer experience throughout the journey." },
  { q: "How To Book A Design Consultation With The KariGhars?", a: "You can book a design consultation with The KariGhars by contacting their team through their website, phone, or inquiry form. After understanding your requirements, our team will schedule a consultation to discuss design preferences, project scope, timelines, and customized interior solutions for your home." },
  { q: "What Makes The KariGhars Unique From Other Designers?", a: "The KariGhars stands out for its luxury-focused designs, personalized approach, attention to detail, and high-quality execution. The ability to combine aesthetics with functionality, along with transparent project management and customized design solutions, has made them a preferred choice for premium home interiors in Bangalore." },
  { q: "Do You Offer Sustainable Interior Solutions For Our Homes?", a: "Yes, we at The KariGhars incorporate sustainable interior practices by using eco-friendly materials, energy-efficient lighting, durable furnishings, and smart space planning techniques. Our approach focuses on creating aesthetically pleasing interiors that are environmentally responsible, practical, and designed for long-term comfort and functionality." },
  { q: "Why Hire Professional Interior Designers In Bangalore?", a: "Professional interior designers in Bangalore help optimize space, improve functionality, and create visually balanced interiors that match your lifestyle. The KariGhars brings industry expertise, innovative design ideas, project coordination, and quality execution, helping homeowners save time, avoid costly mistakes, and achieve refined living spaces." },
  { q: "Can We View A Visual Design Of Completed Projects?", a: "Yes, The KariGhars provides design presentations, 3D visualizations, and project portfolios to help clients understand the final look and feel of their interiors. These visual references allow homeowners to review layouts, color schemes, furniture placement, and overall design concepts before execution begins." }
];

// Simple particle background generator
const BackgroundParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-white rounded-full"
          style={{
            width: Math.random() * 3 + 1 + 'px',
            height: Math.random() * 3 + 1 + 'px',
            top: Math.random() * 100 + '%',
            left: Math.random() * 100 + '%',
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}
    </div>
  );
};

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative w-full bg-[#0a0a0a] py-24 px-4 sm:px-8 md:px-12 flex flex-col items-center">
      <BackgroundParticles />
      
      {/* Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-white/5 blur-[120px] rounded-[100%] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl flex flex-col z-10"
      >
        <p className="font-sans text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[#888] mb-4 text-center">
          Knowledge Base
        </p>
        <h2 className="font-sans text-4xl sm:text-5xl md:text-6xl font-medium text-white tracking-tight mb-16 text-center">
          Frequently Asked Questions
        </h2>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group w-full"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className={`w-full flex items-center justify-between p-6 sm:p-8 rounded-2xl border text-left transition-all duration-500 ${
                    isOpen 
                      ? 'bg-white/[0.08] border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.03)]' 
                      : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.05] hover:border-white/10'
                  }`}
                >
                  <span className={`font-sans text-lg sm:text-xl pr-8 transition-colors duration-300 ${isOpen ? 'text-white font-medium' : 'text-[#aaa] group-hover:text-[#ddd]'}`}>
                    {faq.q}
                  </span>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${isOpen ? 'bg-white text-black rotate-180' : 'bg-white/10 text-white group-hover:bg-white/20'}`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 sm:p-8 pt-2">
                        <p className="font-sans text-[#888] leading-relaxed font-light text-sm sm:text-base">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
