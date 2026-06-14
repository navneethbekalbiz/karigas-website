/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Instagram, Facebook, Linkedin, Youtube, ArrowUpRight } from 'lucide-react';

const bangaloreLinks = ["Interior Designers in HSR Layout", "Interior Designers in Koramangala", "Interior Designers in Whitefield", "Interior Designers in Electronic City", "Interior Designers in Indiranagar", "Interior Designers in JP Nagar", "Interior Designers in Bellandur", "Interior Designers in Sarjapur", "Interior Designers in Yelahanka"];
const delhiLinks = ["Interior Designers in Delhi", "Interior Designers in Gurgaon", "Interior Designers in Noida"];
const quickLinks = ["Our Experience Center", "News & Media", "Contact Us", "Blogs"];
const socials = [
  { name: 'Instagram', icon: Instagram },
  { name: 'Facebook', icon: Facebook },
  { name: 'Linkedin', icon: Linkedin },
  { name: 'Youtube', icon: Youtube }
];

export default function MainFooter() {
  return (
    <footer className="relative w-full bg-[#050505] pt-24 pb-12 px-4 sm:px-8 md:px-12 overflow-hidden border-t border-white/5">
      
      {/* Subtle Background Glow */}
      <div className="absolute bottom-0 right-0 w-[800px] h-[500px] bg-white/5 blur-[150px] rounded-[100%] pointer-events-none" />

      <div className="max-w-[1600px] mx-auto flex flex-col gap-20 relative z-10">
        
        {/* Top Grid: Brand & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Column 1: Brand Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 flex flex-col gap-8"
          >
            <h3 className="font-sans text-3xl font-semibold text-white tracking-tight">The KariGhars.</h3>
            <div className="flex flex-col gap-6 font-sans text-sm font-light text-[#888]">
              <p className="leading-relaxed">
                Your home should reflect who you are. We take your ideas and turn them into beautifully crafted luxury spaces using premium, long-lasting materials. From the first sketch to the day you move in, our team handles every single detail for you.
              </p>
              <p className="leading-relaxed">
                We believe your home should be a perfect blend of high-end style and everyday comfort. Instead of just following trends, we listen to your ideas and build a space that truly reflects your character. As Bangalore’s top interior team, we handle everything from design to final handover—turning your vision into a beautifully crafted reality.
              </p>
              <p className="leading-relaxed">
                We bring together Bangalore’s finest design talent to create beautifully coordinated spaces—from luxury villas to modern apartments. Your lifestyle inspires everything we do. Get in touch with us today to explore our premium interior services and bring your vision to life.
              </p>
            </div>
          </motion.div>

          {/* Column 2: Contact & Socials */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-3 flex flex-col gap-10"
          >
            <div className="flex flex-col gap-6">
              <h4 className="font-sans text-xs font-semibold uppercase tracking-widest text-white/50">Contact Us</h4>
              <div className="flex flex-col gap-4 font-sans text-sm text-[#aaa]">
                <a href="#" className="flex items-start gap-3 hover:text-white transition-colors group">
                  <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-white/30 group-hover:text-white transition-colors" />
                  <span className="leading-relaxed">1st Floor, 2798, 27th Main Rd, Agara Village, 1st Sector, HSR Layout, Bengaluru, Karnataka 560102</span>
                </a>
                <a href="tel:+917022725656" className="flex items-center gap-3 hover:text-white transition-colors group">
                  <Phone className="w-5 h-5 text-white/30 group-hover:text-white transition-colors" />
                  <span>+91 7022725656</span>
                </a>
                <a href="mailto:support@thekarighars.com" className="flex items-center gap-3 hover:text-white transition-colors group">
                  <Mail className="w-5 h-5 text-white/30 group-hover:text-white transition-colors" />
                  <span>support@thekarighars.com</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <h4 className="font-sans text-xs font-semibold uppercase tracking-widest text-white/50">Follow Us</h4>
              <div className="flex gap-4">
                {socials.map((social) => (
                  <a key={social.name} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-white hover:text-black transition-all duration-300">
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Column 3: Interactive Map */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-5 h-[300px] lg:h-auto min-h-[300px] rounded-3xl overflow-hidden bg-white/5 border border-white/10 p-2"
          >
            <div className="w-full h-full rounded-2xl overflow-hidden relative group">
              <iframe 
                src="https://maps.google.com/maps?q=The+KariGhars+HSR+Layout+Bengaluru&t=&z=13&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
              />
            </div>
          </motion.div>

        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Bottom Grid: SEO Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Quick Links */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex flex-col gap-6">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-widest text-white/50">Quick Links</h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map(link => (
                <li key={link}>
                  <a href="#" className="font-sans text-sm text-[#888] hover:text-white transition-colors flex items-center gap-1 group">
                    {link}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Bangalore Links 1 */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="flex flex-col gap-6">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-widest text-white/50">Bangalore</h4>
            <ul className="flex flex-col gap-3">
              {bangaloreLinks.slice(0, 5).map(link => (
                <li key={link}>
                  <a href="#" className="font-sans text-sm text-[#888] hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Bangalore Links 2 */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="flex flex-col gap-6">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-widest text-transparent select-none">.</h4>
            <ul className="flex flex-col gap-3">
              {bangaloreLinks.slice(5).map(link => (
                <li key={link}>
                  <a href="#" className="font-sans text-sm text-[#888] hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Delhi Links */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="flex flex-col gap-6">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-widest text-white/50">Delhi NCR</h4>
            <ul className="flex flex-col gap-3">
              {delhiLinks.map(link => (
                <li key={link}>
                  <a href="#" className="font-sans text-sm text-[#888] hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-sans text-xs text-[#555]">© {new Date().getFullYear()} The KariGhars. All rights reserved.</p>
          <div className="flex gap-6 font-sans text-xs text-[#555]">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

        {/* Massive Luxury Brand Stamp */}
        <div className="w-full mt-12 flex justify-center overflow-hidden pointer-events-none select-none">
          <motion.span 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 0.15, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="font-sans font-bold text-[11vw] leading-none tracking-tighter text-white whitespace-nowrap"
          >
            THE KARIGHARS
          </motion.span>
        </div>

      </div>
    </footer>
  );
}
