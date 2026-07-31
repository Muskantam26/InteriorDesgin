import React from 'react';
import { motion } from 'framer-motion';

export const ImageReveal = ({
  src,
  alt,
  className = '',
  aspectRatio = 'aspect-[4/3]',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.05 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
      className={`relative overflow-hidden rounded-sm group ${aspectRatio} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
    </motion.div>
  );
};
