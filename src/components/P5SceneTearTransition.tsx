import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PhantomThievesLogoSVG } from './P5AssetsSVG';

interface P5SceneTearTransitionProps {
  active: boolean;
  sceneLabel: string;
}

/**
 * Clean, Snappy Diagonal Black & Crimson Split Wipe for Page Transitions
 * Featuring the user's authentic P5R Lightning Crack & "TAKE YOUR TIME" loading stamp.
 * (The single Showtime tear strip is reserved exclusively for Showtime / All-Out Attack!)
 */
export const P5SceneTearTransition: React.FC<P5SceneTearTransitionProps> = ({
  active,
  sceneLabel,
}) => {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.16 } }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9600,
            pointerEvents: 'none',
            overflow: 'hidden',
          }}
          aria-hidden="true"
        >
          <motion.div
            initial={{ x: '-115%', y: '-22%' }}
            animate={{ x: ['-115%', '0%', '115%'], y: ['-22%', '0%', '-12%'] }}
            transition={{ duration: 0.54, times: [0, 0.45, 1], ease: [0.76, 0, 0.24, 1] }}
            style={{
              position: 'absolute',
              inset: '-10%',
              background: '#08080A',
              clipPath:
                'polygon(0 0, 100% 0, 92% 46%, 76% 38%, 62% 54%, 44% 40%, 26% 58%, 12% 44%, 0 56%)',
              borderBottom: '8px solid #FFFFFF',
            }}
          >
            <div className="p5-halftone-crimson" style={{ position: 'absolute', inset: 0, opacity: 0.45 }} />
          </motion.div>

          <motion.div
            initial={{ x: '115%', y: '22%' }}
            animate={{ x: ['115%', '0%', '-115%'], y: ['22%', '0%', '12%'] }}
            transition={{ duration: 0.54, times: [0, 0.45, 1], ease: [0.76, 0, 0.24, 1] }}
            style={{
              position: 'absolute',
              inset: '-10%',
              background: 'var(--p5-red)',
              clipPath:
                'polygon(0 54%, 14% 42%, 28% 56%, 46% 38%, 64% 52%, 78% 36%, 94% 44%, 100% 38%, 100% 100%, 0 100%)',
            }}
          >
            <div className="p5-halftone-dark" style={{ position: 'absolute', inset: 0, opacity: 0.35 }} />
          </motion.div>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0, 1.12, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 0.42, times: [0, 0.45, 1] }}
            style={{
              position: 'absolute',
              left: '-15%',
              right: '-15%',
              top: '44%',
              height: '40px',
              background: '#FFFFFF',
              transform: 'rotate(-7deg)',
              boxShadow: '0 0 36px #FFFFFF',
            }}
          />

          <motion.div
            initial={{ scale: 0.45, opacity: 0, rotate: -15 }}
            animate={{ scale: [0.45, 1.15, 0.85], opacity: [0, 1, 0], rotate: [-15, 0, 10] }}
            transition={{ duration: 0.5, times: [0, 0.45, 1] }}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
            }}
          >
            <div style={{ position: 'relative' }}>
              <PhantomThievesLogoSVG size={115} />
              <img
                src="assets/p5r/joker-mask-icon.png"
                alt=""
                style={{
                  position: 'absolute',
                  top: -16,
                  right: -28,
                  height: '32px',
                  width: 'auto',
                  filter: 'drop-shadow(3px 3px 0 var(--p5-red)) drop-shadow(4px 4px 0 #000)',
                }}
              />
            </div>

            <div
              className="font-display"
              style={{
                background: '#000',
                color: '#FFF',
                border: '4px solid #FFF',
                padding: '6px 26px',
                fontSize: '1.9rem',
                letterSpacing: '0.1em',
                transform: 'skewX(-12deg)',
                boxShadow: '8px 8px 0 var(--p5-red)',
              }}
            >
              {sceneLabel}
            </div>

            <img
              src="assets/p5r/take-your-time.png"
              alt="Take Your Time"
              style={{
                height: '30px',
                width: 'auto',
                filter: 'drop-shadow(3px 3px 0 #000)',
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
