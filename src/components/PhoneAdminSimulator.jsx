import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Smartphone, Zap, Check, ArrowRight, ToggleLeft, 
  ToggleRight, RefreshCw, Sparkles, TrendingUp, DollarSign 
} from 'lucide-react';

export default function PhoneAdminSimulator() {
  const [dishPrice, setDishPrice] = useState(389);
  const [isSoldOut, setIsSoldOut] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastUpdatedMessage, setLastUpdatedMessage] = useState(null);

  const handleUpdatePrice = (delta) => {
    const newPrice = Math.max(100, dishPrice + delta);
    setDishPrice(newPrice);
    triggerSync(`Price updated to ₹${newPrice}`);
  };

  const handleToggleSoldOut = () => {
    const newState = !isSoldOut;
    setIsSoldOut(newState);
    triggerSync(newState ? 'Marked as Sold Out (86)' : 'Back in stock!');
  };

  const triggerSync = (msg) => {
    setIsSyncing(true);
    setLastUpdatedMessage(msg);
    setTimeout(() => {
      setIsSyncing(false);
    }, 1200);
  };

  return (
    <section id="admin-sync" className="py-24 bg-[#0A0A0B] text-white relative overflow-hidden border-t border-b border-white/5">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[650px] h-[550px] bg-[#FF5900]/10 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header - Swadscan Luxury Aesthetic */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-[#FF5900] text-xs font-bold uppercase tracking-wider mb-4">
            Swadscan Core Feature · Real-Time Control
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-tight">
            Everything happens <br />
            <span className="text-gradient-orange">from your phone.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            No messy POS laptops or software engineers needed. Run your dining room from the palm of your hand. Change a price, flip an item sold out, and watch every table update in under a second.
          </p>
        </div>

        {/* Dual Phone Interactive Simulator Grid */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Phone 1: Restaurant Owner Backstage Phone */}
          <div className="flex flex-col items-center">
            
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5900]"></span>
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                1. Owner Phone (Admin Dashboard)
              </span>
            </div>

            <div className="w-full max-w-[340px] h-[540px] bg-[#16161C] rounded-[40px] p-3 shadow-2xl border-2 border-[#2E2E38] flex flex-col justify-between">
              
              {/* Phone Top Notch */}
              <div className="w-24 h-4 bg-black rounded-full mx-auto mb-2 flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-zinc-800"></span>
              </div>

              {/* Admin Screen Content */}
              <div className="flex-1 bg-[#1A1A22] rounded-[30px] p-4 flex flex-col justify-between text-xs">
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-white/10">
                    <div>
                      <h4 className="font-bold text-white text-sm">Quick Price & Stock Editor</h4>
                      <span className="text-[10px] text-zinc-400">Live Changes Push Instantly</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                      Online
                    </span>
                  </div>

                  {/* Target Dish Card in Admin */}
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                    <div className="flex items-center gap-2.5">
                      <img
                        src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80"
                        alt="Truffle Burger"
                        className="w-12 h-12 rounded-xl object-cover"
                      />
                      <div>
                        <h5 className="font-bold text-white text-xs">Smoked Truffle Burger</h5>
                        <span className="text-[10px] text-zinc-400">Signature Item · Category: Burgers</span>
                      </div>
                    </div>

                    {/* Price Modifier */}
                    <div>
                      <span className="text-[11px] text-zinc-400 block mb-1.5 font-medium">Table Menu Price</span>
                      <div className="flex items-center justify-between bg-black/40 p-2 rounded-xl border border-white/10">
                        <button
                          onClick={() => handleUpdatePrice(-20)}
                          className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-sm flex items-center justify-center active:scale-90"
                        >
                          -20
                        </button>
                        <span className="font-display font-extrabold text-base text-[#FF5900]">
                          ₹{dishPrice}
                        </span>
                        <button
                          onClick={() => handleUpdatePrice(20)}
                          className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-sm flex items-center justify-center active:scale-90"
                        >
                          +20
                        </button>
                      </div>
                    </div>

                    {/* Sold Out Switch */}
                    <div className="flex items-center justify-between pt-1">
                      <div>
                        <span className="font-semibold text-white text-xs block">86'd / Sold Out</span>
                        <span className="text-[10px] text-zinc-400">Hide or mark unavailable</span>
                      </div>

                      <button
                        onClick={handleToggleSoldOut}
                        className={`px-3 py-1.5 rounded-xl font-bold text-[10px] transition-all flex items-center gap-1.5 ${
                          isSoldOut
                            ? 'bg-red-500 text-white shadow-md shadow-red-500/30'
                            : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        }`}
                      >
                        {isSoldOut ? 'Sold Out (86)' : 'In Stock'}
                      </button>
                    </div>

                  </div>
                </div>

                {/* Save Live Button */}
                <button
                  onClick={() => triggerSync('Synced live to all tables')}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FF5900] to-[#E64A00] text-white font-bold text-xs shadow-lg shadow-orange-500/30 active:scale-95 transition-all flex items-center justify-center gap-1.5"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                  Save Live to Tables
                </button>

              </div>

            </div>

          </div>

          {/* Phone 2: Diner's Table Phone (Reacts in Real-time) */}
          <div className="flex flex-col items-center">
            
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                2. Guest Phone (Table #04)
              </span>
            </div>

            <div className="w-full max-w-[340px] h-[540px] bg-[#16161C] rounded-[40px] p-3 shadow-2xl border-2 border-[#2E2E38] flex flex-col justify-between relative overflow-hidden">
              
              {/* Phone Top Notch */}
              <div className="w-24 h-4 bg-black rounded-full mx-auto mb-2 flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-zinc-800"></span>
              </div>

              {/* Guest Screen Content */}
              <div className="flex-1 bg-[#121216] rounded-[30px] p-4 flex flex-col justify-between text-xs relative overflow-hidden">
                
                {/* Live Sync Flash Indicator */}
                <AnimatePresence>
                  {isSyncing && (
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="absolute top-2 left-2 right-2 z-30 p-2 rounded-xl bg-emerald-500 text-white font-bold text-[10px] text-center shadow-lg flex items-center justify-center gap-1.5"
                    >
                      <Zap className="w-3 h-3 animate-bounce" />
                      <span>{lastUpdatedMessage}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-white/5">
                    <div>
                      <h4 className="font-bold text-white text-xs">Table #04 Menu</h4>
                      <span className="text-[10px] text-emerald-400">⚡ Live Guest View</span>
                    </div>
                    <span className="text-[10px] text-zinc-400">Auto-updating</span>
                  </div>

                  {/* Target Dish Card in Guest Phone */}
                  <motion.div
                    animate={isSyncing ? { scale: [1, 1.03, 1], borderColor: '#FF5900' } : {}}
                    transition={{ duration: 0.4 }}
                    className="p-3 rounded-2xl bg-[#1A1A22] border border-white/10 space-y-2 relative overflow-hidden"
                  >
                    <div className="flex gap-2.5">
                      <img
                        src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80"
                        alt="Truffle Burger"
                        className="w-14 h-14 rounded-xl object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h5 className="font-bold text-white text-xs truncate">Smoked Truffle Burger</h5>
                        <p className="text-[10px] text-zinc-400 line-clamp-2 mt-0.5">
                          Charcoal brioche bun, double smashed patty, French brie cheese.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-baseline gap-1">
                        <span className="font-display font-extrabold text-sm text-white">
                          ₹{dishPrice}
                        </span>
                        <span className="text-[9px] text-zinc-500 line-through">₹449</span>
                      </div>

                      {isSoldOut ? (
                        <span className="px-2 py-1 rounded-md bg-red-500/20 text-red-400 font-bold text-[10px] border border-red-500/30">
                          Sold Out Today
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-md bg-orange-500/20 text-orange-400 font-bold text-[10px] border border-orange-500/30">
                          Available
                        </span>
                      )}
                    </div>
                  </motion.div>

                  {/* Second sample item to make it feel full */}
                  <div className="p-3 rounded-2xl bg-[#1A1A22]/60 border border-white/5 flex gap-2.5 opacity-70">
                    <img
                      src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=200&q=80"
                      alt="Pizza"
                      className="w-12 h-12 rounded-xl object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h5 className="font-bold text-white text-xs truncate">Burrata Pizza</h5>
                      <span className="text-[10px] text-zinc-400 font-bold">₹549</span>
                    </div>
                  </div>

                </div>

                <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-[10px] text-zinc-400 text-center">
                  ✨ Updated instantaneously via WebSockets with zero page refreshes.
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Live Metrics Row */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
            <span className="font-display font-black text-3xl text-white">0.4 sec</span>
            <p className="text-xs text-zinc-400 mt-1">Average real-time sync latency</p>
          </div>
          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
            <span className="font-display font-black text-3xl text-orange-400">0 App Downloads</span>
            <p className="text-xs text-zinc-400 mt-1">Instant web-based guest experience</p>
          </div>
          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
            <span className="font-display font-black text-3xl text-emerald-400">100% Live</span>
            <p className="text-xs text-zinc-400 mt-1">Zero downtime or cache lag</p>
          </div>
        </div>

      </div>
    </section>
  );
}
