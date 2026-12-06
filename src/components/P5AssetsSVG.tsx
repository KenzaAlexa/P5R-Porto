import React from 'react';

/** Global SVG Filters & Halftone Patterns */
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

      <pattern id="p5-halftone-pat" width="10" height="10" patternUnits="userSpaceOnUse">
        <circle cx="4" cy="4" r="2.2" fill="rgba(0,0,0,0.42)" />
      </pattern>
    </defs>
  </svg>
);

/** Iconic Persona 5 Royal Shibuya Cityscape & Starburst Backdrop (User P5R Asset + Vector Depth) */
export const P5StarburstWallpaper: React.FC = () => (
  <div
    aria-hidden="true"
    style={{
      position: 'fixed',
      inset: 0,
      zIndex: 0,
      pointerEvents: 'none',
      overflow: 'hidden',
      background: '#070709',
    }}
  >
    {/* User's Authentic P5R Shibuya Cityscape & Starburst Wallpaper */}
    <img
      src="assets/p5r/p5-shibuya-wallpaper.jpg"
      alt=""
      className="p5-velvet-hue"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center center',
        opacity: 0.24,
        filter: 'contrast(1.22) saturate(1.1)',
      }}
    />

    {/* Subtle Halftone Screen-Tone Overlay for Crisp Manga Texture */}
    <div
      className="p5-halftone-dark"
      style={{
        position: 'absolute',
        inset: 0,
        opacity: 0.38,
      }}
    />

    {/* User's Jagged Red Lightning Crack Framing the Stage Corners */}
    <img
      src="assets/p5r/p5-lightning-crack.png"
      alt=""
      className="p5-velvet-hue"
      style={{
        position: 'absolute',
        left: '-40px',
        top: '8%',
        height: '78vh',
        width: 'auto',
        opacity: 0.22,
        transform: 'rotate(-8deg)',
      }}
    />
    <img
      src="assets/p5r/p5-lightning-crack.png"
      alt=""
      className="p5-velvet-hue"
      style={{
        position: 'absolute',
        right: '-30px',
        bottom: '4%',
        height: '72vh',
        width: 'auto',
        opacity: 0.2,
        transform: 'scaleX(-1) rotate(6deg)',
      }}
    />
  </div>
);

