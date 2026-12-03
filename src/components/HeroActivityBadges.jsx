import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Ban, Check, Sparkles, Tag } from 'lucide-react';

const activityBadges = [
  {
    label: 'Menu updated · just now',
    Icon: Check,
    position: 'left-[1%] top-7',
    movement: [-12, 54, -12],
    duration: 15,
    delay: -3,
  },
  {
    label: 'Margherita ₹280 → ₹240',
    Icon: Tag,
    position: 'right-[2%] top-[52px]',
    movement: [10, -48, 10],
    duration: 18,
    delay: -8,
  },
  {
    label: "Tonight's special added",
    Icon: Sparkles,
    position: 'right-[6%] top-[132px]',
    movement: [30, -32, 30],
    duration: 13,
    delay: -5,
  },
  {
    label: 'Out of stock · Tandoori',
    Icon: Ban,
    position: 'left-[7%] top-[188px]',
    movement: [-36, 36, -36],
    duration: 17,
    delay: -11,
  },
];

export default function HeroActivityBadges() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-[128px] z-0 mx-auto hidden h-[330px] max-w-7xl overflow-hidden px-4 md:block"
    >
      {activityBadges.map(({ label, Icon, position, movement, duration, delay }) => (
        <motion.div
          key={label}
          className={`absolute ${position} inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-[#181612]/90 px-3 py-1.5 text-[10px] font-medium text-zinc-300 shadow-lg shadow-black/20 backdrop-blur-md`}
          animate={shouldReduceMotion ? false : { x: movement, y: [0, -6, 2, 0] }}
          transition={{
            duration,
            delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Icon className="h-3 w-3 text-[#FF6B2B]" />
          {label}
        </motion.div>
      ))}
    </div>
  );
}
