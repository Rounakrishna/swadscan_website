import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Calendar, Phone, Building, ArrowRight, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function DemoModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    restaurantName: '',
    ownerName: '',
    phone: '',
    city: 'Bengaluru',
    tablesCount: '20'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#FF5900', '#FF8A3D', '#FBBF24', '#10B981']
    });
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="bg-[#121217] border border-white/10 rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl text-white overflow-hidden"
      >
        {/* Glow corner */}
        <div className="absolute top-0 right-0 w-44 h-44 bg-[#FF5900]/20 blur-3xl pointer-events-none rounded-full" />

        <button
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto text-3xl">
              🎉
            </div>
            <h3 className="font-display font-extrabold text-2xl text-white">
              Demo Booked Successfully!
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-sm mx-auto leading-relaxed">
              Our restaurant specialist will call you at <strong className="text-white">{formData.phone || '+91 87574 01890'}</strong> within 15 minutes to showcase your menu in 3D and dispatch your sample acrylic standee.
            </p>
            <div className="pt-4 flex flex-col gap-2">
              <a
                href={`https://wa.me/918757401890?text=Hi%20Swadscan!%20I%20just%20booked%20a%20demo%20for%20${encodeURIComponent(formData.restaurantName || 'my cafe')}.`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2"
              >
                <span>Continue on WhatsApp Directly</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={handleResetAndClose}
                className="py-2.5 text-xs text-zinc-400 hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-[#FF5900] animate-ping"></span>
              <span className="text-[11px] font-bold text-[#FF5900] uppercase tracking-wider">
                10-Minute Live Showcase
              </span>
            </div>

            <h3 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
              See Swadscan Live on <span className="text-gradient-orange">Your Menu.</span>
            </h3>

            <p className="text-xs text-zinc-400 leading-relaxed">
              We'll digitize 5 dishes from your menu in 3D and show you how price syncing works live.
            </p>

            <div className="space-y-3 pt-2">
              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1">
                  Restaurant / Cafe Name *
                </label>
                <div className="relative">
                  <Building className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Roastery Coffee, Brew & Bite"
                    value={formData.restaurantName}
                    onChange={(e) => setFormData({ ...formData, restaurantName: e.target.value })}
                    className="w-full bg-[#181820] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.ownerName}
                    onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                    className="w-full bg-[#181820] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">
                    City / Location *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mumbai, Bengaluru"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-[#181820] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1">
                  WhatsApp Contact Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    placeholder="+91 87574 01890"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#181820] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1">
                  Number of Tables / Outlets
                </label>
                <select
                  value={formData.tablesCount}
                  onChange={(e) => setFormData({ ...formData, tablesCount: e.target.value })}
                  className="w-full bg-[#181820] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
                >
                  <option value="10">1 - 10 Tables (Single cafe / stall)</option>
                  <option value="25">11 - 30 Tables (Casual dining / bistro)</option>
                  <option value="50">30 - 75 Tables (Large restaurant / brewery)</option>
                  <option value="multi">Multiple Outlets / Chain</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-4 py-3.5 rounded-xl bg-gradient-to-r from-[#FF5900] to-[#E64A00] text-white font-bold text-xs shadow-xl shadow-orange-500/30 hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-center gap-2"
            >
              <span>Confirm 10-Min Demo & Free Trial</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-[10px] text-zinc-500 text-center">
              🔒 No credit card required. Includes complimentary acrylic table standee pack.
            </p>
          </form>
        )}
      </motion.div>
    </div>
  );
}
