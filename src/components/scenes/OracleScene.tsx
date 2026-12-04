import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { p5Audio } from '../../utils/p5Audio';
import { RansomText } from '../RansomText';
import { SceneId } from '../MetaverseScene3D';

interface OracleSceneProps {
  onTriggerShowtime: (headline: string, subline: string, tag?: string) => void;
  onToggleTheme: () => void;
  onNavigate: (scene: SceneId) => void;
  onShowToast: (msg: string) => void;
}

interface LogLine {
  id: number;
  prompt?: string;
  lines: { text: string; color?: string; bold?: boolean }[];
}

const CHIPS = [
  'help',
  'persona',
  'all out',
  'about',
  'skills',
  'projects',
  'cat resume',
  'velvet',
  'leblanc',
  'sudo hire',
  'clear',
];

export const OracleScene: React.FC<OracleSceneProps> = ({
  onTriggerShowtime,
  onToggleTheme,
  onNavigate,
  onShowToast,
}) => {
  const [logs, setLogs] = useState<LogLine[]>([
    {
      id: 1,
      lines: [
        { text: 'FUTABA_ORACLE_SHELL v5.0 // METAVERSE HACK READY', color: '#FFE600', bold: true },
        { text: 'Type "help", "persona", "all out", "velvet", or click a command blade below.', color: '#D1D5DB' },
      ],
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const bodyRef = useRef<HTMLDivElement | null>(null);

  const push = (prompt: string, lines: LogLine['lines']) => {
    setLogs((prev) => [...prev, { id: Date.now() + Math.random(), prompt, lines }]);
    setTimeout(() => {
      if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }, 20);
  };

  const exec = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    p5Audio.playKeyClick();

    if (cmd === 'clear') {
      setLogs([]);
      return;
    }

    if (cmd === 'help') {
      push(raw, [
        { text: 'ORACLE COMMANDS:', color: '#00E5FF', bold: true },
        { text: '  about / skills / projects / experience / contact / cat resume', color: '#FFF' },
        { text: '  persona   - Summon Arsène Cut-In!', color: '#FFE600' },
        { text: '  all out   - Execute All-Out Attack Finisher!', color: '#FF3B4E' },
        { text: '  velvet    - Toggle Phantom Red / Velvet Room Mode', color: '#38BDF8' },
        { text: '  leblanc   - Sojiro & Morgana Espresso Buff', color: '#FFE600' },
        { text: '  sound     - Toggle Audio SFX', color: '#FFF' },
        { text: '  sudo hire - Jump straight to Calling Card', color: '#22C55E' },
      ]);
      return;
    }

    if (cmd === 'about') {
      push(raw, [
        { text: 'Aldino Zahri Ramadhan — Backend Engineer & VFX Motion Editor', color: '#FFE600', bold: true },
        { text: 'HMJ MI POLITEKNIK NEGERI SRIWIJAYA | Node.js, Python, PHP, After Effects, Blender 3D', color: '#FFF' },
      ]);
      return;
    }

    if (cmd === 'skills') {
      push(raw, [
        { text: '• [ALMIGHTY] Node.js (98%), Python (95%), PHP (94%)', color: '#22C55E' },
        { text: '• [CGI/PSY]  After Effects (96%), Blender 3D (92%)', color: '#FF3B4E' },
        { text: '• [BLESS]    Docker, Kubernetes & CI/CD (90%)', color: '#38BDF8' },
      ]);
      return;
    }

    if (cmd === 'projects') {
      push(raw, [
        { text: '1. WEB IT FESTIVAL — National competition web platform', color: '#FFF' },
        { text: '2. Bumper Event & 3D Motion — 4K CGI teaser (After Effects + Blender)', color: '#FFF' },
        { text: '3. Indonesian Tourism Experience — Interactive web showcase', color: '#FFF' },
      ]);
      return;
    }

    if (cmd === 'experience') {
      push(raw, [
        { text: '• 2024—Present: Academic & Technical Division @ HMJ MI Polsri', color: '#FFF' },
        { text: '• 2026—Present: Motion Graphics & VFX Editor @ HMJ MI Polsri', color: '#FFF' },
      ]);
      return;
    }

    if (cmd === 'contact') {
      push(raw, [
        { text: 'Email: aldinozahri21@gmail.com | GitHub: @KenzaAlexa | IG: @dnwithme', color: '#FFE600' },
      ]);
      return;
    }

    if (cmd === 'cat resume') {
      push(raw, [
        { text: '============================================', color: '#9CA3AF' },
        { text: '  ALDINO ZAHRI RAMADHAN // PHANTOM DEV', color: '#FFE600', bold: true },
        { text: '  STACK  : Node.js, Python, PHP, AE, Blender 3D', color: '#00E5FF' },
        { text: '  EMAIL  : aldinozahri21@gmail.com', color: '#FFF' },
        { text: '============================================', color: '#9CA3AF' },
      ]);
      return;
    }

    if (cmd === 'persona') {
      onTriggerShowtime('PERSONA AWAKENED!', 'I AM THOU, THOU ART I // ARSÈNE DEV', 'PERSONA');
      push(raw, [{ text: '🔥 PERSONA SUMMONED!', color: '#FF3B4E', bold: true }]);
      return;
    }

    if (cmd === 'all out') {
      onTriggerShowtime("IT'S SHOWTIME!", '9999 DMG TO BUGS & LATENCY!', 'ALL-OUT ATTACK');
      push(raw, [{ text: '💥 ALL-OUT ATTACK EXECUTED!', color: '#FFE600', bold: true }]);
      return;
    }

    if (cmd === 'velvet' || cmd === 'matrix') {
      onToggleTheme();
      push(raw, [{ text: '💠 REALITY SHIFTED: Phantom <-> Velvet Room!', color: '#38BDF8', bold: true }]);
      return;
    }

    if (cmd === 'leblanc') {
      p5Audio.playRankUp();
      push(raw, [
        { text: '☕ Leblanc Coffee Brewed (+100 SP)!', color: '#FFE600' },
        { text: '🐱 Morgana: "Looking cool, Aldino!"', color: '#FFF' },
      ]);
      return;
    }

    if (cmd === 'sound') {
      const s = p5Audio.toggle();
      onShowToast(s ? '🔊 SFX ON' : '🔇 SFX OFF');
      push(raw, [{ text: `SFX: ${s ? 'ON' : 'OFF'}`, color: '#FFE600' }]);
      return;
    }

    if (cmd === 'sudo hire') {
      onTriggerShowtime('CALLING CARD ARMED!', 'OPENING PRIORITY CONTACT CHANNEL', 'SUDO HIRE');
      push(raw, [{ text: '👑 Opening Calling Card scene...', color: '#22C55E', bold: true }]);
      setTimeout(() => onNavigate('calling'), 950);
      return;
    }

    push(raw, [{ text: `Unknown command "${raw}". Type "help".`, color: '#FF3B4E' }]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
    >
      <RansomText text="ORACLE TERMINAL" size="lg" variant="mixed" />

      <div
        className="p5-torn-panel"
        style={{
          background: '#06080A',
          padding: '22px',
          filter: 'drop-shadow(10px 10px 0 var(--p5-red)) drop-shadow(-2px -2px 0 #00E5FF)',
        }}
      >
        <div
          className="p5-blade"
          style={{
            background: 'var(--p5-red)',
            padding: '10px 18px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '14px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Terminal size={17} />
            <span className="font-display">ORACLE_NAV // FUTABA HACKING SHELL</span>
          </div>
          <span className="font-mono-p5" style={{ fontSize: '0.72rem', color: 'var(--p5-gold)', fontWeight: 800 }}>
            METAVERSE LINK ACTIVE
          </span>
        </div>

        <div
          ref={bodyRef}
          className="font-mono-p5"
          style={{
            height: '250px',
            overflowY: 'auto',
            padding: '12px',
            background: 'rgba(0, 229, 255, 0.03)',
            border: '2px solid rgba(255,255,255,0.14)',
            fontSize: '0.84rem',
            lineHeight: 1.55,
          }}
        >
          <AnimatePresence initial={false}>
            {logs.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                style={{ marginBottom: 10 }}
              >
                {item.prompt && (
                  <div>
                    <span style={{ color: 'var(--p5-red)', fontWeight: 800 }}>oracle@aldino</span>
                    <span style={{ color: '#00E5FF' }}>:~/palace$ </span>
                    <span style={{ color: '#FFF' }}>{item.prompt}</span>
                  </div>
                )}
                {item.lines.map((l, i) => (
                  <div key={i} style={{ color: l.color || '#FFF', fontWeight: l.bold ? 800 : 400 }}>
                    {l.text}
                  </div>
                ))}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!inputVal.trim()) return;
            exec(inputVal);
            setInputVal('');
          }}
          className="font-mono-p5"
          style={{ display: 'flex', gap: 8, marginTop: 12 }}
        >
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder='Enter command ("persona", "all out", "velvet", "help")...'
            style={{
              flex: 1,
              background: '#111217',
              color: '#FFF',
              border: '2px solid #FFF',
              padding: '10px 14px',
              outline: 'none',
            }}
          />
          <button type="submit" className="p5-cmd-btn" style={{ padding: '10px 20px' }}>
            <span>EXEC</span>
          </button>
        </form>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
          {CHIPS.map((c) => (
            <button
              key={c}
              onClick={() => exec(c)}
              onMouseEnter={() => p5Audio.playHoverTick(720)}
              className="font-mono-p5 p5-blade"
              style={{
                background: '#16161D',
                color: 'var(--p5-gold)',
                border: 'none',
                padding: '6px 12px',
                fontSize: '0.73rem',
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              ▸ {c}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
