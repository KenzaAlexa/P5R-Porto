import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { RefreshCw, Zap, ArrowRight } from 'lucide-react';
import { HERO_ROLES, HUD_METRICS, PROFILE, SOCIAL_STATS, TECH_LOGOS } from '../../data/portfolioData';
import { RansomText } from '../RansomText';
import { P5StarBurstSVG } from '../P5AssetsSVG';
import { p5Audio } from '../../utils/p5Audio';
import { SceneId } from '../MetaverseScene3D';

interface StatusSceneProps {
  onNavigate: (s: SceneId) => void;
  onTriggerShowtime: (headline?: string, subline?: string, tag?: string) => void;
}

const ORBIT_BADGES = [
  { label: 'Node.js', logo: TECH_LOGOS['Node.js'], color: '#539E43', top: '4%', left: '2%' },
  { label: 'After Effects', logo: TECH_LOGOS['After Effects'], color: '#9999FF', top: '12%', right: '2%' },
  { label: 'Python', logo: TECH_LOGOS.Python, color: '#FFD43B', bottom: '28%', left: '0%' },
  { label: 'Blender 3D', logo: TECH_LOGOS['Blender 3D'], color: '#EA7600', bottom: '18%', right: '0%' },
  { label: 'PHP', logo: TECH_LOGOS.PHP, color: '#777BB4', bottom: '-5%', left: '34%' },
];

