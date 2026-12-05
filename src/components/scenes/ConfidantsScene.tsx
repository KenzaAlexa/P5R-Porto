import React from 'react';
import { motion } from 'framer-motion';
import { CONFIDANT_EXPERIENCE } from '../../data/portfolioData';
import { RansomText } from '../RansomText';
import { p5Audio } from '../../utils/p5Audio';

export const ConfidantsScene: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
    >
      <RansomText text="CONFIDANT RANKS" size="lg" variant="mixed" />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {CONFIDANT_EXPERIENCE.map((exp, idx) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ x: 6 }}
            onMouseEnter={() => p5Audio.playHoverTick(680 + idx * 60)}
            className="p5-solid-card"
            style={{ padding: '24px' }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, marginBottom: 8 }}>
              <span className="font-mono-p5" style={{ color: '#00E5FF', fontSize: '0.76rem', fontWeight: 700 }}>
                commit {exp.commitHash} ({exp.branchTag})
              </span>
              <span
                className="font-mono-p5"
                style={{
                  background: 'var(--p5-red)',
                  color: '#FFF',
                  border: '1.5px solid #FFF',
                  padding: '3px 12px',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  transform: 'skewX(-8deg)',
                }}
              >
                {exp.period}
              </span>
            </div>

            <div className="font-mono-p5" style={{ color: 'var(--p5-gold)', fontSize: '0.74rem', fontWeight: 800 }}>
              {exp.arcanaName}
            </div>

            <h2 className="font-display" style={{ fontSize: 'clamp(1.45rem, 3.2vw, 1.8rem)', marginTop: 4 }}>
              {exp.role}
            </h2>
            <div className="font-condensed" style={{ color: 'var(--p5-red)', fontSize: '1.1rem', marginBottom: 10 }}>
              {exp.organization}
            </div>

            <p style={{ color: '#E5E7EB', lineHeight: 1.65, marginBottom: 16, fontSize: '0.94rem' }}>
              {exp.description}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {exp.tags.map((t) => (
                  <span
                    key={t.label}
                    className="font-mono-p5"
                    style={{
                      background: '#16161C',
                      color: '#FFF',
                      border: '1.5px solid rgba(255,255,255,0.3)',
                      padding: '4px 12px',
                      fontSize: '0.72rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      transform: 'skewX(-6deg)',
                    }}
                  >
                    {t.logo && (
                      <img src={t.logo} alt={t.label} width={14} height={14} style={{ objectFit: 'contain' }} />
                    )}
                    <span>{t.label}</span>
                  </span>
                ))}
              </div>
              <div style={{ color: 'var(--p5-gold)', fontSize: '0.95rem', letterSpacing: 2 }}>
                {'★'.repeat(exp.rank)} <span className="font-display" style={{ color: '#FFF' }}>MAX</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
