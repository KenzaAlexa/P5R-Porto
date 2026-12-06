import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { RefreshCw, ArrowRight, ExternalLink, ChevronRight } from 'lucide-react';
import {
  GROUNDED_HIGHLIGHTS,
  HERO_ROLES,
  PALACE_PROJECTS,
  PROFILE,
  SOCIAL_STATS,
  TECH_LOGOS,
} from '../../data/portfolioData';
import { RansomText } from '../RansomText';
import { Joker3DCardStage } from '../Joker3DCardStage';
import { p5Audio } from '../../utils/p5Audio';
import { SceneId } from '../MetaverseScene3D';

interface StatusSceneProps {
  onNavigate: (s: SceneId) => void;
  onTriggerShowtime: (headline?: string, subline?: string, tag?: string) => void;
}

const CORE_STACK_PILLS = [
  { label: 'Node.js', logo: TECH_LOGOS['Node.js'], color: '#539E43' },
  { label: 'Python', logo: TECH_LOGOS.Python, color: '#FFD43B' },
  { label: 'PHP', logo: TECH_LOGOS.PHP, color: '#777BB4' },
  { label: 'After Effects', logo: TECH_LOGOS['After Effects'], color: '#9999FF' },
  { label: 'Blender 3D', logo: TECH_LOGOS['Blender 3D'], color: '#EA7600' },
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
  const [spotIdx, setSpotIdx] = useState(0);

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
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 240, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 240, damping: 20 });

  // Generous viewBox & larger label radius for crisp readable pentagon labels
  const cx = 175;
  const cy = 155;
  const maxR = 94;
  const pt = (i: number, ratio: number) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return { x: cx + Math.cos(a) * maxR * ratio, y: cy + Math.sin(a) * maxR * ratio };
  };
  const outerPts = SOCIAL_STATS.map((_, i) => pt(i, 1)).map((p) => `${p.x},${p.y}`).join(' ');
  const midPts = SOCIAL_STATS.map((_, i) => pt(i, 0.6)).map((p) => `${p.x},${p.y}`).join(' ');
  const fillPts = SOCIAL_STATS.map((s, i) => pt(i, s.value / 100)).map((p) => `${p.x},${p.y}`).join(' ');

  const featuredSpot = PALACE_PROJECTS[spotIdx];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '34px' }}
    >
      {/* ZONE 1: HERO STAGE */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
          gap: '34px',
          alignItems: 'center',
        }}
      >
        {/* LEFT: Big Hero Headline + Solid Bio + Real Featured Build Screenshot Spotlight */}
        <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <img
              src="assets/p5r/joker-mask-icon.png"
              alt=""
              style={{
                height: '32px',
                width: 'auto',
                filter: 'drop-shadow(2px 2px 0 var(--p5-red)) drop-shadow(3px 3px 0 #000)',
              }}
            />
            <span
              className="font-mono-p5"
              style={{
                background: 'var(--p5-red)',
                color: '#FFFFFF',
                padding: '5px 14px',
                fontSize: '0.74rem',
                fontWeight: 800,
                transform: 'skewX(-10deg)',
                border: '2px solid #FFF',
                boxShadow: '4px 4px 0 #000',
              }}
            >
              {PROFILE.organization}
            </span>
          </div>

          <RansomText text="ALDINO ZAHRI" size="xl" variant="mixed" />

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(1.85rem, 3.4vw, 3.2rem)',
              lineHeight: 1.02,
              color: '#FFF',
              textShadow: '4px 4px 0 var(--p5-red), 7px 7px 0 #000',
              transform: 'skewX(-6deg)',
            }}
          >
            BACKEND &amp; <span style={{ color: 'var(--p5-gold)' }}>VFX EDITOR</span>
          </h1>

          {/* Role Ticker */}
          <div
            className="font-mono-p5"
            style={{
              alignSelf: 'flex-start',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: '#08080A',
              color: '#FFF',
              border: '2.5px solid var(--p5-red)',
              boxShadow: '5px 5px 0 #000',
              padding: '8px 18px',
              transform: 'skewX(-10deg)',
              fontSize: '0.94rem',
              fontWeight: 800,
            }}
          >
            <span style={{ color: 'var(--p5-gold)', transform: 'skewX(10deg)' }}>▶</span>
            <span style={{ transform: 'skewX(10deg)' }}>
              {HERO_ROLES[roleIdx].slice(0, charIdx)}
              <span style={{ color: 'var(--p5-red)' }}>_</span>
            </span>
          </div>

          {/* Crisp Opaque Black Panel Behind Bio */}
          <div
            style={{
              background: 'rgba(8, 8, 11, 0.96)',
              border: '3px solid #FFFFFF',
              boxShadow: '6px 6px 0 var(--p5-red)',
              padding: '15px 18px',
              maxWidth: '600px',
            }}
          >
            <p style={{ color: '#F3F4F6', fontSize: 'clamp(0.92rem, 1.1vw, 1.04rem)', lineHeight: 1.65 }}>
              {PROFILE.summary}
            </p>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', paddingTop: '2px' }}>
            <button onClick={() => onNavigate('calling')} className="p5-cmd-btn">
              <img src="assets/p5r/talk.png" alt="" style={{ height: '26px', width: 'auto' }} />
              <span>CONTACT ME</span>
              <ArrowRight size={17} />
            </button>

            <button
              onClick={() =>
                onTriggerShowtime("IT'S SHOWTIME!", 'BACKEND SYSTEMS & 3D VFX BY ALDINO', 'ALL-OUT ATTACK')
              }
              className="p5-cmd-btn p5-cmd-btn-gold"
            >
              <img src="assets/p5r/all-out-jp.png" alt="総攻撃" style={{ height: '26px', width: 'auto' }} />
              <span>SHOWTIME CUT-IN</span>
            </button>
          </div>

          {/* Featured Build Spotlight — Uses REAL PROJECT SCREENSHOT + P5R Stickers */}
          <div
            style={{
              marginTop: '6px',
              position: 'relative',
              background: 'rgba(8, 8, 11, 0.96)',
              border: '3.5px solid #FFFFFF',
              boxShadow: '7px 7px 0 var(--p5-red), 11px 11px 0 #000',
              padding: '16px 18px',
              maxWidth: '600px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                width: '126px',
                height: '86px',
                border: '2.5px solid #FFF',
                boxShadow: '4px 4px 0 var(--p5-red)',
                overflow: 'hidden',
                flexShrink: 0,
                background: '#000',
              }}
            >
              <img
                src={featuredSpot.image}
                alt={featuredSpot.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <div style={{ flex: '1 1 220px', minWidth: 0 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '6px',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <img
                    src="assets/p5r/bonus.png"
                    alt="Bonus"
                    style={{ height: '28px', width: 'auto', filter: 'drop-shadow(2px 2px 0 #000)' }}
                  />
                  <span
                    className="font-display"
                    style={{
                      background: 'var(--p5-gold)',
                      color: '#000',
                      padding: '3px 11px',
                      fontSize: '0.88rem',
                      transform: 'skewX(-10deg)',
                    }}
                  >
                    FEATURED ({spotIdx + 1}/{PALACE_PROJECTS.length})
                  </span>
                </div>

                <button
                  onClick={() => {
                    p5Audio.playHoverTick(740);
                    setSpotIdx((i) => (i + 1) % PALACE_PROJECTS.length);
                  }}
                  className="font-mono-p5"
                  style={{
                    background: '#16161C',
                    color: 'var(--p5-gold)',
                    border: '1.5px solid #FFF',
                    padding: '3px 9px',
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <span>NEXT</span>
                  <ChevronRight size={13} />
                </button>
              </div>

              <div className="font-display" style={{ fontSize: '1.22rem', color: '#FFF' }}>
                {featuredSpot.title}
              </div>
              <p style={{ fontSize: '0.84rem', color: '#D1D5DB', lineHeight: 1.5, margin: '4px 0 10px' }}>
                {featuredSpot.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                {featuredSpot.liveUrl ? (
                  <a
                    href={featuredSpot.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => p5Audio.playMenuSelect()}
                    className="p5-cmd-btn"
                    style={{ padding: '7px 14px', fontSize: '0.8rem' }}
                  >
                    <img src="assets/p5r/check.png" alt="" style={{ height: '21px', width: 'auto' }} />
                    <span>OPEN LIVE SITE</span>
                    <ExternalLink size={14} />
                  </a>
                ) : (
                  <button
                    onClick={() => onNavigate('palaces')}
                    className="p5-cmd-btn"
                    style={{ padding: '7px 14px', fontSize: '0.8rem' }}
                  >
                    <img src="assets/p5r/check.png" alt="" style={{ height: '21px', width: 'auto' }} />
                    <span>WATCH IN PALACES ▶</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Giant Wild Card + 3D Ren Amamiya Stage + Core Stack Pills */}
        <div
          onMouseMove={(e) => {
            if (isFlipped) return;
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
            gap: '18px',
          }}
        >
          <motion.div
            className="p5-wildcard-box"
            style={{
              rotateX: isFlipped ? 0 : rx,
              rotateY: isFlipped ? 0 : ry,
              transformStyle: 'preserve-3d',
              position: 'relative',
              width: 'clamp(290px, 26vw, 385px)',
              height: 'clamp(370px, 33vw, 480px)',
            }}
          >
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              style={{
                width: '100%',
                height: '100%',
                position: 'relative',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Front Portrait Face */}
              <div
                onClick={() => {
                  p5Audio.playSummon();
                  setIsFlipped(true);
                }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  backfaceVisibility: 'hidden',
                  background: 'var(--p5-red)',
                  border: '4px solid #FFFFFF',
                  boxShadow: '12px 12px 0 #000',
                  padding: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                  cursor: 'pointer',
                }}
              >
                <div
                  className="font-display"
                  style={{
                    background: '#08080A',
                    color: '#FFF',
                    padding: '6px 12px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '8px',
                    fontSize: '1.05rem',
                  }}
                >
                  <span>00 THE FOOL</span>
                  <span style={{ color: 'var(--p5-gold)' }}>WILD CARD</span>
                </div>
                <div style={{ position: 'relative', flex: 1, overflow: 'hidden', background: '#000' }}>
                  <img
                    src="assets/images/avatar.jpeg"
                    alt="Aldino Zahri Ramadhan"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 25%',
                      filter: 'url(#p5-anime-ink)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 10,
                      left: 10,
                      right: 10,
                      background: '#08080A',
                      border: '2px solid #FFF',
                      boxShadow: '4px 4px 0 var(--p5-red)',
                      padding: '8px 12px',
                      transform: 'skewX(-6deg)',
                    }}
                  >
                    <div className="font-display" style={{ fontSize: '1.22rem' }}>
                      ALDINO ZAHRI
                    </div>
                    <div className="font-mono-p5" style={{ fontSize: '0.66rem', color: 'var(--p5-gold)' }}>
                      TAP TO SUMMON 3D JOKER (REN AMAMIYA) ↻
                    </div>
                  </div>
                </div>
              </div>

              {/* Back Face: Interactive 3D Ren Amamiya / Joker Stage */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  background: '#050508',
                  border: '4px solid var(--p5-gold)',
                  boxShadow: '12px 12px 0 var(--p5-red)',
                  padding: '8px',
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
                    marginBottom: '6px',
                    fontSize: '1.05rem',
                  }}
                >
                  <span>3D REN AMAMIYA</span>
                  <span>JOKER</span>
                </div>
                <div style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
                  {isFlipped && <Joker3DCardStage />}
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
            style={{ padding: '9px 18px', fontSize: '0.88rem' }}
          >
            <img src="assets/p5r/change-arrow.png" alt="" style={{ height: '24px', width: 'auto' }} />
            <RefreshCw size={15} />
            <span>{isFlipped ? 'RETURN TO REAL FORM' : 'SUMMON 3D JOKER (REN AMAMIYA)'}</span>
          </button>

          {/* Official Brand Logo Core Stack Row */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '10px',
              maxWidth: '460px',
            }}
          >
            {CORE_STACK_PILLS.map((tech) => (
              <motion.div
                key={tech.label}
                whileHover={{ y: -3, scale: 1.06 }}
                onMouseEnter={() => p5Audio.playHoverTick(720)}
                className="font-mono-p5"
                style={{
                  background: '#08080A',
                  color: '#FFF',
                  border: `2px solid ${tech.color}`,
                  boxShadow: '3px 3px 0 #000',
                  padding: '6px 13px',
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  transform: 'skewX(-8deg)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <img src={tech.logo} alt={tech.label} width={22} height={22} className="p5-logo-pop" />
                <span>{tech.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ZONE 2: P5 SOCIAL STATS STAR + SYMMETRIC 2x2 FACTUAL SUMMARY */}
      <div
        className="p5-solid-card"
        style={{
          padding: 'clamp(20px, 3.5vw, 32px)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '28px',
          alignItems: 'center',
          position: 'relative',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img
              src="assets/p5r/level-up.png"
              alt="Max Level Up!"
              style={{ height: '38px', width: 'auto', filter: 'drop-shadow(3px 3px 0 #000)' }}
            />
            <span className="font-mono-p5" style={{ fontSize: '0.72rem', color: 'var(--p5-gold)', fontWeight: 800 }}>
              SOCIAL PARAMETERS
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <svg viewBox="0 0 350 310" width="250" style={{ overflow: 'visible', maxWidth: '100%' }}>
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
                const lp = pt(i, 1.32);
                return (
                  <g key={s.label}>
                    <circle cx={p.x} cy={p.y} r={hoveredStat === i ? 7 : 5} fill="var(--p5-gold)" stroke="#000" strokeWidth="2" />
                    <text
                      x={lp.x}
                      y={lp.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill={hoveredStat === i ? 'var(--p5-gold)' : '#FFFFFF'}
                      stroke="#000000"
                      strokeWidth="4"
                      style={{
                        paintOrder: 'stroke',
                        fontFamily: "'Anton', sans-serif",
                        fontSize: '15px',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {s.label.toUpperCase()}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: '1 1 200px', width: '100%' }}>
              {SOCIAL_STATS.map((s, i) => (
                <div
                  key={s.label}
                  onMouseEnter={() => {
                    setHoveredStat(i);
                    p5Audio.playHoverTick(680 + i * 40);
                  }}
                  onMouseLeave={() => setHoveredStat(null)}
                  className="font-mono-p5"
                  style={{
                    background: hoveredStat === i ? 'var(--p5-red)' : '#121218',
                    border: '1.5px solid rgba(255,255,255,0.28)',
                    padding: '6px 12px',
                    fontSize: '0.76rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    transform: 'skewX(-6deg)',
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ fontWeight: 800 }}>{s.label.toUpperCase()}</span>
                  <span style={{ color: 'var(--p5-gold)', fontWeight: 800 }}>{s.rank}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Symmetric 2x2 Grounded Cards with Authentic Result Stamp */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
            <img
              src="assets/p5r/result-arrow.png"
              alt="Result"
              style={{ height: '42px', width: 'auto', filter: 'drop-shadow(3px 3px 0 #000)' }}
            />
            <img
              src="assets/p5r/rank-max.png"
              alt="Rank Max"
              style={{ height: '28px', width: 'auto', filter: 'drop-shadow(3px 3px 0 #000)' }}
            />
          </div>
          <div className="p5-highlights-grid">
            {GROUNDED_HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.04, y: -3 }}
                style={{
                  background: idx % 2 === 0 ? 'var(--p5-red)' : '#121218',
                  border: '2.5px solid #FFFFFF',
                  boxShadow: '5px 5px 0 #000',
                  padding: '15px 16px',
                  transform: 'skewX(-5deg)',
                }}
              >
                <div className="font-mono-p5" style={{ fontSize: '0.68rem', color: 'var(--p5-gold)', fontWeight: 800 }}>
                  ★ {item.label}
                </div>
                <div className="font-display" style={{ fontSize: '1.3rem', color: '#FFF', marginTop: 4 }}>
                  {item.value}
                </div>
                <div className="font-mono-p5" style={{ fontSize: '0.7rem', color: '#E5E7EB', marginTop: 3 }}>
                  {item.detail}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
