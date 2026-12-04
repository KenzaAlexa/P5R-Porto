import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Sparkles, Zap, Menu, X, Music } from 'lucide-react';
import { SceneId } from './MetaverseScene3D';
import { p5Audio } from '../utils/p5Audio';
import { P5StarBurstSVG } from './P5AssetsSVG';

export interface SceneMeta {
  id: SceneId;
  label: string;
  shortLabel: string;
  jp: string;
  bigTitle: string;
}

export const GAME_SCENES: SceneMeta[] = [
  { id: 'status', label: 'STATUS', shortLabel: 'STATUS', jp: 'ステータス', bigTitle: 'PHANTOM STATUS' },
  { id: 'persona', label: 'PERSONA', shortLabel: 'PERSONA', jp: 'ペルソナ', bigTitle: 'PERSONA COMPENDIUM' },
  { id: 'palaces', label: 'PALACES', shortLabel: 'PALACES', jp: 'パレス', bigTitle: 'TARGET PALACES' },
  { id: 'oracle', label: 'ORACLE', shortLabel: 'ORACLE', jp: 'ナビゲータ', bigTitle: 'ORACLE TERMINAL' },
  { id: 'confidant', label: 'CONFIDANT', shortLabel: 'COOP', jp: 'コープ', bigTitle: 'CONFIDANT RANKS' },
  { id: 'calling', label: 'CALLING CARD', shortLabel: 'CARD', jp: '予告状', bigTitle: 'TAKE YOUR HEART' },
];

interface P5GameHUDProps {
  activeScene: SceneId;
  onSelectScene: (scene: SceneId) => void;
  theme: 'phantom' | 'velvet';
  onToggleTheme: () => void;
  onTriggerShowtime: () => void;
  bgmOn: boolean;
  onToggleBGM: () => void;
  onSyncBGM?: (playing: boolean) => void;
}

