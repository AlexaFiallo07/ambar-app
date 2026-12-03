import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';

export type IconName =
  | 'museum'
  | 'gallery'
  | 'game'
  | 'profile'
  | 'lock'
  | 'arrow'
  | 'close'
  | 'play'
  | 'reset'
  | 'check'
  | 'amber'
  | 'book';

export function Icon({
  name,
  size = 20,
  color = 'currentColor',
  strokeWidth = 1.5,
}: {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
}) {
  const common = {
    fill: 'none',
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {name === 'museum' && (
        <>
          <Path d="M3 9.5 12 4l9 5.5" {...common} />
          <Line x1="4.5" y1="20" x2="19.5" y2="20" {...common} />
          <Line x1="6.5" y1="11" x2="6.5" y2="17" {...common} />
          <Line x1="10.3" y1="11" x2="10.3" y2="17" {...common} />
          <Line x1="13.7" y1="11" x2="13.7" y2="17" {...common} />
          <Line x1="17.5" y1="11" x2="17.5" y2="17" {...common} />
        </>
      )}

      {name === 'gallery' && (
        <>
          <Rect x="3.5" y="4.5" width="17" height="15" rx="1" {...common} />
          <Circle cx="8.5" cy="9.5" r="1.6" {...common} />
          <Path d="M4 16.5 9.5 12l4 3.5 3-2.5 4.5 4" {...common} />
        </>
      )}

      {name === 'game' && (
        <>
          <Path d="M3.5 16c.6-4.3 3.2-7 6.5-7 1.2 0 2 .6 2.7 1.6.6.8 1.3 1.1 2.2.7 1.1-.5 1.8-1.6 2.8-2.1 2-1 3.8.4 4.3 2.4.7 2.7.5 5.2-1.3 6.2-1.5.8-2.7-.2-3.9-1.1-1-.8-2-1-3.2-.4-1.4.7-2.5 1.8-4 1.6-2-.2-3.6-1.6-4.2-3.4" {...common} />
          <Circle cx="16.6" cy="12.6" r="0.7" fill={color} stroke="none" />
          <Path d="M11.5 9.5 10 6.5l3 .6" {...common} />
        </>
      )}

      {name === 'profile' && (
        <>
          <Circle cx="12" cy="8.5" r="3.4" {...common} />
          <Path d="M5 20c.6-3.6 3.3-5.6 7-5.6s6.4 2 7 5.6" {...common} />
        </>
      )}

      {name === 'lock' && (
        <>
          <Rect x="5" y="10.5" width="14" height="9" rx="1.4" {...common} />
          <Path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" {...common} />
          <Circle cx="12" cy="15" r="1.3" fill={color} stroke="none" />
        </>
      )}

      {name === 'arrow' && (
        <>
          <Line x1="4" y1="12" x2="19" y2="12" {...common} />
          <Path d="m14 7 5 5-5 5" {...common} />
        </>
      )}

      {name === 'close' && (
        <>
          <Line x1="6" y1="6" x2="18" y2="18" {...common} />
          <Line x1="18" y1="6" x2="6" y2="18" {...common} />
        </>
      )}

      {name === 'play' && (
        <Path d="M9 6.5v11l9-5.5-9-5.5Z" fill={color} stroke="none" />
      )}

      {name === 'reset' && (
        <>
          <Path d="M4.5 10a7.5 7.5 0 1 1 1.4 6.4" {...common} />
          <Path d="M4 5v5.5h5.5" {...common} />
        </>
      )}

      {name === 'check' && <Path d="m5 12.5 4.5 4.5L19 7" {...common} />}

      {name === 'amber' && (
        <Path d="M12 3.5 19 12l-7 8.5L5 12l7-8.5Z" {...common} />
      )}

      {name === 'book' && (
        <>
          <Path d="M4 5.5h6.2c1 0 1.8.8 1.8 1.8V20c0-1.2-1-2-2.2-2H4V5.5Z" {...common} />
          <Path d="M20 5.5h-6.2c-1 0-1.8.8-1.8 1.8V20c0-1.2 1-2 2.2-2H20V5.5Z" {...common} />
        </>
      )}
    </Svg>
  );
}
