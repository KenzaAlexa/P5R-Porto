import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Film, Play, X } from 'lucide-react';
import { PALACE_PROJECTS } from '../../data/portfolioData';
import { RansomText } from '../RansomText';
import { p5Audio } from '../../utils/p5Audio';

export const PalacesScene: React.FC = () => {
  const [reelOpen, setReelOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const vfxProject = PALACE_PROJECTS.find((p) => p.hasVideoReel);

  const openReel = () => {
    p5Audio.playAllOutCutIn();
    setReelOpen(true);
    setTimeout(() => {
      videoRef.current?.play().catch(() => {});
    }, 180);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
        <RansomText text="TARGET PALACES" size="lg" variant="mixed" />
        <span
          className="font-mono-p5 p5-blade"
          style={{ background: '#08080A', color: 'var(--p5-gold)', padding: '6px 16px', fontSize: '0.74rem', fontWeight: 800 }}
        >
          ★ 3 TREASURES SECURED
        </span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 275px), 1fr))',
          gap: '22px',
        }}
      >
        {PALACE_PROJECTS.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6, scale: 1.02 }}
            onMouseEnter={() => p5Audio.playHoverTick(620 + idx * 50)}
            className="p5-torn-panel"
            style={{
              background: '#08080A',
              padding: '16px',
              filter: 'drop-shadow(9px 9px 0 var(--p5-red)) drop-shadow(-2px -2px 0 #FFF)',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <div
              className="font-mono-p5"
              style={{
                background: 'var(--p5-red)',
                color: '#FFF',
                padding: '5px 12px',
                fontSize: '0.66rem',
                fontWeight: 800,
                display: 'flex',
                justifyContent: 'space-between',
                clipPath: 'polygon(2% 0%, 100% 4%, 98% 100%, 0% 94%)',
              }}
            >
              <span>{project.codeName}</span>
              <span style={{ color: 'var(--p5-gold)' }}>{project.securityLevel}</span>
            </div>

            <div
              onClick={project.hasVideoReel ? openReel : undefined}
              style={{
                position: 'relative',
                height: '180px',
                overflow: 'hidden',
                clipPath: 'polygon(0 4%, 100% 0, 98% 96%, 2% 100%)',
                cursor: project.hasVideoReel ? 'pointer' : 'default',
                background: '#000',
              }}
            >
              <img
                src={project.image}
                alt={project.title}
                onError={(e) => {
                  if (project.fallbackImage) {
                    (e.currentTarget as HTMLImageElement).src = project.fallbackImage;
                  }
                }}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div
                className="font-display"
                style={{
                  position: 'absolute',
                  top: 10,
                  left: 10,
                  background: '#08080A',
                  color: 'var(--p5-gold)',
                  padding: '3px 10px',
                  fontSize: '0.78rem',
                  transform: 'skewX(-10deg)',
                }}
              >
                {project.badge}
              </div>

              {project.hasVideoReel && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(0,0,0,0.34)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: '50%',
                      background: 'var(--p5-red)',
                      border: '3px solid #FFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Play size={22} fill="#FFF" color="#FFF" />
                  </div>
                </div>
              )}
            </div>

            {/* Official Logo Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
              {project.tags.map((t) => (
                <span
                  key={t.label}
                  className="font-mono-p5"
                  style={{
                    background: '#16161C',
                    color: 'var(--p5-gold)',
                    padding: '4px 9px',
                    fontSize: '0.7rem',
                    border: '1px solid rgba(255,255,255,0.28)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  {t.logo && (
                    <img src={t.logo} alt={t.label} width={14} height={14} style={{ objectFit: 'contain' }} />
                  )}
                  <span>{t.label}</span>
                </span>
              ))}
            </div>

            <h3 className="font-display" style={{ fontSize: '1.42rem' }}>
              {project.title}
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#D1D5DB', lineHeight: 1.55, flex: 1 }}>
              {project.description}
            </p>

            {project.hasVideoReel ? (
              <button onClick={openReel} className="p5-cmd-btn" style={{ width: '100%' }}>
                <Film size={16} />
                <span>WATCH 4K VFX REEL ▶</span>
              </button>
            ) : (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => p5Audio.playMenuSelect()}
                className="p5-cmd-btn"
                style={{ width: '100%' }}
              >
                <span>INFILTRATE SITE</span>
                <ExternalLink size={16} />
              </a>
            )}
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {reelOpen && vfxProject && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            className="p5-torn-panel"
            style={{
              background: '#08080A',
              padding: '20px',
              filter: 'drop-shadow(12px 12px 0 var(--p5-gold)) drop-shadow(-3px -3px 0 var(--p5-red))',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
              <div>
                <div className="font-mono-p5" style={{ color: 'var(--p5-gold)', fontSize: '0.72rem', fontWeight: 800 }}>
                  [ 🎬 4K CINEMATIC VFX SHOWCASE // ALDINO STUDIOS ]
                </div>
                <h3 className="font-display" style={{ fontSize: '1.45rem' }}>
                  3D Sports Event Bumper &amp; CGI Motion Breakdown
                </h3>
              </div>
              <button
                onClick={() => {
                  videoRef.current?.pause();
                  setReelOpen(false);
                }}
                className="p5-cmd-btn p5-cmd-btn-black"
                style={{ padding: '8px 14px', fontSize: '0.84rem' }}
              >
                <X size={15} />
                <span>CLOSE</span>
              </button>
            </div>

            <video
              ref={videoRef}
              controls
              playsInline
              preload="metadata"
              poster={vfxProject.image}
              style={{ width: '100%', maxHeight: '480px', background: '#000' }}
            >
              {vfxProject.videoSources?.map((src) => (
                <source key={src} src={src} type="video/mp4" />
              ))}
            </video>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '14px' }}>
              {vfxProject.vfxBreakdown?.map((item) => (
                <span
                  key={item}
                  className="font-mono-p5 p5-blade"
                  style={{ background: 'var(--p5-red)', color: '#FFF', padding: '4px 12px', fontSize: '0.72rem' }}
                >
                  ✦ {item}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
