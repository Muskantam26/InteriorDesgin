import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { closeVideoModal } from '../redux/uiSlice';

export const VideoModal = () => {
  const dispatch = useAppDispatch();
  const { videoModalOpen, videoUrl } = useAppSelector((state) => state.ui);

  return (
    <AnimatePresence>
      {videoModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12 bg-black/90 backdrop-blur-md"
          onClick={() => dispatch(closeVideoModal())}
        >
          <button
            onClick={() => dispatch(closeVideoModal())}
            className="absolute top-6 right-6 text-white/70 hover:text-[#D6B36A] text-2xl transition-colors z-50 p-2"
          >
            <FaTimes />
          </button>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-5xl aspect-video rounded-sm overflow-hidden border border-[#D6B36A]/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={videoUrl || 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1'}
              title="Intrio Architectural Cinema Showcase"
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
