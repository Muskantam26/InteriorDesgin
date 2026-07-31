import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAppSelector } from '../hooks/useRedux';

export const Cursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isMobile, setIsMobile] = useState(false);
  const { cursorVariant, cursorText } = useAppSelector((state) => state.ui);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const onMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  if (isMobile) return null;

  const variants = {
    default: {
      x: position.x - 12,
      y: position.y - 12,
      height: 24,
      width: 24,
      backgroundColor: 'rgba(214, 179, 106, 0.25)',
      borderColor: '#D6B36A',
      borderWidth: '1px',
    },
    hover: {
      x: position.x - 24,
      y: position.y - 24,
      height: 48,
      width: 48,
      backgroundColor: 'rgba(214, 179, 106, 0.15)',
      borderColor: '#EAD7B1',
      borderWidth: '2px',
    },
    text: {
      x: position.x - 35,
      y: position.y - 35,
      height: 70,
      width: 70,
      backgroundColor: '#D6B36A',
      borderColor: '#D6B36A',
      borderWidth: '0px',
    },
  };

  return (
    <>
      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-[#D6B36A] rounded-full pointer-events-none z-50 mix-blend-difference"
        animate={{
          x: position.x - 4,
          y: position.y - 4,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 400, mass: 0.1 }}
      />
      {/* Outer Follower Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-50 flex items-center justify-center text-[10px] uppercase font-semibold text-black tracking-wider transition-colors"
        animate={variants[cursorVariant] || variants.default}
        transition={{ type: 'spring', damping: 25, stiffness: 250, mass: 0.2 }}
      >
        {cursorVariant === 'text' && cursorText}
      </motion.div>
    </>
  );
};