/** Iconic P5R Critical Cut-In Torn Paper Strip + Manga Katakana SFX (Images 6 & 7!) */
export const P5CriticalTearStripSVG: React.FC<{
  width?: string | number;
  height?: string | number;
  showPortraitEyes?: boolean;
}> = ({ width = '100%', height = '100%', showPortraitEyes = false }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 1200 280"
    preserveAspectRatio="none"
    style={{ overflow: 'visible', display: 'block' }}
  >
    <defs>
      <clipPath id="p5-eye-tear-clip">
        <path d="M-20,175 L80,152 L170,156 L260,136 L345,142 L435,120 L540,124 L650,98 L770,104 L890,74 L1030,78 L1220,38 L1220,176 L1090,192 L950,186 L820,210 L690,204 L570,224 L430,218 L310,242 L180,236 L70,256 L-20,248 Z" />
      </clipPath>
    </defs>

    {/* Outer Thick Black Ink Contour */}
    <path
      d="M-30,172 L55,144 L142,150 L235,124 L328,132 L420,108 L525,116 L635,88 L758,96 L878,64 L1015,72 L1230,26 L1230,188 L1085,204 L942,196 L810,222 L680,214 L560,234 L420,226 L295,254 L168,244 L55,268 L-30,258 Z"
      fill="#000000"
    />

    {/* White Ragged Torn Paper Inner Edge */}
    <path
      d="M-24,174 L65,148 L155,153 L245,130 L335,136 L428,113 L532,120 L642,93 L764,100 L884,68 L1022,74 L1224,32 L1224,182 L1088,198 L946,191 L815,216 L685,209 L565,229 L425,222 L302,248 L174,240 L62,262 L-24,253 Z"
      fill="#FFFFFF"
    />

    {/* Main Crimson / Eye Cutout Interior */}
    {showPortraitEyes ? (
      <g clipPath="url(#p5-eye-tear-clip)">
        <rect x="-20" y="0" width="1240" height="280" fill="#111116" />
        <image
          href="assets/images/avatar.jpeg"
          x="180"
          y="-220"
          width="840"
          height="840"
          preserveAspectRatio="xMidYMid slice"
          filter="url(#p5-anime-ink)"
        />
        <rect x="-20" y="0" width="1240" height="280" fill="rgba(230,0,18,0.22)" style={{ mixBlendMode: 'screen' }} />
      </g>
    ) : (
      <path
        d="M-20,178 L78,154 L168,158 L258,138 L345,144 L435,122 L540,126 L650,100 L770,106 L890,76 L1030,80 L1220,40 L1220,172 L1090,188 L950,182 L820,206 L690,200 L570,220 L430,214 L310,238 L180,232 L70,252 L-20,244 Z"
        fill="var(--p5-red)"
      />
    )}

    {/* Flying Torn Paper / Ink Scraps around Tear (Matches Image 6 & 7!) */}
    <path d="M185,112 L245,98 L226,118 L175,124 Z" fill="#FFFFFF" stroke="#000" strokeWidth="4" />
    <path d="M410,82 L472,72 L455,90 L402,94 Z" fill="#FFFFFF" stroke="#000" strokeWidth="4" />
    <path d="M685,62 L735,44 L718,68 L674,72 Z" fill="#FFFFFF" stroke="#000" strokeWidth="4" />
    <path d="M510,238 L568,230 L552,248 L496,250 Z" fill="#FFFFFF" stroke="#000" strokeWidth="4" />

    {/* Authentic Sharp Manga Katakana SFX Slashes on Right (ゴゴ / ブチッ vibe from Image 6 & 7!) */}
    <g stroke="#000000" strokeWidth="7" strokeLinejoin="round" fill="#FFFFFF">
      <path d="M905,12 L1035,8 L1018,74 L982,78 L996,34 L900,42 Z" />
      <path d="M1044,10 L1068,6 L1056,36 L1034,40 Z" />
      <path d="M1076,6 L1098,2 L1086,32 L1064,36 Z" />
      <path d="M936,98 L1048,84 L1038,112 L928,124 Z" />
      <path d="M970,136 L1038,118 L998,224 L968,230 L1002,152 L960,162 Z" />
      <path d="M1032,164 L1076,144 L1042,226 L1018,228 Z" />
    </g>
  </svg>
);

/** Image 2: Grey Halftone 5-Point Star with Bullet Cracks & Crimson Ink Splatter */
export const P5ShatteredStarSVG: React.FC<{ size?: number }> = ({ size = 420 }) => (
  <svg width={size} height={size} viewBox="0 0 400 400" aria-hidden="true">
    <polygon
      points="200,12 248,136 382,126 276,216 326,356 200,282 74,356 124,216 18,126 152,136"
      fill="#52525B"
      stroke="#000"
      strokeWidth="6"
    />
    <polygon
      points="200,12 248,136 382,126 276,216 326,356 200,282 74,356 124,216 18,126 152,136"
      fill="url(#p5-halftone-pat)"
    />
    {/* Shattered Radial Cracks & Blood-Red Impact Splashes */}
    <g stroke="#000000" strokeWidth="3.5" fill="none">
      <path d="M150,150 L95,110 M150,150 L132,75 M150,150 L215,120 M150,150 L110,190 M150,150 L185,220" />
      <path d="M250,235 L310,205 M250,235 L290,295 M250,235 L200,260" />
    </g>
    <path
      d="M132,135 C144,116 168,120 176,138 C192,146 184,174 162,172 C148,186 120,174 128,154 C118,146 124,132 132,135 Z"
      fill="#E60012"
    />
    <circle cx="250" cy="235" r="18" fill="#E60012" />
    <circle cx="195" cy="95" r="7" fill="#E60012" />
  </svg>
);

