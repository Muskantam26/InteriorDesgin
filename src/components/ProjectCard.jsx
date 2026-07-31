import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import { useAppDispatch } from '../hooks/useRedux';
import { setCursorVariant, resetCursor } from '../redux/uiSlice';

export const ProjectCard = ({ project }) => {
  const dispatch = useAppDispatch();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="group relative overflow-hidden rounded-sm bg-[#171717] border border-white/5 hover:border-[#D6B36A]/40 transition-all duration-500"
      onMouseEnter={() => dispatch(setCursorVariant({ variant: 'text', text: 'View' }))}
      onMouseLeave={() => dispatch(resetCursor())}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

        <div className="absolute top-4 left-4 z-10">
          <span className="px-3 py-1 bg-[#0F0F0F]/80 backdrop-blur-md text-[10px] uppercase tracking-widest text-[#D6B36A] font-semibold rounded-sm border border-[#D6B36A]/30">
            {project.category}
          </span>
        </div>
      </div>

      <div className="p-6 md:p-8 flex flex-col justify-between">
        <div>
          <div className="text-xs uppercase tracking-widest text-zinc-400 mb-1">
            {project.location} • {project.year}
          </div>
          <h3 className="text-xl md:text-2xl font-serif text-white group-hover:text-[#D6B36A] transition-colors mb-2">
            {project.title}
          </h3>
          <p className="text-xs text-zinc-400 font-light line-clamp-2 leading-relaxed mb-6">
            {project.subtitle}
          </p>
        </div>

        <Link
          to={`/projects/${project.id}`}
          className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-[#D6B36A] hover:text-[#EAD7B1] transition-colors group/btn"
        >
          <span>Explore Project</span>
          <FaArrowRight className="text-[10px] transform group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
};
