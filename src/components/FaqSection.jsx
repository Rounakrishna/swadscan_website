import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';
import { FAQS } from '../data/menuData';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 bg-[#FAF6EE] text-[#1A1714] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header - Swadscan Editorial Aesthetic */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-[#FF5900] text-xs font-bold uppercase tracking-wider mb-4">
            Common Questions
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#141210] leading-tight">
            Everything you wanted <br />
            <span className="text-gradient-orange">to ask.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5A544A]">
            Have more questions? Chat directly with our Indian restaurant support team on WhatsApp.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <motion.div
                key={idx}
                className="rounded-2xl border border-[#E5DDD0] bg-white shadow-card-cream overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-display font-bold text-base sm:text-lg text-[#1A1714] hover:text-[#FF5900] transition-colors"
                >
                  <span>{faq.question}</span>
                  <div className={`w-8 h-8 rounded-full bg-[#FAF5EB] border border-[#E5DDD0] flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-orange-50 text-[#FF5900]' : 'text-zinc-500'}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-1 text-sm text-[#5C564A] leading-relaxed border-t border-[#F2ECE1]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* WhatsApp Help Footer */}
        <div className="mt-12 text-center">
          <a
            href="https://wa.me/919876543210?text=Hi%20Swadscan!%20I%20have%20a%20question%20about%20your%20digital%20menu."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all hover:scale-105"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chat with us on WhatsApp (+91 98765 43210)</span>
          </a>
        </div>

      </div>
    </section>
  );
}
