import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheckCircle, FaExclamationCircle, FaTimes } from 'react-icons/fa';
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { removeToast } from '../redux/uiSlice';

export const ToastContainer = () => {
  const dispatch = useAppDispatch();
  const toasts = useAppSelector((state) => state.ui.toasts);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-auto glass-card p-4 rounded-sm border border-[#D6B36A]/50 gold-border-glow shadow-2xl flex items-start justify-between space-x-3 text-xs"
          >
            <div className="flex items-start space-x-3">
              {toast.type === 'success' ? (
                <FaCheckCircle className="text-[#D6B36A] text-base shrink-0 mt-0.5" />
              ) : (
                <FaExclamationCircle className="text-amber-500 text-base shrink-0 mt-0.5" />
              )}
              <p className="text-zinc-200 font-light leading-relaxed">
                {toast.message}
              </p>
            </div>

            <button
              onClick={() => dispatch(removeToast(toast.id))}
              className="text-zinc-400 hover:text-white p-1"
            >
              <FaTimes className="text-xs" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
