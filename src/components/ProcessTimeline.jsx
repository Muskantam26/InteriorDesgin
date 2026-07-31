import React from 'react';
import { motion } from 'framer-motion';

export const ProcessTimeline = () => {
  const steps = [
    {
      step: '01',
      title: 'Spatial Audit & Vision',
      desc: 'Comprehensive structural analysis, spatial layout blue-printing, and high-level 3D volume modeling.',
    },
    {
      step: '02',
      title: 'Bespoke Curation & Samples',
      desc: 'Selecting rare travertine stones, handcrafted European joinery, and custom lighting blueprints.',
    },
    {
      step: '03',
      title: 'Turnkey Construction Management',
      desc: 'Precision site execution supervised by senior project directors and master craftsman specialists.',
    },
    {
      step: '04',
      title: 'White-Glove Handover Ceremony',
      desc: 'Final architectural lighting calibration, art installation, and white-glove client walkthrough.',
    },
  ];

  return (
    <div className="relative border-l border-white/10 ml-4 md:ml-32 pl-8 md:pl-16 space-y-12">
      {steps.map((item, index) => (
        <motion.div
          key={item.step}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: index * 0.15 }}
          className="relative group"
        >
          {/* Step Indicator Dot */}
          <div className="absolute -left-[41px] md:-left-[73px] top-0.5 w-6 h-6 rounded-full bg-[#0F0F0F] border-2 border-[#D6B36A] flex items-center justify-center group-hover:bg-[#D6B36A] transition-colors">
            <div className="w-1.5 h-1.5 rounded-full bg-[#D6B36A] group-hover:bg-black transition-colors" />
          </div>

          <div className="glass-card p-6 md:p-8 rounded-sm border border-white/5 hover:border-[#D6B36A]/40 transition-all">
            <span className="text-xs font-mono tracking-widest text-[#D6B36A] uppercase block mb-1">
              Phase {item.step}
            </span>
            <h3 className="text-xl md:text-2xl font-serif text-white font-normal mb-2">
              {item.title}
            </h3>
            <p className="text-xs md:text-sm text-zinc-400 font-light leading-relaxed">
              {item.desc}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
