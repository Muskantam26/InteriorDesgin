import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaCalendarAlt } from 'react-icons/fa';
import { useAppDispatch } from '../hooks/useRedux';
import { setCursorVariant, resetCursor } from '../redux/uiSlice';

export const CTA = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  return (
    <section className="py-24 bg-[#0F0F0F] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D6B36A]/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card p-12 md:p-20 rounded-sm border border-[#D6B36A]/30 gold-border-glow"
        >
          <span className="text-xs uppercase tracking-[0.35em] text-[#D6B36A] font-semibold block mb-4">
            Private Spatial Assessment
          </span>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-white font-normal leading-tight mb-6">
            Ready to Sculpt Your Next <br />
            <span className="text-[#D6B36A] italic font-light">Architectural Masterpiece?</span>
          </h2>

          <p className="text-sm md:text-base text-zinc-400 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
            Schedule a private consultation with our principal architects in Manhattan, London, or Zurich. We discuss your residence blueprints under strict non-disclosure.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate('/contact')}
              className="w-full sm:w-auto px-8 py-4 gold-gradient-bg text-black font-semibold uppercase tracking-widest text-xs rounded-sm hover:opacity-95 transition-opacity flex items-center justify-center space-x-3 group"
              onMouseEnter={() => dispatch(setCursorVariant({ variant: 'hover' }))}
              onMouseLeave={() => dispatch(resetCursor())}
            >
              <FaCalendarAlt className="text-xs" />
              <span>Book Private Consultation</span>
              <FaArrowRight className="text-xs transform group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => navigate('/services')}
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/20 text-white hover:border-[#805231] hover:text-[#805231] font-semibold uppercase tracking-widest text-xs rounded-sm transition-colors"
            >
              Explore Services
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
