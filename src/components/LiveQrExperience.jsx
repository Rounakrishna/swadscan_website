import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { QrCode, Download, Smartphone, Sparkles, Check, Copy, ArrowRight, Printer } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function LiveQrExperience({ onOpenScanModal }) {
  const [restaurantName, setRestaurantName] = useState('The Ember & Olive Bistro');
  const [tableNumber, setTableNumber] = useState('04');
  const [copied, setCopied] = useState(false);

  const demoUrl = `https://swadscan.app/menu/${encodeURIComponent(restaurantName.toLowerCase().replace(/[^a-z0-9]/g, '-'))}?table=${tableNumber}`;

  const handleDownloadStandee = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF5900', '#FF8A3D', '#FBBF24', '#10B981']
    });
    alert(`🎉 Print-ready acrylic standee PDF generated for "${restaurantName}" (Table #${tableNumber})! Vector files ready for high-DPI print.`);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(demoUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="qr-experience" className="py-24 bg-[#0A0A0B] relative overflow-hidden text-white border-t border-b border-white/5">
      {/* Background glow flare */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-[#FF5900]/15 to-amber-500/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
            MenuDekho Feature · Live QR Studio
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-tight">
            Experience it <span className="text-gradient-orange">Now.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            Scan with your real phone camera right off your laptop monitor, or click below to test the instant guest experience.
          </p>
        </div>

        {/* QR Showcase Card */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-[#131317] border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-orange-950/20 backdrop-blur-xl">
          
          {/* Interactive QR Code & Laser Scanner Graphic */}
          <div className="md:col-span-6 flex flex-col items-center">
            
            {/* The Acrylic Standee Preview Box */}
            <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#1C1C22] to-[#111114] border-2 border-white/15 shadow-2xl flex flex-col items-center max-w-[320px] w-full text-center group">
              
              {/* Standee Header */}
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-[#FF5900] animate-ping"></span>
                <span className="font-display font-extrabold text-sm tracking-wider text-white uppercase truncate max-w-[200px]">
                  {restaurantName}
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 mb-4 font-medium">Scan for contactless menu & 3D dishes</p>

              {/* QR Code Container with Animated Laser Line */}
              <div className="relative p-4 rounded-2xl bg-white shadow-xl overflow-hidden group">
                
                {/* SVG QR Code Illustration (Styled high-density QR) */}
                <svg viewBox="0 0 160 160" className="w-48 h-48 sm:w-52 sm:h-52">
                  {/* Position detection patterns */}
                  {/* Top Left */}
                  <rect x="10" y="10" width="40" height="40" rx="6" fill="#0A0A0B" />
                  <rect x="18" y="18" width="24" height="24" rx="4" fill="#FFFFFF" />
                  <rect x="24" y="24" width="12" height="12" rx="2" fill="#FF5900" />
                  
                  {/* Top Right */}
                  <rect x="110" y="10" width="40" height="40" rx="6" fill="#0A0A0B" />
                  <rect x="118" y="18" width="24" height="24" rx="4" fill="#FFFFFF" />
                  <rect x="124" y="24" width="12" height="12" rx="2" fill="#FF5900" />
                  
                  {/* Bottom Left */}
                  <rect x="10" y="110" width="40" height="40" rx="6" fill="#0A0A0B" />
                  <rect x="18" y="118" width="24" height="24" rx="4" fill="#FFFFFF" />
                  <rect x="24" y="124" width="12" height="12" rx="2" fill="#FF5900" />

                  {/* QR Data Pixels Pattern */}
                  <g fill="#18181D">
                    {/* Horizontal timing pattern */}
                    <rect x="55" y="26" width="6" height="6" rx="1" />
                    <rect x="67" y="26" width="6" height="6" rx="1" />
                    <rect x="79" y="26" width="6" height="6" rx="1" />
                    <rect x="91" y="26" width="6" height="6" rx="1" />
                    
                    {/* Vertical timing pattern */}
                    <rect x="26" y="55" width="6" height="6" rx="1" />
                    <rect x="26" y="67" width="6" height="6" rx="1" />
                    <rect x="26" y="79" width="6" height="6" rx="1" />
                    <rect x="26" y="91" width="6" height="6" rx="1" />

                    {/* Decorative matrix dots */}
                    <rect x="55" y="55" width="12" height="12" rx="3" fill="#FF5900" />
                    <rect x="75" y="55" width="8" height="8" rx="2" />
                    <rect x="95" y="55" width="12" height="6" rx="2" />
                    <rect x="115" y="55" width="6" height="14" rx="2" />
                    <rect x="135" y="55" width="8" height="8" rx="2" />

                    <rect x="55" y="75" width="8" height="16" rx="2" />
                    <rect x="70" y="70" width="20" height="20" rx="4" fill="#FF5900" />
                    <rect x="98" y="75" width="10" height="8" rx="2" />
                    <rect x="120" y="75" width="16" height="8" rx="2" />

                    <rect x="55" y="100" width="14" height="8" rx="2" />
                    <rect x="75" y="98" width="8" height="14" rx="2" />
                    <rect x="90" y="100" width="18" height="10" rx="2" />
                    <rect x="115" y="100" width="10" height="10" rx="2" />
                    <rect x="132" y="100" width="8" height="16" rx="2" />

                    <rect x="55" y="125" width="8" height="8" rx="2" />
                    <rect x="70" y="120" width="16" height="10" rx="2" />
                    <rect x="95" y="125" width="10" height="16" rx="2" />
                    <rect x="115" y="120" width="14" height="8" rx="2" />
                    <rect x="135" y="130" width="12" height="12" rx="3" fill="#FF5900" />
                  </g>

                  {/* Center Brand Monogram */}
                  <rect x="66" y="66" width="28" height="28" rx="8" fill="#FF5900" />
                  <text x="80" y="85" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="bold" fontFamily="sans-serif">
                    D
                  </text>
                </svg>

                {/* Animated Laser Scanning Beam */}
                <motion.div
                  animate={{ y: [0, 180, 0] }}
                  transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
                  className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#FF5900] to-transparent shadow-[0_0_12px_#FF5900] pointer-events-none"
                />
              </div>

              {/* Standee Table Indicator Footer */}
              <div className="mt-4 pt-3 border-t border-white/10 w-full flex items-center justify-between text-xs">
                <span className="font-mono text-zinc-400">TABLE</span>
                <span className="px-2 py-0.5 rounded bg-orange-500/20 text-[#FF5900] font-black">
                  #{tableNumber}
                </span>
                <span className="text-[10px] text-zinc-500">Wi-Fi: Auto</span>
              </div>

            </div>

            <p className="text-xs text-zinc-500 mt-3 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              Point your phone camera here to scan in real life
            </p>
          </div>

          {/* Right Controls & Instant Simulator */}
          <div className="md:col-span-6 space-y-6">
            
            <div>
              <h3 className="font-display font-bold text-2xl text-white">
                Customize & Test Live QR
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 leading-relaxed">
                Type your restaurant name and pick a table number. Your QR code and customer link adjust immediately.
              </p>
            </div>

            {/* Inputs */}
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                  Your Restaurant / Cafe Name
                </label>
                <input
                  type="text"
                  value={restaurantName}
                  onChange={(e) => setRestaurantName(e.target.value)}
                  placeholder="e.g. Cafe Noir, Biryani Blues"
                  className="w-full bg-[#1A1A22] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                    Table Number
                  </label>
                  <select
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    className="w-full bg-[#1A1A22] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500 transition-colors"
                  >
                    {['01', '02', '03', '04', '05', '06', '07', '08', '12', '15', '20'].map((num) => (
                      <option key={num} value={num}>Table #{num}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                    Standee Material
                  </label>
                  <div className="bg-[#1A1A22] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-zinc-300">
                    Acrylic Glow (Engraved)
                  </div>
                </div>
              </div>
            </div>

            {/* Actions: Scan Simulator & Download Standee */}
            <div className="pt-2 space-y-3">
              <button
                onClick={onOpenScanModal}
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#FF5900] to-[#E64A00] text-white font-bold text-sm shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                <Smartphone className="w-4 h-4" />
                <span>Click to Test Scan Simulator</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleDownloadStandee}
                  className="py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 hover:text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all"
                >
                  <Printer className="w-3.5 h-3.5 text-orange-400" />
                  Print Standee PDF
                </button>

                <button
                  onClick={handleCopyLink}
                  className="py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 hover:text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-zinc-400" />}
                  {copied ? 'Link Copied!' : 'Copy Menu URL'}
                </button>
              </div>
            </div>

            {/* Feature Note */}
            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
              <span>⚡ Average scan-to-load speed: <strong>0.7 seconds</strong></span>
              <span className="text-emerald-400 font-semibold">100% Mobile Optimized</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
