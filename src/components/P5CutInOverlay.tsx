import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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

// Single source of truth for jagged tear geometry (normalized 0..1)
// Top jagged teeth (left -> right) followed by bottom jagged teeth (right -> left)
const TEAR_TOP_PTS: [number, number][] = [
  [-0.02, 0.22],
  [0.06, 0.14],
  [0.14, 0.20],
  [0.23, 0.10],
  [0.32, 0.17],
  [0.42, 0.08],
  [0.52, 0.14],
  [0.62, 0.06],
  [0.72, 0.13],
  [0.83, 0.07],
  [0.92, 0.14],
  [1.02, 0.09],
];

const TEAR_BOTTOM_PTS: [number, number][] = [
  [1.02, 0.86],
  [0.91, 0.91],
  [0.80, 0.82],
  [0.69, 0.90],
  [0.58, 0.81],
  [0.47, 0.92],
  [0.37, 0.83],
  [0.26, 0.93],
  [0.16, 0.84],
  [0.06, 0.92],
  [-0.02, 0.85],
];

const toSvgPath = (
  topOffset: number,
  bottomOffset: number,
  w = 1000,
  h = 300
): string => {
  const topStr = TEAR_TOP_PTS.map(
    ([x, y], i) => `${i === 0 ? 'M' : 'L'}${(x * w).toFixed(1)},${((y + topOffset) * h).toFixed(1)}`
  ).join(' ');
  const botStr = TEAR_BOTTOM_PTS.map(
    ([x, y]) => `L${(x * w).toFixed(1)},${((y + bottomOffset) * h).toFixed(1)}`
  ).join(' ');
  return `${topStr} ${botStr} Z`;
};

