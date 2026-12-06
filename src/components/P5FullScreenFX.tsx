import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SlashBurst {
  id: number;
  x: number;
  y: number;
  angle: number;
  slashImg: string;
  wordImg: string;
  sfx: string;
}

const SLASH_SPRITES = [
  'assets/p5r/ink-slash-1.png',
  'assets/p5r/ink-slash-2.png',
  'assets/p5r/ink-slash-3.png',
];

const COMIC_WORD_SPRITES = [
  'assets/p5r/weak-yellow.png',
  'assets/p5r/weak-red.png',
  'assets/p5r/critical.png',
  'assets/p5r/technical.png',
  'assets/p5r/chance.png',
  'assets/p5r/bonus.png',
  'assets/p5r/shot-outline.png',
  'assets/p5r/attack.png',
];

const MANGA_SFX = ['バキィ!', 'ゴゴゴ', 'シュッ!', 'ドゴォ!'];

export const P5FullScreenFX: React.FC<{ theme: 'phantom' | 'velvet' }> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [slashes, setSlashes] = useState<SlashBurst[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    interface AmbientParticle {
      x: number;
      y: number;
      size: number;
      vx: number;
      vy: number;
      rot: number;
      vRot: number;
      kind: 'star' | 'diamond' | 'flare' | 'streak';
      colorIdx: number;
      twinkle: number;
    }

    const ambient: AmbientParticle[] = Array.from({ length: 64 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: 6 + Math.random() * 14,
      vx: -0.55 - Math.random() * 1.0,
      vy: -0.35 - Math.random() * 0.8,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.04,
      kind:
        Math.random() > 0.62
          ? 'star'
          : Math.random() > 0.48
          ? 'flare'
          : Math.random() > 0.45
          ? 'diamond'
          : 'streak',
      colorIdx: Math.floor(Math.random() * 3),
      twinkle: Math.random() * Math.PI * 2,
    }));

    interface TrailSpark {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      size: number;
      gold: boolean;
    }
    const trail: TrailSpark[] = [];
    let lastTrailTime = 0;

    const onMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastTrailTime < 20) return;
      lastTrailTime = now;
      for (let i = 0; i < 2; i++) {
        trail.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 2.0,
          vy: (Math.random() - 0.5) * 2.0 - 0.5,
          life: 1.0,
          size: 3.5 + Math.random() * 4.5,
          gold: Math.random() > 0.5,
        });
      }
      if (trail.length > 70) trail.splice(0, trail.length - 70);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const drawStar = (x: number, y: number, r: number, rot: number, color: string) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? r : r * 0.4;
        const a = (i * Math.PI) / 5;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawDiamondFlare = (x: number, y: number, r: number, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = `rgba(255, 240, 175, ${alpha})`;
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.7);
      ctx.quadraticCurveTo(0, 0, r * 1.7, 0);
      ctx.quadraticCurveTo(0, 0, 0, r * 1.7);
      ctx.quadraticCurveTo(0, 0, -r * 1.7, 0);
      ctx.quadraticCurveTo(0, 0, 0, -r * 1.7);
      ctx.fill();
      ctx.restore();
    };

    let raf = 0;
    let tick = 0;
    const render = () => {
      raf = requestAnimationFrame(render);
      tick += 0.05;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const palette =
        theme === 'velvet'
          ? ['rgba(37,99,235,0.42)', 'rgba(250,204,21,0.34)', 'rgba(255,255,255,0.22)']
          : ['rgba(230,0,18,0.42)', 'rgba(255,230,0,0.32)', 'rgba(255,255,255,0.2)'];

      for (const p of ambient) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        if (p.x < -30) p.x = canvas.width + 30;
        if (p.y < -30) p.y = canvas.height + 30;

        const col = palette[p.colorIdx];
        if (p.kind === 'star') {
          drawStar(p.x, p.y, p.size, p.rot, col);
        } else if (p.kind === 'flare') {
          const alpha = 0.22 + Math.abs(Math.sin(tick + p.twinkle)) * 0.5;
          drawDiamondFlare(p.x, p.y, p.size * 0.72, alpha);
        } else if (p.kind === 'diamond') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = col;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        } else {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(-0.34);
          ctx.fillStyle = col;
          ctx.fillRect(-p.size * 1.6, -1.5, p.size * 3.2, 3);
          ctx.restore();
        }
      }

      for (let i = trail.length - 1; i >= 0; i--) {
        const t = trail[i];
        t.x += t.vx;
        t.y += t.vy;
        t.life -= 0.042;
        if (t.life <= 0) {
          trail.splice(i, 1);
          continue;
        }
        const col = t.gold
          ? `rgba(255, 230, 0, ${t.life * 0.85})`
          : theme === 'velvet'
          ? `rgba(56, 189, 248, ${t.life * 0.85})`
          : `rgba(230, 0, 18, ${t.life * 0.9})`;
        drawStar(t.x, t.y, t.size * t.life, t.life * 3, col);
      }
    };

    render();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [theme]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      const id = Date.now() + Math.random();
      const angle = -35 + Math.random() * 70;
      const slashImg = SLASH_SPRITES[Math.floor(Math.random() * SLASH_SPRITES.length)];
      const wordImg = COMIC_WORD_SPRITES[Math.floor(Math.random() * COMIC_WORD_SPRITES.length)];
      const sfx = MANGA_SFX[Math.floor(Math.random() * MANGA_SFX.length)];
      setSlashes((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY, angle, slashImg, wordImg, sfx }]);
      setTimeout(() => {
        setSlashes((prev) => prev.filter((s) => s.id !== id));
      }, 480);
    };
    window.addEventListener('mousedown', onDown);
    return () => window.removeEventListener('mousedown', onDown);
  }, []);

  return (
    <>
      {/* LAYER 1: Ambient Particles & Vignette strictly BEHIND UI Content */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 3,
          overflow: 'hidden',
        }}
        aria-hidden="true"
      >
        <div
          className="p5-vignette-pulse"
          style={{
            position: 'absolute',
            inset: 0,
            boxShadow:
              theme === 'velvet'
                ? 'inset 0 0 110px rgba(29, 78, 216, 0.36)'
                : 'inset 0 0 110px rgba(230, 0, 18, 0.36)',
          }}
        />
        <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0 }} />
      </div>

      {/* LAYER 2: Transient Click-Impact Authentic P5R Ink Slashes & Battle Word Stickers */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 6000,
          overflow: 'hidden',
        }}
        aria-hidden="true"
      >
        <AnimatePresence>
          {slashes.map((s) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 1, scale: 0.45 }}
              animate={{ opacity: 0, scale: 1.38 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              style={{
                position: 'fixed',
                left: s.x,
                top: s.y,
                translateX: '-50%',
                translateY: '-50%',
              }}
            >
              {/* Ink Splatter Ring */}
              <img
                src="assets/p5r/ink-splatter.png"
                alt=""
                style={{
                  position: 'absolute',
                  left: -34,
                  top: -34,
                  width: 68,
                  height: 68,
                  objectFit: 'contain',
                  opacity: 0.85,
                  filter: 'drop-shadow(0 0 8px var(--p5-red))',
                }}
              />

              {/* Real P5R Brush Ink Slash */}
              <img
                src={s.slashImg}
                alt=""
                style={{
                  width: 118,
                  height: 'auto',
                  transform: `rotate(${s.angle}deg)`,
                  filter: 'drop-shadow(0 0 12px var(--p5-red)) drop-shadow(0 0 4px #FFF)',
                }}
              />

              {/* Real P5R Battle Callout Sticker (WEAK!! / CRITICAL / TECHNICAL / CHANCE!! / BONUS!) */}
              <img
                src={s.wordImg}
                alt=""
                style={{
                  position: 'absolute',
                  top: -42,
                  left: 14,
                  height: 36,
                  width: 'auto',
                  transform: 'rotate(-9deg)',
                  filter: 'drop-shadow(3px 3px 0 #000)',
                }}
              />

              <div
                className="font-display"
                style={{
                  position: 'absolute',
                  bottom: -26,
                  right: 6,
                  color: '#FFFFFF',
                  WebkitTextStroke: '1.5px #000',
                  fontSize: '0.88rem',
                  transform: 'rotate(8deg)',
                }}
              >
                {s.sfx}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
};
