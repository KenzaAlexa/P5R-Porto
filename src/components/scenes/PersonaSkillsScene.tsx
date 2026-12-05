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
      style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
    >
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

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {FILTERS.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                onClick={() => handleFilterChange(f.key)}
                className={`p5-cmd-btn ${active ? 'p5-cmd-btn-gold' : 'p5-cmd-btn-black'}`}
                style={{ padding: '8px 16px', fontSize: '0.82rem' }}
              >
                <span>{f.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '24px',
          alignItems: 'start',
        }}
      >
        {/* LEFT: Inspected Skill Card — Grounded Practical Use Case instead of AI % */}
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="p5-solid-card"
          style={{ padding: '24px', position: 'relative' }}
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
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '12px',
                border: `2.5px solid ${selected.accentColor}`,
                boxShadow: '4px 4px 0 var(--p5-red)',
                transform: 'rotate(-4deg)',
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

          {/* Real Production Usage Box (No arbitrary 94% progress bar!) */}
          <div
            style={{
              background: '#121218',
              border: '2px solid rgba(255,255,255,0.28)',
              padding: '10px 14px',
              marginBottom: '18px',
              transform: 'skewX(-6deg)',
            }}
          >
            <div className="font-mono-p5" style={{ fontSize: '0.68rem', color: 'var(--p5-gold)', fontWeight: 800 }}>
              ★ PRODUCTION USE CASE
            </div>
            <div className="font-mono-p5" style={{ fontSize: '0.84rem', color: '#FFF', marginTop: 3 }}>
              {selected.usageFocus}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {selected.comboTags.map((tag) => (
              <span
                key={tag}
                className="font-mono-p5"
                style={{
                  background: 'var(--p5-red)',
                  color: '#FFF',
                  border: '1.5px solid #FFF',
                  padding: '5px 11px',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  transform: 'skewX(-8deg)',
                }}
              >
                <Sparkles size={11} style={{ display: 'inline', marginRight: 5 }} />
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* RIGHT: Skill Selection Slots showing Role Tier (no fake percentages!) */}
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
                whileHover={{ x: 6 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  border: '2.5px solid #FFFFFF',
                  cursor: 'pointer',
                  textAlign: 'left',
                  padding: '12px 18px',
                  background: isSel ? 'var(--p5-red)' : '#0B0B0F',
                  color: '#FFFFFF',
                  boxShadow: isSel ? '6px 6px 0 #000' : '4px 4px 0 var(--p5-red)',
                  transform: 'skewX(-6deg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0, transform: 'skewX(6deg)' }}>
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

                <div
                  className="font-mono-p5"
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    color: '#08080A',
                    background: 'var(--p5-gold)',
                    padding: '3px 8px',
                    flexShrink: 0,
                    transform: 'skewX(6deg)',
                    border: '1.5px solid #000',
                  }}
                >
                  {skill.tier.split(' ')[0]}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};
