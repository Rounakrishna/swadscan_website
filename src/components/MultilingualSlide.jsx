import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Languages, Globe, Check, Sparkles } from 'lucide-react';
import { LANGUAGES, DISHES } from '../data/menuData';

export default function MultilingualSlide() {
  const [selectedLang, setSelectedLang] = useState('hi');
  const sampleDish = DISHES[0]; // Smoked Truffle Brie Burger

  const currentTranslation = sampleDish.translations[selectedLang] || sampleDish.translations['en'];

  return (
    <section id="multilingual" className="py-24 bg-[#FAF6EE] text-[#1A1714] relative overflow-hidden">
      {/* Background warm flares */}
      <div className="absolute top-1/2 left-0 w-[450px] h-[450px] bg-amber-200/50 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-[#FF5900] text-xs font-bold uppercase tracking-wider mb-4">
            <Languages className="w-3.5 h-3.5" /> MenuDekho Feature · Multilingual Menus
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#141210] leading-tight">
            Support in <span className="text-gradient-orange">your language.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5A544A]">
            India is diverse. Give every family member, tourist, and local guest the comfort of reading menu descriptions in their own mother tongue.
          </p>
        </div>

        {/* Interactive Language Selector Tabs */}
        <div className="max-w-2xl mx-auto flex flex-wrap justify-center gap-2.5 mb-12">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setSelectedLang(lang.code)}
              className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 border shadow-sm ${
                selectedLang === lang.code
                  ? 'bg-[#18181D] text-white border-[#18181D] scale-105 shadow-md'
                  : 'bg-white text-[#302B24] border-[#E2D9CC] hover:bg-[#F2ECE1]'
              }`}
            >
              <span>{lang.flag}</span>
              <span>{lang.label}</span>
              {selectedLang === lang.code && (
                <Check className="w-3.5 h-3.5 text-orange-400" />
              )}
            </button>
          ))}
        </div>

        {/* Live Translation Showcase Card */}
        <div className="max-w-3xl mx-auto bg-white border border-[#E5DDD0] rounded-3xl p-6 sm:p-8 shadow-card-cream flex flex-col sm:flex-row gap-6 items-center">
          
          <img
            src={sampleDish.image}
            alt={sampleDish.name}
            className="w-full sm:w-56 h-48 sm:h-52 rounded-2xl object-cover shrink-0 shadow-md"
          />

          <div className="flex-1 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-orange-600 bg-orange-100/80 px-2.5 py-0.5 rounded-full">
                Active Language: {LANGUAGES.find(l => l.code === selectedLang)?.label}
              </span>
              <span className="font-display font-black text-xl text-[#141210]">
                ₹{sampleDish.price}
              </span>
            </div>

            <motion.h4
              key={selectedLang + '-name'}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display font-extrabold text-2xl text-[#1A1714]"
            >
              {currentTranslation.name}
            </motion.h4>

            <motion.p
              key={selectedLang + '-desc'}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm text-[#5C564B] leading-relaxed"
            >
              {currentTranslation.description}
            </motion.p>

            <div className="pt-2 flex items-center gap-4 text-xs text-[#7A7366] border-t border-[#EFE8DC]">
              <span>✅ Automated AI Culinary Localizer</span>
              <span>✅ Preserves food terminology</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
