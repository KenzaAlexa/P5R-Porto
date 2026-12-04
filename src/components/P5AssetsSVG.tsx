import React from 'react';

/** Global SVG Filters (Comic Halftone Ink Posterization & Paper Roughen) */
export const P5GlobalSVGDefs: React.FC = () => (
  <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }} aria-hidden="true">
    <defs>
      {/* High-contrast Anime / Manga Comic Ink Filter for Aldino's Portrait */}
      <filter id="p5-anime-ink" x="-10%" y="-10%" width="120%" height="120%">
        <feColorMatrix
          type="matrix"
          values="
            1.45 0    0    0 -0.15
            0    1.15 0    0 -0.10
            0    0    1.15 0 -0.10
            0    0    0    1  0"
        />
        <feComponentTransfer>
          <feFuncR type="gamma" amplitude="1.15" exponent="0.9" offset="0" />
          <feFuncG type="gamma" amplitude="1.05" exponent="1.05" offset="0" />
          <feFuncB type="gamma" amplitude="1.05" exponent="1.05" offset="0" />
        </feComponentTransfer>
      </filter>

      {/* Torn Paper Displacement Filter for Authentic Calling Card / Torn Scene Edges */}
      <filter id="p5-paper-tear">
        <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
  </svg>
);

/** Iconic Phantom Thieves Flaming Top Hat & Domino Mask Emblem */
export const PhantomThievesLogoSVG: React.FC<{
  size?: number;
  className?: string;
  primaryColor?: string;
  accentColor?: string;
}> = ({ size = 120, className = '', primaryColor = '#FFFFFF', accentColor = '#E60012' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 220 220"
    className={className}
    aria-label="Phantom Thieves Emblem"
  >
    {/* Jagged Outer Starburst Ring */}
    <polygon
      points="110,6 130,36 164,18 164,54 202,54 184,88 214,110 184,132 202,166 164,166 164,202 130,184 110,214 90,184 56,202 56,166 18,166 36,132 6,110 36,88 18,54 56,54 56,18 90,36"
      fill={accentColor}
      stroke="#000000"
      strokeWidth="6"
    />
    {/* Inner Black Circle */}
    <circle cx="110" cy="116" r="68" fill="#09090B" stroke={primaryColor} strokeWidth="5" />

    {/* Stylized Flame Hair / Crown Behind Hat */}
    <path
      d="M58 106 C38 78, 55 44, 82 40 C74 56, 86 68, 102 52 C104 34, 126 24, 144 38 C134 50, 146 64, 162 56 C178 68, 174 92, 160 106 Z"
      fill={primaryColor}
      stroke="#000"
      strokeWidth="4"
    />

    {/* Iconic Slanted Top Hat */}
    <g transform="rotate(-10 110 85)">
      <path d="M72 48 L148 44 L142 84 L78 88 Z" fill="#111114" stroke={primaryColor} strokeWidth="4" />
      <path d="M76 74 L144 70 L142 84 L78 88 Z" fill={accentColor} />
      <ellipse cx="110" cy="86" rx="52" ry="10" fill="#111114" stroke={primaryColor} strokeWidth="4" />
    </g>

    {/* White Masquerade Domino Mask */}
    <path
      d="M56 122 C66 106, 94 110, 110 120 C126 110, 154 106, 164 122 C172 134, 156 154, 134 150 C122 148, 114 140, 110 135 C106 140, 98 148, 86 150 C64 154, 48 134, 56 122 Z"
      fill={primaryColor}
      stroke="#000"
      strokeWidth="4"
    />
    {/* Sharp Eye Cutouts */}
    <polygon points="72,126 98,128 92,139 74,136" fill="#09090B" />
    <polygon points="148,126 122,128 128,139 146,136" fill="#09090B" />
    {/* Evil Grin / Chin Crest */}
    <path
      d="M84 156 Q110 174 136 156 Q110 165 84 156 Z"
      fill={accentColor}
      stroke={primaryColor}
      strokeWidth="2"
    />
  </svg>
);

/** P5R Jagged Red Splatter / Star Shape */
export const P5StarBurstSVG: React.FC<{
  size?: number;
  fill?: string;
  stroke?: string;
}> = ({ size = 48, fill = '#E60012', stroke = '#FFFFFF' }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
    <polygon
      points="50,2 62,33 96,26 70,52 91,84 55,70 36,98 35,64 4,58 34,39"
      fill={fill}
      stroke={stroke}
      strokeWidth="5"
      strokeLinejoin="miter"
    />
  </svg>
);

/** P5R Elemental Skill Affinity Badge Icon */
export const P5ElementBadgeSVG: React.FC<{ element: string }> = ({ element }) => {
  const colorMap: Record<string, { bg: string; fg: string; symbol: string }> = {
    ALMIGHTY: { bg: '#FFFFFF', fg: '#09090B', symbol: '✦' },
    ELEC: { bg: '#FFE600', fg: '#09090B', symbol: '⚡' },
    'CGI / PSY': { bg: '#EC4899', fg: '#FFFFFF', symbol: '◈' },
    NUKE: { bg: '#38BDF8', fg: '#09090B', symbol: '☢' },
    CURSE: { bg: '#9333EA', fg: '#FFFFFF', symbol: '☾' },
    BLESS: { bg: '#FDE047', fg: '#09090B', symbol: '☀' },
  };
  const cfg = colorMap[element] || { bg: '#E60012', fg: '#FFFFFF', symbol: '★' };

  return (
    <span
      className="font-display"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '5px',
        background: cfg.bg,
        color: cfg.fg,
        border: '2.5px solid #000',
        padding: '2px 10px',
        fontSize: '0.78rem',
        letterSpacing: '0.08em',
        clipPath: 'polygon(6% 0%, 100% 0%, 94% 100%, 0% 100%)',
        boxShadow: '3px 3px 0 #000',
      }}
    >
      <span>{cfg.symbol}</span>
      <span>{element}</span>
    </span>
  );
};
