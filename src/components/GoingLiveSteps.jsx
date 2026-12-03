import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Palette, PackageCheck, Rocket, ArrowRight } from 'lucide-react';

export default function GoingLiveSteps({ onOpenDemo }) {
  const steps = [
    {
      num: "01",
      title: "Send us your menu",
      description: "Send your current paper menu, PDF, or photos on WhatsApp. You don't have to type anything.",
      icon: <FileText className="w-6 h-6 text-[#FF5900]" />
    },
    {
      num: "02",
      title: "We digitize & style",
      description: "Our culinary designers organize categories, configure dietary tags, and polish high-res imagery.",
      icon: <Palette className="w-6 h-6 text-amber-500" />
    },
    {
      num: "03",
      title: "Receive QR standees",
      description: "Get print-ready vector PDF files immediately + premium acrylic table standees delivered to your door.",
      icon: <PackageCheck className="w-6 h-6 text-emerald-500" />
    },
    {
      num: "04",
      title: "Go live on all tables",
      description: "Place them on your tables. Your guests scan and start ordering. Done in under 24 hours.",
      icon: <Rocket className="w-6 h-6 text-blue-500" />
    }
  ];

  return (
    <section className="py-24 bg-[#0A0A0B] text-white relative overflow-hidden border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
            Swadscan Process
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-tight">
            Your order of <span className="text-gradient-orange">going live.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            From old greasy paper menus to futuristic 3D QR menus in 4 simple steps.
          </p>
        </div>

        {/* Stepper Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative max-w-6xl mx-auto">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="p-6 sm:p-7 rounded-3xl bg-[#131317] border border-white/10 hover:border-orange-500/40 transition-all flex flex-col justify-between relative group shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {step.icon}
                  </div>
                  <span className="font-display font-black text-3xl text-zinc-600 group-hover:text-orange-500 transition-colors">
                    {step.num}
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-lg sm:text-xl text-white mb-2">
                  {step.title}
                </h3>

                <p className="text-xs text-zinc-400 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-zinc-400">
                <span>Phase {step.num}</span>
                <span className="w-2 h-2 rounded-full bg-orange-500/40"></span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Fast Track Banner */}
        <div className="mt-14 max-w-xl mx-auto text-center">
          <button
            onClick={onOpenDemo}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-white transition-all hover:scale-105"
          >
            <span>Have your paper menu ready? Let's digitize it today</span>
            <ArrowRight className="w-3.5 h-3.5 text-orange-400" />
          </button>
        </div>

      </div>
    </section>
  );
}
