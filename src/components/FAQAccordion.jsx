import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaMinus } from 'react-icons/fa';

export const FAQAccordion = ({ items }) => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-4">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`glass-card rounded-sm transition-colors border ${
              isOpen ? 'border-[#D6B36A]/50 bg-[#171717]' : 'border-white/5 hover:border-white/20'
            }`}
          >
            <button
              onClick={() => toggleItem(idx)}
              className="w-full p-6 text-left flex items-center justify-between space-x-4 focus:outline-none"
            >
              <span className="font-serif text-lg md:text-xl text-white font-normal">
                {item.question}
              </span>
              <span className="w-8 h-8 rounded-full border border-[#D6B36A] flex items-center justify-center text-[#D6B36A] text-xs shrink-0">
                {isOpen ? <FaMinus /> : <FaPlus />}
              </span>
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 text-xs md:text-sm text-zinc-400 font-light leading-relaxed border-t border-white/5 pt-4">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
