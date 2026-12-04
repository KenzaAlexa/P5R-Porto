import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PhantomThievesLogoSVG, P5StarBurstSVG } from './P5AssetsSVG';

interface P5SceneTearTransitionProps {
  active: boolean;
  sceneLabel: string;
}

export const P5SceneTearTransition: React.FC<P5SceneTearTransitionProps> = ({
  active,
  sceneLabel,
}) => {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.18 } }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9600,
            pointerEvents: 'none',
            overflow: 'hidden',
          }}
          aria-hidden="true"
        >
          {/* TOP-LEFT TORN PAPER / GLASS SHARD */}
          <motion.div
            initial={{ x: '-115%', y: '-25%' }}
            animate={{ x: ['-115%', '0%', '115%'], y: ['-25%', '0%', '-15%'] }}
            transition={{ duration: 0.56, times: [0, 0.45, 1], ease: [0.76, 0, 0.24, 1] }}
            style={{
              position: 'absolute',
              inset: '-10%',
              background: 'var(--p5-black)',
              clipPath:
                'polygon(0 0, 100% 0, 92% 46%, 76% 38%, 62% 54%, 44% 40%, 26% 58%, 12% 44%, 0 56%)',
              borderBottom: '8px solid var(--p5-white)',
            }}
          >
            <div className="p5-halftone-crimson" style={{ position: 'absolute', inset: 0, opacity: 0.4 }} />
          </motion.div>

          {/* BOTTOM-RIGHT TORN CRIMSON SHARD */}
          <motion.div
            initial={{ x: '115%', y: '25%' }}
            animate={{ x: ['115%', '0%', '-115%'], y: ['25%', '0%', '15%'] }}
            transition={{ duration: 0.56, times: [0, 0.45, 1], ease: [0.76, 0, 0.24, 1] }}
            style={{
              position: 'absolute',
              inset: '-10%',
              background: 'var(--p5-red)',
              clipPath:
                'polygon(0 54%, 14% 42%, 28% 56%, 46% 38%, 64% 52%, 78% 36%, 94% 44%, 100% 38%, 100% 100%, 0 100%)',
            }}
          >
            <div className="p5-halftone-dark" style={{ position: 'absolute', inset: 0, opacity: 0.3 }} />
          </motion.div>

          {/* RAZOR-SHARP WHITE DIAGONAL TEAR FLASH */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0, 1.1, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 0.44, times: [0, 0.45, 1] }}
            style={{
              position: 'absolute',
              left: '-15%',
              right: '-15%',
              top: '44%',
              height: '44px',
              background: '#FFFFFF',
              transform: 'rotate(-7deg)',
              boxShadow: '0 0 36px #FFFFFF',
            }}
          />

          {/* CENTER PHANTOM LOGO & TARGET SCENE STAMP */}
          <motion.div
            initial={{ scale: 0.4, opacity: 0, rotate: -18 }}
            animate={{ scale: [0.4, 1.15, 0.85], opacity: [0, 1, 0], rotate: [-18, 0, 12] }}
            transition={{ duration: 0.52, times: [0, 0.45, 1] }}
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
              <PhantomThievesLogoSVG size={130} />
              <div style={{ position: 'absolute', top: -18, right: -24 }}>
                <P5StarBurstSVG size={52} fill="var(--p5-gold)" stroke="#000" />
              </div>
            </div>
            <div
              className="font-display"
              style={{
                background: '#000',
                color: '#FFF',
                border: '4px solid #FFF',
                padding: '6px 26px',
                fontSize: '2rem',
                letterSpacing: '0.1em',
                transform: 'skewX(-12deg)',
                boxShadow: '8px 8px 0 var(--p5-red)',
              }}
            >
              {sceneLabel}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