/** Image 3: Iconic P5 Pause Menu Open Hand Silhouette Backdrop */
export const P5MenuHandSVG: React.FC = () => (
  <svg
    viewBox="0 0 260 320"
    style={{
      position: 'absolute',
      inset: '-16px -22px -16px -18px',
      width: 'calc(100% + 40px)',
      height: 'calc(100% + 32px)',
      pointerEvents: 'none',
      zIndex: 0,
      opacity: 0.92,
    }}
    aria-hidden="true"
  >
    {/* White Stylized Open Hand Silhouette */}
    <path
      d="M72,265 L48,165 L24,96 C20,82 38,74 46,88 L76,144 L66,46 C64,30 86,26 90,42 L106,130 L114,22 C116,6 138,8 138,24 L136,128 L162,38 C168,22 188,30 182,46 L154,142 L210,104 C224,94 236,112 222,124 L152,196 L158,284 Z"
      fill="#F8F5EE"
      stroke="#000000"
      strokeWidth="6"
      strokeLinejoin="round"
    />
    {/* Iconic Crimson Thumb/Palm Slash (Image 3) */}
    <path
      d="M116,132 L176,46 C182,36 196,42 190,56 L146,154 L208,142 C222,140 226,162 210,168 L138,194 L110,180 Z"
      fill="var(--p5-red)"
    />
  </svg>
);

/** Image 5: Multi-Color Neon Prism Starburst behind Active Menu Item */
export const P5NeonPrismSVG: React.FC = () => (
  <svg
    viewBox="0 0 260 76"
    preserveAspectRatio="none"
    style={{
      position: 'absolute',
      inset: '-10px -18px',
      width: 'calc(100% + 36px)',
      height: 'calc(100% + 20px)',
      pointerEvents: 'none',
      zIndex: 0,
    }}
    aria-hidden="true"
  >
    <polygon points="12,18 232,2 256,56 16,70" fill="#00E5FF" />
    <polygon points="4,28 214,8 242,64 2,60" fill="#A3E635" />
    <polygon points="16,10 246,16 228,72 8,54" fill="#FFE600" />
    <polygon points="22,14 234,12 220,64 14,58" fill="#FFFFFF" stroke="#000" strokeWidth="3" />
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
    <polygon
      points="110,6 130,36 164,18 164,54 202,54 184,88 214,110 184,132 202,166 164,166 164,202 130,184 110,214 90,184 56,202 56,166 18,166 36,132 6,110 36,88 18,54 56,54 56,18 90,36"
      fill={accentColor}
      stroke="#000000"
      strokeWidth="6"
    />
    <circle cx="110" cy="116" r="68" fill="#09090B" stroke={primaryColor} strokeWidth="5" />
    <path
      d="M58 106 C38 78, 55 44, 82 40 C74 56, 86 68, 102 52 C104 34, 126 24, 144 38 C134 50, 146 64, 162 56 C178 68, 174 92, 160 106 Z"
      fill={primaryColor}
      stroke="#000"
      strokeWidth="4"
    />
    <g transform="rotate(-10 110 85)">
      <path d="M72 48 L148 44 L142 84 L78 88 Z" fill="#111114" stroke={primaryColor} strokeWidth="4" />
      <path d="M76 74 L144 70 L142 84 L78 88 Z" fill={accentColor} />
      <ellipse cx="110" cy="86" rx="52" ry="10" fill="#111114" stroke={primaryColor} strokeWidth="4" />
    </g>
    <path
      d="M56 122 C66 106, 94 110, 110 120 C126 110, 154 106, 164 122 C172 134, 156 154, 134 150 C122 148, 114 140, 110 135 C106 140, 98 148, 86 150 C64 154, 48 134, 56 122 Z"
      fill={primaryColor}
      stroke="#000"
      strokeWidth="4"
    />
    <polygon points="72,126 98,128 92,139 74,136" fill="#09090B" />
    <polygon points="148,126 122,128 128,139 146,136" fill="#09090B" />
    <path
      d="M84 156 Q110 174 136 156 Q110 165 84 156 Z"
      fill={accentColor}
      stroke={primaryColor}
      strokeWidth="2"
    />
  </svg>
);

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

