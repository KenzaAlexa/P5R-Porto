import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Send, CheckCircle2 } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { PhantomThievesLogoSVG } from '../P5AssetsSVG';
import { RansomText } from '../RansomText';
import { p5Audio } from '../../utils/p5Audio';

interface CallingCardSceneProps {
  onShowToast: (msg: string) => void;
  onTriggerShowtime: (headline: string, subline: string, tag?: string) => void;
}

export const CallingCardScene: React.FC<CallingCardSceneProps> = ({
  onShowToast,
  onTriggerShowtime,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleCopy = () => {
    p5Audio.playRankUp();
    navigator.clipboard
      .writeText(PROFILE.email)
      .then(() => onShowToast(`★ EMAIL COPIED: ${PROFILE.email}`))
      .catch(() => onShowToast(PROFILE.email));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    onTriggerShowtime(
      'CALLING CARD SENT!',
      `WE WILL STEAL THE SPOTLIGHT WITH ${name.toUpperCase() || 'YOU'}`,
      'TAKE YOUR HEART'
    );
    onShowToast(`★ Calling Card dispatched cleanly, ${name || 'Phantom'}!`);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setSent(false), 3200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
    >
      {/* Torn Crimson Calling Card Container */}
      <div
        className="p5-torn-panel"
        style={{
          background: 'var(--p5-red)',
          padding: 'clamp(22px, 4vw, 44px)',
          filter: 'drop-shadow(12px 12px 0 #000) drop-shadow(-3px -3px 0 #FFF)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="p5-halftone-dark" style={{ position: 'absolute', inset: 0, opacity: 0.25, pointerEvents: 'none' }} />

        {/* Watermark Phantom Emblem */}
        <div style={{ position: 'absolute', right: -20, bottom: -20, opacity: 0.22, pointerEvents: 'none' }}>
          <PhantomThievesLogoSVG size={240} />
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))',
            gap: '26px',
            alignItems: 'center',
          }}
        >
          {/* Left: Calling Card Notice */}
          <div>
            <div style={{ marginBottom: 14 }}>
              <RansomText text="TAKE YOUR HEART" size="lg" variant="white" />
            </div>

            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(1.8rem, 3.4vw, 2.5rem)',
                lineHeight: 1.05,
                color: '#FFF',
                textShadow: '4px 4px 0 #000',
                marginBottom: 12,
              }}
            >
              SIR / MADAM — LET&apos;S BUILD SOMETHING UNFORGETTABLE.
            </h2>

            <p style={{ color: '#FFF', lineHeight: 1.65, marginBottom: 20 }}>
              Have a high-concurrency backend architecture challenge or a 4K CGI &amp; VFX vision? Send your Calling Card below or connect directly.
            </p>

            {/* Copyable Email Blade */}
            <div
              className="p5-blade"
              style={{
                background: '#08080A',
                padding: '10px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
                flexWrap: 'wrap',
                marginBottom: 18,
              }}
            >
              <span className="font-mono-p5" style={{ color: 'var(--p5-gold)', fontSize: '0.86rem', fontWeight: 800 }}>
                {PROFILE.email}
              </span>
              <button
                onClick={handleCopy}
                className="font-display"
                style={{
                  background: '#FFF',
                  color: '#000',
                  border: 'none',
                  padding: '5px 12px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <Copy size={13} />
                <span>COPY</span>
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {PROFILE.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => p5Audio.playMenuSelect()}
                  className="p5-cmd-btn p5-cmd-btn-black"
                  style={{ padding: '9px 15px', fontSize: '0.88rem' }}
                >
                  <img src={s.icon} alt={s.name} width={18} height={18} />
                  <span>{s.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Dispatch Form */}
          <form
            onSubmit={handleSubmit}
            className="p5-torn-panel"
            style={{
              background: '#08080A',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <div>
              <label className="font-mono-p5" style={{ display: 'block', fontSize: '0.72rem', color: 'var(--p5-gold)', marginBottom: 4, fontWeight: 800 }}>
                CODENAME // YOUR NAME
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Dino Phantom"
                style={{ width: '100%', background: '#14141A', color: '#FFF', border: '2px solid #FFF', padding: '10px 12px', outline: 'none' }}
              />
            </div>

            <div>
              <label className="font-mono-p5" style={{ display: 'block', fontSize: '0.72rem', color: 'var(--p5-gold)', marginBottom: 4, fontWeight: 800 }}>
                METANAV // YOUR EMAIL
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. dino@dev.com"
                style={{ width: '100%', background: '#14141A', color: '#FFF', border: '2px solid #FFF', padding: '10px 12px', outline: 'none' }}
              />
            </div>

            <div>
              <label className="font-mono-p5" style={{ display: 'block', fontSize: '0.72rem', color: 'var(--p5-gold)', marginBottom: 4, fontWeight: 800 }}>
                CALLING CARD PAYLOAD
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your backend scale or VFX vision..."
                style={{ width: '100%', background: '#14141A', color: '#FFF', border: '2px solid #FFF', padding: '10px 12px', outline: 'none' }}
              />
            </div>

            <button type="submit" className="p5-cmd-btn" style={{ width: '100%' }}>
              {sent ? <CheckCircle2 size={17} /> : <Send size={17} />}
              <span>{sent ? 'CALLING CARD SENT!' : 'DISPATCH CALLING CARD'}</span>
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
};