const toNormalizedClipPath = (): string => {
  const all = [...TEAR_TOP_PTS, ...TEAR_BOTTOM_PTS];
  return all
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(3)},${y.toFixed(3)}`)
    .join(' ') + ' Z';
};

const BLACK_CONTOUR_PATH = toSvgPath(-0.07, 0.07);
const WHITE_RIM_PATH = toSvgPath(-0.036, 0.036);
const INNER_CLIP_PATH = toNormalizedClipPath();

/**
 * 2-Phase Persona 5 Royal Showtime / All-Out Attack Sequence:
 * Phase 1 (0 - 1180ms): Full-screen edge-to-edge diagonal P5R Critical Tear featuring Aldino's P5R anime eyes
 * Phase 2 (1180 - 3600ms): Game-accurate "THE SHOW'S OVER!" Finisher Screen with Aldino Phantom Thief art
 */
export const P5CutInOverlay: React.FC<P5CutInOverlayProps> = ({ cutIn, onClose }) => {
  const [phase, setPhase] = useState<'tear' | 'finisher'>('tear');

  useEffect(() => {
    if (!cutIn.active) return;
    setPhase('tear');

    const tFinisher = window.setTimeout(() => {
      setPhase('finisher');
    }, 1180);

    const tClose = window.setTimeout(() => {
      onClose();
    }, 3600);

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
          {/* PHASE 1: FULL-SCREEN EDGE-TO-EDGE P5R ANIME EYE CUT-IN TEAR */}
          {phase === 'tear' && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                overflow: 'hidden',
                background: '#060609',
              }}
            >
              {/* Full-Screen Radial Crimson Starburst Glow */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'radial-gradient(ellipse at center, rgba(230, 0, 18, 0.72) 0%, rgba(120, 0, 10, 0.45) 48%, rgba(6, 6, 9, 0.96) 92%)',
                  pointerEvents: 'none',
                }}
              />

              {/* Full-Screen Top & Bottom Monochrome Phantom Shard Strips (authentic P5R full-bleed comic backdrop) */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 0.34, x: 0 }}
                transition={{ duration: 0.25 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  clipPath: 'polygon(0 0, 48% 0, 32% 38%, 0 46%)',
                  overflow: 'hidden',
                  pointerEvents: 'none',
                }}
              >
                <img
                  src="assets/p5r/p5-shibuya-wallpaper.jpg"
                  alt=""
                  style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.4) grayscale(1)' }}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 0.36, x: 0 }}
                transition={{ duration: 0.25 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  clipPath: 'polygon(64% 62%, 100% 48%, 100% 100%, 42% 100%)',
                  overflow: 'hidden',
                  pointerEvents: 'none',
                }}
              >
                <img
                  src="assets/p5r/p5-shibuya-wallpaper.jpg"
                  alt=""
                  style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.4) grayscale(1)' }}
                />
              </motion.div>

              {/* Halftone Texture Over Full Screen */}
              <div className="p5-halftone-crimson" style={{ position: 'absolute', inset: 0, opacity: 0.42, pointerEvents: 'none' }} />

              {/* High-Energy Initial Impact Flash */}
              <motion.div
                initial={{ opacity: 0.9 }}
                animate={{ opacity: [0.9, 0.14, 0] }}
                transition={{ duration: 0.34 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: '#FFFFFF',
                  pointerEvents: 'none',
                  zIndex: 8,
                }}
              />

              {/* Diagonal Electric P5R Lightning Cracks */}
              <motion.img
                src="assets/p5r/p5-lightning-crack.png"
                alt=""
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 0.92, scale: 1.05 }}
                transition={{ duration: 0.22 }}
                style={{
                  position: 'absolute',
                  left: '6%',
                  top: '-6%',
                  height: '112vh',
                  width: 'auto',
                  objectFit: 'contain',
                  pointerEvents: 'none',
                  zIndex: 2,
                }}
              />
              <motion.img
                src="assets/p5r/p5-lightning-crack.png"
                alt=""
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 0.92, scale: 1.05 }}
                transition={{ duration: 0.22 }}
                style={{
                  position: 'absolute',
                  right: '5%',
                  bottom: '-6%',
                  height: '112vh',
                  width: 'auto',
                  objectFit: 'contain',
                  transform: 'scaleX(-1) rotate(8deg)',
                  pointerEvents: 'none',
                  zIndex: 2,
                }}
              />

              {/* Hidden SVG ClipPath definition (normalized objectBoundingBox = 0 stretch distortion!) */}
              <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
                <defs>
                  <clipPath id="p5-fullscreen-tear-clip" clipPathUnits="objectBoundingBox">
                    <path d={INNER_CLIP_PATH} />
                  </clipPath>
                </defs>
              </svg>

              {/* THE FULL-SCREEN EDGE-TO-EDGE ROBEKAN TEAR STRIP WITH ALDINO ANIME EYES */}
              <motion.div
                initial={{ scaleX: 0.25, scaleY: 0.35, opacity: 0 }}
                animate={{ scaleX: 1, scaleY: [0.35, 1.06, 1], opacity: 1 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: 'fixed',
                  left: '-12vw',
                  right: '-12vw',
                  top: '50%',
                  height: 'clamp(310px, 60vh, 590px)',
                  transform: 'translateY(-50%) rotate(-7deg)',
                  zIndex: 4,
                  pointerEvents: 'none',
                }}
              >
                {/* Thick Black Ink Contour & Crisp White Torn Paper Teeth */}
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 1000 300"
                  preserveAspectRatio="none"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    overflow: 'visible',
                    filter: 'drop-shadow(0 0 38px rgba(230, 0, 18, 0.85)) drop-shadow(0 14px 26px rgba(0, 0, 0, 0.92))',
                  }}
                >
                  <path d={BLACK_CONTOUR_PATH} fill="#000000" />
                  <path d={WHITE_RIM_PATH} fill="#FFFFFF" />
                </svg>

                {/* Aldino's Persona 5 Royal Anime Eyes Clipped Cleanly Inside the Tear */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    clipPath: 'url(#p5-fullscreen-tear-clip)',
                    WebkitClipPath: 'url(#p5-fullscreen-tear-clip)',
                    background: '#120206',
                    overflow: 'hidden',
                  }}
                >
                  <motion.img
                    src="assets/images/aldino-cutin-eyes.jpg"
                    alt="Aldino Persona 5 Royal Cut-In"
                    initial={{ scale: 1.18, x: '-3%' }}
                    animate={{ scale: 1.04, x: '0%' }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 42%',
                      filter: 'contrast(1.12) saturate(1.15)',
                    }}
                  />

                  {/* Crimson Energy Overlay + Side Fade-Ins for Ultrawide Coherence */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(90deg, rgba(230,0,18,0.52) 0%, rgba(230,0,18,0.12) 22%, rgba(230,0,18,0.06) 78%, rgba(230,0,18,0.55) 100%)',
                      mixBlendMode: 'screen',
                      pointerEvents: 'none',
                    }}
                  />
                </div>

                {/* Flying Torn Paper Scraps & Manga Katakana SFX ("ブチッ!!") on Top of Tear */}
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 1000 300"
                  preserveAspectRatio="none"
                  style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none', zIndex: 6 }}
                >
                  <path d="M180,26 L232,12 L214,32 L170,38 Z" fill="#FFFFFF" stroke="#000" strokeWidth="3.5" />
                  <path d="M415,8 L475,-2 L456,18 L404,24 Z" fill="#FFFFFF" stroke="#000" strokeWidth="3.5" />
                  <path d="M685,12 L738,-4 L718,22 L674,25 Z" fill="#FFFFFF" stroke="#000" strokeWidth="3.5" />
                  <path d="M310,282 L365,274 L348,294 L296,296 Z" fill="#FFFFFF" stroke="#000" strokeWidth="3.5" />
                  <path d="M585,278 L640,266 L622,288 L570,292 Z" fill="#FFFFFF" stroke="#000" strokeWidth="3.5" />
                </svg>

                {/* Crisp Katakana "ブチッ!!" + Critical Starburst Right Accent (Unstretched!) */}
                <motion.div
                  initial={{ scale: 0.4, x: 40, opacity: 0 }}
                  animate={{ scale: 1, x: 0, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 18, delay: 0.06 }}
                  className="font-display"
                  style={{
                    position: 'absolute',
                    right: 'clamp(14%, 18vw, 22%)',
                    top: '-6%',
                    zIndex: 7,
                    color: '#FFFFFF',
                    fontSize: 'clamp(2.4rem, 6.2vw, 5.2rem)',
                    lineHeight: 0.9,
                    letterSpacing: '-0.04em',
                    WebkitTextStroke: '3.5px #000000',
                    textShadow: '6px 6px 0 var(--p5-red), 9px 9px 0 #000000',
                    transform: 'rotate(6deg)',
                    userSelect: 'none',
                  }}
                >
                  ブチッ!!
                </motion.div>

                {/* Crisp Cut-In Dialogue Bar Hugged to Bottom Rim of the Tear */}
                <motion.div
                  initial={{ x: -60, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.25 }}
                  style={{
                    position: 'absolute',
                    left: 'clamp(14%, 17vw, 22%)',
                    bottom: '-18px',
                    zIndex: 7,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    background: '#08080A',
                    border: '3.5px solid #FFFFFF',
                    boxShadow: '6px 6px 0 var(--p5-red), 9px 9px 0 #000',
                    padding: '6px 18px',
                    transform: 'skewX(-12deg)',
                  }}
                >
                  <img
                    src="assets/p5r/all-out-jp.png"
                    alt="総攻撃"
                    style={{ height: 'clamp(22px, 3vw, 32px)', width: 'auto' }}
                  />
                  <span
                    className="font-display"
                    style={{
                      color: 'var(--p5-gold)',
                      fontSize: 'clamp(1rem, 2.2vw, 1.55rem)',
                      letterSpacing: '0.08em',
                    }}
                  >
                    LOOKING COOL, ALDINO!
                  </span>
                </motion.div>
              </motion.div>
            </div>
          )}

          {/* PHASE 2: FINISHER SCREEN USING ALDINO'S OWN P5R ANIME PHANTOM THIEF ART */}
          {phase === 'finisher' && (
            <>
              {/* Authentic Shibuya + Starburst Backdrop */}
              <img
                src="assets/p5r/p5-shibuya-wallpaper.jpg"
                alt=""
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: 0.24,
                  mixBlendMode: 'multiply',
                  pointerEvents: 'none',
                }}
              />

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

              {/* Authentic Vertical Jagged Red Lightning Crack */}
              <motion.img
                src="assets/p5r/p5-lightning-crack.png"
                alt=""
                aria-hidden="true"
                initial={{ opacity: 0, y: -60, scale: 0.85 }}
                animate={{ opacity: 0.95, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                style={{
                  position: 'absolute',
                  left: 'clamp(4%, 14vw, 22%)',
                  top: '-4%',
                  height: '108vh',
                  width: 'auto',
                  zIndex: 1,
                  pointerEvents: 'none',
                  filter: 'drop-shadow(6px 6px 0 #000)',
                }}
              />

              {/* Authentic "YOU'LL NEVER SEE IT COMING!" Sticker */}
              <motion.img
                src="assets/p5r/p5-never-see-it-coming.png"
                alt="You'll Never See It Coming"
                initial={{ scale: 0.4, rotate: -18, opacity: 0 }}
                animate={{ scale: 1, rotate: -6, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.08 }}
                className="p5-hide-sm"
                style={{
                  position: 'fixed',
                  top: '4%',
                  right: 'clamp(16px, 4vw, 56px)',
                  height: 'clamp(82px, 14vh, 132px)',
                  width: 'auto',
                  zIndex: 6,
                  pointerEvents: 'none',
                  filter: 'drop-shadow(6px 6px 0 #000)',
                }}
              />

              {/* Vertical Left Stamp */}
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

              {/* Main Diagonal Black Banner */}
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
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10, flexWrap: 'wrap' }}>
                    <img
                      src="assets/p5r/all-out-jp.png"
                      alt="総攻撃"
                      style={{
                        height: 'clamp(28px, 4.2vw, 38px)',
                        width: 'auto',
                        filter: 'drop-shadow(3px 3px 0 #000)',
                      }}
                    />
                    <span
                      className="font-mono-p5"
                      style={{
                        background: 'var(--p5-red)',
                        color: '#FFF',
                        padding: '4px 12px',
                        fontWeight: 800,
                        fontSize: 'clamp(0.72rem, 1.4vw, 0.84rem)',
                        border: '2px solid #FFF',
                        transform: 'skewX(-10deg)',
                      }}
                    >
                      {cutIn.tag || 'ALL-OUT ATTACK'}
                    </span>
                    <img
                      src="assets/p5r/critical.png"
                      alt="Critical"
                      className="p5-hide-sm"
                      style={{
                        height: 'clamp(28px, 3.8vw, 36px)',
                        width: 'auto',
                        filter: 'drop-shadow(3px 3px 0 #000)',
                      }}
                    />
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

                {/* Aldino Phantom Thief P5R Anime Finisher Portrait Column */}
                <motion.div
                  initial={{ x: 100, scale: 1.12 }}
                  animate={{ x: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  style={{
                    position: 'relative',
                    zIndex: 4,
                    width: 'clamp(135px, 26vw, 310px)',
                    height: 'clamp(185px, 38vh, 355px)',
                    overflow: 'hidden',
                    clipPath: 'polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)',
                    border: '4px solid #FFF',
                    background: '#000000',
                    flexShrink: 0,
                    transform: 'skewY(3deg)',
                    boxShadow: '10px 10px 0 var(--p5-red)',
                  }}
                >
                  <img
                    src="assets/images/aldino-p5r-finisher.jpg"
                    alt="Aldino Persona 5 Royal All-Out Attack Finisher"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 14%',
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
