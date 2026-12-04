import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SlashBurst {
  id: number;
  x: number;
  y: number;
  angle: number;
  word: string;
}

const COMIC_WORDS = ['HIT!', 'WEAK!', 'CRIT!', '1 MORE!', 'TECH!'];

export const P5FullScreenFX: React.FC<{ theme: 'phantom' | 'velvet' }> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [slashes, setSlashes] = useState<SlashBurst[]>([]);

  // 1. Fullscreen Floating P5 Stars & Ink Splatter Particle Canvas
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

    interface StarParticle {
      x: number;
      y: number;
      size: number;
      vx: number;
      vy: number;
      rot: number;
      vRot: number;
      kind: 'star' | 'diamond' | 'slash';
      colorIdx: number;
    }

    const particles: StarParticle[] = Array.from({ length: 38 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: 6 + Math.random() * 14,
      vx: -0.35 - Math.random() * 0.65,
      vy: -0.25 - Math.random() * 0.55,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.03,
      kind: Math.random() > 0.45 ? 'star' : Math.random() > 0.5 ? 'diamond' : 'slash',
      colorIdx: Math.floor(Math.random() * 3),
    }));

    const drawStar = (x: number, y: number, r: number, rot: number, color: string) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? r : r * 0.42;
        const a = (i * Math.PI) / 5;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    let raf = 0;
    const render = () => {
      raf = requestAnimationFrame(render);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const palette =
        theme === 'velvet'
          ? ['rgba(37,99,235,0.34)', 'rgba(250,204,21,0.34)', 'rgba(255,255,255,0.2)']
          : ['rgba(230,0,18,0.34)', 'rgba(255,230,0,0.28)', 'rgba(255,255,255,0.18)'];

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;

        if (p.x < -30) p.x = canvas.width + 30;
        if (p.y < -30) p.y = canvas.height + 30;

        const col = palette[p.colorIdx];
        if (p.kind === 'star') {
          drawStar(p.x, p.y, p.size, p.rot, col);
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
          ctx.rotate(p.rot);
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(-p.size, 0);
          ctx.lineTo(p.size, 0);
          ctx.stroke();
          ctx.restore();
        }
      }
    };

    render();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  // 2. Click-Anywhere Anime Dagger Slash + Comic Star Hit Effect
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      const id = Date.now() + Math.random();
      const angle = -45 + Math.random() * 90;
      const word = COMIC_WORDS[Math.floor(Math.random() * COMIC_WORDS.length)];
      setSlashes((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY, angle, word }]);
      setTimeout(() => {
        setSlashes((prev) => prev.filter((s) => s.id !== id));
      }, 420);
    };
    window.addEventListener('mousedown', onDown);
    return () => window.removeEventListener('mousedown', onDown);
  }, []);

  return (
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
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0 }} />

      {/* Click Dagger Slashes */}
      <AnimatePresence>
        {slashes.map((s) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 1, scale: 0.3 }}
            animate={{ opacity: 0, scale: 1.35 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              left: s.x,
              top: s.y,
              translateX: '-50%',
              translateY: '-50%',
            }}
          >
            {/* Razor Slash Streak */}
            <div
              style={{
                width: 110,
                height: 7,
                background: 'var(--p5-white)',
                boxShadow: '0 0 18px var(--p5-red), 0 0 8px var(--p5-gold)',
                transform: `rotate(${s.angle}deg)`,
                clipPath: 'polygon(0 50%, 40% 0, 100% 50%, 40% 100%)',
              }}
            />
            {/* Comic Micro Stamp */}
            <div
              className="font-display"
              style={{
                position: 'absolute',
                top: -28,
                left: 16,
                background: 'var(--p5-red)',
                color: 'var(--p5-gold)',
                border: '2px solid #000',
                padding: '1px 6px',
                fontSize: '0.72rem',
                transform: 'rotate(-10deg)',
              }}
            >
              {s.word}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
