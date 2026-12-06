import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PhantomThievesLogoSVG } from './P5AssetsSVG';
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
        background: 'rgba(6, 6, 8, 0.82)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
    >
      {/* Authentic Shibuya + Starburst Wallpaper */}
      <img
        src="assets/p5r/p5-shibuya-wallpaper.jpg"
        alt=""
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.28,
          pointerEvents: 'none',
        }}
      />

      {/* Diagonal Crimson Wedge Slice */}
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

      {/* User's Authentic P5R Jagged Red Lightning Crack */}
      <motion.img
        src="assets/p5r/p5-lightning-crack.png"
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 0.85, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{
          position: 'fixed',
          right: '3%',
          top: '-2%',
          height: '104vh',
          width: 'auto',
          pointerEvents: 'none',
        }}
      />

      {/* User's Authentic P5R Comic Burst Frame (Top Right — Centered cleanly inside black cavity!) */}
      <div
        className="p5-hide-sm"
        style={{
          position: 'fixed',
          top: '3.5%',
          right: '3%',
          width: 'clamp(245px, 24vw, 330px)',
          pointerEvents: 'none',
          transform: 'rotate(-2deg)',
        }}
      >
        <img
          src="assets/p5r/p5-comic-frame.png"
          alt="Let Us Start The Game"
          style={{ width: '100%', height: 'auto', display: 'block', filter: 'drop-shadow(6px 6px 0 #000)' }}
        />
        <span
          className="font-display"
          style={{
            position: 'absolute',
            left: '48%',
            top: '57%',
            width: '66%',
            textAlign: 'center',
            color: '#FFFFFF',
            fontSize: 'clamp(0.92rem, 1.1vw, 1.18rem)',
            lineHeight: 1.04,
            letterSpacing: '0.06em',
            textShadow: '2px 2px 0 var(--p5-red), -1px -1px 0 #000',
            transform: 'translate(-50%, -50%) rotate(-8deg)',
          }}
        >
          LET US START THE GAME
        </span>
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' }}>
            <img
              src="assets/p5r/joker-mask-icon.png"
              alt=""
              style={{
                height: '36px',
                width: 'auto',
                filter: 'drop-shadow(2px 2px 0 var(--p5-red)) drop-shadow(3px 3px 0 #000)',
              }}
            />
            <span
              className="font-mono-p5"
              style={{
                background: 'var(--p5-red)',
                color: '#FFFFFF',
                border: '2px solid #FFFFFF',
                padding: '5px 14px',
                fontSize: '0.76rem',
                fontWeight: 800,
                transform: 'skewX(-10deg)',
              }}
            >
              PERSONA 5 ROYAL EDITION
            </span>
            <img
              src="assets/p5r/bonus.png"
              alt="Bonus"
              style={{ height: '32px', width: 'auto', marginLeft: 'auto', filter: 'drop-shadow(2px 2px 0 #000)' }}
            />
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
              marginBottom: '20px',
              borderLeft: '4px solid var(--p5-red)',
              paddingLeft: '12px',
            }}
          >
            HMJ MI Politeknik Negeri Sriwijaya developer building Node.js &amp; Python web platforms and 3D event visuals in Blender &amp; After Effects.
          </p>

          {/* Real P5R PUSH [O] BUTTON Prompt */}
          <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img
              src="assets/p5r/push-button.png"
              alt="Push O Button"
              style={{ height: '24px', width: 'auto', opacity: 0.96, filter: 'drop-shadow(2px 2px 0 #000)' }}
            />
          </div>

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
              <img
                src="assets/p5r/action.png"
                alt="Action"
                style={{ height: '30px', width: 'auto', filter: 'drop-shadow(2px 2px 0 #000)' }}
              />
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
              <img
                src="assets/p5r/all-out-jp.png"
                alt="総攻撃"
                style={{ height: '28px', width: 'auto', filter: 'drop-shadow(2px 2px 0 #000)' }}
              />
            </motion.button>
          </div>
        </motion.div>

        {/* RIGHT: Giant Phantom Thieves Emblem + Real "YOU'LL NEVER SEE IT COMING!" + "TAKE YOUR TIME" */}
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
            gap: '14px',
          }}
        >
          <motion.div
            animate={{ rotate: [-3, 3, -3], y: [-8, 8, -8] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
            style={{ position: 'relative' }}
          >
            <PhantomThievesLogoSVG size={210} />
            <motion.img
              src="assets/p5r/p5-never-see-it-coming.png"
              alt="You'll Never See It Coming!"
              animate={{ rotate: [-6, -2, -6], scale: [1, 1.04, 1] }}
              transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                bottom: -14,
                right: -28,
                height: '86px',
                width: 'auto',
                filter: 'drop-shadow(5px 5px 0 #000)',
              }}
            />
          </motion.div>

          <div
            className="font-display"
            style={{
              marginTop: '10px',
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

          <img
            src="assets/p5r/take-your-time.png"
            alt="Take Your Time"
            style={{
              height: '36px',
              width: 'auto',
              filter: 'drop-shadow(3px 3px 0 #000)',
            }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};
