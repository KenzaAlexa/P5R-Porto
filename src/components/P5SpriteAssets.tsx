import React from 'react';

const DIGIT_TILTS = [-7, 5, -4, 6, -5, 4];

/**
 * Renders crisp Persona 5 Royal number sprites extracted from the user's P5R sprite sheet.
 */
export const P5SpriteDigits: React.FC<{
  value: string | number;
  height?: number | string;
  gap?: number;
  shadow?: string;
}> = ({
  value,
  height = 36,
  gap = 2,
  shadow = 'drop-shadow(3px 3px 0 var(--p5-red)) drop-shadow(5px 5px 0 #000)',
}) => {
  const chars = String(value).split('');
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: `${gap}px`,
        lineHeight: 1,
      }}
      aria-label={String(value)}
    >
      {chars.map((ch, idx) => {
        if (ch >= '0' && ch <= '9') {
          const rot = DIGIT_TILTS[idx % DIGIT_TILTS.length];
          return (
            <img
              key={`${ch}-${idx}`}
              src={`assets/p5r/num-${ch}.png`}
              alt={ch}
              style={{
                height,
                width: 'auto',
                objectFit: 'contain',
                transform: `rotate(${rot}deg)`,
                filter: shadow,
                userSelect: 'none',
                pointerEvents: 'none',
              }}
            />
          );
        }
        return (
          <span
            key={`${ch}-${idx}`}
            className="font-display"
            style={{
              fontSize: typeof height === 'number' ? `${Math.round(height * 0.9)}px` : height,
              color: 'var(--p5-red)',
              WebkitTextStroke: '1.5px #FFF',
              margin: '0 2px',
              transform: 'rotate(8deg)',
              display: 'inline-block',
              lineHeight: 0.9,
            }}
          >
            {ch}
          </span>
        );
      })}
    </span>
  );
};

const DAY_SPRITES = [
  'assets/p5r/day-sunday.png',
  'assets/p5r/day-monday.png',
  'assets/p5r/day-tuesday.png',
  'assets/p5r/day-wednesday.png',
  'assets/p5r/day-thursday.png',
  'assets/p5r/day-friday.png',
  'assets/p5r/day-saturday.png',
];

export const P5DayBadge: React.FC<{
  dayIndex: number;
  height?: number | string;
}> = ({ dayIndex, height = 30 }) => {
  const src = DAY_SPRITES[((dayIndex % 7) + 7) % 7];
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return (
    <img
      src={src}
      alt={dayNames[((dayIndex % 7) + 7) % 7]}
      style={{
        height,
        width: 'auto',
        objectFit: 'contain',
        filter: 'drop-shadow(3px 3px 0 var(--p5-red)) drop-shadow(5px 5px 0 #000)',
        userSelect: 'none',
      }}
    />
  );
};

export const P5TimeBadge: React.FC<{
  hour: number;
  height?: number | string;
}> = ({ hour, height = 24 }) => {
  const src =
    hour < 11
      ? 'assets/p5r/time-morning.png'
      : hour < 15
      ? 'assets/p5r/time-daytime.png'
      : hour < 18
      ? 'assets/p5r/time-afterschool.png'
      : hour < 21
      ? 'assets/p5r/time-evening.png'
      : 'assets/p5r/time-night.png';
  const label =
    hour < 11 ? 'Morning' : hour < 15 ? 'Daytime' : hour < 18 ? 'After School' : hour < 21 ? 'Evening' : 'Night';

  return (
    <img
      src={src}
      alt={label}
      style={{
        height,
        width: 'auto',
        objectFit: 'contain',
        filter: 'drop-shadow(2px 2px 0 #000)',
        userSelect: 'none',
      }}
    />
  );
};

export const P5WeatherBadge: React.FC<{
  hour: number;
  height?: number | string;
}> = ({ hour, height = 26 }) => {
  const src =
    hour >= 6 && hour < 18
      ? 'assets/p5r/weather-sun.png'
      : hour >= 18 && hour < 21
      ? 'assets/p5r/weather-cloud.png'
      : 'assets/p5r/weather-snow.png';
  return (
    <img
      src={src}
      alt="Weather"
      style={{
        height,
        width: 'auto',
        objectFit: 'contain',
        filter: 'drop-shadow(2px 2px 0 var(--p5-red)) drop-shadow(3px 3px 0 #000)',
        userSelect: 'none',
      }}
    />
  );
};
