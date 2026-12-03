import Svg, { Circle, Path, Polygon } from 'react-native-svg';

import { C } from '@/theme';

export type ObstacleKind = 'rock' | 'fern' | 'crystal';

/**
 * Obstáculos del yacimiento. Siluetas planas, sin texturas: el juego se lee de
 * un vistazo aunque el teléfono esté al 30 % de brillo.
 */
export function Obstacle({
  kind,
  width,
  height,
}: {
  kind: ObstacleKind;
  width: number;
  height: number;
}) {
  const fill = '#2A1E3D';
  const stroke = 'rgba(168, 145, 208, 0.75)';

  return (
    <Svg width={width} height={height} viewBox="0 0 60 60">
      {kind === 'rock' && (
        <>
          <Polygon
            points="6,58 2,40 14,20 32,10 50,20 58,42 50,58"
            fill={fill}
            stroke={stroke}
            strokeWidth={1.4}
          />
          <Path
            d="M14 20 28 32l-6 26M32 10l6 22 12 10M28 32l-18 8"
            stroke="rgba(168, 145, 208, 0.45)"
            strokeWidth={1}
            fill="none"
          />
        </>
      )}

      {kind === 'fern' && (
        <>
          <Path
            d="M30 58c0-14 1-28 0-40"
            stroke={stroke}
            strokeWidth={2}
            fill="none"
          />
          <Path
            d="M30 46c-10 0-16-6-18-16 10 0 16 6 18 16ZM30 46c10 0 16-6 18-16-10 0-16 6-18 16ZM30 32c-8 0-13-5-15-13 8 0 13 5 15 13ZM30 32c8 0 13-5 15-13-8 0-13 5-15 13ZM30 20c-6 0-9-4-10-10 6 0 9 4 10 10ZM30 20c6 0 9-4 10-10-6 0-9 4-10 10Z"
            fill={fill}
            stroke={stroke}
            strokeWidth={1.1}
          />
        </>
      )}

      {kind === 'crystal' && (
        <>
          <Polygon
            points="6,58 12,30 26,6 36,26 48,16 56,58"
            fill={fill}
            stroke={stroke}
            strokeWidth={1.4}
          />
          <Path
            d="M26 6v52M36 26v32M12 30l14-4M48 16l-12 10"
            stroke="rgba(232, 163, 61, 0.35)"
            strokeWidth={1}
            fill="none"
          />
          <Circle cx={30} cy={40} r={1.4} fill={C.amber} opacity={0.7} />
        </>
      )}
    </Svg>
  );
}
