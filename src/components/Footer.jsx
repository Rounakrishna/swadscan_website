import React from 'react';

export default function Footer({ onOpenDemo, onOpenScanModal }) {
  return (
    <footer className="bg-[#070709] text-white pt-20 pb-12 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
          
          {/* Brand Info */}
          <div className="col-span-2 space-y-4">
            <a href="#" className="flex items-center">
              <img
                src="/swadscan-full-logo.jpeg"
                alt="Swadscan — The Dinner App for Restaurants, India"
                className="w-52 h-20 rounded-lg object-cover object-center"
              />
            </a>

            <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
              The next-generation digital menu platform for Indian restaurants, cafes, and bars. Say goodbye to paper reprints forever.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={onOpenDemo}
                className="px-4 py-2 rounded-full bg-[#FF5900] text-white font-bold text-xs hover:bg-[#FF6D1A] transition-colors"
              >
                Book 10-Min Demo
              </button>
              <button
                onClick={onOpenScanModal}
                className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 text-xs font-semibold"
              >
                Live Phone Preview
              </button>
            </div>
          </div>

          {/* Column 1: Features */}
          <div>
            <h5 className="font-display font-bold text-xs uppercase tracking-wider text-zinc-300 mb-4">
              Features
            </h5>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li><a href="#customer-view" className="hover:text-white transition-colors">Digital Guest Menu</a></li>
              <li><a href="#dish-3d" className="hover:text-white transition-colors">3D Dish Visualizer</a></li>
              <li><a href="#qr-experience" className="hover:text-white transition-colors">Live QR Studio</a></li>
              <li><a href="#admin-sync" className="hover:text-white transition-colors">Instant Phone Admin</a></li>
              <li><a href="#multilingual" className="hover:text-white transition-colors">6 Indian Languages</a></li>
              <li><a href="#customer-view" className="hover:text-white transition-colors">WhatsApp Order Routing</a></li>
            </ul>
          </div>

          {/* Column 2: Solutions */}
          <div>
            <h5 className="font-display font-bold text-xs uppercase tracking-wider text-zinc-300 mb-4">
              For Venues
            </h5>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li><a href="#" className="hover:text-white transition-colors">Cafes & Specialty Coffee</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Breweries & Taprooms</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Casual Dining & Bistros</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Rooftop Lounges & Bars</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Food Trucks & Quick Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Multi-Outlet Chains</a></li>
            </ul>
          </div>

          {/* Column 3: Contact & Legal */}
          <div>
            <h5 className="font-display font-bold text-xs uppercase tracking-wider text-zinc-300 mb-4">
              Company
            </h5>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing & Plans</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Frequently Asked Questions</a></li>
              <li><a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">WhatsApp Support</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Sub-bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>© {new Date().getFullYear()} Swadscan Inc. (QR Menu India). All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <span className="text-[#FF5900]">🔥</span> for India's dining culture
          </p>
        </div>

      </div>

      {/* Swadscan Signature Massive Giant Outline Watermark Typography */}
      <div className="mt-12 text-center pointer-events-none select-none overflow-hidden">
        <span 
          className="font-display font-black text-[18vw] leading-none text-transparent tracking-tighter opacity-15"
          style={{
            WebkitTextStroke: '2px rgba(255, 89, 0, 0.45)',
          }}
        >
          SWADSCAN
        </span>
      </div>
    </footer>
  );
}
