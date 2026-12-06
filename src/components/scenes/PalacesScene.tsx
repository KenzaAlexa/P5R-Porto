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
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <RansomText text="TARGET PALACES" size="lg" variant="mixed" />
          <img
            src="assets/p5r/steal.png"
            alt="Steal"
            style={{ height: '36px', width: 'auto', filter: 'drop-shadow(3px 3px 0 #000)' }}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img
            src="assets/p5r/item-crown.png"
            alt="Treasure Item"
            style={{ height: '42px', width: 'auto', filter: 'drop-shadow(2px 2px 0 #000)' }}
          />
          <span
            className="font-mono-p5"
            style={{
              background: '#08080A',
              color: 'var(--p5-gold)',
              border: '2px solid #FFF',
              padding: '6px 14px',
              fontSize: '0.74rem',
              fontWeight: 800,
              transform: 'skewX(-10deg)',
            }}
          >
            ★ PRODUCTION PROJECTS &amp; REPOS
          </span>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 285px), 1fr))',
          gap: '24px',
        }}
      >
        {PALACE_PROJECTS.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6 }}
            onMouseEnter={() => p5Audio.playHoverTick(620 + idx * 50)}
            className="p5-solid-card"
            style={{
              padding: '18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            {/* Header Strip */}
            <div
              className="font-mono-p5"
              style={{
                background: 'var(--p5-red)',
                color: '#FFF',
                padding: '5px 12px',
                fontSize: '0.68rem',
                fontWeight: 800,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                transform: 'skewX(-6deg)',
              }}
            >
              <span>{project.codeName} • {project.badge}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--p5-gold)' }}>
                <img src="assets/p5r/alert-bang.png" alt="!" style={{ height: '24px', width: 'auto' }} />
                <span>{project.securityLevel}</span>
              </span>
            </div>

            {/* Clean Unobstructed Thumbnail (NO badge overlapping "Indonesia Travel"!) */}
            <div
              onClick={project.hasVideoReel ? openReel : undefined}
              style={{
                position: 'relative',
                height: '185px',
                overflow: 'hidden',
                border: '2px solid #FFF',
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

              {project.hasVideoReel && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(0,0,0,0.3)',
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

            {/* Tech Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {project.tags.map((t) => (
                <span
                  key={t.label}
                  className="font-mono-p5"
                  style={{
                    background: '#16161C',
                    color: 'var(--p5-gold)',
                    padding: '5px 11px',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    border: '1.5px solid rgba(255,255,255,0.34)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                  }}
                >
                  {t.logo && (
                    <img src={t.logo} alt={t.label} width={20} height={20} className="p5-logo-pop" />
                  )}
                  <span>{t.label}</span>
                </span>
              ))}
            </div>

            <h3 className="font-display" style={{ fontSize: '1.42rem' }}>
              {project.title}
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#D1D5DB', lineHeight: 1.55 }}>
              {project.description}
            </p>

            {/* Technical Architecture & Problem Solved Breakdown (Backend Engineer Proof!) */}
            <div
              style={{
                background: '#111218',
                borderLeft: '3.5px solid var(--p5-red)',
                padding: '10px 12px',
                fontSize: '0.76rem',
                lineHeight: 1.5,
                flex: 1,
              }}
              className="font-mono-p5"
            >
              <div style={{ color: 'var(--p5-gold)', fontWeight: 800, marginBottom: 3 }}>
                STACK: {project.architecture}
              </div>
              <div style={{ color: '#D1D5DB' }}>{project.solvedProblem}</div>
            </div>

            {/* Action Buttons: Live Preview / Video + GitHub Repo */}
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '4px' }}>
              {project.hasVideoReel ? (
                <button onClick={openReel} className="p5-cmd-btn" style={{ flex: 1 }}>
                  <Film size={16} />
                  <span>WATCH 4K VFX REEL</span>
                  <img src="assets/p5r/check.png" alt="" style={{ height: '21px', width: 'auto' }} />
                </button>
              ) : (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => p5Audio.playMenuSelect()}
                  className="p5-cmd-btn"
                  style={{ flex: 1, padding: '10px 14px', fontSize: '0.88rem' }}
                >
                  <img src="assets/p5r/check.png" alt="" style={{ height: '21px', width: 'auto' }} />
                  <span>LIVE PREVIEW</span>
                  <ExternalLink size={15} />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => p5Audio.playMenuSelect()}
                  className="p5-cmd-btn p5-cmd-btn-black"
                  style={{ padding: '10px 14px', fontSize: '0.86rem' }}
                >
                  <img src="assets/icons/github.svg" alt="GitHub" width={20} height={20} className="p5-social-icon" />
                  <span>REPO</span>
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {reelOpen && vfxProject && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            className="p5-solid-card"
            style={{ padding: '22px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
              <div>
                <div className="font-mono-p5" style={{ color: 'var(--p5-gold)', fontSize: '0.72rem', fontWeight: 800 }}>
                  ★ VFX SHOWCASE — ALDINO STUDIOS
                </div>
                <h3 className="font-display" style={{ fontSize: '1.45rem' }}>
                  3D Sports Event Bumper &amp; Motion Breakdown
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
                  className="font-mono-p5"
                  style={{
                    background: 'var(--p5-red)',
                    color: '#FFF',
                    border: '1.5px solid #FFF',
                    padding: '4px 12px',
                    fontSize: '0.72rem',
                    transform: 'skewX(-8deg)',
                  }}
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
