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
        transition: { duration: 0.48, ease: [0.76, 0, 0.24, 1] },
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9000,
        background: 'radial-gradient(circle at 70% 40%, rgba(230,0,18,0.25), rgba(8,8,10,0.92) 68%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
    >
      {/* Dynamic Diagonal P5 Title Stripes */}
      <div
        className="p5-red-stripes p5-stripes-anim"
        style={{
          position: 'absolute',
          left: '-15%',
          right: '-15%',
          top: '62%',
          height: '130px',
          transform: 'rotate(-7deg)',
          opacity: 0.85,
          borderTop: '6px solid #FFF',
          borderBottom: '6px solid #000',
          pointerEvents: 'none',
        }}
      />

      <div
        className="p5-anime-speedlines"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      />

      {/* Main Title Stage */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          maxWidth: '1060px',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
          gap: '28px',
          alignItems: 'center',
          margin: 'auto 0',
        }}
      >
        {/* LEFT: Giant Title Logo & Press Start Menu */}
        <motion.div
          initial={{ x: -70, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <P5StarBurstSVG size={36} fill="var(--p5-gold)" stroke="#000" />
            <span
              className="font-mono-p5"
              style={{
                background: '#000',
                color: 'var(--p5-gold)',
                border: '2px solid #FFF',
                padding: '4px 12px',
                fontSize: '0.78rem',
                fontWeight: 800,
                transform: 'skewX(-12deg)',
              }}
            >
              ROYAL EDITION // INTERACTIVE PORTFOLIO
            </span>
          </div>

          <div style={{ marginBottom: '14px' }}>
            <RansomText text="ALDINO ZAHRI" size="xl" variant="mixed" />
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(2.5rem, 5.2vw, 4.3rem)',
              lineHeight: 0.95,
              color: '#FFFFFF',
              textShadow: '6px 6px 0 var(--p5-red), 10px 10px 0 #000',
              transform: 'skewX(-7deg)',
              marginBottom: '16px',
            }}
          >
            PHANTOM ARCHITECT <span style={{ color: 'var(--p5-gold)' }}>5R</span>
          </h1>

          <p
            style={{
              color: '#E5E7EB',
              fontSize: '1.05rem',
              maxWidth: '520px',
              lineHeight: 1.6,
              marginBottom: '28px',
              background: 'rgba(8,8,10,0.85)',
              padding: '10px 14px',
              borderLeft: '5px solid var(--p5-red)',
            }}
          >
            Backend Infrastructure Engineer &amp; 4K VFX Motion Editor — enter the Metaverse palace to inspect skills, 3D reels, Oracle CLI, and send a Calling Card.
          </p>

          {/* P5 Title Screen Menu Commands */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '410px' }}>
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
              animate={hoveredBtn === 'new' ? { x: 10, scale: 1.04 } : { x: 0, scale: 1 }}
              className="p5-cmd-btn"
              style={{ justifyContent: 'space-between', padding: '16px 26px', fontSize: '1.25rem' }}
            >
              <span>▶ NEW GAME // ENTER PALACE</span>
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
              animate={hoveredBtn === 'showtime' ? { x: 10, scale: 1.04 } : { x: 0, scale: 1 }}
              className="p5-cmd-btn p5-cmd-btn-black"
              style={{ justifyContent: 'space-between', padding: '14px 26px', fontSize: '1.1rem' }}
            >
              <span>⚡ SHOWTIME ENTRY (CUT-IN)</span>
              <span>♦</span>
            </motion.button>
          </div>
        </motion.div>

        {/* RIGHT: Giant Spinning Phantom Emblem & Portrait Silhouette */}
        <motion.div
          initial={{ scale: 0.75, opacity: 0, rotate: 10 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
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
            <PhantomThievesLogoSVG size={250} />
            <motion.div
              animate={{ scale: [1, 1.16, 1], rotate: [0, 360] }}
              transition={{ repeat: Infinity, duration: 14, ease: 'linear' }}
              style={{
                position: 'absolute',
                inset: -16,
                border: '3px dashed var(--p5-gold)',
                borderRadius: '50%',
                pointerEvents: 'none',
              }}
            />
          </motion.div>

          <div
            className="font-display"
            style={{
              marginTop: '18px',
              background: '#000',
              color: '#FFF',
              border: '3px solid #FFF',
              padding: '6px 20px',
              fontSize: '1.1rem',
              transform: 'skewX(-12deg)',
              boxShadow: '6px 6px 0 var(--p5-red)',
            }}
          >
            TAKE YOUR HEART // PRESS TO INFILTRATE
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
