import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PhantomThievesLogoSVG, P5StarBurstSVG } from './P5AssetsSVG';
import { RansomText } from './RansomText';
import { p5Audio } from '../utils/p5Audio';

interface P5TitleScreenProps {
  onStartGame: (triggerCutIn: boolean) => void;
}

export const P5TitleScreen: React.FC<P5TitleScreenProps> = ({ onStartGame }) => {
  const [hoveredBtn, setHoveredBtn] = useState<'new' | 'showtime' | null>(null);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        clipPath: 'polygon(50% 0, 50% 0, 50% 100%, 50% 100%)',
        opacity: 0,
        transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1] },
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9000,
        background: 'rgba(6, 6, 8, 0.72)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
    >
      {/* Image 1: Giant Diagonal Crimson Wedge Slice across Screen */}
      <motion.div
        initial={{ x: '-40%', opacity: 0 }}
        animate={{ x: '0%', opacity: 0.92 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          inset: '-10%',
          background: 'linear-gradient(110deg, transparent 15%, rgba(230,0,18,0.88) 42%, transparent 74%)',
          clipPath: 'polygon(0 78%, 100% 18%, 100% 42%, 0 92%)',
          pointerEvents: 'none',
        }}
      />

      {/* Diagonal Comic Speech Strips like Image 3 */}
      <div
        className="font-display p5-hide-sm"
        style={{
          position: 'fixed',
          top: '8%',
          right: '4%',
          background: '#08080A',
          color: '#FFFFFF',
          border: '3px solid #FFF',
          padding: '4px 16px',
          fontSize: '1.1rem',
          transform: 'rotate(-8deg)',
          boxShadow: '6px 6px 0 var(--p5-red)',
          pointerEvents: 'none',
        }}
      >
        LET US START THE GAME
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 5,
          maxWidth: '1040px',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
          gap: '32px',
          alignItems: 'center',
          margin: 'auto 0',
        }}
      >
        {/* LEFT: Solid Comic Card + Two-Line Split ALDINO / ZAHRI */}
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          className="p5-solid-card"
          style={{ padding: 'clamp(20px, 4vw, 32px)' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <P5StarBurstSVG size={32} fill="var(--p5-gold)" stroke="#000" />
            <span
              className="font-mono-p5"
              style={{
                background: 'var(--p5-red)',
                color: '#FFFFFF',
                border: '2px solid #FFFFFF',
                padding: '4px 12px',
                fontSize: '0.75rem',
                fontWeight: 800,
                transform: 'skewX(-10deg)',
              }}
            >
              PERSONA 5 ROYAL EDITION
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '8px', marginBottom: '18px' }}>
            <RansomText text="ALDINO" size="xl" variant="mixed" />
            <RansomText text="ZAHRI" size="xl" variant="mixed" />
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(1.45rem, 3vw, 2.15rem)',
              lineHeight: 1.08,
              color: '#FFFFFF',
              textShadow: '4px 4px 0 var(--p5-red), 7px 7px 0 #000',
              transform: 'skewX(-6deg)',
              marginBottom: '14px',
            }}
          >
            BACKEND ENGINEER <span style={{ color: 'var(--p5-gold)' }}>&amp; VFX EDITOR</span>
          </h1>

          <p
            style={{
              color: '#E5E7EB',
              fontSize: '0.96rem',
              lineHeight: 1.6,
              marginBottom: '24px',
              borderLeft: '4px solid var(--p5-red)',
              paddingLeft: '12px',
            }}
          >
            HMJ MI Politeknik Negeri Sriwijaya developer building Node.js &amp; Python web platforms and 3D event visuals in Blender &amp; After Effects.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <motion.button
              onMouseEnter={() => {
                setHoveredBtn('new');
                p5Audio.playHoverTick(700);
              }}
              onMouseLeave={() => setHoveredBtn(null)}
              onClick={() => {
                p5Audio.playAllOutCutIn();
                onStartGame(false);
              }}
              animate={hoveredBtn === 'new' ? { x: 8 } : { x: 0 }}
              className="p5-cmd-btn"
              style={{ justifyContent: 'space-between', padding: '14px 22px', fontSize: '1.15rem' }}
            >
              <span>▶ NEW GAME</span>
              <span>★</span>
            </motion.button>

            <motion.button
              onMouseEnter={() => {
                setHoveredBtn('showtime');
                p5Audio.playHoverTick(780);
              }}
              onMouseLeave={() => setHoveredBtn(null)}
              onClick={() => {
                p5Audio.playAllOutCutIn();
                onStartGame(true);
              }}
              animate={hoveredBtn === 'showtime' ? { x: 8 } : { x: 0 }}
              className="p5-cmd-btn p5-cmd-btn-black"
              style={{ justifyContent: 'space-between', padding: '12px 22px', fontSize: '1.02rem' }}
            >
              <span>★ SHOWTIME ENTRY</span>
              <span>♦</span>
            </motion.button>
          </div>
        </motion.div>

        {/* RIGHT: Giant Phantom Thieves Emblem */}
        <motion.div
          initial={{ scale: 0.78, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 180, damping: 20, delay: 0.1 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          <motion.div
            animate={{ rotate: [-3, 3, -3], y: [-8, 8, -8] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
            style={{ position: 'relative' }}
          >
            <PhantomThievesLogoSVG size={220} />
          </motion.div>

          <div
            className="font-display"
            style={{
              marginTop: '18px',
              background: '#08080A',
              color: '#FFF',
              border: '3px solid #FFF',
              padding: '6px 22px',
              fontSize: '1.1rem',
              transform: 'skewX(-12deg)',
              boxShadow: '6px 6px 0 var(--p5-red)',
            }}
          >
            TAKE YOUR HEART
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
