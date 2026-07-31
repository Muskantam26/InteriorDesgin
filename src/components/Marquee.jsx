import React from 'react';
import { motion } from 'framer-motion';

export const Marquee = () => {
  const marqueeItems = [
    'SKYLINE PENTHOUSES',
    'BESPOKE MILLWORK',
    'CIRCADIAN LIGHTING',
    'COASTAL VILLAS',
    'EUROPEAN JOINERY',
    'ATMOSPHERIC LUXURY',
    'TURNKEY ARCHITECTURE',
  ];

  return (
    <div className="py-6 bg-[#171717] border-y border-white/5 overflow-hidden flex whitespace-nowrap">
      <motion.div
        className="flex items-center space-x-12 shrink-0"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
      >
        {[...marqueeItems, ...marqueeItems].map((item, index) => (
          <div key={index} className="flex items-center space-x-12">
            <span className="text-xs md:text-sm font-serif tracking-[0.35em] text-zinc-400 font-light uppercase">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#D6B36A]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};
