import React from 'react';
import { motion } from 'framer-motion';

interface RansomTextProps {
  text: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'mixed' | 'red' | 'white' | 'gold';
  className?: string;
}

const ROTATIONS = [-8, 5, -4, 7, -6, 4, -5, 8];
const Y_OFFSETS = [-3, 3, -2, 4, -4, 2, 3, -2];
const CLIP_POLYGONS = [
  'polygon(3% 0%, 100% 5%, 95% 100%, 0% 93%)',
  'polygon(0% 6%, 96% 0%, 100% 94%, 4% 100%)',
  'polygon(5% 2%, 100% 0%, 94% 98%, 0% 95%)',
];

const SIZE_STYLES: Record<'sm' | 'md' | 'lg' | 'xl', { fontSize: string; padding: string }> = {
  sm: { fontSize: '0.95rem', padding: '2px 7px' },
  md: { fontSize: '1.35rem', padding: '3px 9px' },
  lg: { fontSize: 'clamp(1.75rem, 3.4vw, 2.5rem)', padding: '4px 12px' },
  xl: { fontSize: 'clamp(2.3rem, 5vw, 3.8rem)', padding: '5px 15px' },
};

export const RansomText: React.FC<RansomTextProps> = ({
  text,
  size = 'md',
  variant = 'mixed',
  className = '',
}) => {
  const getTileStyle = (index: number): { background: string; color: string } => {
    if (variant === 'red') {
      return index % 2 === 0
        ? { background: 'var(--p5-red)', color: '#FFFFFF' }
        : { background: 'var(--p5-black)', color: '#FFFFFF' };
    }
    if (variant === 'white') {
      return index % 2 === 0
        ? { background: '#FFFFFF', color: '#08080A' }
        : { background: '#08080A', color: '#FFFFFF' };
    }
    if (variant === 'gold') {
      return index % 2 === 0
        ? { background: 'var(--p5-gold)', color: '#08080A' }
        : { background: '#08080A', color: 'var(--p5-gold)' };
    }

    const mod = index % 3;
    if (mod === 0) return { background: '#08080A', color: '#FFFFFF' };
    if (mod === 1) return { background: 'var(--p5-red)', color: '#FFFFFF' };
    return { background: '#FFFFFF', color: '#08080A' };
  };

  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '3px',
      }}
      aria-label={text}
    >
      {text.split('').map((char, idx) => {
        if (char === ' ') {
          return <span key={idx} style={{ width: size === 'xl' ? 18 : 11 }} />;
        }
        const rot = ROTATIONS[idx % ROTATIONS.length];
        const yOff = Y_OFFSETS[idx % Y_OFFSETS.length];
        const tileStyle = getTileStyle(idx);
        const dim = SIZE_STYLES[size];
        const clip = CLIP_POLYGONS[idx % CLIP_POLYGONS.length];

        return (
          <motion.span
            key={`${char}-${idx}`}
            initial={{ opacity: 0, scale: 0.3, rotate: rot * 3, y: yOff }}
            animate={{ opacity: 1, scale: 1, rotate: rot, y: yOff }}
            whileHover={{
              scale: 1.28,
              rotate: -rot * 1.4,
              y: yOff - 6,
              zIndex: 10,
              transition: { type: 'spring', stiffness: 520, damping: 14 },
            }}
            transition={{
              type: 'spring',
              stiffness: 420,
              damping: 18,
              delay: Math.min(idx * 0.022, 0.35),
            }}
            className="font-display"
            style={{
              display: 'inline-block',
              lineHeight: 1.02,
              fontSize: dim.fontSize,
              padding: dim.padding,
              clipPath: clip,
              filter: 'drop-shadow(3px 3px 0 #000) drop-shadow(-1px -1px 0 #FFF)',
              transformOrigin: 'center',
              userSelect: 'none',
              background: tileStyle.background,
              color: tileStyle.color,
            }}
          >
            {char}
          </motion.span>
        );
      })}
    </span>
  );
};
