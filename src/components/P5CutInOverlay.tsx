import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { P5CriticalTearStripSVG, P5ShatteredStarSVG, P5StarBurstSVG } from './P5AssetsSVG';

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

/**
 * 2-Phase Persona 5 Royal Showtime / All-Out Attack Sequence:
 * Phase 1 (0 - 780ms): Critical Eye-Tear Rip + Katakana Manga SFX
 * Phase 2 (780 - 2800ms): Clean, zero-overlap "THE SHOW'S OVER" Finisher Screen
 */
export const P5CutInOverlay: React.FC<P5CutInOverlayProps> = ({ cutIn, onClose }) => {
  const [phase, setPhase] = useState<'tear' | 'finisher'>('tear');

  useEffect(() => {
    if (!cutIn.active) return;
    setPhase('tear');

    const tFinisher = window.setTimeout(() => {
      setPhase('finisher');
    }, 780);

    const tClose = window.setTimeout(() => {
      onClose();
    }, 2800);

    return () => {
      clearTimeout(tFinisher);
      clearTimeout(tClose);
    };
  }, [cutIn.active, cutIn.headline, onClose]);

  return (
    <AnimatePresence>
      {cutIn.active && (
        <motion.div
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9700,
            background: phase === 'tear' ? '#08080A' : 'var(--p5-red)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            cursor: 'pointer',
          }}
        >
          {/* PHASE 1: CRITICAL EYE-TEAR STRIPS */}
          {phase === 'tear' && (
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                style={{ position: 'absolute', top: '4%', left: '-6%', width: '114%', height: '29vh' }}
              >
                <P5CriticalTearStripSVG />
              </motion.div>

              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.24, ease: 'easeOut', delay: 0.05 }}
                style={{ position: 'absolute', top: '34%', left: '-6%', width: '114%', height: '32vh', zIndex: 2 }}
              >
                <P5CriticalTearStripSVG showPortraitEyes />
              </motion.div>

              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.22, ease: 'easeOut', delay: 0.1 }}
                style={{ position: 'absolute', bottom: '4%', left: '-6%', width: '114%', height: '29vh' }}
              >
                <P5CriticalTearStripSVG />
              </motion.div>
            </div>
          )}

          {/* PHASE 2: ZERO-OVERLAP FINISHER SCREEN */}
          {phase === 'finisher' && (
            <>
              {/* Lower Black Comic Slash Field */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: '#08080A',
                  clipPath: 'polygon(0 72%, 100% 54%, 100% 100%, 0 100%)',
                }}
              />
              <div className="p5-halftone-dark" style={{ position: 'absolute', inset: 0, opacity: 0.42 }} />

              {/* Grey Shattered Halftone Star clearly visible in Upper/Left Backdrop */}
              <motion.div
                initial={{ scale: 0.4, rotate: -22 }}
                animate={{ scale: 1, rotate: -8 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                style={{
                  position: 'absolute',
                  left: 'clamp(4%, 14vw, 22%)',
                  top: 'clamp(4%, 12vh, 18%)',
                  zIndex: 1,
                  pointerEvents: 'none',
                  opacity: 0.95,
                }}
              >
                <P5ShatteredStarSVG size={360} />
              </motion.div>

              {/* Vertical Left Stamp — Uses writingMode (NEVER overwritten by Motion transform!) */}
              <motion.div
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-display p5-cutin-vertical"
                style={{
                  position: 'fixed',
                  left: 'clamp(10px, 2vw, 24px)',
                  top: '50%',
                  marginTop: '-130px',
                  writingMode: 'vertical-rl',
                  textOrientation: 'mixed',
                  fontSize: 'clamp(1.35rem, 3.2vw, 2.4rem)',
                  lineHeight: 1,
                  color: '#FFFFFF',
                  letterSpacing: '0.14em',
                  textShadow: '4px 4px 0 #000',
                  background: '#08080A',
                  border: '3px solid #FFF',
                  padding: '14px 6px',
                  boxShadow: '5px 5px 0 #000',
                  zIndex: 6,
                }}
              >
                THE SHOW&apos;S OVER
              </motion.div>

              {/* Main Diagonal Black Banner with Clean Non-Overlapping Columns */}
              <motion.div
                initial={{ x: '-25%', opacity: 0 }}
                animate={{ x: '0%', opacity: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="p5-cutin-banner"
                style={{
                  position: 'relative',
                  zIndex: 4,
                  width: '100vw',
                  minHeight: 'clamp(220px, 40vh, 340px)',
                  background: '#08080A',
                  borderTop: '8px solid #FFFFFF',
                  borderBottom: '8px solid #FFFFFF',
                  boxShadow: '0 22px 70px #000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 'clamp(12px, 3vw, 36px)',
                  padding: '22px clamp(20px, 6vw, 72px) 22px clamp(58px, 10vw, 120px)',
                  transform: 'skewY(-3deg)',
                }}
              >
                {/* Text Column */}
                <div style={{ flex: 1, minWidth: 0, transform: 'skewY(3deg)', zIndex: 3 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <P5StarBurstSVG size={32} fill="var(--p5-gold)" stroke="#000" />
                    <span
                      className="font-mono-p5"
                      style={{
                        background: 'var(--p5-red)',
                        color: '#FFF',
                        padding: '4px 12px',
                        fontWeight: 800,
                        fontSize: 'clamp(0.68rem, 1.4vw, 0.82rem)',
                        border: '2px solid #FFF',
                        transform: 'skewX(-10deg)',
                      }}
                    >
                      {cutIn.tag || 'ALL-OUT ATTACK'}
                    </span>
                  </div>

                  <h2
                    className="font-display"
                    style={{
                      fontSize: 'clamp(1.75rem, 4.8vw, 3.8rem)',
                      lineHeight: 0.98,
                      color: '#FFFFFF',
                      textShadow: '5px 5px 0 var(--p5-red), 8px 8px 0 #000',
                      wordBreak: 'break-word',
                    }}
                  >
                    {cutIn.headline}
                  </h2>

                  <p
                    className="font-condensed"
                    style={{
                      fontSize: 'clamp(0.95rem, 2vw, 1.45rem)',
                      color: 'var(--p5-gold)',
                      letterSpacing: '0.08em',
                      marginTop: '10px',
                    }}
                  >
                    {cutIn.subline}
                  </p>
                </div>

                {/* Joker Cutout Portrait Column */}
                <motion.div
                  initial={{ x: 100, scale: 1.1 }}
                  animate={{ x: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  style={{
                    position: 'relative',
                    zIndex: 4,
                    width: 'clamp(115px, 24vw, 290px)',
                    height: 'clamp(165px, 34vh, 330px)',
                    overflow: 'hidden',
                    clipPath: 'polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)',
                    border: '4px solid #FFF',
                    background: '#08080A',
                    flexShrink: 0,
                    transform: 'skewY(3deg)',
                  }}
                >
                  <img
                    src="assets/images/joker-p5r.jpg"
                    alt="Joker All-Out Attack Finisher"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 15%',
                    }}
                  />
                </motion.div>
              </motion.div>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
