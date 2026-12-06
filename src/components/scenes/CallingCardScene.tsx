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
      `MESSAGE RECEIVED FROM ${name.toUpperCase() || 'VISITOR'}`,
      'TAKE YOUR HEART'
    );
    onShowToast(`★ Calling Card sent cleanly, ${name || 'Friend'}!`);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setSent(false), 3200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
    >
      <div
        style={{
          background: 'var(--p5-red)',
          border: '5px solid #FFFFFF',
          boxShadow: '12px 12px 0 #000',
          padding: 'clamp(22px, 4vw, 42px)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="p5-halftone-dark" style={{ position: 'absolute', inset: 0, opacity: 0.25, pointerEvents: 'none' }} />

        <img
          src="assets/p5r/p5-lightning-crack.png"
          alt=""
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '44%',
            top: '-10%',
            height: '120%',
            width: 'auto',
            opacity: 0.22,
            pointerEvents: 'none',
          }}
        />

        <div style={{ position: 'absolute', right: -20, bottom: -20, opacity: 0.2, pointerEvents: 'none' }}>
          <PhantomThievesLogoSVG size={230} />
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))',
            gap: '28px',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: 14 }}>
              <RansomText text="TAKE YOUR HEART" size="lg" variant="white" />
              <img
                src="assets/p5r/p5-never-see-it-coming.png"
                alt="You'll Never See It Coming"
                style={{ height: '58px', width: 'auto', filter: 'drop-shadow(4px 4px 0 #000)' }}
              />
            </div>

            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(1.7rem, 3.2vw, 2.35rem)',
                lineHeight: 1.05,
                color: '#FFF',
                textShadow: '4px 4px 0 #000',
                marginBottom: 12,
              }}
            >
              GOT A PROJECT OR ROLE TO DISCUSS?
            </h2>

            <p style={{ color: '#FFF', lineHeight: 1.65, marginBottom: 20 }}>
              Reach out directly for backend development, 3D event visuals, or collaboration with HMJ MI Polsri.
            </p>

            <div
              style={{
                background: '#08080A',
                border: '2.5px solid #FFF',
                boxShadow: '5px 5px 0 #000',
                padding: '10px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
                flexWrap: 'wrap',
                marginBottom: 18,
                transform: 'skewX(-6deg)',
              }}
            >
              <span className="font-mono-p5" style={{ color: 'var(--p5-gold)', fontSize: '0.86rem', fontWeight: 800 }}>
                {PROFILE.email}
              </span>
              <button
                onClick={handleCopy}
                className="p5-cmd-btn p5-cmd-btn-gold"
                style={{ padding: '6px 12px', fontSize: '0.82rem' }}
              >
                <Copy size={13} />
                <span>COPY</span>
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
              <img
                src="assets/p5r/sns.png"
                alt="SNS"
                style={{ height: '36px', width: 'auto', filter: 'drop-shadow(3px 3px 0 #000)' }}
              />
              {PROFILE.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => p5Audio.playMenuSelect()}
                  className="p5-cmd-btn p5-cmd-btn-black"
                  style={{ padding: '10px 16px', fontSize: '0.9rem' }}
                >
                  <img src={s.icon} alt={s.name} width={22} height={22} className="p5-social-icon" />
                  <span>{s.name}</span>
                </a>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="p5-solid-card"
            style={{
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <div>
              <label className="font-mono-p5" style={{ display: 'block', fontSize: '0.72rem', color: 'var(--p5-gold)', marginBottom: 4, fontWeight: 800 }}>
                YOUR NAME
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aldino"
                style={{ width: '100%', background: '#14141A', color: '#FFF', border: '2px solid #FFF', padding: '10px 12px', outline: 'none' }}
              />
            </div>

            <div>
              <label className="font-mono-p5" style={{ display: 'block', fontSize: '0.72rem', color: 'var(--p5-gold)', marginBottom: 4, fontWeight: 800 }}>
                YOUR EMAIL
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. name@company.com"
                style={{ width: '100%', background: '#14141A', color: '#FFF', border: '2px solid #FFF', padding: '10px 12px', outline: 'none' }}
              />
            </div>

            <div>
              <label className="font-mono-p5" style={{ display: 'block', fontSize: '0.72rem', color: 'var(--p5-gold)', marginBottom: 4, fontWeight: 800 }}>
                MESSAGE
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project or role..."
                style={{ width: '100%', background: '#14141A', color: '#FFF', border: '2px solid #FFF', padding: '10px 12px', outline: 'none' }}
              />
            </div>

            <button type="submit" className="p5-cmd-btn" style={{ width: '100%' }}>
              {sent ? <CheckCircle2 size={17} /> : <Send size={17} />}
              <span>{sent ? 'CALLING CARD SENT!' : 'DISPATCH CALLING CARD'}</span>
              <img src="assets/p5r/talk.png" alt="" style={{ height: '24px', width: 'auto' }} />
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
};
