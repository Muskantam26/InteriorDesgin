import React, { useState, useRef, useCallback } from 'react';
import { FaArrowsAltH } from 'react-icons/fa';

export const BeforeAfter = ({
  beforeImage,
  afterImage,
  beforeLabel = 'Before Transformation',
  afterLabel = 'Intrio Finished Design',
  className = '',
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = useCallback(
    (clientX) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      let percentage = (x / rect.width) * 100;
      if (percentage < 0) percentage = 0;
      if (percentage > 100) percentage = 100;
      setSliderPosition(percentage);
    },
    []
  );

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full aspect-[16/9] overflow-hidden rounded-sm select-none cursor-ew-resize border border-white/10 ${className}`}
      onMouseDown={() => setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      onMouseMove={handleMouseMove}
      onTouchStart={() => setIsDragging(true)}
      onTouchEnd={() => setIsDragging(false)}
      onTouchMove={handleTouchMove}
    >
      {/* After Image (Full width background) */}
      <img
        src={afterImage}
        alt={afterLabel}
        className="absolute inset-0 w-full h-full object-cover"
        draggable={false}
      />
      <div className="absolute top-4 right-4 bg-[#0F0F0F]/80 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-widest text-[#D6B36A] font-semibold rounded-sm border border-[#D6B36A]/30">
        {afterLabel}
      </div>

      {/* Before Image (Clipped overlay) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={beforeImage}
          alt={beforeLabel}
          className="absolute inset-0 w-full h-full object-cover max-w-none"
          style={{ width: containerRef.current ? containerRef.current.offsetWidth : '100%' }}
          draggable={false}
        />
        <div className="absolute top-4 left-4 bg-[#0F0F0F]/80 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-widest text-zinc-400 font-semibold rounded-sm border border-white/10">
          {beforeLabel}
        </div>
      </div>

      {/* Slider Line Divider */}
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-[#D6B36A] z-20 shadow-[0_0_12px_#D6B36A]"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#0F0F0F] border-2 border-[#D6B36A] text-[#D6B36A] flex items-center justify-center shadow-2xl">
          <FaArrowsAltH className="text-xs" />
        </div>
      </div>
    </div>
  );
};
