import React from 'react';
import { motion } from 'framer-motion';

interface RansomTextProps {
  text: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'mixed' | 'red' | 'white' | 'gold';
  className?: string;
}

const ROTATIONS = [-4, 3, -3, 4, -3, 3, -4, 3];
const Y_OFFSETS = [-1, 1, -1, 2, -2, 1, 1, -1];
const CLIP_POLYGONS = [
  'polygon(3% 0%, 100% 4%, 96% 100%, 0% 95%)',
  'polygon(0% 4%, 97% 0%, 100% 96%, 3% 100%)',
  'polygon(4% 1%, 100% 0%, 95% 98%, 0% 96%)',
];

const SIZE_STYLES: Record<'sm' | 'md' | 'lg' | 'xl', { fontSize: string; padding: string }> = {
  sm: { fontSize: 'clamp(0.88rem, 1.5vw, 1.05rem)', padding: '2px 7px' },
  md: { fontSize: 'clamp(1.05rem, 2vw, 1.4rem)', padding: '3px 9px' },
  lg: { fontSize: 'clamp(1.35rem, 2.8vw, 2.3rem)', padding: '4px 11px' },
  xl: { fontSize: 'clamp(1.65rem, 3.8vw, 3.25rem)', padding: '5px 14px' },
};

export const RansomText: React.FC<RansomTextProps> = ({
  text,
  size = 'md',
  variant = 'mixed',
  className = '',
}) => {
  const words = text.split(' ');
  const dim = SIZE_STYLES[size];

  const getTileStyle = (index: number): { background: string; color: string } => {
    if (variant === 'red') {
      return index % 2 === 0
        ? { background: 'var(--p5-red)', color: '#FFFFFF' }
        : { background: '#08080A', color: '#FFFFFF' };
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

  let globalCharIndex = 0;

  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        columnGap: size === 'xl' ? '12px' : '8px',
        rowGap: '6px',
      }}
      aria-label={text}
    >
      {words.map((word, wIdx) => (
        <span
          key={`${word}-${wIdx}`}
          style={{
            display: 'inline-flex',
            flexWrap: 'nowrap',
            alignItems: 'center',
            gap: '3px',
          }}
        >
          {word.split('').map((char, cIdx) => {
            const idx = globalCharIndex++;
            const rot = ROTATIONS[idx % ROTATIONS.length];
            const yOff = Y_OFFSETS[idx % Y_OFFSETS.length];
            const tileStyle = getTileStyle(idx);
            const clip = CLIP_POLYGONS[idx % CLIP_POLYGONS.length];

            return (
              <motion.span
                key={`${char}-${cIdx}`}
                initial={{ opacity: 0, scale: 0.45, rotate: rot * 2, y: yOff }}
                animate={{ opacity: 1, scale: 1, rotate: rot, y: yOff }}
                whileHover={{
                  scale: 1.2,
                  rotate: -rot * 1.4,
                  y: yOff - 4,
                  zIndex: 10,
                  transition: { type: 'spring', stiffness: 500, damping: 14 },
                }}
                transition={{
                  type: 'spring',
                  stiffness: 420,
                  damping: 20,
                  delay: Math.min(idx * 0.02, 0.3),
                }}
                className="font-display"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  lineHeight: 1,
                  fontSize: dim.fontSize,
                  padding: dim.padding,
                  minWidth: '1.1em',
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
      ))}
    </span>
  );
};
