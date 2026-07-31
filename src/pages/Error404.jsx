import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome, FaArrowLeft } from 'react-icons/fa';

export const Error404 = () => {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>404 - Page Not Found | Intrio Studio</title>
        <meta name="description" content="The requested page could not be located." />
      </Helmet>

      <section className="min-h-screen pt-36 pb-20 bg-[#0F0F0F] flex items-center justify-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#D6B36A]/10 blur-[150px] pointer-events-none" />

        <div className="max-w-xl mx-auto px-6 text-center relative z-10 glass-card p-12 md:p-16 rounded-sm border border-[#D6B36A]/30 gold-border-glow">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-7xl md:text-9xl font-serif text-[#D6B36A] font-light block mb-2">
              404
            </span>
            <span className="text-xs uppercase tracking-[0.3em] text-[#EAD7B1] font-semibold block mb-4">
              Spatial Deviation Detected
            </span>
            <h1 className="text-2xl md:text-3xl font-serif text-white font-normal mb-4">
              Page Not Found
            </h1>
            <p className="text-xs md:text-sm text-zinc-400 font-light leading-relaxed mb-8">
              The architectural room or page you are seeking has been relocated or does not exist within our digital sanctuary.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => navigate('/')}
                className="w-full sm:w-auto px-6 py-3.5 gold-gradient-bg text-black font-semibold uppercase tracking-widest text-xs rounded-sm hover:opacity-95 transition-opacity flex items-center justify-center space-x-2"
              >
                <FaHome className="text-xs" />
                <span>Return to Homepage</span>
              </button>

              <button
                onClick={() => navigate(-1)}
                className="w-full sm:w-auto px-6 py-3.5 bg-transparent border border-white/20 text-white hover:border-[#D6B36A] hover:text-[#D6B36A] font-semibold uppercase tracking-widest text-xs rounded-sm transition-colors flex items-center justify-center space-x-2"
              >
                <FaArrowLeft className="text-xs" />
                <span>Go Back</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};
