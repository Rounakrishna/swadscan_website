import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Plus, Check, Flame, Sparkles, ShoppingBag, 
  X, ChevronRight, Info, Heart, ArrowRight, Eye, ShieldCheck 
} from 'lucide-react';
import { RESTAURANT_PROFILE, MENU_CATEGORIES, DISHES } from '../data/menuData';

export default function MenuDekhoCustomerPreview({ onSelect3DDish }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [filterVegOnly, setFilterVegOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDish, setSelectedDish] = useState(null);
  const [cart, setCart] = useState([
    { dish: DISHES[0], quantity: 1 },
    { dish: DISHES[1], quantity: 1 }
  ]);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [orderSent, setOrderSent] = useState(false);

  // Filtered dishes
  const filteredDishes = DISHES.filter(dish => {
    const matchesCategory = activeCategory === 'all' || dish.category === activeCategory;
    const matchesVeg = filterVegOnly ? dish.isVeg : true;
    const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          dish.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesVeg && matchesSearch;
  });

  const cartTotal = cart.reduce((sum, item) => sum + (item.dish.price * item.quantity), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (dish, e) => {
    e?.stopPropagation();
    setCart(prev => {
      const existing = prev.find(item => item.dish.id === dish.id);
      if (existing) {
        return prev.map(item => item.dish.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { dish, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (dishId) => {
    setCart(prev => {
      const existing = prev.find(item => item.dish.id === dishId);
      if (existing && existing.quantity > 1) {
        return prev.map(item => item.dish.id === dishId ? { ...item, quantity: item.quantity - 1 } : item);
      }
      return prev.filter(item => item.dish.id !== dishId);
    });
  };

  const handleSendWhatsAppOrder = () => {
    setOrderSent(true);
    setTimeout(() => {
      setOrderSent(false);
      setShowCartDrawer(false);
    }, 2500);
  };

  return (
    <section id="customer-view" className="py-24 bg-[#FAF6EE] text-[#1A1714] relative overflow-hidden transition-colors">
      
      {/* Decorative Warm Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-200/40 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-amber-100/60 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header - Swadscan Luxury Editorial Style */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-[#FF5900] text-xs font-bold uppercase tracking-wider mb-4">
            MenuDekho Feature · Customer Experience
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#141210] leading-[1.12]">
            Your menu, <br />
            <span className="text-gradient-orange">in their pocket.</span>
          </h2>
          <p className="mt-5 text-lg text-[#5A544A] leading-relaxed">
            Guests scan your table QR with their phone camera. No app download. They browse vivid photography, dietary badges, 3D dishes, and place orders directly to your kitchen or WhatsApp.
          </p>

          {/* Quick Benefit Pills */}
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#E5DDD0] text-xs font-semibold text-[#302B24] shadow-sm flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Veg / Non-Veg Badges
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#E5DDD0] text-xs font-semibold text-[#302B24] shadow-sm flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> 360° 3D Food Models
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#E5DDD0] text-xs font-semibold text-[#302B24] shadow-sm flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-orange-500" /> Direct WhatsApp Ordering
            </span>
          </div>
        </div>

        {/* The Interactive Customer Phone Simulator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Explanatory Controls / Interactive Features */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 rounded-2xl bg-white border border-[#E8E1D5] shadow-card-cream hover:shadow-lg transition-all">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-[#FF5900] font-bold">
                  01
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#1A1714]">Crisp Photography that Sells</h3>
                  <p className="text-xs text-[#6E675B] mt-0.5">
                    Restaurants on Swadscan report a 28% boost in high-margin appetizer & dessert sales.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E8E1D5] shadow-card-cream hover:shadow-lg transition-all">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 font-bold">
                  02
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#1A1714]">Smart Dietary & Allergen Filters</h3>
                  <p className="text-xs text-[#6E675B] mt-0.5">
                    Clear green/red indicators for Veg, Non-Veg, Jain, Vegan, Gluten-free & spicy levels.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E8E1D5] shadow-card-cream hover:shadow-lg transition-all">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 font-bold">
                  03
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#1A1714]">Instant Tray & WhatsApp Checkout</h3>
                  <p className="text-xs text-[#6E675B] mt-0.5">
                    Diners build their cart and send a clean formatted table order directly via WhatsApp or UPI.
                  </p>
                </div>
              </div>
            </div>

            {/* Test Interaction Callout */}
            <div className="p-5 rounded-xl bg-orange-50 border border-orange-200/80 text-orange-950 flex items-center gap-3">
              <span className="text-2xl">👉</span>
              <p className="text-xs font-medium leading-relaxed">
                <strong className="font-bold">Interactive Live Simulator:</strong> Tap items on the simulated phone on the right to add dishes, switch categories, or test WhatsApp order!
              </p>
            </div>

          </div>

          {/* Right: The High-End Mobile Device Frame */}
          <div className="lg:col-span-7 flex justify-center">
            
            <div className="relative w-full max-w-[395px] h-[740px] bg-[#0E0E11] rounded-[48px] p-3.5 shadow-2xl shadow-orange-950/20 border-4 border-[#25252B] ring-1 ring-white/10 flex flex-col overflow-hidden">
              
              {/* Dynamic Island / Camera Notch */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-30 flex items-center justify-between px-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#18181B]"></span>
                <span className="w-2 h-2 rounded-full bg-emerald-500/80 animate-pulse"></span>
              </div>

              {/* Mobile Screen Container */}
              <div className="w-full h-full bg-[#121216] rounded-[38px] overflow-hidden flex flex-col text-slate-100 relative">
                
                {/* Status Bar */}
                <div className="pt-2 px-6 pb-2 flex justify-between items-center text-[11px] font-semibold text-zinc-400 bg-[#121216] z-20">
                  <span>9:41</span>
                  <div className="flex items-center gap-1.5">
                    <span>5G</span>
                    <span className="w-4 h-2.5 border border-zinc-400 rounded-sm p-0.5 flex">
                      <span className="h-full w-full bg-zinc-300 rounded-2xs"></span>
                    </span>
                  </div>
                </div>

                {/* Restaurant Mobile Header */}
                <div className="px-4 py-3 bg-[#17171C] border-b border-white/5 flex items-center justify-between z-10">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#FF5900] flex items-center justify-center text-white text-lg font-bold shadow-md">
                      🔥
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white tracking-tight truncate w-36">
                        {RESTAURANT_PROFILE.name}
                      </h4>
                      <div className="flex items-center gap-1.5 text-[10px] text-zinc-400">
                        <span className="px-1.5 py-0.2 rounded bg-orange-500/20 text-orange-400 font-bold">
                          {RESTAURANT_PROFILE.table}
                        </span>
                        <span>⭐ {RESTAURANT_PROFILE.rating}</span>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => setShowCartDrawer(true)}
                    className="relative p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white"
                  >
                    <ShoppingBag className="w-4 h-4 text-orange-400" />
                    {cartItemCount > 0 && (
                      <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#FF5900] text-[10px] font-extrabold flex items-center justify-center text-white shadow-md animate-bounce">
                        {cartItemCount}
                      </span>
                    )}
                  </button>
                </div>

                {/* Mobile Search & Quick Veg Filter */}
                <div className="p-3 bg-[#121216] space-y-2 border-b border-white/5">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search truffle, pizza, biryani..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-[#1C1C22] text-xs text-white pl-8 pr-3 py-2 rounded-xl border border-white/5 focus:outline-none focus:border-orange-500/50"
                    />
                    {searchQuery && (
                      <button onClick={() => setSearchQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Veg / Non-Veg toggle button */}
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-zinc-400">Filter menu:</span>
                    <button
                      onClick={() => setFilterVegOnly(!filterVegOnly)}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border transition-colors ${
                        filterVegOnly 
                          ? 'bg-emerald-950/60 border-emerald-500 text-emerald-400' 
                          : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full border border-emerald-500 flex items-center justify-center">
                        <span className="w-1 h-1 rounded-full bg-emerald-500"></span>
                      </span>
                      {filterVegOnly ? 'Veg Only Active' : 'Show Veg Only'}
                    </button>
                  </div>
                </div>

                {/* Horizontal Category Scroll Bar */}
                <div className="flex gap-2 overflow-x-auto py-2.5 px-3 bg-[#15151A] no-scrollbar border-b border-white/5 text-[11px]">
                  {MENU_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-xl whitespace-nowrap font-medium transition-all flex items-center gap-1 ${
                        activeCategory === cat.id
                          ? 'bg-[#FF5900] text-white shadow-md shadow-orange-500/25 font-bold'
                          : 'bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span>{cat.icon}</span>
                      <span>{cat.name}</span>
                    </button>
                  ))}
                </div>

                {/* Scrollable Dish Feed inside Phone */}
                <div className="flex-1 overflow-y-auto p-3 space-y-3 pb-24">
                  {filteredDishes.length === 0 ? (
                    <div className="text-center py-12 text-zinc-500 text-xs">
                      No dishes found matching your filter.
                    </div>
                  ) : (
                    filteredDishes.map((dish) => (
                      <motion.div
                        key={dish.id}
                        layout
                        onClick={() => setSelectedDish(dish)}
                        className="p-2.5 rounded-2xl bg-[#18181E] border border-white/5 hover:border-orange-500/30 transition-all flex gap-3 cursor-pointer group"
                      >
                        {/* Dish Thumbnail */}
                        <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-zinc-800">
                          <img
                            src={dish.image}
                            alt={dish.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                          {/* 3D Badge if available */}
                          {dish.has3D && (
                            <span 
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelect3DDish && onSelect3DDish(dish);
                              }}
                              className="absolute top-1 left-1 px-1.5 py-0.5 rounded-md bg-black/75 backdrop-blur-md text-[9px] font-extrabold text-amber-400 border border-amber-400/40 flex items-center gap-0.5"
                            >
                              <Sparkles className="w-2.5 h-2.5" /> 3D
                            </span>
                          )}
                          {/* Veg / Non-Veg Indicator */}
                          <div className="absolute bottom-1 left-1 w-3.5 h-3.5 bg-black/80 rounded flex items-center justify-center p-0.5">
                            <div className={`w-2 h-2 rounded-full ${dish.isVeg ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                          </div>
                        </div>

                        {/* Dish Info */}
                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div>
                            <div className="flex items-start justify-between gap-1">
                              <h5 className="text-xs font-bold text-white group-hover:text-orange-400 transition-colors line-clamp-1">
                                {dish.name}
                              </h5>
                            </div>
                            <p className="text-[10px] text-zinc-400 line-clamp-2 mt-1 leading-tight">
                              {dish.description}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-1">
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-xs font-black text-white">₹{dish.price}</span>
                              {dish.originalPrice && (
                                <span className="text-[10px] text-zinc-500 line-through">₹{dish.originalPrice}</span>
                              )}
                            </div>

                            {/* Add Button */}
                            <button
                              onClick={(e) => handleAddToCart(dish, e)}
                              className="px-2.5 py-1 rounded-lg bg-orange-500/15 hover:bg-[#FF5900] text-orange-400 hover:text-white border border-orange-500/30 text-[10px] font-bold flex items-center gap-1 transition-all active:scale-90"
                            >
                              <Plus className="w-3 h-3" />
                              Add
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>

                {/* Floating Cart Pill at Phone Bottom */}
                {cartItemCount > 0 && (
                  <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="absolute bottom-3 left-3 right-3 z-30"
                  >
                    <button
                      onClick={() => setShowCartDrawer(true)}
                      className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#FF5900] to-[#E64A00] text-white font-bold text-xs flex items-center justify-between shadow-xl shadow-orange-500/30"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px]">
                          {cartItemCount}
                        </span>
                        <span>View Table Tray</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span>₹{cartTotal}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </div>
                    </button>
                  </motion.div>
                )}

                {/* Cart Drawer Modal inside Phone */}
                <AnimatePresence>
                  {showCartDrawer && (
                    <motion.div
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "100%" }}
                      transition={{ type: "spring", damping: 25, stiffness: 300 }}
                      className="absolute inset-0 bg-[#0F0F13] z-40 flex flex-col p-4 rounded-t-3xl"
                    >
                      <div className="flex items-center justify-between pb-3 border-b border-white/10">
                        <div>
                          <h4 className="text-sm font-bold text-white">Your Table Tray</h4>
                          <span className="text-[10px] text-zinc-400">Order for Table #04</span>
                        </div>
                        <button onClick={() => setShowCartDrawer(false)} className="p-1 rounded-full bg-white/10 text-zinc-300">
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex-1 overflow-y-auto py-3 space-y-2.5">
                        {cart.map((item) => (
                          <div key={item.dish.id} className="flex items-center justify-between p-2 rounded-xl bg-white/5 text-xs">
                            <div className="min-w-0 pr-2">
                              <span className="font-semibold text-white truncate block">{item.dish.name}</span>
                              <span className="text-[10px] text-zinc-400">₹{item.dish.price} each</span>
                            </div>
                            <div className="flex items-center gap-2 bg-[#1B1B22] px-2 py-1 rounded-lg border border-white/10">
                              <button onClick={() => handleRemoveFromCart(item.dish.id)} className="text-zinc-400 hover:text-white font-bold">-</button>
                              <span className="text-xs font-bold text-white">{item.quantity}</span>
                              <button onClick={() => handleAddToCart(item.dish)} className="text-orange-400 hover:text-white font-bold">+</button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Total & WhatsApp Trigger */}
                      <div className="pt-3 border-t border-white/10 space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-zinc-400">Total Bill</span>
                          <span className="font-black text-white text-sm">₹{cartTotal}</span>
                        </div>

                        {orderSent ? (
                          <div className="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold text-xs text-center flex items-center justify-center gap-2">
                            <Check className="w-4 h-4" />
                            Order Sent to Kitchen & WhatsApp!
                          </div>
                        ) : (
                          <button
                            onClick={handleSendWhatsAppOrder}
                            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30"
                          >
                            <span>Send Order to WhatsApp</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Dish Detail Modal (when clicked) */}
      <AnimatePresence>
        {selectedDish && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#141418] border border-white/10 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl text-white"
            >
              <div className="relative h-64 w-full bg-zinc-900">
                <img src={selectedDish.image} alt={selectedDish.name} className="w-full h-full object-cover" />
                <button
                  onClick={() => setSelectedDish(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-4 flex gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-xs font-bold text-white flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${selectedDish.isVeg ? 'bg-emerald-400' : 'bg-red-500'}`}></span>
                    {selectedDish.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-xs font-bold text-amber-400">
                    🔥 {selectedDish.calories}
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display font-bold text-xl text-white">{selectedDish.name}</h3>
                    <p className="text-xs text-zinc-400 mt-1">{selectedDish.prepTime} preparation time</p>
                  </div>
                  <div className="text-right">
                    <span className="font-display font-extrabold text-2xl text-[#FF5900]">₹{selectedDish.price}</span>
                  </div>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed">
                  {selectedDish.description}
                </p>

                {selectedDish.ingredients && (
                  <div>
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">Ingredients</span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedDish.ingredients.map((ing, i) => (
                        <span key={i} className="text-xs px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-zinc-300">
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-4 flex gap-3">
                  {selectedDish.has3D && (
                    <button
                      onClick={() => {
                        const d = selectedDish;
                        setSelectedDish(null);
                        onSelect3DDish && onSelect3DDish(d);
                      }}
                      className="px-4 py-3 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 font-bold text-xs flex items-center gap-2 hover:bg-amber-500/30"
                    >
                      <Sparkles className="w-4 h-4" />
                      View in 3D
                    </button>
                  )}
                  <button
                    onClick={() => {
                      handleAddToCart(selectedDish);
                      setSelectedDish(null);
                    }}
                    className="flex-1 py-3 rounded-xl bg-[#FF5900] hover:bg-[#FF6D1A] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-orange-500/30"
                  >
                    <Plus className="w-4 h-4" />
                    Add to Table Tray (₹{selectedDish.price})
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
