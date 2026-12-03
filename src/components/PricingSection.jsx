import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { PRICING_PLANS } from '../data/menuData';

export default function PricingSection({ onOpenDemo }) {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 bg-[#FAF6EE] text-[#1A1714] relative overflow-hidden">
      {/* Warm Ambient Flares */}
      <div className="absolute top-1/3 right-10 w-[550px] h-[550px] bg-orange-200/50 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header - Swadscan Editorial Aesthetic */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-[#FF5900] text-xs font-bold uppercase tracking-wider mb-4">
            Swadscan Pricing
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#141210] leading-tight">
            Simple pricing. <br />
            <span className="text-gradient-orange">No surprises.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5A544A]">
            0% commission on your orders. No hidden per-order fees. Keep 100% of your restaurant revenue.
          </p>

          {/* Billing Toggle (Monthly vs Yearly 20% discount) */}
          <div className="mt-8 inline-flex items-center p-1.5 rounded-full bg-[#EFE8DC] border border-[#DDD4C4]">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                !isAnnual
                  ? 'bg-white text-[#18181D] shadow-sm'
                  : 'text-[#615B50] hover:text-[#18181D]'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                isAnnual
                  ? 'bg-[#18181D] text-white shadow-md'
                  : 'text-[#615B50] hover:text-[#18181D]'
              }`}
            >
              <span>Annual Billing</span>
              <span className="px-2 py-0.5 rounded-full bg-[#FF5900] text-white text-[10px] font-extrabold uppercase tracking-wide">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {PRICING_PLANS.map((plan) => {
            const displayPrice = isAnnual ? plan.yearlyPrice : plan.monthlyPrice;

            return (
              <motion.div
                key={plan.id}
                whileHover={{ y: -8 }}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? 'bg-[#121216] text-white shadow-2xl shadow-orange-950/30 border-2 border-[#FF5900] ring-4 ring-orange-500/10'
                    : 'bg-white text-[#1A1714] border border-[#E5DDD0] shadow-card-cream'
                }`}
              >
                {/* Popular Pill */}
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#FF5900] to-[#E64A00] text-white font-extrabold text-[11px] uppercase tracking-wider shadow-lg shadow-orange-500/40 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    {plan.badge}
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-display font-extrabold text-2xl">
                        {plan.name}
                      </h3>
                      {!plan.popular && (
                        <span className="text-[11px] font-semibold text-[#FF5900] block mt-0.5">
                          {plan.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className={`text-xs leading-relaxed mb-6 ${plan.popular ? 'text-zinc-400' : 'text-[#635D52]'}`}>
                    {plan.description}
                  </p>

                  {/* Price display */}
                  <div className="mb-6 pb-6 border-b border-white/10 border-[#E8E0D2]">
                    <div className="flex items-baseline gap-1">
                      <span className="font-display font-black text-4xl sm:text-5xl">
                        ₹{displayPrice}
                      </span>
                      <span className={`text-xs font-semibold ${plan.popular ? 'text-zinc-400' : 'text-[#7A7366]'}`}>
                        / month
                      </span>
                    </div>
                    <span className={`text-[10px] block mt-1 font-medium ${plan.popular ? 'text-orange-400' : 'text-orange-600'}`}>
                      {isAnnual ? 'Billed annually · Save 20%' : 'Billed month-to-month'}
                    </span>
                  </div>

                  {/* Features list */}
                  <div className="space-y-3 mb-8">
                    <span className={`text-[11px] font-bold uppercase tracking-wider block ${plan.popular ? 'text-zinc-400' : 'text-[#827A6D]'}`}>
                      Included Features:
                    </span>
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          plan.popular ? 'bg-orange-500/20 text-[#FF5900]' : 'bg-emerald-100 text-emerald-700'
                        }`}>
                          <Check className="w-2.5 h-2.5" />
                        </div>
                        <span className={plan.popular ? 'text-zinc-200' : 'text-[#3D372F]'}>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <button
                  onClick={onOpenDemo}
                  className={`w-full py-3.5 px-6 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-r from-[#FF5900] to-[#E64A00] hover:from-[#FF6B1A] hover:to-[#FF5500] text-white shadow-xl shadow-orange-500/30 hover:scale-[1.02]'
                      : 'bg-[#18181D] hover:bg-black text-white'
                  }`}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Trust Guarantee */}
        <div className="mt-14 max-w-2xl mx-auto flex flex-wrap items-center justify-center gap-6 text-xs text-[#6B6456]">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>14-Day Full Free Trial</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-orange-500" />
            <span>No Credit Card Required</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>Cancel Anytime in 1 Tap</span>
          </div>
        </div>

      </div>
    </section>
  );
}
