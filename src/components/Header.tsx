/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Menu, X, Landmark, ArrowUpRight, ShieldCheck, ChevronDown } from 'lucide-react';

interface HeaderProps {
  onOpenBrief: () => void;
  activeSection: string;
}

export default function Header({ onOpenBrief, activeSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectsDropdownOpen, setProjectsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'About Us', id: 'aesthetic' },
    { label: 'Services', id: 'services' },
    { label: 'Projects', id: 'projects' },
    { label: 'Pages', id: 'testimonials' },
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <motion.header
        id="main-app-header"
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
          isScrolled 
            ? 'bg-[#f5f2eb]/90 backdrop-blur-md py-2' 
            : 'bg-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-6 md:px-12">
          {/* Logo Brand Brand */}
          <Link 
            to="/" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-3 font-sans"
          >
            <div className="flex flex-col">
              <span className={`text-xl font-medium tracking-tight transition-colors ${isScrolled ? 'text-[#111]' : 'text-white'}`}>
                The Karighars
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => {
              if (item.id === 'projects') {
                return (
                  <div 
                    key={item.id} 
                    className="relative"
                    onMouseEnter={() => setProjectsDropdownOpen(true)}
                    onMouseLeave={() => setProjectsDropdownOpen(false)}
                  >
                    <button className={`flex items-center gap-1 font-sans text-xs font-semibold transition-colors hover:opacity-70 ${isScrolled ? 'text-[#111]' : 'text-white'}`}>
                      {item.label}
                      <ChevronDown className="w-3 h-3" />
                    </button>
                    
                    <AnimatePresence>
                      {projectsDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute top-full left-0 mt-4 w-48 bg-white border border-neutral-200 shadow-2xl rounded-2xl p-2 flex flex-col gap-1 z-50"
                        >
                          <Link to="/portfolio/pooja-room" className="px-4 py-3 text-sm font-sans font-medium text-black hover:bg-neutral-100 rounded-xl transition-colors">
                            Pooja Room
                          </Link>
                          <button className="px-4 py-3 text-sm font-sans font-medium text-neutral-400 text-left cursor-not-allowed">
                            Living Room (Soon)
                          </button>
                          <button className="px-4 py-3 text-sm font-sans font-medium text-neutral-400 text-left cursor-not-allowed">
                            Bathroom (Soon)
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative font-sans text-xs font-semibold transition-colors hover:opacity-70 ${isScrolled ? 'text-[#111]' : 'text-white'}`}
                >
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Desktop Call to Action */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={onOpenBrief}
              className="font-sans text-xs font-semibold text-black bg-white px-5 py-2 hover:bg-neutral-200 transition-colors"
            >
              Contact Us
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-4 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={isScrolled ? 'text-[#111]' : 'text-white'}
            >
              Menu
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col bg-[#080808] pt-24 px-8 pb-8 lg:hidden"
          >
            {/* Architectural structural Lines in background */}
            <div className="cinematic-grid absolute inset-0 opacity-10 pointer-events-none" />
            
            <div className="flex flex-col justify-between h-full relative z-10">
              <div className="space-y-4 pt-4">
                <span className="text-[10px] font-mono tracking-[0.3em] text-[#c2a87e] uppercase block mb-2">
                  STREAMS & SECTIONS
                </span>
                <div className="flex flex-col space-y-1">
                  {navItems.map((item, idx) => {
                    if (item.id === 'projects') {
                      return (
                        <div key={item.id} className="flex flex-col mb-4">
                          <span className="py-2 text-left font-serif text-2xl font-medium tracking-wide text-[#f7f5f0] opacity-50">
                            {item.label}
                          </span>
                          <div className="pl-4 flex flex-col gap-2 mt-2">
                            <Link 
                              to="/portfolio/pooja-room" 
                              onClick={() => setMobileMenuOpen(false)}
                              className="text-left font-serif text-xl tracking-wide text-[#c2a87e] hover:text-white transition-colors"
                            >
                              - Pooja Room
                            </Link>
                            <span className="text-left font-serif text-xl tracking-wide text-[#f7f5f0]/30 cursor-not-allowed">
                              - Living Room
                            </span>
                          </div>
                        </div>
                      )
                    }

                    return (
                      <motion.button
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.08 }}
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className="py-3 text-left font-serif text-2xl font-medium tracking-wide text-[#f7f5f0] hover:text-[#c2a87e]"
                      >
                        {item.label}
                      </motion.button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-6 border-t border-white/5 pt-6">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 text-xs text-[#dcd9d0]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Active Projects in Sadashivanagar & Indiranagar</span>
                  </div>
                  <span className="font-mono text-[10px] text-[#c2a87e]/80">
                    BANGALORE HEADQUARTERS
                  </span>
                </div>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBrief();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#c2a87e] py-4 font-sans text-xs font-bold tracking-widest text-[#080808] uppercase"
                >
                  <span>Build custom brief</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