export const P5ElementIconSVG: React.FC<{ element: string; size?: number; color?: string }> = ({
  element,
  size = 18,
  color = 'currentColor',
}) => {
  switch (element) {
    case 'ALMIGHTY':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <polygon
            points="12,1 14.5,8.5 22,6 16.2,11.5 23,16 15,15.5 16.5,23 12,16.8 7.5,23 9,15.5 1,16 7.8,11.5 2,6 9.5,8.5"
            fill={color}
          />
        </svg>
      );
    case 'ELEC':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <polygon points="14,1 4,13.5 11,13.5 9,23 20,10 13,10" fill={color} />
        </svg>
      );
    case 'CGI / PSY':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke={color} strokeWidth="2.4" />
          <polygon points="12,5 18,12 12,19 6,12" fill={color} />
        </svg>
      );
    case 'NUKE':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="3" fill={color} />
          <path d="M12,2 A10,10 0 0,1 20.6,7 L15,10.2 A3.8,3.8 0 0,0 12,8.2 Z" fill={color} />
          <path d="M20.6,17 A10,10 0 0,1 3.4,17 L9,13.8 A3.8,3.8 0 0,0 15,13.8 Z" fill={color} />
          <path d="M3.4,7 A10,10 0 0,1 12,2 L12,8.2 A3.8,3.8 0 0,0 9,10.2 Z" fill={color} />
        </svg>
      );
    case 'CURSE':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M16.5,3 C10.5,3.5 6.5,8 7.5,14 C8.2,18.2 12.2,21 17.5,20 C13,18.2 11.2,14.5 12,10.5 C12.6,7.2 14.5,4.8 16.5,3 Z" fill={color} />
          <polygon points="18,6 19.5,9 22.5,9.5 19.8,11.5 20.5,14.5 18,12.8 15.5,14.5 16.2,11.5 13.5,9.5 16.5,9" fill={color} />
        </svg>
      );
    case 'BLESS':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <polygon points="12,1 14,9 22,12 14,15 12,23 10,15 2,12 10,9" fill={color} />
          <circle cx="12" cy="12" r="3.2" fill="#09090B" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <polygon points="12,2 15,9 22,9.5 16.5,14 18.5,21 12,17 5.5,21 7.5,14 2,9.5 9,9" fill={color} />
        </svg>
      );
  }
};

export const P5ElementBadgeSVG: React.FC<{ element: string }> = ({ element }) => {
  const colorMap: Record<string, { bg: string; fg: string }> = {
    ALMIGHTY: { bg: '#FFFFFF', fg: '#09090B' },
    ELEC: { bg: '#FFE600', fg: '#09090B' },
    'CGI / PSY': { bg: '#EC4899', fg: '#FFFFFF' },
    NUKE: { bg: '#38BDF8', fg: '#09090B' },
    CURSE: { bg: '#9333EA', fg: '#FFFFFF' },
    BLESS: { bg: '#FDE047', fg: '#09090B' },
  };
  const cfg = colorMap[element] || { bg: '#E60012', fg: '#FFFFFF' };

  return (
    <span
      className="font-display"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '7px',
        background: cfg.bg,
        color: cfg.fg,
        border: '2.5px solid #000',
        padding: '4px 14px',
        fontSize: '0.94rem',
        letterSpacing: '0.08em',
        transform: 'skewX(-10deg)',
        boxShadow: '3px 3px 0 #000',
      }}
    >
      <P5ElementIconSVG element={element} size={18} color={cfg.fg} />
      <span>{element}</span>
    </span>
  );
};
