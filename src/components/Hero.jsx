import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import CountUpModule from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { FaPlay, FaArrowRight } from 'react-icons/fa';
import { useAppDispatch } from '../hooks/useRedux';
import { openVideoModal, setCursorVariant, resetCursor } from '../redux/uiSlice';

// Safely resolve CountUp component across Vite ESM / CJS module interop
const CountUp = typeof CountUpModule === 'function' ? CountUpModule : (CountUpModule?.default || CountUpModule);

export const Hero = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  const stats = [
    { value: 180, label: 'Luxury Projects Handed Over', suffix: '+' },
    { value: 24, label: 'International Design Awards', suffix: '' },
    { value: 99, label: 'Client Satisfaction Index', suffix: '%' },
    { value: 15, label: 'Global Capital Offices', suffix: '+' },
  ];

  const renderCountUp = (value) => {
    if (typeof CountUp === 'function' || typeof CountUp === 'string') {
      return <CountUp end={value} duration={2.5} />;
    }
    return <span>{value}</span>;
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-36 pb-16 bg-[#241812] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#805231]/15 blur-[160px] pointer-events-none" />

      {/* Main Hero Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Typography & Hero Copy */}
        <div className="lg:col-span-7 space-y-8 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-3 px-4 py-1.5 rounded-full bg-[#34241C] border border-[#805231]/40 text-xs text-[#805231] uppercase tracking-[0.25em]"
          >
            <span className="w-2 h-2 rounded-full bg-[#805231] animate-ping" />
            <span>Architectural Studio of the Year 2025</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-serif text-[#F0EBE5] font-normal leading-[1.1] tracking-tight"
          >
            Sculpting Space with <br />
            <span className="text-[#805231] italic font-light font-serif">Atmospheric Elegance</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm md:text-base text-zinc-300 font-light max-w-xl leading-relaxed"
          >
            Intrio creates world-class architectural interiors for sky penthouses, coastal villas, and high-end commercial spaces. We merge European joinery craftsmanship with state-of-the-art circadian lighting.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4 pt-4"
          >
            <button
              onClick={() => navigate('/services')}
              className="px-8 py-4 bg-[#805231] text-white font-semibold uppercase tracking-widest text-xs rounded-sm hover:bg-[#633c20] transition-colors flex items-center space-x-3 group shadow-xl"
              onMouseEnter={() => dispatch(setCursorVariant({ variant: 'hover' }))}
              onMouseLeave={() => dispatch(resetCursor())}
            >
              <span>Explore Services</span>
              <FaArrowRight className="text-xs transform group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() =>
                dispatch(openVideoModal('https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1'))
              }
              className="px-6 py-4 bg-transparent border border-white/20 text-white hover:border-[#805231] hover:text-[#805231] font-semibold uppercase tracking-widest text-xs rounded-sm transition-colors flex items-center space-x-3 group"
            >
              <div className="w-6 h-6 rounded-full border border-[#805231] flex items-center justify-center text-[#805231] text-[10px] group-hover:bg-[#805231] group-hover:text-white transition-colors">
                <FaPlay />
              </div>
              <span>Watch Studio Reel</span>
            </button>
          </motion.div>
        </div>

        {/* Right Hero Image Card Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="lg:col-span-5 relative z-10"
        >
          <div className="relative aspect-[4/5] rounded-sm overflow-hidden border border-white/10 group">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
              alt="Intrio Penthouse Masterpiece"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#241812]/90 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 p-6 glass-card rounded-sm border border-white/10">
              <span className="text-[10px] uppercase tracking-widest text-[#805231] font-semibold block mb-1">
                Featured Completion
              </span>
              <h3 className="text-xl font-serif text-white font-normal mb-1">
                Aurora Skyline Penthouse
              </h3>
              <p className="text-xs text-zinc-400 font-light">Manhattan, NY • 6,400 sq. ft</p>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Hero Statistics Counters Bar */}
      <div ref={ref} className="max-w-7xl mx-auto px-6 md:px-12 w-full pt-16 border-t border-white/10 mt-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-3xl md:text-5xl font-serif text-[#805231] font-light">
                {inView ? renderCountUp(stat.value) : '0'}
                {stat.suffix}
              </div>
              <p className="text-xs uppercase tracking-widest text-zinc-400 font-light">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
