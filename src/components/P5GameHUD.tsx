import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Sparkles, Menu, X, Music } from 'lucide-react';
import { GAME_SCENES, SceneId } from '../data/portfolioData';
import { p5Audio } from '../utils/p5Audio';
import { P5NeonPrismSVG } from './P5AssetsSVG';

/** Authentic Image 2 Comic Menu Lettering (mixed letter tilt & scale inside tight ink outline) */
const P5ComicWord: React.FC<{
  text: string;
  highlighted?: boolean;
  fontSize?: string;
}> = ({ text, highlighted = false, fontSize = '1.38rem' }) => {
  const tilts = [-5, 4, -3, 6, -4, 3, -5, 4, -3, 5, -4, 3];
  const scales = [1.08, 0.92, 1.04, 0.95, 1.06, 0.9, 1.05, 0.94];

  return (
    <span
      className="font-display"
      style={{
        display: 'inline-flex',
        alignItems: 'baseline',
        whiteSpace: 'nowrap',
        letterSpacing: '0.02em',
      }}
    >
      {text.split('').map((ch, i) => {
        if (ch === ' ') return <span key={i} style={{ width: '0.32em' }} />;
        const isFirst = i === 0;
        const rot = tilts[i % tilts.length];
        const sc = isFirst ? 1.18 : scales[i % scales.length];
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              fontSize,
              lineHeight: 0.92,
              transform: `rotate(${rot}deg) scale(${sc})`,
              color: highlighted ? '#08080A' : '#FFFFFF',
              WebkitTextStroke: highlighted ? '1.5px #08080A' : '1.5px #000000',
              textShadow: highlighted
                ? '2px 2px 0 #FFFFFF'
                : '2px 2px 0 #000000, -1px -1px 0 #000000',
              marginRight: '1px',
            }}
          >
            {isFirst || i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()}
          </span>
        );
      })}
    </span>
  );
};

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
  const month = String(now.getMonth() + 1);
  const day = String(now.getDate()).padStart(2, '0');
  const weekday = now.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
  const hr = now.getHours();
  const slot = hr < 12 ? 'MORNING' : hr < 17 ? 'AFTER SCHOOL' : hr < 21 ? 'EVENING' : 'LATE NIGHT';

  const currentMeta = GAME_SCENES.find((s) => s.id === activeScene) || GAME_SCENES[0];

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 5000,
          padding: '10px 16px',
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '10px',
        }}
      >
        {/* TOP-LEFT: Date & Active Scene Stamp */}
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          style={{ pointerEvents: 'auto', display: 'flex', alignItems: 'flex-start', gap: '16px' }}
        >
          <div
            onClick={() => onSelectScene('status')}
            style={{
              cursor: 'pointer',
              position: 'relative',
              padding: '4px 10px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', lineHeight: 0.85, position: 'relative' }}>
              <span
                className="font-display"
                style={{
                  fontSize: 'clamp(1.75rem, 3.8vw, 2.3rem)',
                  color: '#FFFFFF',
                  WebkitTextStroke: '2px #000',
                  textShadow: '4px 4px 0 #000',
                  transform: 'rotate(-10deg)',
                  display: 'inline-block',
                }}
              >
                {month}
              </span>
              <span
                className="font-display"
                style={{
                  fontSize: 'clamp(1.9rem, 4vw, 2.5rem)',
                  color: 'var(--p5-red)',
                  WebkitTextStroke: '1.5px #FFF',
                  margin: '0 2px',
                  transform: 'rotate(8deg)',
                  display: 'inline-block',
                }}
              >
                /
              </span>
              <span
                className="font-display"
                style={{
                  fontSize: 'clamp(1.75rem, 3.8vw, 2.3rem)',
                  color: '#FFFFFF',
                  WebkitTextStroke: '2px #000',
                  textShadow: '4px 4px 0 var(--p5-red)',
                  transform: 'rotate(-6deg)',
                  display: 'inline-block',
                }}
              >
                {day}
              </span>
              <span
                style={{
                  marginLeft: '8px',
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  background: '#FFFFFF',
                  color: '#000',
                  border: '2.5px solid #000',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.85rem',
                  boxShadow: '3px 3px 0 var(--p5-red)',
                }}
              >
                ☀
              </span>
            </div>

            <div
              className="font-display"
              style={{
                marginTop: '3px',
                background: '#08080A',
                color: '#FFFFFF',
                border: '2px solid #FFFFFF',
                boxShadow: '4px 4px 0 var(--p5-red)',
                padding: '1px 10px',
                fontSize: '0.78rem',
                letterSpacing: '0.08em',
                transform: 'skewX(-12deg) rotate(-3deg)',
              }}
            >
              {weekday} <span className="p5-hide-sm" style={{ color: 'var(--p5-gold)' }}>• {slot}</span>
            </div>
          </div>

          <motion.div
            key={currentMeta.id}
            initial={{ x: -16, opacity: 0, skewX: -12 }}
            animate={{ x: 0, opacity: 1, skewX: -12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            className="p5-hide-md"
            style={{
              background: 'var(--p5-red)',
              padding: '6px 18px',
              border: '2.5px solid #FFF',
              boxShadow: '5px 5px 0 #000',
              marginTop: '4px',
            }}
          >
            <div className="font-mono-p5" style={{ fontSize: '0.6rem', color: 'var(--p5-gold)', fontWeight: 800 }}>
              ★ {currentMeta.jp}
            </div>
            <div className="font-display" style={{ fontSize: '1.25rem', color: '#FFF', lineHeight: 1.05 }}>
              {currentMeta.bigTitle}
            </div>
          </motion.div>
        </motion.div>

        {/* TOP-RIGHT: Action Controls */}
        <div
          style={{
            pointerEvents: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            flexWrap: 'wrap',
            justifyContent: 'flex-end',
          }}
        >
          <button
            onClick={onTriggerShowtime}
            className="p5-cmd-btn p5-cmd-btn-gold p5-hud-btn"
            title="Execute All-Out Attack Cut-In!"
          >
            <span>★</span>
            <span className="p5-hide-sm">ALL-OUT</span>
          </button>

          <button
            onClick={() => {
              p5Audio.playMenuSelect();
              onToggleTheme();
            }}
            className="p5-cmd-btn p5-cmd-btn-black p5-hud-btn"
            title="Switch Phantom Crimson / Velvet Room Mode"
          >
            <Sparkles size={15} color="var(--p5-gold)" />
            <span className="p5-hide-sm">{theme === 'phantom' ? 'PHANTOM' : 'VELVET'}</span>
          </button>

          <button
            onClick={onToggleBGM}
            className={`p5-cmd-btn p5-hud-btn ${bgmOn ? '' : 'p5-cmd-btn-black'}`}
            title="Toggle Persona 5 Royal Background Music"
          >
            <Music size={15} />
            <span className="p5-hide-sm">{bgmOn ? 'BGM:ON' : 'BGM'}</span>
          </button>

          <button
            onClick={() => {
              const on = p5Audio.toggle();
              setSfxOn(on);
              if (!on && onSyncBGM) onSyncBGM(false);
            }}
            className="p5-cmd-btn p5-cmd-btn-black p5-hud-btn"
            title="Toggle Persona 5 Royal SFX"
          >
            {sfxOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          <button
            onClick={() => {
              p5Audio.playMenuSelect();
              setMobileMenu((m) => !m);
            }}
            className="p5-mobile-nav-btn p5-cmd-btn"
            style={{ padding: '7px 10px' }}
            aria-label="Open Game Menu"
          >
            {mobileMenu ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </header>

      {/* STICKY MOBILE BOTTOM DOCK */}
      <nav
        aria-label="Mobile Scene Navigation"
        className="p5-mobile-bottom-dock"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 4950,
          background: 'rgba(8, 8, 10, 0.97)',
          borderTop: '3px solid var(--p5-red)',
          padding: '8px 6px calc(8px + env(safe-area-inset-bottom, 0px))',
          justifyContent: 'space-around',
          alignItems: 'center',
          gap: '4px',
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
                border: isActive ? '2px solid #FFF' : '1px solid #333',
                background: isActive ? 'var(--p5-red)' : '#14141A',
                color: isActive ? '#FFF' : '#D1D5DB',
                padding: '7px 3px',
                fontSize: '0.72rem',
                letterSpacing: '0.03em',
                transform: 'skewX(-6deg)',
                cursor: 'pointer',
              }}
            >
              {s.shortLabel}
            </button>
          );
        })}
      </nav>

      {/* MOBILE FULLSCREEN PAUSE MENU — EXACT IMAGE 2 PERSONA 5 ROYAL DESIGN!! */}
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
              background: '#08080A',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '76px 18px 24px',
            }}
          >
            {/* Left Crimson Glow + Right High-Contrast B&W Starburst Zebra Wallpaper (Image 2!) */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(circle at 12% 35%, rgba(230,0,18,0.85), transparent 55%)',
                pointerEvents: 'none',
                zIndex: 0,
              }}
            />
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 600 900"
              preserveAspectRatio="xMidYMid slice"
              style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0, opacity: 0.72 }}
            >
              <g transform="translate(460, 420)">
                {[780, 680, 580, 480, 390, 300, 220, 140, 70].map((r, i) => {
                  const pts = Array.from({ length: 14 }, (_, k) => {
                    const rad = k % 2 === 0 ? r : r * 0.56;
                    const ang = (k * Math.PI) / 7 + i * 0.14;
                    return `${Math.cos(ang) * rad},${Math.sin(ang) * rad}`;
                  }).join(' ');
                  return (
                    <polygon
                      key={r}
                      points={pts}
                      fill={i % 2 === 0 ? '#FFFFFF' : '#08080A'}
                      stroke="#000"
                      strokeWidth="3"
                    />
                  );
                })}
              </g>
            </svg>

            {/* Joker Comic Silhouette Overlay on Right Side (Image 2!) */}
            <img
              src="assets/images/joker-chain.png"
              alt="Joker Silhouette"
              style={{
                position: 'absolute',
                right: '-14%',
                bottom: '6%',
                height: '62vh',
                objectFit: 'contain',
                filter: 'contrast(1.4) drop-shadow(-8px 0 0 #FFFFFF) drop-shadow(-14px 4px 0 #E60012)',
                opacity: 0.92,
                pointerEvents: 'none',
                zIndex: 1,
              }}
            />

            {/* Top-Right Image 2 Comic Speech Cutouts ("LIKE THAT", "COMMAND SELECT", "01") */}
            <div
              style={{
                position: 'relative',
                zIndex: 3,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div
                  className="font-display"
                  style={{
                    background: '#FFFFFF',
                    color: '#08080A',
                    border: '3px solid #000',
                    padding: '2px 12px',
                    fontSize: '1.05rem',
                    transform: 'rotate(-6deg)',
                    boxShadow: '4px 4px 0 #000',
                    alignSelf: 'flex-start',
                  }}
                >
                  LIKE THAT
                </div>
                <div
                  style={{
                    background: '#08080A',
                    color: '#FFFFFF',
                    border: '3px solid #FFF',
                    padding: '4px 12px',
                    transform: 'rotate(3deg)',
                    boxShadow: '5px 5px 0 var(--p5-red)',
                  }}
                >
                  <div className="font-display" style={{ fontSize: '1.1rem', lineHeight: 1 }}>
                    PHANTOM MENU
                  </div>
                  <div className="font-mono-p5" style={{ fontSize: '0.62rem', color: 'var(--p5-gold)', fontWeight: 800 }}>
                    COMMAND SELECT
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div
                  className="font-display"
                  style={{
                    fontSize: '3rem',
                    lineHeight: 0.85,
                    color: '#FFFFFF',
                    WebkitTextStroke: '3px #000',
                    textShadow: '5px 5px 0 var(--p5-red)',
                    transform: 'rotate(-8deg)',
                  }}
                >
                  01
                </div>
                <button
                  onClick={() => setMobileMenu(false)}
                  className="p5-cmd-btn"
                  style={{ padding: '8px 11px' }}
                  aria-label="Close Menu"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Center: Authentic Image 2 Hugged-Black-Polygon Staggered Comic Menu Items */}
            <div
              style={{
                position: 'relative',
                zIndex: 4,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '8px',
                margin: 'auto 0',
                paddingLeft: '4px',
              }}
            >
              {GAME_SCENES.map((s, idx) => {
                const isActive = activeScene === s.id;
                const rot = idx % 2 === 0 ? -5 : 3;
                const indent = [0, 22, 8, 28, 6, 16][idx % 6];

                return (
                  <motion.button
                    key={s.id}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.04, type: 'spring', stiffness: 320, damping: 22 }}
                    onClick={() => {
                      setMobileMenu(false);
                      onSelectScene(s.id);
                    }}
                    whileTap={{ scale: 0.94 }}
                    style={{
                      position: 'relative',
                      marginLeft: indent,
                      background: 'transparent',
                      border: 'none',
                      padding: isActive ? '8px 20px' : '5px 14px',
                      cursor: 'pointer',
                      transform: `rotate(${rot}deg)`,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    {isActive ? (
                      <P5NeonPrismSVG />
                    ) : (
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background: '#08080A',
                          border: '3px solid #FFFFFF',
                          boxShadow: '4px 4px 0 #000000',
                          clipPath: 'polygon(3% 0%, 100% 5%, 97% 100%, 0% 94%)',
                          zIndex: 0,
                        }}
                      />
                    )}

                    <span style={{ position: 'relative', zIndex: 2 }}>
                      <P5ComicWord text={s.label} highlighted={isActive} fontSize="1.65rem" />
                    </span>

                    {isActive && (
                      <span
                        style={{
                          position: 'relative',
                          zIndex: 2,
                          width: 0,
                          height: 0,
                          borderTop: '9px solid transparent',
                          borderBottom: '9px solid transparent',
                          borderLeft: '14px solid #00E5FF',
                          filter: 'drop-shadow(2px 2px 0 #000)',
                        }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Bottom Image 2 Giant "COMMAND" Footer Strip */}
            <div
              style={{
                position: 'relative',
                zIndex: 4,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '10px',
              }}
            >
              <div
                className="font-mono-p5"
                style={{
                  background: '#08080A',
                  color: '#FFFFFF',
                  border: '2px solid #FFF',
                  padding: '4px 10px',
                  fontSize: '0.88rem',
                  fontWeight: 800,
                  transform: 'rotate(-5deg)',
                }}
              >
                ★ 2026
              </div>

              <div style={{ textAlign: 'right', transform: 'rotate(-4deg)' }}>
                <div
                  className="font-display"
                  style={{
                    fontSize: '2.4rem',
                    lineHeight: 0.85,
                    color: '#FFFFFF',
                    WebkitTextStroke: '3px #000',
                    textShadow: '5px 5px 0 var(--p5-red)',
                    letterSpacing: '0.04em',
                  }}
                >
                  COMMAND
                </div>
                <div
                  className="font-mono-p5"
                  style={{
                    display: 'inline-block',
                    background: '#08080A',
                    color: 'var(--p5-gold)',
                    border: '2px solid #FFF',
                    padding: '1px 8px',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    marginTop: '3px',
                  }}
                >
                  {currentMeta.jp} を選択
                </div>
              </div>
            </div>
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

/** Desktop Pause Menu Stack — Proportional Bold P5R Command Menu */
export const P5MenuSidebar: React.FC<{
  activeScene: SceneId;
  onSelectScene: (s: SceneId) => void;
}> = ({ activeScene, onSelectScene }) => {
  const [hoveredId, setHoveredId] = useState<SceneId | null>(null);

  return (
    <aside
      className="p5-desktop-sidebar"
      style={{
        position: 'sticky',
        top: '116px',
        padding: '12px 8px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '14px',
        zIndex: 20,
      }}
    >
      <div
        className="font-display"
        style={{
          fontSize: '1.15rem',
          color: '#FFFFFF',
          background: '#08080A',
          border: '3px solid #FFF',
          padding: '4px 14px',
          transform: 'rotate(-4deg)',
          marginBottom: '6px',
          boxShadow: '5px 5px 0 var(--p5-red)',
        }}
      >
        COMMAND SELECT
      </div>

      {GAME_SCENES.map((scene, idx) => {
        const isActive = activeScene === scene.id;
        const isHighlighted = isActive || hoveredId === scene.id;
        const rot = idx % 2 === 0 ? -4 : 2.2;
        const offsetX = idx % 2 === 0 ? 0 : 16;

        return (
          <motion.button
            key={scene.id}
            onClick={() => onSelectScene(scene.id)}
            onMouseEnter={() => {
              setHoveredId(scene.id);
              p5Audio.playHoverTick(640 + idx * 45);
            }}
            onMouseLeave={() => setHoveredId(null)}
            whileHover={{ x: 14, scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            style={{
              position: 'relative',
              zIndex: isHighlighted ? 12 : 4,
              background: 'transparent',
              border: 'none',
              padding: '10px 22px',
              marginLeft: offsetX,
              cursor: 'pointer',
              textAlign: 'left',
              transform: `rotate(${rot}deg)`,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            {isHighlighted ? (
              <P5NeonPrismSVG />
            ) : (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: '#08080A',
                  border: '3px solid #FFFFFF',
                  boxShadow: '6px 6px 0 var(--p5-red)',
                  clipPath: 'polygon(3% 0%, 100% 5%, 97% 100%, 0% 94%)',
                  zIndex: 0,
                }}
              />
            )}

            <div style={{ position: 'relative', zIndex: 2 }}>
              <P5ComicWord
                text={scene.label}
                highlighted={isHighlighted}
                fontSize="clamp(1.42rem, 1.8vw, 1.95rem)"
              />
              <div
                className="font-mono-p5"
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  color: isHighlighted ? '#E60012' : 'var(--p5-gold)',
                  marginTop: '3px',
                }}
              >
                {scene.jp}
              </div>
            </div>

            {isHighlighted && (
              <span
                style={{
                  position: 'relative',
                  zIndex: 2,
                  width: 0,
                  height: 0,
                  borderTop: '8px solid transparent',
                  borderBottom: '8px solid transparent',
                  borderLeft: '13px solid #00E5FF',
                }}
              />
            )}
          </motion.button>
        );
      })}
    </aside>
  );
};
