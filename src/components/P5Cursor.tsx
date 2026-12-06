import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const P5Cursor: React.FC = () => {
  const [isPointerFine, setIsPointerFine] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 520, damping: 28, mass: 0.45 });
  const springY = useSpring(cursorY, { stiffness: 520, damping: 28, mass: 0.45 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const updateMode = () => {
      setIsPointerFine(mq.matches);
      if (mq.matches) {
        document.body.classList.add('p5-custom-cursor-active');
      } else {
        document.body.classList.remove('p5-custom-cursor-active');
      }
    };
    updateMode();
    mq.addEventListener('change', updateMode);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, textarea, [data-p5-interactive="true"]'
      );
      setIsHovering(Boolean(interactive));
    };

    window.addEventListener('mousemove', onMove, { passive: true });

    return () => {
      mq.removeEventListener('change', updateMode);
      document.body.classList.remove('p5-custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
    };
  }, [cursorX, cursorY]);

  if (!isPointerFine) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 9999,
      }}
      aria-hidden="true"
    >
      {/* Trailing Spring P5 Star Reticle */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovering ? 1.45 : 1,
          rotate: isHovering ? 72 : 12,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      >
        <svg width="36" height="36" viewBox="0 0 100 100">
          <polygon
            points="50,4 63,34 96,36 70,58 79,92 50,73 21,92 30,58 4,36 37,34"
            fill={isHovering ? 'var(--p5-red)' : 'rgba(230,0,18,0.22)'}
            stroke={isHovering ? 'var(--p5-gold)' : 'var(--p5-white)'}
            strokeWidth="6"
          />
        </svg>
      </motion.div>

      {/* Instant Center Dagger Point */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          width: 9,
          height: 9,
          background: isHovering ? 'var(--p5-gold)' : 'var(--p5-white)',
          border: '2px solid var(--p5-ink)',
          rotate: 45,
        }}
      />
    </div>
  );
};
