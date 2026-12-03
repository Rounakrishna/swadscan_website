import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  X, Search, Plus, ShoppingBag, Check, Sparkles, 
  ArrowRight, ChevronRight, Phone 
} from 'lucide-react';
import { RESTAURANT_PROFILE, MENU_CATEGORIES, DISHES } from '../../data/menuData';

export default function ScanMenuModal({ isOpen, onClose, onSelect3D }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [filterVegOnly, setFilterVegOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState([
    { dish: DISHES[0], quantity: 1 }
  ]);
  const [orderSent, setOrderSent] = useState(false);

  if (!isOpen) return null;

  const filteredDishes = DISHES.filter(dish => {
    const matchesCategory = activeCategory === 'all' || dish.category === activeCategory;
    const matchesVeg = filterVegOnly ? dish.isVeg : true;
    const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesVeg && matchesSearch;
  });

  const cartTotal = cart.reduce((sum, item) => sum + (item.dish.price * item.quantity), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (dish) => {
    setCart(prev => {
      const existing = prev.find(item => item.dish.id === dish.id);
      if (existing) {
        return prev.map(item => item.dish.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { dish, quantity: 1 }];
    });
  };

  const handleSendOrder = () => {
    setOrderSent(true);
    setTimeout(() => {
      setOrderSent(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-[420px] h-[85vh] max-h-[780px] bg-[#0E0E12] rounded-[40px] p-3 shadow-2xl border-2 border-white/20 flex flex-col overflow-hidden text-white"
      >
        {/* Dynamic Island Notch */}
        <div className="w-28 h-5 bg-black rounded-full mx-auto mb-2 flex items-center justify-between px-3">
          <span className="w-2 h-2 rounded-full bg-zinc-800"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
        </div>

        {/* Close Button on Phone Frame */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white z-40"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Screen Content */}
        <div className="flex-1 bg-[#121217] rounded-[32px] overflow-hidden flex flex-col relative">
          
          {/* Header */}
          <div className="p-4 bg-[#181820] border-b border-white/5 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-white">{RESTAURANT_PROFILE.name}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-400 font-bold">
                  {RESTAURANT_PROFILE.table}
                </span>
              </div>
              <span className="text-[10px] text-zinc-400">✨ Contactless Dine-in Menu</span>
            </div>
            <span className="text-xs font-bold text-amber-400">⭐ {RESTAURANT_PROFILE.rating}</span>
          </div>

          {/* Search & Veg Filter */}
          <div className="p-3 bg-[#141419] border-b border-white/5 space-y-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search dish or beverage..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#1C1C24] text-xs text-white pl-8 pr-3 py-2 rounded-xl border border-white/10 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between text-[11px]">
              <span className="text-zinc-400">Dietary:</span>
              <button
                onClick={() => setFilterVegOnly(!filterVegOnly)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-colors ${
                  filterVegOnly 
                    ? 'bg-emerald-950/60 border-emerald-500 text-emerald-400' 
                    : 'bg-white/5 border-white/10 text-zinc-400'
                }`}
              >
                {filterVegOnly ? '🟢 Veg Only' : '⚪ All Dishes'}
              </button>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex gap-1.5 overflow-x-auto py-2 px-3 bg-[#16161C] no-scrollbar border-b border-white/5 text-[10px]">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#FF5900] text-white font-bold'
                    : 'bg-white/5 text-zinc-400'
                }`}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>

          {/* Dishes List */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2.5 pb-20">
            {filteredDishes.map((dish) => (
              <div
                key={dish.id}
                className="p-2.5 rounded-2xl bg-[#181820] border border-white/5 flex gap-2.5 items-center"
              >
                <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-zinc-800">
                  <img src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
                  <div className={`absolute bottom-1 left-1 w-2 h-2 rounded-full ${dish.isVeg ? 'bg-emerald-500' : 'bg-red-500'}`} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <h5 className="text-xs font-bold text-white truncate">{dish.name}</h5>
                    {dish.has3D && (
                      <span className="text-[9px] px-1 rounded bg-amber-500/20 text-amber-400 font-bold">
                        3D
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-zinc-400 line-clamp-1">{dish.description}</span>
                  <div className="flex items-center justify-between mt-1">
                    <span className="font-extrabold text-xs text-white">₹{dish.price}</span>
                    <button
                      onClick={() => handleAddToCart(dish)}
                      className="px-2 py-0.5 rounded-md bg-[#FF5900] text-white text-[10px] font-bold active:scale-95"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Tray Bar */}
          {cartItemCount > 0 && (
            <div className="absolute bottom-2 left-2 right-2 p-3 rounded-2xl bg-[#1C1C24] border border-white/10 shadow-2xl flex items-center justify-between">
              <div>
                <span className="text-[10px] text-zinc-400 block">{cartItemCount} items selected</span>
                <span className="font-black text-sm text-white">Total: ₹{cartTotal}</span>
              </div>

              {orderSent ? (
                <div className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-1.5">
                  <Check className="w-4 h-4" />
                  Sent!
                </div>
              ) : (
                <button
                  onClick={handleSendOrder}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md"
                >
                  <span>Order via WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}

        </div>
      </motion.div>
    </div>
  );
}