export const StatusScene: React.FC<StatusSceneProps> = ({
  onNavigate,
  onTriggerShowtime,
}) => {
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);

  useEffect(() => {
    const word = HERO_ROLES[roleIdx];
    const delay = isDeleting ? 38 : charIdx === word.length ? 1800 : 88;
    const t = setTimeout(() => {
      if (!isDeleting && charIdx < word.length) setCharIdx((c) => c + 1);
      else if (!isDeleting && charIdx === word.length) setIsDeleting(true);
      else if (isDeleting && charIdx > 0) setCharIdx((c) => c - 1);
      else {
        setIsDeleting(false);
        setRoleIdx((r) => (r + 1) % HERO_ROLES.length);
      }
    }, delay);
    return () => clearTimeout(t);
  }, [charIdx, isDeleting, roleIdx]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [14, -14]), { stiffness: 240, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-16, 16]), { stiffness: 240, damping: 20 });

  const cx = 135;
  const cy = 135;
  const maxR = 90;
  const pt = (i: number, ratio: number) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return { x: cx + Math.cos(a) * maxR * ratio, y: cy + Math.sin(a) * maxR * ratio };
  };
  const outerPts = SOCIAL_STATS.map((_, i) => pt(i, 1)).map((p) => `${p.x},${p.y}`).join(' ');
  const midPts = SOCIAL_STATS.map((_, i) => pt(i, 0.6)).map((p) => `${p.x},${p.y}`).join(' ');
  const fillPts = SOCIAL_STATS.map((s, i) => pt(i, s.value / 100)).map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '26px' }}
    >
      {/* HERO TOP SPLIT */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
          gap: '28px',
          alignItems: 'center',
        }}
      >
        {/* Left Identity & Jagged P5 Speech Bubble */}
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px', flexWrap: 'wrap' }}>
            <P5StarBurstSVG size={26} fill="var(--p5-gold)" stroke="#000" />
            <span
              className="font-mono-p5"
              style={{
                background: '#000',
                color: 'var(--p5-gold)',
                padding: '4px 12px',
                fontSize: '0.7rem',
                fontWeight: 800,
                clipPath: 'polygon(4% 0%, 100% 0%, 96% 100%, 0% 100%)',
                filter: 'drop-shadow(3px 3px 0 var(--p5-red))',
              }}
            >
              {PROFILE.organization}
            </span>
          </div>

          <div style={{ marginBottom: '10px' }}>
            <RansomText text="ALDINO" size="xl" variant="mixed" />
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(2.35rem, 6vw, 4.3rem)',
              lineHeight: 0.94,
              color: '#FFF',
              textShadow: '5px 5px 0 var(--p5-red), 9px 9px 0 #000',
              transform: 'skewX(-7deg)',
              marginBottom: '14px',
            }}
          >
            BACKEND &amp; <span style={{ color: 'var(--p5-gold)' }}>VFX</span>
          </h1>

          {/* Typing Battle Bar */}
          <div
            className="font-mono-p5 p5-blade"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'var(--p5-red)',
              color: '#FFF',
              padding: '8px 18px',
              filter: 'drop-shadow(5px 5px 0 #000)',
              marginBottom: '18px',
              fontSize: 'clamp(0.82rem, 2.2vw, 0.96rem)',
              fontWeight: 800,
              maxWidth: '100%',
            }}
          >
            <span style={{ color: 'var(--p5-gold)' }}>&lt;</span>
            <span>{HERO_ROLES[roleIdx].slice(0, charIdx)}|</span>
            <span style={{ color: 'var(--p5-gold)' }}>/&gt;</span>
          </div>

          <p
            style={{
              color: '#F3F4F6',
              fontSize: '0.98rem',
              lineHeight: 1.65,
              maxWidth: '560px',
              marginBottom: '20px',
              background: 'rgba(8,8,10,0.75)',
              padding: '12px 16px',
              clipPath: 'polygon(1% 0%, 100% 3%, 99% 100%, 0% 96%)',
            }}
          >
            {PROFILE.summary}
          </p>

          {/* Action Commands */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '26px' }}>
            <button
              onClick={() => onNavigate('calling')}
              className="p5-cmd-btn"
              style={{ flex: '1 1 auto' }}
            >
              <span>SEND CALLING CARD</span>
              <ArrowRight size={17} />
            </button>

            <button
              onClick={() =>
                onTriggerShowtime('ALL-OUT ARCHITECTURE!', 'BACKEND SPEED + 4K CGI MOTION', 'SHOWTIME')
              }
              className="p5-cmd-btn p5-cmd-btn-black"
              style={{ flex: '1 1 auto' }}
            >
              <Zap size={17} color="var(--p5-gold)" />
              <span>ALL-OUT ATTACK!</span>
            </button>
          </div>

          {/* Jagged P5 Dialogue Speech Polygon */}
          <div style={{ position: 'relative', maxWidth: '560px', paddingTop: '14px' }}>
            <div
              className="font-display"
              style={{
                position: 'absolute',
                top: 0,
                left: 16,
                zIndex: 4,
                background: '#FFFFFF',
                color: '#08080A',
                padding: '3px 14px',
                fontSize: '0.88rem',
                clipPath: 'polygon(4% 0%, 100% 6%, 95% 100%, 0% 94%)',
                filter: 'drop-shadow(4px 4px 0 var(--p5-red))',
              }}
            >
              {PROFILE.testimonial.speaker} // {PROFILE.testimonial.role}
            </div>

            <div
              className="p5-speech-poly"
              style={{
                background: '#08080A',
                padding: '26px 22px 36px',
                filter: 'drop-shadow(7px 7px 0 var(--p5-red)) drop-shadow(-2px -2px 0 #FFF)',
                position: 'relative',
              }}
            >
              <p style={{ fontSize: '0.9rem', lineHeight: 1.55, color: '#FFF', fontStyle: 'italic' }}>
                “{PROFILE.testimonial.quote}”
              </p>
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 0.7 }}
                style={{
                  position: 'absolute',
                  bottom: 18,
                  right: 18,
                  color: 'var(--p5-red)',
                  fontWeight: 900,
                }}
              >
                ▼
              </motion.span>
            </div>
          </div>
        </div>

        {/* Right: 3D Flippable Portrait Tarot + Real Official Tech Logos */}
        <div
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            mx.set((e.clientX - r.left) / r.width - 0.5);
            my.set((e.clientY - r.top) / r.height - 0.5);
          }}
          onMouseLeave={() => {
            mx.set(0);
            my.set(0);
          }}
          style={{
            perspective: 1200,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            position: 'relative',
            padding: '10px 6px',
          }}
        >
          <motion.img
            src="assets/images/crystal.png"
            alt="3D Crystal"
            animate={{ y: [-8, 8, -8], rotate: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              top: -4,
              right: '4%',
              width: 56,
              zIndex: 15,
              pointerEvents: 'none',
            }}
          />

          <motion.div
            style={{
              rotateX: rx,
              rotateY: ry,
              transformStyle: 'preserve-3d',
              position: 'relative',
              width: 'min(300px, 84vw)',
              height: '385px',
            }}
          >
            {ORBIT_BADGES.map((b, i) => (
              <motion.div
                key={b.label}
                animate={{ y: [0, i % 2 === 0 ? -6 : 6, 0] }}
                transition={{ repeat: Infinity, duration: 2.8 + i * 0.35 }}
                className="font-mono-p5 p5-blade p5-orbit-badge"
                style={{
                  top: b.top,
                  bottom: b.bottom,
                  left: b.left,
                  right: b.right,
                  background: '#08080A',
                  color: '#FFF',
                  padding: '5px 10px',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  filter: `drop-shadow(4px 4px 0 ${b.color}) drop-shadow(-1px -1px 0 #FFF)`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <img src={b.logo} alt={b.label} width={18} height={18} style={{ objectFit: 'contain' }} />
                <span>{b.label}</span>
              </motion.div>
            ))}

            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              onClick={() => {
                p5Audio.playSummon();
                setIsFlipped((f) => !f);
              }}
              style={{
                width: '100%',
                height: '100%',
                position: 'relative',
                transformStyle: 'preserve-3d',
                cursor: 'pointer',
              }}
            >
              {/* Front Face */}
              <div
                className="p5-torn-panel"
                style={{
                  position: 'absolute',
                  inset: 0,
                  backfaceVisibility: 'hidden',
                  background: 'var(--p5-red)',
                  padding: '10px',
                  filter: 'drop-shadow(10px 10px 0 #000)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div
                  className="font-display"
                  style={{
                    background: '#08080A',
                    color: '#FFF',
                    padding: '5px 12px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '8px',
                  }}
                >
                  <span>00 // THE FOOL</span>
                  <span style={{ color: 'var(--p5-gold)' }}>WILD CARD</span>
                </div>
                <div style={{ position: 'relative', flex: 1, overflow: 'hidden', background: '#000' }}>
                  <img
                    src="assets/images/avatar.jpeg"
                    alt="Aldino Portrait"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 25%',
                      filter: 'url(#p5-anime-ink)',
                    }}
                  />
                  <div
                    className="p5-blade"
                    style={{
                      position: 'absolute',
                      bottom: 10,
                      left: 10,
                      right: 10,
                      background: '#08080A',
                      padding: '8px 12px',
                      filter: 'drop-shadow(4px 4px 0 var(--p5-red))',
                    }}
                  >
                    <div className="font-display" style={{ fontSize: '1.15rem' }}>
                      ALDINO ZAHRI
                    </div>
                    <div className="font-mono-p5" style={{ fontSize: '0.62rem', color: 'var(--p5-gold)' }}>
                      TAP TO SUMMON 3D PERSONA ↻
                    </div>
                  </div>
                </div>
              </div>

              {/* Back Face */}
              <div
                className="p5-torn-panel"
                style={{
                  position: 'absolute',
                  inset: 0,
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  background: '#0B163B',
                  padding: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div
                  className="font-display"
                  style={{
                    background: 'var(--p5-gold)',
                    color: '#000',
                    padding: '5px 12px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '8px',
                  }}
                >
                  <span>3D CGI PERSONA</span>
                  <span>LV. 99</span>
                </div>
                <div style={{ position: 'relative', flex: 1, overflow: 'hidden', background: '#000' }}>
                  <img
                    src="assets/images/avatar1.jpg"
                    alt="Aldino 3D Avatar"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>

          <button
            onClick={() => {
              p5Audio.playSummon();
              setIsFlipped((f) => !f);
            }}
            className="p5-cmd-btn p5-cmd-btn-black"
            style={{ marginTop: '24px', padding: '8px 16px', fontSize: '0.82rem' }}
          >
            <RefreshCw size={14} />
            <span>{isFlipped ? 'REAL PORTRAIT' : 'SUMMON 3D FORM'}</span>
          </button>
        </div>
      </div>

      {/* BOTTOM SPLIT: P5 Social Stats Star + Battle Metrics */}
      <div
        className="p5-torn-panel"
        style={{
          background: 'rgba(12, 12, 16, 0.92)',
          padding: '22px',
          filter: 'drop-shadow(9px 9px 0 var(--p5-red)) drop-shadow(-2px -2px 0 #FFF)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
          gap: '22px',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <svg viewBox="0 0 270 270" width="195" style={{ overflow: 'visible', maxWidth: '100%' }}>
            <polygon points={outerPts} fill="#08080A" stroke="#FFFFFF" strokeWidth="2.5" />
            <polygon points={midPts} fill="none" stroke="rgba(255,255,255,0.28)" strokeDasharray="4 4" />
            <motion.polygon
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, type: 'spring' }}
              style={{ transformOrigin: `${cx}px ${cy}px` }}
              points={fillPts}
              fill="rgba(230,0,18,0.65)"
              stroke="var(--p5-gold)"
              strokeWidth="3"
            />
            {SOCIAL_STATS.map((s, i) => {
              const p = pt(i, s.value / 100);
              const lp = pt(i, 1.25);
              return (
                <g key={s.label}>
                  <circle cx={p.x} cy={p.y} r={hoveredStat === i ? 7 : 5} fill="var(--p5-gold)" stroke="#000" strokeWidth="2" />
                  <text
                    x={lp.x}
                    y={lp.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill={hoveredStat === i ? 'var(--p5-gold)' : '#FFF'}
                    style={{ fontFamily: "'Anton', sans-serif", fontSize: '11px' }}
                  >
                    {s.label.toUpperCase()}
                  </text>
                </g>
              );
            })}
          </svg>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', flex: '1 1 200px', width: '100%' }}>
            {SOCIAL_STATS.map((s, i) => (
              <div
                key={s.label}
                onMouseEnter={() => {
                  setHoveredStat(i);
                  p5Audio.playHoverTick(680 + i * 40);
                }}
                onMouseLeave={() => setHoveredStat(null)}
                className="p5-blade font-mono-p5"
                style={{
                  background: hoveredStat === i ? 'var(--p5-red)' : '#08080A',
                  padding: '6px 14px',
                  fontSize: '0.72rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                }}
              >
                <span style={{ fontWeight: 800 }}>{s.label.toUpperCase()}</span>
                <span style={{ color: 'var(--p5-gold)', fontWeight: 800 }}>
                  {s.rank} ({s.value})
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            gap: '10px',
          }}
        >
          {HUD_METRICS.map((m, idx) => (
            <motion.div
              key={m.id}
              whileHover={{ scale: 1.05, y: -3 }}
              className="p5-blade"
              style={{
                background: idx % 2 === 0 ? 'var(--p5-red)' : '#08080A',
                padding: '11px 13px',
                filter: 'drop-shadow(4px 4px 0 #000)',
              }}
            >
              <div className="font-mono-p5" style={{ fontSize: '0.62rem', color: 'var(--p5-gold)', fontWeight: 800 }}>
                {m.icon} {m.label}
              </div>
              <div className="font-display" style={{ fontSize: '1.55rem', color: '#FFF' }}>
                {m.value}{m.suffix}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
