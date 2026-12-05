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
import { P5StarBurstSVG } from '../P5AssetsSVG';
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

  const featuredSpot = PALACE_PROJECTS[spotIdx];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}
    >
      {/* ZONE 1: BIG BOLD P5R STAGE (Unboxed giant typography + Crisp dark strips behind body) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: '34px',
          alignItems: 'center',
        }}
      >
        {/* LEFT: Big Hero Headline + Comic Strips + Dialogue Box */}
        <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <P5StarBurstSVG size={28} fill="var(--p5-gold)" stroke="#000" />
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
              fontSize: 'clamp(1.85rem, 3.4vw, 3.25rem)',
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
              background: 'rgba(8, 8, 11, 0.94)',
              border: '3px solid #FFFFFF',
              boxShadow: '6px 6px 0 var(--p5-red)',
              padding: '14px 18px',
              maxWidth: '580px',
            }}
          >
            <p style={{ color: '#F3F4F6', fontSize: '0.98rem', lineHeight: 1.65 }}>
              {PROFILE.summary}
            </p>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', paddingTop: '4px' }}>
            <button onClick={() => onNavigate('calling')} className="p5-cmd-btn">
              <span>CONTACT ME</span>
              <ArrowRight size={17} />
            </button>

            <button
              onClick={() =>
                onTriggerShowtime("IT'S SHOWTIME!", 'BACKEND SYSTEMS & 3D VFX BY ALDINO', 'ALL-OUT ATTACK')
              }
              className="p5-cmd-btn p5-cmd-btn-gold"
            >
              <span>★ ALL-OUT CUT-IN</span>
            </button>
          </div>

          {/* Interactive P5 Dialogue Box with Ren Amamiya Side-Profile Cutout! */}
          <div
            style={{
              marginTop: '10px',
              position: 'relative',
              background: '#08080A',
              border: '3.5px solid #FFFFFF',
              boxShadow: '7px 7px 0 var(--p5-red), 11px 11px 0 #000',
              padding: '16px 18px',
              maxWidth: '580px',
              display: 'flex',
              gap: '14px',
              alignItems: 'center',
            }}
          >
            <img
              src="assets/images/joker-dialogue.png"
              alt="Ren Amamiya"
              className="p5-hide-sm"
              style={{
                width: 68,
                height: 88,
                objectFit: 'contain',
                background: 'var(--p5-red)',
                border: '2px solid #FFF',
                flexShrink: 0,
              }}
            />

            <div style={{ flex: 1, minWidth: 0 }}>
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
                <span
                  className="font-p5-menu"
                  style={{
                    background: 'var(--p5-gold)',
                    color: '#000',
                    padding: '2px 10px',
                    fontSize: '0.88rem',
                    transform: 'skewX(-10deg)',
                  }}
                >
                  ★ FEATURED BUILD ({spotIdx + 1}/{PALACE_PROJECTS.length})
                </span>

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
              <p style={{ fontSize: '0.85rem', color: '#D1D5DB', lineHeight: 1.5, margin: '4px 0 10px' }}>
                {featuredSpot.description}
              </p>

              {featuredSpot.liveUrl ? (
                <a
                  href={featuredSpot.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => p5Audio.playMenuSelect()}
                  className="p5-cmd-btn"
                  style={{ padding: '7px 14px', fontSize: '0.8rem' }}
                >
                  <span>OPEN LIVE SITE</span>
                  <ExternalLink size={14} />
                </a>
              ) : (
                <button
                  onClick={() => onNavigate('palaces')}
                  className="p5-cmd-btn"
                  style={{ padding: '7px 14px', fontSize: '0.8rem' }}
                >
                  <span>WATCH IN PALACES ▶</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT: Giant Wild Card + Real 3D Ren Amamiya (Joker) Interactive Stage! */}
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
                  className="font-p5-menu"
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

              {/* Back Face: TRUE 3D INTERACTIVE REN AMAMIYA / JOKER WEBGL STAGE! */}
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
                  className="font-p5-menu"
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
            <RefreshCw size={15} />
            <span>{isFlipped ? 'RETURN TO REAL FORM' : 'SUMMON 3D JOKER (REN AMAMIYA)'}</span>
          </button>

          {/* Clean Core Stack Row */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '10px',
              maxWidth: '400px',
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
                  padding: '5px 11px',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  transform: 'skewX(-8deg)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                }}
              >
                <img src={tech.logo} alt={tech.label} width={16} height={16} style={{ objectFit: 'contain' }} />
                <span>{tech.label}</span>
              </motion.div>
            ))}
          </div>

          {/* Image 4 Style Battle Command Wedges */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(136px, 1fr))',
              gap: '10px',
              width: 'min(380px, 100%)',
            }}
          >
            {[
              { sym: '△', label: 'PERSONA', jp: 'スキルを見る', color: '#22C55E', target: 'persona' as SceneId },
              { sym: '□', label: 'PALACES', jp: 'パレスへ', color: '#EC4899', target: 'palaces' as SceneId },
              { sym: '○', label: 'ORACLE', jp: 'ナビを起動', color: '#E60012', target: 'oracle' as SceneId },
              { sym: '✕', label: 'CALLING', jp: '予告状を送る', color: '#38BDF8', target: 'calling' as SceneId },
            ].map((cmd, idx) => (
              <motion.button
                key={cmd.label}
                onClick={() => onNavigate(cmd.target)}
                onMouseEnter={() => p5Audio.playHoverTick(680 + idx * 45)}
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.96 }}
                style={{
                  background: '#08080A',
                  color: '#FFFFFF',
                  border: '2.5px solid #FFFFFF',
                  boxShadow: '5px 5px 0 var(--p5-red)',
                  padding: '8px 12px',
                  transform: idx % 2 === 0 ? 'skewX(-10deg) rotate(-2deg)' : 'skewX(-10deg) rotate(2deg)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  textAlign: 'left',
                }}
              >
                <span
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    border: `2px solid ${cmd.color}`,
                    color: cmd.color,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.78rem',
                    fontWeight: 900,
                    flexShrink: 0,
                  }}
                >
                  {cmd.sym}
                </span>
                <div>
                  <div className="font-p5-menu" style={{ fontSize: '1.02rem', lineHeight: 1 }}>
                    {cmd.label}
                  </div>
                  <div className="font-mono-p5" style={{ fontSize: '0.58rem', color: 'var(--p5-gold)' }}>
                    {cmd.jp}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* ZONE 2: GROUNDED SUMMARY + SOCIAL STATS STAR */}
      <div
        className="p5-solid-card"
        style={{
          padding: 'clamp(20px, 3.5vw, 30px)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))',
          gap: '28px',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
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
                  border: '1.5px solid rgba(255,255,255,0.25)',
                  padding: '6px 12px',
                  fontSize: '0.74rem',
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

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))',
            gap: '12px',
          }}
        >
          {GROUNDED_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.04, y: -3 }}
              style={{
                background: idx % 2 === 0 ? 'var(--p5-red)' : '#121218',
                border: '2px solid #FFFFFF',
                boxShadow: '4px 4px 0 #000',
                padding: '13px 14px',
                transform: 'skewX(-6deg)',
              }}
            >
              <div className="font-mono-p5" style={{ fontSize: '0.64rem', color: 'var(--p5-gold)', fontWeight: 800 }}>
                ★ {item.label}
              </div>
              <div className="font-display" style={{ fontSize: '1.22rem', color: '#FFF', marginTop: 4 }}>
                {item.value}
              </div>
              <div className="font-mono-p5" style={{ fontSize: '0.66rem', color: '#E5E7EB', marginTop: 2 }}>
                {item.detail}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
