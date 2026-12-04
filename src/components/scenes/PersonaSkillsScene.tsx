import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { PERSONA_SKILLS, SkillItem } from '../../data/portfolioData';
import { P5ElementBadgeSVG } from '../P5AssetsSVG';
import { RansomText } from '../RansomText';
import { p5Audio } from '../../utils/p5Audio';

const FILTERS: { key: 'all' | 'backend' | 'vfx' | 'cloud'; label: string }[] = [
  { key: 'all', label: 'ALL PERSONAS' },
  { key: 'backend', label: 'BACKEND & DB' },
  { key: 'vfx', label: 'VFX & 3D CGI' },
  { key: 'cloud', label: 'CLOUD & OPS' },
];

export const PersonaSkillsScene: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'backend' | 'vfx' | 'cloud'>('all');
  const filtered =
    filter === 'all' ? PERSONA_SKILLS : PERSONA_SKILLS.filter((s) => s.category === filter);

  const [selected, setSelected] = useState<SkillItem>(PERSONA_SKILLS[0]);

  const handleFilterChange = (nextKey: 'all' | 'backend' | 'vfx' | 'cloud') => {
    p5Audio.playMenuSelect();
    setFilter(nextKey);
    const nextList =
      nextKey === 'all'
        ? PERSONA_SKILLS
        : PERSONA_SKILLS.filter((s) => s.category === nextKey);
    if (nextList.length && !nextList.some((s) => s.id === selected.id)) {
      setSelected(nextList[0]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}
    >
      {/* Header + Filter Blades */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '14px',
        }}
      >
        <RansomText text="PERSONA SKILLS" size="lg" variant="mixed" />

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {FILTERS.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                onClick={() => handleFilterChange(f.key)}
                className="p5-cmd-btn"
                style={{
                  padding: '8px 14px',
                  fontSize: '0.8rem',
                  background: active ? 'var(--p5-gold)' : '#08080A',
                  color: active ? '#000' : '#FFF',
                }}
              >
                <span>{f.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* P5R Split Equip Screen (No mode="wait" or layout locks!) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '24px',
          alignItems: 'start',
        }}
      >
        {/* LEFT: Inspected Active Persona Card */}
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, x: -18, rotate: -1.5 }}
          animate={{ opacity: 1, x: 0, rotate: -0.8 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="p5-torn-panel"
          style={{
            background: '#08080A',
            padding: '24px',
            filter: 'drop-shadow(10px 10px 0 var(--p5-red)) drop-shadow(-2px -2px 0 #FFF)',
            position: 'relative',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
            <P5ElementBadgeSVG element={selected.element} />
            <span className="font-mono-p5" style={{ fontSize: '0.76rem', color: 'var(--p5-gold)', fontWeight: 800 }}>
              {selected.arcana}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '14px' }}>
            <div
              style={{
                width: 68,
                height: 68,
                background: '#14141A',
                clipPath: 'polygon(10% 0, 100% 8%, 90% 100%, 0 92%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '12px',
                border: `2px solid ${selected.accentColor}`,
                filter: `drop-shadow(4px 4px 0 var(--p5-red))`,
                flexShrink: 0,
              }}
            >
              <img
                src={selected.logo}
                alt={selected.name}
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </div>

            <div style={{ minWidth: 0 }}>
              <h2 className="font-display" style={{ fontSize: 'clamp(1.45rem, 3.2vw, 1.9rem)', lineHeight: 1.05 }}>
                {selected.name}
              </h2>
              <div className="font-mono-p5" style={{ fontSize: '0.72rem', color: '#00E5FF', marginTop: 4 }}>
                {selected.tier} • {selected.cost}
              </div>
            </div>
          </div>

          <p style={{ color: '#E5E7EB', lineHeight: 1.65, marginBottom: '18px', fontSize: '0.94rem' }}>
            {selected.description}
          </p>

          {/* Mastery Gauge */}
          <div style={{ marginBottom: '18px' }}>
            <div
              className="font-mono-p5"
              style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', marginBottom: 6 }}
            >
              <span>SKILL MASTERY</span>
              <span style={{ color: 'var(--p5-gold)', fontWeight: 800 }}>{selected.mastery}%</span>
            </div>
            <div style={{ height: 12, background: '#1F2937', transform: 'skewX(-14deg)', padding: 2 }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${selected.mastery}%` }}
                transition={{ duration: 0.45 }}
                style={{ height: '100%', background: 'linear-gradient(90deg, var(--p5-red), var(--p5-gold))' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {selected.comboTags.map((tag) => (
              <span
                key={tag}
                className="font-mono-p5 p5-blade"
                style={{
                  background: 'var(--p5-red)',
                  color: '#FFF',
                  padding: '5px 12px',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                }}
              >
                <Sparkles size={11} style={{ display: 'inline', marginRight: 5 }} />
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* RIGHT: Interactive Jagged Skill Blades with Official Logos */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filtered.map((skill, idx) => {
            const isSel = selected.id === skill.id;
            return (
              <motion.button
                key={skill.id}
                onClick={() => {
                  p5Audio.playMenuSelect();
                  setSelected(skill);
                }}
                onMouseEnter={() => {
                  p5Audio.playHoverTick(680 + idx * 45);
                  setSelected(skill);
                }}
                whileHover={{ x: 8, scale: 1.02 }}
                className="p5-blade"
                style={{
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  padding: '13px 18px',
                  background: isSel ? 'var(--p5-red)' : '#0B0B0F',
                  color: '#FFF',
                  filter: isSel
                    ? 'drop-shadow(7px 7px 0 #000) drop-shadow(-2px -2px 0 #FFF)'
                    : 'drop-shadow(4px 4px 0 var(--p5-red))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      background: '#08080A',
                      border: '2px solid rgba(255,255,255,0.45)',
                      padding: '6px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={skill.logo}
                      alt={skill.name}
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div className="font-display" style={{ fontSize: '1.12rem', lineHeight: 1.1 }}>
                      {skill.name}
                    </div>
                    <div className="font-mono-p5" style={{ fontSize: '0.66rem', color: isSel ? 'var(--p5-gold)' : '#9CA3AF', marginTop: 2 }}>
                      {skill.arcana} • {skill.element}
                    </div>
                  </div>
                </div>

                <div className="font-display" style={{ fontSize: '1.4rem', color: 'var(--p5-gold)', flexShrink: 0 }}>
                  {skill.mastery}%
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};
