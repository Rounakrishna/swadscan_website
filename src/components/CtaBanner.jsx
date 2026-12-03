import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export default function CtaBanner({ onOpenDemo }) {
  return (
    <section className="py-24 bg-[#0A0A0B] text-white relative overflow-hidden border-t border-white/5">
      {/* Background Amber Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[450px] bg-gradient-to-r from-[#FF5900]/25 via-amber-500/15 to-[#FF5900]/25 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-orange-400 text-xs font-bold uppercase tracking-wider mb-6">
          <Sparkles className="w-3.5 h-3.5" /> Start Your 14-Day Free Trial
        </div>

        <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl tracking-tight text-white leading-tight">
          Your menu is about <br />
          <span className="text-gradient-orange">to change forever.</span>
        </h2>

        <p className="mt-6 text-base sm:text-xl text-zinc-300 max-w-2xl mx-auto leading-relaxed">
          Join thousands of restaurants, cafes, and rooftop lounges in India. Get your 3D digital menu live within 24 hours.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenDemo}
            className="w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-[#FF5900] via-[#FF6D1A] to-[#E64A00] text-white font-bold text-base shadow-2xl shadow-orange-500/40 hover:shadow-orange-500/60 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 group"
          >
            <span>Book a 10-Min Demo</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href="https://wa.me/918757401890?text=Hi%20Swadscan!%20I%20want%20to%20start%20my%2014-day%20free%20trial."
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-zinc-200 hover:text-white font-semibold text-base transition-all"
          >
            Chat with Founders
          </a>
        </div>

        {/* Benefits micro-strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-400">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Setup in 24 hours</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Acrylic standees included</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>0% commission on orders</span>
          </div>
        </div>

      </div>
    </section>
  );
}
