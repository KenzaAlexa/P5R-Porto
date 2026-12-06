import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { P5GlobalSVGDefs, P5StarburstWallpaper } from './components/P5AssetsSVG';
import { GAME_SCENES, SceneId } from './data/portfolioData';
import { MetaverseScene3D } from './components/MetaverseScene3D';
import { P5Cursor } from './components/P5Cursor';
import { P5FullScreenFX } from './components/P5FullScreenFX';
import { P5SceneTearTransition } from './components/P5SceneTearTransition';
import { P5CutInOverlay, CutInData } from './components/P5CutInOverlay';
import { P5TitleScreen } from './components/P5TitleScreen';
import { P5GameHUD, P5MenuSidebar } from './components/P5GameHUD';
import { StatusScene } from './components/scenes/StatusScene';
import { PersonaSkillsScene } from './components/scenes/PersonaSkillsScene';
import { PalacesScene } from './components/scenes/PalacesScene';
import { OracleScene } from './components/scenes/OracleScene';
import { ConfidantsScene } from './components/scenes/ConfidantsScene';
import { CallingCardScene } from './components/scenes/CallingCardScene';
import { p5Audio } from './utils/p5Audio';

export const App: React.FC = () => {
  const [started, setStarted] = useState(false);
  const [theme, setTheme] = useState<'phantom' | 'velvet'>('phantom');
  const [activeScene, setActiveScene] = useState<SceneId>('status');
  const [bgmOn, setBgmOn] = useState(false);
  const [tearWipe, setTearWipe] = useState<{ active: boolean; label: string }>({
    active: false,
    label: 'PHANTOM STATUS',
  });
  const [sceneBurst, setSceneBurst] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [cutIn, setCutIn] = useState<CutInData>({
    active: false,
    headline: "IT'S SHOWTIME!",
    subline: 'LOOKING COOL, ALDINO!',
    tag: 'ALL-OUT ATTACK',
  });

  const swapTimerRef = useRef<number | null>(null);
  const wipeEndTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
      if (wipeEndTimerRef.current) clearTimeout(wipeEndTimerRef.current);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(msg);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  const triggerShowtime = useCallback(
    (
      headline = "IT'S SHOWTIME!",
      subline = 'LOOKING COOL, ALDINO! — BACKEND & 3D VFX',
      tag = 'ALL-OUT ATTACK'
    ) => {
      p5Audio.playAllOutCutIn();
      setSceneBurst((b) => b + 1);
      setCutIn({ active: true, headline, subline, tag });
    },
    []
  );

  // Unbreakable Scene Switch behind the Torn-Paper Transition Curtain
  const switchScene = useCallback(
    (next: SceneId) => {
      if (next === activeScene) return;

      if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
      if (wipeEndTimerRef.current) clearTimeout(wipeEndTimerRef.current);

      p5Audio.playMenuSelect();
      const meta = GAME_SCENES.find((g) => g.id === next);
      setTearWipe({ active: true, label: meta?.bigTitle || next.toUpperCase() });
      setSceneBurst((b) => b + 1);

      swapTimerRef.current = window.setTimeout(() => {
        setActiveScene(next);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }, 210);

      wipeEndTimerRef.current = window.setTimeout(() => {
        setTearWipe((prev) => ({ ...prev, active: false }));
      }, 560);
    },
    [activeScene]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'phantom' ? 'velvet' : 'phantom';
      setSceneBurst((b) => b + 1);
      p5Audio.playNotify();
      showToast(
        next === 'velvet'
          ? '💠 VELVET ROOM ROYAL MODE ACTIVATED'
          : '🔥 PHANTOM THIEVES CRIMSON MODE ACTIVATED'
      );
      return next;
    });
  }, [showToast]);

  // Keyboard shortcuts [1-6]
  useEffect(() => {
    if (!started) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < GAME_SCENES.length) {
        switchScene(GAME_SCENES[idx].id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [started, switchScene]);

  const currentIdx = GAME_SCENES.findIndex((s) => s.id === activeScene);
  const nextScene = GAME_SCENES[(currentIdx + 1) % GAME_SCENES.length];

  return (
    <>
      <P5GlobalSVGDefs />

      {/* 0. AUTHENTIC P5 SWIRLING STARBURST WALLPAPER (Images 3 & 4) */}
      <P5StarburstWallpaper />

      {/* 1. BELOVED 3D CHAINS, 3D TAROT CARDS & 3D PHANTOM MASK IN THREE.JS */}
      <MetaverseScene3D
        theme={theme}
        activeScene={activeScene}
        intensityBurst={sceneBurst}
      />

      {/* 2. ANIME SPEEDLINES BACKDROP */}
      <div
        className="p5-anime-speedlines"
        style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 2 }}
        aria-hidden="true"
      />

      {/* 3. FULL-SCREEN 2D STARS, EMBERS & CLICK DAGGER SLASHES */}
      <P5FullScreenFX theme={theme} />

      {/* 4. CUSTOM P5 STAR RETICLE CURSOR */}
      <P5Cursor />

      {/* 5. TITLE SCREEN */}
      <AnimatePresence>
        {!started && (
          <P5TitleScreen
            onStartGame={(withCutIn) => {
              p5Audio.preloadAll();
              p5Audio.startBGMIfEnabled();
              setBgmOn(true);
              setTearWipe({ active: true, label: 'INFILTRATING PALACE' });
              setSceneBurst((b) => b + 1);
              window.setTimeout(() => {
                setStarted(true);
              }, 220);
              window.setTimeout(() => {
                setTearWipe((t) => ({ ...t, active: false }));
                if (withCutIn) {
                  triggerShowtime("THE SHOW'S OVER!", 'WELCOME TO ALDINO PORTFOLIO', 'SHOWTIME ENTRY');
                }
              }, 580);
            }}
          />
        )}
      </AnimatePresence>

      {/* 6. P5R SCENE-TEAR WIPE TRANSITION */}
      <P5SceneTearTransition active={tearWipe.active} sceneLabel={tearWipe.label} />

      {/* 7. ALL-OUT ATTACK FINISHER OVERLAY */}
      <P5CutInOverlay
        cutIn={cutIn}
        onClose={() => setCutIn((c) => ({ ...c, active: false }))}
      />

      {/* 8. GAME HUD & STAGE */}
      {started && (
        <div className="p5-game-viewport">
          <P5GameHUD
            activeScene={activeScene}
            onSelectScene={switchScene}
            theme={theme}
            onToggleTheme={toggleTheme}
            onTriggerShowtime={() => triggerShowtime()}
            bgmOn={bgmOn}
            onToggleBGM={() => {
              const playing = p5Audio.toggleBGM();
              setBgmOn(playing);
            }}
            onSyncBGM={(playing) => setBgmOn(playing)}
          />

          <div className="p5-stage-workspace">
            <P5MenuSidebar activeScene={activeScene} onSelectScene={switchScene} />

            {/* Clean keyed swap — NEVER blocks/deadlocks when switching away from PERSONA */}
            <main style={{ minWidth: 0 }}>
              <div key={activeScene}>
                {activeScene === 'status' && (
                  <StatusScene
                    onNavigate={switchScene}
                    onTriggerShowtime={triggerShowtime}
                  />
                )}
                {activeScene === 'persona' && <PersonaSkillsScene />}
                {activeScene === 'palaces' && <PalacesScene />}
                {activeScene === 'oracle' && (
                  <OracleScene
                    onTriggerShowtime={triggerShowtime}
                    onToggleTheme={toggleTheme}
                    onNavigate={switchScene}
                    onShowToast={showToast}
                  />
                )}
                {activeScene === 'confidant' && <ConfidantsScene />}
                {activeScene === 'calling' && (
                  <CallingCardScene
                    onShowToast={showToast}
                    onTriggerShowtime={triggerShowtime}
                  />
                )}
              </div>

              {/* Solid Opaque Footer Strip — Never sliced by 3D background chains! */}
              <div
                style={{
                  marginTop: '34px',
                  background: 'rgba(8, 8, 11, 0.94)',
                  border: '2.5px solid #FFFFFF',
                  boxShadow: '6px 6px 0 var(--p5-red)',
                  padding: '12px 18px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <img
                    src="assets/p5r/take-your-time.png"
                    alt="Take Your Time"
                    style={{ height: '30px', width: 'auto', filter: 'drop-shadow(2px 2px 0 #000)' }}
                  />
                  <span className="font-mono-p5" style={{ fontSize: '0.78rem', color: '#E5E7EB', fontWeight: 600 }}>
                    © 2026 ALDINO ZAHRI RAMADHAN • BACKEND &amp; VFX PORTFOLIO
                  </span>
                </div>

                <button
                  onClick={() => switchScene(nextScene.id)}
                  className="p5-cmd-btn"
                  style={{ padding: '9px 18px', fontSize: '0.9rem' }}
                >
                  <img
                    src="assets/p5r/baton-touch.png"
                    alt="Baton Touch"
                    className="p5-hide-sm"
                    style={{ height: '22px', width: 'auto' }}
                  />
                  <span>NEXT: {nextScene.label} ▸</span>
                </button>
              </div>
            </main>
          </div>
        </div>
      )}

      {/* P5R Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 70 }}
            className="font-mono-p5 p5-blade"
            style={{
              position: 'fixed',
              bottom: '74px',
              right: '16px',
              zIndex: 9200,
              background: '#08080A',
              color: 'var(--p5-gold)',
              padding: '10px 16px',
              fontSize: '0.76rem',
              fontWeight: 800,
              filter: 'drop-shadow(6px 6px 0 var(--p5-red)) drop-shadow(-2px -2px 0 #FFF)',
              maxWidth: '90vw',
            }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default App;
