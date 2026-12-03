import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { QrCode, Smartphone, MessageSquare, ArrowRight, Check } from 'lucide-react';

export default function HowItWorksSteps() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: "1",
      title: "Scan the QR code",
      shortDesc: "Point phone camera. No app download.",
      description: "Diners scan the table QR using their regular iPhone or Android camera. In 0.7 seconds, the digital menu opens instantly in Safari or Chrome without installing anything.",
      icon: <QrCode className="w-6 h-6 text-[#FF5900]" />,
      pill: "0 App Downloads",
    },
    {
      num: "2",
      title: "Browse in high-def",
      shortDesc: "High-res photos, dietary tags & 3D models.",
      description: "Guests filter by Veg / Non-Veg / Vegan, view allergen warnings, inspect 360° 3D dish previews, and read mouthwatering chef descriptions.",
      icon: <Smartphone className="w-6 h-6 text-amber-500" />,
      pill: "28% Higher Average Check",
    },
    {
      num: "3",
      title: "Order: Direct or WhatsApp",
      shortDesc: "One-tap table ordering with zero errors.",
      description: "Guests add items to their tray and click 'Send Order to WhatsApp' or order at table. Your kitchen receives formatted orders with exact table numbers and notes.",
      icon: <MessageSquare className="w-6 h-6 text-emerald-500" />,
      pill: "Instant Kitchen Routing",
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-[#0A0A0B] text-white relative overflow-hidden border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
            MenuDekho Feature · 3-Step Flow
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-tight">
            How a QR code <span className="text-gradient-orange">menu works.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            Frictionless for your diners. Seamless for your captains. Zero learning curve for your staff.
          </p>
        </div>

        {/* 3 Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              onClick={() => setActiveStep(idx)}
              className={`p-8 rounded-3xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                activeStep === idx
                  ? 'bg-gradient-to-b from-[#1C1C22] to-[#121216] border-orange-500/50 shadow-2xl shadow-orange-950/30'
                  : 'bg-[#121216] border-white/5 hover:border-white/15'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {step.icon}
                  </div>
                  <span className="font-display font-black text-3xl text-zinc-600">
                    0{step.num}
                  </span>
                </div>

                <div className="inline-block px-2.5 py-0.5 rounded-full bg-orange-500/10 text-orange-400 text-[10px] font-bold uppercase tracking-wider mb-3">
                  {step.pill}
                </div>

                <h3 className="font-display font-extrabold text-xl text-white mb-2">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-orange-400">
                <span>Step {step.num} of 3</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
