import React from 'react';
import { motion } from 'framer-motion';

export default function ClientsMarquee() {
  const clients = [
    { name: "The Bombay Canteen", city: "Mumbai", category: "Modern Indian" },
    { name: "Roastery Coffee House", city: "Hyderabad & Kolkata", category: "Specialty Cafe" },
    { name: "Third Wave Coffee", city: "Pan India", category: "Craft Coffee" },
    { name: "Social Offline", city: "Delhi NCR & Bengaluru", category: "Cafe & Bar" },
    { name: "Smoke House Deli", city: "Mumbai & Bengaluru", category: "European Bistro" },
    { name: "Bukhara", city: "ITC Maurya Delhi", category: "Fine Dine" },
    { name: "Pizza Bella & Co.", city: "Pune", category: "Neapolitan Pizzeria" },
    { name: "Thalassa", city: "Goa", category: "Greek Taverna" },
  ];

  return (
    <section className="py-20 bg-[#FAF6EE] text-[#1A1714] border-t border-[#E8E0D2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <span className="text-xs font-bold uppercase tracking-widest text-[#FF5900] block mb-3">
          Trusted by Top Dining Brands in India
        </span>
        <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#141210] mb-10">
          Powering 2,500+ dining tables every single evening
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {clients.map((client, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.03 }}
              className="p-5 rounded-2xl bg-white border border-[#E5DDD0] shadow-card-cream text-center group transition-all"
            >
              <h4 className="font-display font-bold text-sm text-[#1A1714] group-hover:text-[#FF5900] transition-colors truncate">
                {client.name}
              </h4>
              <p className="text-[11px] text-[#7A7264] mt-1">
                {client.city}
              </p>
              <span className="inline-block mt-2 px-2 py-0.5 rounded-full bg-[#FAF5EB] text-[10px] font-semibold text-[#FF5900] border border-[#E8DFD0]">
                {client.category}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
