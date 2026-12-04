import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { P5StarBurstSVG } from './P5AssetsSVG';

export interface CutInData {
  active: boolean;
  headline: string;
  subline: string;
  tag?: string;
}

interface P5CutInOverlayProps {
  cutIn: CutInData;
  onClose: () => void;
}

export const P5CutInOverlay: React.FC<P5CutInOverlayProps> = ({ cutIn, onClose }) => {
  useEffect(() => {
    if (!cutIn.active) return;
    const timer = setTimeout(() => {
      onClose();
    }, 2000);
    return () => clearTimeout(timer);
  }, [cutIn.active, cutIn.headline, onClose]);

  return (
    <AnimatePresence>
      {cutIn.active && (
        <motion.div
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9700,
            background: 'var(--p5-red)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            cursor: 'pointer',
          }}
        >
          {/* Full-Screen All-Out Attack Starburst & Radial Rays */}
          <motion.div
            initial={{ scale: 0.2, rotate: -25 }}
            animate={{ scale: 1.5, rotate: 12 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              inset: '-25%',
              background:
                'repeating-conic-gradient(from 0deg, rgba(0,0,0,0.85) 0deg 10deg, transparent 10deg 22deg)',
              opacity: 0.55,
            }}
          />

          <div
            className="p5-halftone-dark"
            style={{ position: 'absolute', inset: 0, opacity: 0.45 }}
          />

          {/* Slanted Black & White Torn Cut-In Banner */}
          <motion.div
            initial={{ x: '-110%', skewY: -8 }}
            animate={{ x: '0%', skewY: -8 }}
            exit={{ x: '115%', skewY: -8 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            style={{
              position: 'relative',
              width: '115vw',
              height: 'clamp(250px, 42vh, 390px)',
              background: '#08080A',
              borderTop: '10px solid #FFFFFF',
              borderBottom: '10px solid #FFFFFF',
              boxShadow: '0 24px 80px #000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 8vw',
              overflow: 'hidden',
            }}
          >
            {/* Inner Crimson Slash Strip */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.22, delay: 0.06 }}
              style={{
                position: 'absolute',
                inset: '14% 0',
                background: 'var(--p5-red)',
                clipPath: 'polygon(0 8%, 100% 0, 96% 94%, 2% 100%)',
                transformOrigin: 'left',
              }}
            />

            {/* Left: Anime Comic-Ink Portrait Cutout */}
            <motion.div
              initial={{ x: -200, scale: 1.35 }}
              animate={{ x: 0, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              style={{
                position: 'relative',
                zIndex: 3,
                width: 'clamp(110px, 24vw, 310px)',
                height: '125%',
                background: '#FFFFFF',
                clipPath: 'polygon(14% 0%, 100% 0%, 82% 100%, 0% 100%)',
                padding: '6px',
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  clipPath: 'polygon(14% 0%, 100% 0%, 82% 100%, 0% 100%)',
                  overflow: 'hidden',
                  position: 'relative',
                  background: '#000',
                }}
              >
                <img
                  src="assets/images/avatar.jpeg"
                  alt="Aldino All-Out Attack"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 28%',
                    filter: 'url(#p5-anime-ink) contrast(1.4)',
                  }}
                />
                {/* Eye Glint Streak */}
                <motion.div
                  initial={{ left: '-70%' }}
                  animate={{ left: '150%' }}
                  transition={{ duration: 0.5, delay: 0.16 }}
                  style={{
                    position: 'absolute',
                    top: '28%',
                    width: '90px',
                    height: '16px',
                    background: 'var(--p5-gold)',
                    boxShadow: '0 0 28px var(--p5-gold)',
                    transform: 'rotate(-14deg)',
                  }}
                />
              </div>
            </motion.div>

            {/* Right: Giant Finisher Typography + Starbursts */}
            <div
              style={{
                position: 'relative',
                zIndex: 4,
                flex: 1,
                paddingLeft: 'clamp(16px, 3vw, 48px)',
                transform: 'skewY(8deg)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: 8 }}>
                <P5StarBurstSVG size={40} fill="var(--p5-gold)" stroke="#000" />
                <span
                  className="font-mono-p5"
                  style={{
                    background: '#000',
                    color: 'var(--p5-gold)',
                    padding: '4px 14px',
                    fontWeight: 800,
                    fontSize: '0.84rem',
                    letterSpacing: '0.14em',
                    border: '2px solid #FFF',
                  }}
                >
                  {cutIn.tag || 'ALL-OUT ATTACK'}
                </span>
              </div>

              <motion.h2
                initial={{ x: 140, scale: 0.75, opacity: 0 }}
                animate={{ x: 0, scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 360, damping: 18, delay: 0.08 }}
                className="font-display"
                style={{
                  fontSize: 'clamp(2.4rem, 6.4vw, 5.4rem)',
                  lineHeight: 0.92,
                  color: '#FFFFFF',
                  textShadow: '6px 6px 0 #000, -3px -3px 0 var(--p5-gold)',
                }}
              >
                {cutIn.headline}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 }}
                className="font-condensed"
                style={{
                  fontSize: 'clamp(1.1rem, 2.3vw, 1.8rem)',
                  color: 'var(--p5-gold)',
                  letterSpacing: '0.12em',
                  marginTop: '6px',
                  textShadow: '3px 3px 0 #000',
                }}
              >
                {cutIn.subline}
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
