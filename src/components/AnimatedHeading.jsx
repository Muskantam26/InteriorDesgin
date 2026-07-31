import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '../utils/animationVariants';

export const AnimatedHeading = ({
  subtitle,
  title,
  highlightText,
  description,
  align = 'center',
  className = '',
}) => {
  const alignmentClass =
    align === 'center'
      ? 'text-center mx-auto'
      : align === 'right'
      ? 'text-right ml-auto'
      : 'text-left';

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={fadeInUp}
      className={`max-w-3xl ${alignmentClass} ${className}`}
    >
      {subtitle && (
        <span className="text-xs uppercase tracking-[0.35em] text-[#805231] font-semibold block mb-3">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-[#F0EBE5] font-normal tracking-tight leading-tight mb-4">
        {title}{' '}
        {highlightText && (
          <span className="text-[#805231] italic font-light font-serif">
            {highlightText}
          </span>
        )}
      </h2>
      {description && (
        <p className="text-sm md:text-base text-zinc-400 font-light leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
};
