import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Globe, Clock, Apple, Bot } from 'lucide-react';
import HeroActivityBadges from './HeroActivityBadges';

export default function Hero({ onOpenDemo, onOpenScanModal }) {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[500px] bg-[#FF5900]/15 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-40 right-10 w-[350px] h-[350px] bg-amber-500/10 blur-[120px] pointer-events-none rounded-full" />
      
      {/* Subtle grid lines */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <HeroActivityBadges />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Top Centered Swadscan Logo + Ambient Floating Status Badge */}
        <div className="relative flex flex-col items-center justify-center mb-6">
          <span className="inline-flex items-center rounded-full border border-[#FF6B2B]/20 bg-[#FF6B2B]/5 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#FF7B3D]">
            Swadscan · The dinner app for restaurants
          </span>
          {/* Center Swadscan Logo Tile */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative mt-3 group"
          >
            <div className="absolute inset-0 bg-[#FF5900]/30 blur-xl rounded-2xl"></div>
            <div className="relative w-12 h-12 rounded-2xl bg-black border border-white/15 p-2 shadow-2xl flex items-center justify-center">
              <img src="/swadscan-logo.jpeg" alt="Swadscan" className="w-full h-full rounded-xl object-cover" />
            </div>
          </motion.div>

        </div>

        {/* Main Display Headline - Exact Typography from Image 2 */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="font-sans font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white max-w-5xl mx-auto leading-[1.08]"
        >
          The last menu <br />
          you'll ever <span className="text-[#FF5900] inline-block">print.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
          className="mt-8 text-base sm:text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto leading-relaxed font-normal"
        >
          A simple QR code on the table. A lightning-fast, beautiful 3D digital menu on your guest's phone. 
          <span className="text-zinc-100 font-medium"> No app to download. Zero lag.</span> Update prices, 86 sold-out dishes, and take direct WhatsApp orders in seconds.
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md mx-auto"
        >
          <button
            onClick={onOpenDemo}
            className="w-full sm:w-auto min-w-[200px] px-7 py-3.5 rounded-full bg-[#F4510B] hover:bg-[#FF641C] text-white font-bold text-base shadow-lg shadow-orange-500/20 hover:shadow-orange-500/35 hover:scale-[1.02] active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-white" />
            <span>Enquire Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenScanModal}
            className="w-full sm:w-auto min-w-[184px] px-7 py-3.5 rounded-full bg-transparent hover:bg-white/5 text-zinc-100 font-semibold text-base border border-white/20 hover:border-white/35 transition-all flex items-center justify-center"
          >
            <span>See a live menu</span>
          </button>
        </motion.div>

        {/* Platform compatibility badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/10 bg-[#181612]/90 px-3 py-1.5 text-[11px]"
        >
          <span className="px-1.5 font-extrabold uppercase tracking-[0.12em] text-zinc-500">
            Works everywhere
          </span>
          <span className="mx-0.5 h-4 w-px bg-white/10" />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] px-2.5 py-1 font-bold text-zinc-200">
            <Globe className="h-3 w-3 text-[#FF6B2B]" />
            Web
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] px-2.5 py-1 font-bold text-zinc-200">
            <Apple className="h-3 w-3 text-[#FF6B2B]" />
            iOS
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] px-2.5 py-1 font-bold text-zinc-200">
            <Bot className="h-3 w-3 text-[#FF6B2B]" />
            Android
          </span>
        </motion.div>

        {/* 3 Swadscan Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto"
        >
          {/* Stat 1 */}
          <div className="relative group p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-orange-500/40 backdrop-blur-md text-left transition-all duration-300 hover:-translate-y-1">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-4 text-[#FF5900]">
              <Clock className="w-5 h-5" />
            </div>
            <div className="font-extrabold text-3xl text-white tracking-tight">1 min</div>
            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
              Setup time. Send us your paper menu or PDF, and your digital menu is live today.
            </p>
          </div>

          {/* Stat 2 */}
          <div className="relative group p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-orange-500/40 backdrop-blur-md text-left transition-all duration-300 hover:-translate-y-1">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-4 text-[#FF5900]">
              <Globe className="w-5 h-5" />
            </div>
            <div className="font-mono font-bold text-xl text-orange-400 tracking-tight truncate">
              yourcafe.swadscan.app
            </div>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Your own custom-branded subdomain and QR code tailored to your cafe identity.
            </p>
          </div>

          {/* Stat 3 */}
          <div className="relative group p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-orange-500/40 backdrop-blur-md text-left transition-all duration-300 hover:-translate-y-1">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4 text-emerald-400">
              <Zap className="w-5 h-5" />
            </div>
            <div className="font-extrabold text-3xl text-white tracking-tight flex items-center gap-2">
              24/7
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Live Sync
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
              Instant menu updates. Change dish prices, mark items sold out, add weekend specials.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
