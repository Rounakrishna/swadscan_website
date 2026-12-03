import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, DollarSign, Clock, ShieldAlert, Award, Calculator } from 'lucide-react';

export default function WhyRestaurantsLove() {
  const [tablesCount, setTablesCount] = useState(25);
  const [printsPerYear, setPrintsPerYear] = useState(4);

  // Cost calculation: average ₹120 per laminated menu card
  const yearlyPrintCost = tablesCount * 2 * 120 * printsPerYear;
  const swadscanCost = 599 * 12; // Pro plan
  const yearlySavings = Math.max(0, yearlyPrintCost - swadscanCost);

  const reasons = [
    {
      num: "01",
      title: "No more printing",
      description: "Laminating 50 physical menus costs ₹6,000 to ₹10,000 every reprint. Eliminate printing vendor delays, delivery fees, and wasted cardboard forever.",
      badge: "Save ₹30,000+ Yearly",
      icon: <DollarSign className="w-5 h-5 text-orange-500" />
    },
    {
      num: "02",
      title: "Price changes? Fixed in seconds",
      description: "No ugly ballpoint pen scratch-outs or paper stickers when tomato or meat costs spike. Change prices from your phone and see it live immediately.",
      badge: "Zero Delays",
      icon: <Clock className="w-5 h-5 text-amber-500" />
    },
    {
      num: "03",
      title: "No dirty menu cards",
      description: "Paper menus get stained with gravy, beer spills, and grease after 3 days. Swadscan gives your guests an ultra-clean, pristine 4K mobile experience.",
      badge: "100% Hygienic",
      icon: <Award className="w-5 h-5 text-emerald-500" />
    },
    {
      num: "04",
      title: "Always up to date",
      description: "Run happy-hour specials, chef's weekend tasting platters, and immediately 86 sold-out desserts so waiters never have to apologize at the table.",
      badge: "Dynamic Specials",
      icon: <Sparkles className="w-5 h-5 text-blue-500" />
    }
  ];

  return (
    <section id="why-swadscan" className="py-24 bg-[#FAF6EE] text-[#1A1714] relative overflow-hidden">
      {/* Background warm glow */}
      <div className="absolute top-0 right-10 w-[500px] h-[500px] bg-orange-200/40 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header - Swadscan Editorial Style */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-[#FF5900] text-xs font-bold uppercase tracking-wider mb-4">
            Swadscan Core Value
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#141210] leading-tight">
            Why restaurants <span className="text-gradient-orange">love Swadscan.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5A544A]">
            Thousands of cafe owners, breweries, and food trucks have switched from paper menus to Swadscan.
          </p>
        </div>

        {/* 4 Reasons List */}
        <div className="max-w-4xl mx-auto space-y-4 mb-20">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.01 }}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E5DDD0] shadow-card-cream hover:border-[#FF5900]/50 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 group"
            >
              <div className="flex items-start gap-5">
                <span className="font-display font-black text-3xl sm:text-4xl text-[#FF5900] group-hover:scale-110 transition-transform">
                  {reason.num}
                </span>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[#1A1714]">
                      {reason.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#665F52] leading-relaxed max-w-xl">
                    {reason.description}
                  </p>
                </div>
              </div>

              <div className="shrink-0 px-3.5 py-1.5 rounded-full bg-[#FAF5EB] border border-[#E2D7C5] text-xs font-bold text-[#FF5900] self-end sm:self-center">
                {reason.badge}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Print Savings Calculator */}
        <div className="max-w-3xl mx-auto bg-white border border-[#E5DDD0] rounded-3xl p-8 sm:p-10 shadow-card-cream">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display font-extrabold text-xl text-[#1A1714]">
                Calculate Your Paper Menu Savings
              </h4>
              <p className="text-xs text-[#6B6457]">
                See how much money Swadscan saves your restaurant every single year.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#302B24] mb-2">
                <span>Number of Tables in Your Outlet</span>
                <span className="font-bold text-[#FF5900]">{tablesCount} Tables</span>
              </div>
              <input
                type="range"
                min="5"
                max="100"
                step="5"
                value={tablesCount}
                onChange={(e) => setTablesCount(Number(e.target.value))}
                className="w-full accent-[#FF5900] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-[#302B24] mb-2">
                <span>Menu Reprints / Price Tweaks per Year</span>
                <span className="font-bold text-[#FF5900]">{printsPerYear} Times / Year</span>
              </div>
              <input
                type="range"
                min="1"
                max="12"
                step="1"
                value={printsPerYear}
                onChange={(e) => setPrintsPerYear(Number(e.target.value))}
                className="w-full accent-[#FF5900] cursor-pointer"
              />
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#FAF6EE] border border-[#E8E0D2] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <span className="text-xs text-[#70695B] font-medium block">Estimated Net Annual Savings</span>
              <span className="font-display font-black text-3xl sm:text-4xl text-emerald-600">
                ₹{yearlySavings.toLocaleString('en-IN')} / year
              </span>
              <p className="text-[11px] text-[#807768] mt-1">
                Paper printing cost: ₹{yearlyPrintCost.toLocaleString('en-IN')} vs Swadscan Pro: ₹{swadscanCost.toLocaleString('en-IN')}
              </p>
            </div>

            <a
              href="#pricing"
              className="px-6 py-3 rounded-full bg-[#18181D] hover:bg-black text-white text-xs font-bold shadow-md hover:scale-105 transition-all whitespace-nowrap"
            >
              Claim Your Savings Now
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
