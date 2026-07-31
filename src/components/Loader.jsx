import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { setInitialLoader } from '../redux/uiSlice';

export const Loader = () => {
  const dispatch = useAppDispatch();
  const initialLoader = useAppSelector((state) => state.ui.initialLoader);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            dispatch(setInitialLoader(false));
          }, 400);
          return 100;
        }
        return prev + 2;
      });
    }, 25);

    return () => clearInterval(timer);
  }, [dispatch]);

  return (
    <AnimatePresence>
      {initialLoader && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0F0F0F] text-[#F8F8F8]"
        >
          {/* Brand Signature */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 px-4"
          >
            <span className="text-xs uppercase tracking-[0.4em] text-[#D6B36A] font-light block mb-2">
              Architectural Luxury Interiors
            </span>
            <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-white font-normal">
              INTRIO <span className="text-[#D6B36A] italic font-light">STUDIO</span>
            </h1>
          </motion.div>

          {/* Progress Bar Container */}
          <div className="w-64 max-w-xs h-[2px] bg-white/10 rounded-full overflow-hidden relative mb-4">
            <motion.div
              className="h-full gold-gradient-bg"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>

          {/* Counter Percent */}
          <div className="text-xs tracking-widest font-mono text-[#A3A3A3]">
            {progress}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
