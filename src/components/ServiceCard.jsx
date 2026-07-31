import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaDraftingCompass, FaCouch, FaLightbulb, FaTasks, FaHome, FaBuilding, FaArrowRight } from 'react-icons/fa';
import { useAppDispatch } from '../hooks/useRedux';
import { setCursorVariant, resetCursor } from '../redux/uiSlice';

export const ServiceCard = ({ service, index }) => {
  const dispatch = useAppDispatch();

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'FaDraftingCompass':
        return <FaDraftingCompass />;
      case 'FaCouch':
        return <FaCouch />;
      case 'FaLightbulb':
        return <FaLightbulb />;
      case 'FaTasks':
        return <FaTasks />;
      case 'FaHome':
        return <FaHome />;
      case 'FaBuilding':
        return <FaBuilding />;
      default:
        return <FaDraftingCompass />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass-card p-8 md:p-10 rounded-sm relative group transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between"
      onMouseEnter={() => dispatch(setCursorVariant({ variant: 'hover' }))}
      onMouseLeave={() => dispatch(resetCursor())}
    >
      <div>
        <div className="flex items-center justify-between mb-8">
          <div className="w-14 h-14 rounded-sm border border-[#D6B36A]/30 bg-[#0F0F0F] flex items-center justify-center text-[#D6B36A] text-2xl group-hover:bg-[#D6B36A] group-hover:text-black transition-all duration-500">
            {getIcon(service.iconName)}
          </div>
          <span className="text-3xl font-serif text-white/10 font-bold group-hover:text-[#D6B36A]/30 transition-colors">
            0{index + 1}
          </span>
        </div>

        <h3 className="text-xl md:text-2xl font-serif text-white group-hover:text-[#D6B36A] transition-colors mb-3">
          {service.title}
        </h3>
        <p className="text-xs md:text-sm text-zinc-400 font-light leading-relaxed mb-8">
          {service.shortDesc}
        </p>
      </div>

      <Link
        to={`/services/${service.id}`}
        className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-[#D6B36A] group-hover:text-[#EAD7B1] transition-colors"
      >
        <span>Discover Service</span>
        <FaArrowRight className="text-[10px] transform group-hover:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  );
};