export const P5GameHUD: React.FC<P5GameHUDProps> = ({
  activeScene,
  onSelectScene,
  theme,
  onToggleTheme,
  onTriggerShowtime,
  bgmOn,
  onToggleBGM,
  onSyncBGM,
}) => {
  const [sfxOn, setSfxOn] = useState(p5Audio.enabled);
  const [mobileMenu, setMobileMenu] = useState(false);

  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const weekday = now.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
  const hr = now.getHours();
  const slot = hr < 12 ? 'MORNING' : hr < 17 ? 'AFTER SCHOOL' : hr < 21 ? 'EVENING' : 'LATE NIGHT';

  const currentMeta = GAME_SCENES.find((s) => s.id === activeScene) || GAME_SCENES[0];

  return (
    <>
      {/* TOP BAR HUD */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 5000,
          padding: '10px 14px',
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '10px',
        }}
      >
        {/* TOP-LEFT: Authentic P5R Calendar & Weather Polygon */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          style={{ pointerEvents: 'auto', display: 'flex', alignItems: 'flex-start', gap: '12px' }}
        >
          <div
            onClick={() => onSelectScene('status')}
            style={{
              cursor: 'pointer',
              background: '#08080A',
              padding: '6px 14px 8px 12px',
              clipPath: 'polygon(0 0, 100% 6%, 94% 96%, 4% 100%)',
              filter: 'drop-shadow(5px 5px 0 var(--p5-red)) drop-shadow(-2px -2px 0 #FFF)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <div style={{ lineHeight: 0.9 }}>
              <div className="font-display" style={{ fontSize: 'clamp(1.35rem, 3.2vw, 1.8rem)', color: '#FFFFFF' }}>
                {month}<span style={{ color: 'var(--p5-red)' }}>/</span>{day}
              </div>
              <div
                className="font-mono-p5"
                style={{ fontSize: '0.6rem', color: 'var(--p5-gold)', fontWeight: 800, marginTop: 2 }}
              >
                {weekday} • <span className="p5-hide-sm">{slot}</span>
              </div>
            </div>

            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: 'var(--p5-red)',
                border: '2px solid #FFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.9rem',
              }}
              title="Metaverse Weather: Clear"
            >
              ☀
            </div>
          </div>

          {/* Giant P5R Active Scene Stamp */}
          <motion.div
            key={currentMeta.id}
            initial={{ x: -20, opacity: 0, skewX: -14 }}
            animate={{ x: 0, opacity: 1, skewX: -14 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            className="p5-hide-md"
            style={{
              background: 'var(--p5-red)',
              padding: '6px 18px',
              clipPath: 'polygon(4% 0%, 100% 8%, 95% 100%, 0% 92%)',
              filter: 'drop-shadow(5px 5px 0 #000) drop-shadow(-2px -2px 0 #FFF)',
            }}
          >
            <div className="font-mono-p5" style={{ fontSize: '0.6rem', color: 'var(--p5-gold)', fontWeight: 800 }}>
              NOW INFILTRATING // {currentMeta.jp}
            </div>
            <div className="font-display" style={{ fontSize: '1.3rem', color: '#FFF', lineHeight: 1.05 }}>
              {currentMeta.bigTitle}
            </div>
          </motion.div>
        </motion.div>

        {/* TOP-RIGHT: Showtime + Theme Switch + BGM + SFX + Mobile Menu */}
        <div
          style={{
            pointerEvents: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            flexWrap: 'wrap',
            justifyContent: 'flex-end',
          }}
        >
          <button
            onClick={onTriggerShowtime}
            className="p5-cmd-btn"
            style={{ padding: '7px 12px', fontSize: '0.82rem', background: 'var(--p5-gold)', color: '#000' }}
            title="Execute All-Out Attack Cut-In!"
          >
            <Zap size={14} fill="#000" />
            <span className="p5-hide-sm">ALL-OUT</span>
          </button>

          <button
            onClick={() => {
              p5Audio.playMenuSelect();
              onToggleTheme();
            }}
            className="p5-cmd-btn p5-cmd-btn-black"
            style={{ padding: '7px 10px', fontSize: '0.78rem' }}
            title="Switch Phantom Crimson / Velvet Room Mode"
          >
            <Sparkles size={14} color="var(--p5-gold)" />
            <span className="p5-hide-sm">{theme === 'phantom' ? 'PHANTOM' : 'VELVET'}</span>
          </button>

          <button
            onClick={onToggleBGM}
            className="p5-cmd-btn p5-cmd-btn-black"
            style={{
              padding: '7px 10px',
              fontSize: '0.78rem',
              background: bgmOn ? 'var(--p5-red)' : '#08080A',
            }}
            title="Toggle Persona 5 Royal Background Music"
          >
            <Music size={14} />
            <span className="p5-hide-sm">{bgmOn ? 'BGM:ON' : 'BGM'}</span>
          </button>

          <button
            onClick={() => {
              const on = p5Audio.toggle();
              setSfxOn(on);
              if (!on && onSyncBGM) onSyncBGM(false);
            }}
            className="p5-cmd-btn p5-cmd-btn-black"
            style={{ padding: '7px 9px' }}
            title="Toggle Persona 5 Royal SFX"
          >
            {sfxOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          <button
            onClick={() => {
              p5Audio.playMenuSelect();
              setMobileMenu((m) => !m);
            }}
            className="p5-mobile-nav-btn p5-cmd-btn"
            style={{ padding: '7px 9px' }}
            aria-label="Open Game Menu"
          >
            {mobileMenu ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </header>

      {/* STICKY MOBILE BOTTOM P5 COMMAND DOCK (One-thumb scene switching on phones/tablets) */}
      <nav
        aria-label="Mobile Scene Navigation"
        className="p5-mobile-bottom-dock"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 4950,
          background: 'rgba(8, 8, 10, 0.96)',
          borderTop: '3px solid var(--p5-red)',
          padding: '8px 6px calc(8px + env(safe-area-inset-bottom, 0px))',
          justifyContent: 'space-around',
          alignItems: 'center',
          gap: '4px',
          backdropFilter: 'blur(8px)',
        }}
      >
        {GAME_SCENES.map((s) => {
          const isActive = activeScene === s.id;
          return (
            <button
              key={s.id}
              onClick={() => onSelectScene(s.id)}
              className="font-display"
              style={{
                flex: 1,
                border: 'none',
                background: isActive ? 'var(--p5-red)' : '#14141A',
                color: isActive ? '#FFF' : '#D1D5DB',
                padding: '7px 3px',
                fontSize: '0.72rem',
                letterSpacing: '0.03em',
                clipPath: 'polygon(6% 0%, 100% 6%, 94% 100%, 0% 94%)',
                cursor: 'pointer',
                filter: isActive ? 'drop-shadow(0 0 8px var(--p5-red))' : 'none',
                borderBottom: isActive ? '2px solid var(--p5-gold)' : '2px solid transparent',
              }}
            >
              {s.shortLabel}
            </button>
          );
        })}
      </nav>

      {/* MOBILE PAUSE MENU FULL DRAWER */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 4980,
              background: 'rgba(8,8,10,0.97)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              padding: '24px',
            }}
          >
            <div className="p5-halftone-crimson" style={{ position: 'absolute', inset: 0, opacity: 0.45 }} />
            <button
              onClick={() => setMobileMenu(false)}
              className="p5-cmd-btn p5-cmd-btn-black"
              style={{ position: 'absolute', top: 14, right: 14, padding: '8px 12px', zIndex: 5 }}
            >
              <X size={18} />
            </button>
            {GAME_SCENES.map((s) => {
              const isActive = activeScene === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => {
                    setMobileMenu(false);
                    onSelectScene(s.id);
                  }}
                  className="p5-cmd-btn"
                  style={{
                    width: 'min(290px, 88vw)',
                    background: isActive ? 'var(--p5-gold)' : 'var(--p5-red)',
                    color: isActive ? '#000' : '#FFF',
                    zIndex: 2,
                  }}
                >
                  <span>{s.label}</span>
                  <span style={{ fontSize: '0.75rem', opacity: 0.85 }}>{s.jp}</span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .p5-mobile-nav-btn { display: none; }
        .p5-mobile-bottom-dock { display: none; }
        @media (max-width: 1020px) {
          .p5-mobile-nav-btn { display: inline-flex !important; }
          .p5-mobile-bottom-dock { display: flex !important; }
          .p5-desktop-sidebar { display: none !important; }
        }
        @media (max-width: 780px) {
          .p5-hide-md { display: none !important; }
        }
        @media (max-width: 560px) {
          .p5-hide-sm { display: none !important; }
        }
      `}</style>
    </>
  );
};

/** Left Jagged P5 Pause Menu Blade Column (Desktop) */
export const P5MenuSidebar: React.FC<{
  activeScene: SceneId;
  onSelectScene: (s: SceneId) => void;
}> = ({ activeScene, onSelectScene }) => {
  return (
    <aside
      className="p5-desktop-sidebar"
      style={{
        position: 'sticky',
        top: '102px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        zIndex: 20,
      }}
    >
      <div
        className="font-mono-p5"
        style={{
          fontSize: '0.7rem',
          color: 'var(--p5-gold)',
          fontWeight: 800,
          letterSpacing: '0.14em',
          marginBottom: '2px',
          paddingLeft: '6px',
        }}
      >
        ★ COMMAND MENU [1–6]
      </div>

      {GAME_SCENES.map((scene, idx) => {
        const isActive = activeScene === scene.id;
        const rot = idx % 2 === 0 ? -2.2 : 1.6;
        return (
          <motion.button
            key={scene.id}
            onClick={() => onSelectScene(scene.id)}
            onMouseEnter={() => p5Audio.playHoverTick(640 + idx * 45)}
            whileHover={{ x: 14, scale: 1.06, rotate: -rot }}
            whileTap={{ scale: 0.95 }}
            style={{
              position: 'relative',
              background: 'transparent',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              textAlign: 'left',
              transform: `rotate(${rot}deg)`,
            }}
          >
            {isActive && (
              <div
                style={{
                  position: 'absolute',
                  right: -18,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 3,
                }}
              >
                <P5StarBurstSVG size={36} fill="var(--p5-gold)" stroke="#000" />
              </div>
            )}

            <div
              className="p5-blade"
              style={{
                background: isActive ? 'var(--p5-red)' : '#0B0B0E',
                padding: '13px 18px',
                filter: isActive
                  ? 'drop-shadow(7px 7px 0 #000) drop-shadow(-2px -2px 0 #FFF)'
                  : 'drop-shadow(4px 4px 0 var(--p5-red)) drop-shadow(-1px -1px 0 rgba(255,255,255,0.6))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'background 0.16s ease',
              }}
            >
              <div>
                <div
                  className="font-display"
                  style={{
                    fontSize: '1.22rem',
                    color: isActive ? '#FFFFFF' : '#E5E7EB',
                    lineHeight: 1,
                  }}
                >
                  {scene.label}
                </div>
                <div
                  className="font-mono-p5"
                  style={{
                    fontSize: '0.62rem',
                    color: isActive ? 'var(--p5-gold)' : '#9CA3AF',
                    marginTop: '3px',
                  }}
                >
                  {scene.jp}
                </div>
              </div>

              <span
                className="font-mono-p5"
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  color: isActive ? '#000' : 'var(--p5-gold)',
                  background: isActive ? 'var(--p5-gold)' : 'rgba(255,255,255,0.08)',
                  padding: '2px 7px',
                }}
              >
                0{idx + 1}
              </span>
            </div>
          </motion.button>
        );
      })}
    </aside>
  );
};
