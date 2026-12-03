import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar({ onOpenDemo, onOpenScanModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Product', href: '#customer-view' },
    { name: 'Benefits', href: '#why-swadscan' },
    { name: 'Process', href: '#how-it-works' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Live QR', href: '#qr-experience' },
  ];

  return (
    <header className="fixed top-4 sm:top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      {/* Centered Floating Pill Capsule Navbar - Swadscan Signature Design */}
      <motion.nav
        initial={{ y: -25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`nav-liquid-glass pointer-events-auto inline-flex items-center justify-between gap-4 sm:gap-7 rounded-full px-2.5 py-1.5 sm:px-3 sm:py-2 transition-all duration-300 ${
          scrolled ? 'nav-liquid-glass-scrolled' : ''
        }`}
      >
        {/* Brand / Logo */}
        <a href="#" className="flex items-center gap-2 pl-1.5 sm:pl-2 group">
          {/* Swadscan logo mark */}
          <div className="w-7 h-7 sm:w-8 sm:h-8 overflow-hidden rounded-lg bg-black border border-white/10 shadow-inner group-hover:scale-105 transition-transform">
            <img src="/swadscan-logo.jpeg" alt="" className="w-full h-full object-cover" />
          </div>

          {/* Swadscan brand name */}
          <span className="font-display font-bold text-base sm:text-lg text-white tracking-tight group-hover:text-orange-400 transition-colors pr-1">
            Swadscan
          </span>
        </a>

        {/* Desktop Nav Links - Matching Screenshot: Product, Benefits, Process, Pricing, FAQ, Live QR */}
        <div className="hidden md:flex items-center gap-5 lg:gap-6 text-[13.5px] font-medium text-zinc-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-white transition-colors duration-150 py-1"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right CTA Button: Vibrant Solid Orange Pill with White Dot ("● Enquire Now") */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenDemo}
            className="group relative inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#FF5900] hover:bg-[#FF6D1A] text-white font-semibold text-xs sm:text-sm tracking-tight shadow-lg shadow-orange-500/35 hover:shadow-orange-500/50 hover:scale-[1.02] active:scale-95 transition-all duration-200"
          >
            {/* White solid dot from screenshot */}
            <span className="w-2 h-2 rounded-full bg-white group-hover:animate-ping shrink-0" />
            <span className="whitespace-nowrap">Enquire Now</span>
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-colors ml-1"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer (Dropdown below floating capsule) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto absolute top-16 left-4 right-4 sm:left-auto sm:right-auto sm:w-80 bg-[#121217]/95 backdrop-blur-2xl border border-white/15 rounded-3xl p-5 shadow-2xl text-center space-y-3 z-50"
          >
            <div className="flex flex-col space-y-2 text-sm font-semibold text-zinc-200">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 rounded-xl hover:bg-white/5 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenScanModal();
                }}
                className="w-full py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-zinc-200 font-semibold text-xs transition-colors"
              >
                Scan Mobile Menu
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDemo();
                }}
                className="w-full py-2.5 rounded-full bg-[#FF5900] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-orange-500/30"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                Enquire Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
