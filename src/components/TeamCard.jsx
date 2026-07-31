import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaLinkedinIn, FaPinterestP } from 'react-icons/fa';

export const TeamCard = ({ member }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="group relative bg-[#171717] rounded-sm overflow-hidden border border-white/5 hover:border-[#D6B36A]/40 transition-all duration-500"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

        <div className="absolute bottom-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          {member.socials.instagram && (
            <a
              href={member.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-[#0F0F0F]/80 backdrop-blur-md text-[#D6B36A] flex items-center justify-center hover:bg-[#D6B36A] hover:text-black transition-colors"
            >
              <FaInstagram className="text-xs" />
            </a>
          )}
          {member.socials.linkedin && (
            <a
              href={member.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-[#0F0F0F]/80 backdrop-blur-md text-[#D6B36A] flex items-center justify-center hover:bg-[#D6B36A] hover:text-black transition-colors"
            >
              <FaLinkedinIn className="text-xs" />
            </a>
          )}
          {member.socials.pinterest && (
            <a
              href={member.socials.pinterest}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-[#0F0F0F]/80 backdrop-blur-md text-[#D6B36A] flex items-center justify-center hover:bg-[#D6B36A] hover:text-black transition-colors"
            >
              <FaPinterestP className="text-xs" />
            </a>
          )}
        </div>
      </div>

      <div className="p-6">
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#D6B36A] font-semibold block mb-1">
          {member.role}
        </span>
        <h3 className="text-xl font-serif text-white font-normal mb-2">
          {member.name}
        </h3>
        <p className="text-xs text-zinc-400 font-light leading-relaxed mb-4">
          {member.bio}
        </p>
        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-zinc-500">
          <span>Exp: {member.experience}</span>
          <span className="text-[#EAD7B1] italic">{member.specialty}</span>
        </div>
      </div>
    </motion.div>
  );
};
