import Svg, { Circle, Ellipse, G, Line, Path } from 'react-native-svg';

import type { SpecimenArtKind } from '@/data/specimens';

const STROKE = {
  fill: 'none',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

/**
 * Láminas de una sola tinta, dibujadas para este proyecto. Son esquemáticas a
 * propósito: un museo etiqueta, no finge una reconstrucción científica.
 */
export function SpecimenArt({
  kind,
  color = '#F2E9DC',
  width = 280,
  height = 193,
  opacity = 1,
}: {
  kind: SpecimenArtKind;
  color?: string;
  width?: number;
  height?: number;
  opacity?: number;
}) {
  return (
    <Svg width={width} height={height} viewBox="0 0 320 220" opacity={opacity}>
      <G opacity={0.28}>
        <Line x1={24} y1={184} x2={296} y2={184} stroke={color} strokeWidth={0.75} />
        <Line x1={24} y1={188} x2={296} y2={188} stroke={color} strokeWidth={0.5} />
      </G>

      {kind === 'skull' && (
        <G stroke={color} {...STROKE}>
          <Path d="M46 132c0-24 18-42 46-46l64-6c30-2 54 8 70 24l24 14c8 5 10 12 4 16l-18 2-24-6" />
          <Path d="M92 86c-6-14 2-26 18-26l18 4c8 2 14 8 16 16" />
          <Path d="M54 134c24 16 58 18 92 12l50-8" />
          <Path d="M146 146l4-14" />
          <Ellipse cx={168} cy={104} rx={12} ry={10} />
          <Ellipse cx={230} cy={110} rx={4} ry={3} />
          <Path d="M198 124l4 10 5-10M210 122l4 10 5-10M222 120l4 9 5-9M234 118l3 8 4-8" />
          <Path d="M64 140l2 9 4-9M78 144l2 9 4-9M92 147l2 9 4-9M106 149l2 9 4-9" />
          <Path d="M120 66l-6 14 8 6M136 78l-4 12" opacity={0.45} />
          <Path d="M176 114c8 4 18 4 26 0" opacity={0.45} />
        </G>
      )}

      {kind === 'frill' && (
        <G stroke={color} {...STROKE}>
          <Path d="M48 160c-8-48 30-94 100-98 70 4 108 50 100 98" />
          <Path
            d="M60 132l-10-4M56 112l-11-1M60 92l-9 4M72 74l-6 8M90 60l-2 9M112 50l2 9M136 46l4 8M160 44l4 8M184 46l4 8M208 52l6 7M228 64l7 5M244 82l8 3M254 104l9 1M258 126l10-2"
            opacity={0.55}
          />
          <Path d="M96 160c12-32 44-48 80-40l50 22c8 4 8 12 0 16l-26 8-50 6" />
          <Path d="M176 120l-8-22M210 130l8-22" />
          <Path d="M120 150l-12 20" />
          <Circle cx={188} cy={132} r={6} />
          <Path d="M150 168l4 8M164 170l3 8" opacity={0.6} />
        </G>
      )}

      {kind === 'wing' && (
        <G stroke={color} {...STROKE}>
          <Path d="M40 150c50-54 120-72 196-64" />
          <Path d="M40 150c56-10 128-18 196-32" />
          <Path d="M86 126l18 20M132 110l14 24M178 98l10 26" />
          <Path d="M236 86l50-16-8 26-32 8" />
          <Path d="M246 104l54 24-42-8" />
          <Circle cx={250} cy={96} r={4} />
          <Path d="M60 156c20 10 44 16 68 16M150 160c22 2 42 0 60-6" opacity={0.4} />
        </G>
      )}

      {kind === 'club' && (
        <G stroke={color} {...STROKE}>
          <Path d="M44 132c42-14 84-14 114-4" />
          <Circle cx={186} cy={132} r={26} />
          <Path d="M186 98l6 12-12 0zM212 118l10 6-4 10zM206 154l8 8-10 4zM166 160l-2 12-10-6zM156 112l-12 2 2-12z" />
          <Path d="M44 132l-6-18 16 4 4-16 16 8 8-14 14 10" />
          <Circle cx={70} cy={108} r={2.5} />
          <Circle cx={96} cy={98} r={2.5} />
          <Circle cx={120} cy={104} r={2.5} />
          <Path d="M180 112c6-4 12-4 18 0" opacity={0.45} />
        </G>
      )}

      {kind === 'egg' && (
        <G stroke={color} {...STROKE}>
          <Path d="M52 198c18-34 58-52 108-52s92 18 108 52" />
          <Path d="M36 202c26 10 62 14 124 14s98-4 124-14" opacity={0.5} />
          <Ellipse cx={108} cy={150} rx={27} ry={36} transform="rotate(-14 108 150)" />
          <Path d="M96 132l8 10-9 8 10 8-6 9" opacity={0.65} />
          <Ellipse cx={162} cy={140} rx={29} ry={40} transform="rotate(4 162 140)" />
          <Path d="M150 118l10 12-8 9 10 10-6 9" opacity={0.65} />
          <Ellipse cx={216} cy={152} rx={26} ry={35} transform="rotate(16 216 152)" />
          <Path d="M208 132l7 9-8 8 9 9" opacity={0.65} />
          <Path d="M84 186c22-10 46-14 70-12M178 174c24 0 46 4 64 12" opacity={0.45} />
          <Path d="M120 210l-6 12M160 214l-2 12M202 210l6 12" opacity={0.35} />
        </G>
      )}

      {kind === 'claw' && (
        <G stroke={color} {...STROKE}>
          <Path d="M44 150c42-30 86-40 128-30l50 14" />
          <Path d="M58 158c30 12 62 16 96 10" opacity={0.45} />
          <Path d="M118 132l-8-34 16 12 8-28 14 20 12-22 8 30" />
          <Path d="M172 120c10-16 24-22 36-16 9 5 11 16 5 26" />
          <Path d="M214 130c16-10 30-6 36 6 5 10-2 20-14 24-14 5-30-2-36-14" />
          <Path d="M238 162c8 10 22 14 34 8" opacity={0.7} />
          <Circle cx={134} cy={108} r={4} />
          <Path d="M82 146l-4 12M104 140l-2 12M150 136l-2 12" opacity={0.5} />
          <Path d="M52 168l-8 22M74 172l-6 20" opacity={0.35} />
        </G>
      )}
    </Svg>
  );
}

/** Raptor del juego, con piernas animadas y cola. */
export function RunnerRaptor({
  color = '#E8A33D',
  width = 64,
  height = 50,
  legPhase = 0,
  airborne = false,
  facing = 1,
}: {
  color?: string;
  width?: number;
  height?: number;
  legPhase?: number;
  airborne?: boolean;
  facing?: 1 | -1;
}) {
  const swing = airborne ? 18 : Math.sin(legPhase * Math.PI * 2) * 26;
  const counter = airborne ? -12 : Math.sin(legPhase * Math.PI * 2 + Math.PI) * 26;

  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 120 94"
      style={{ transform: [{ scaleX: facing }] }}
    >
      <G fill={color}>
        <Path d="M18 62l14-6 6-12 10-4 4-10 8-2 6 6 10 1 8 6-2 6-8 2-2 6-8 2-4 8-10 2-6-8-8 2z" />
        <Path d="M16 60l-8 6 10 2 6-6z" />
        <Path d="M88 58l10 4 6-6-8-2z" />
        <Path d="M42 56l10-2 6 6-8 4z" opacity={0.85} />
      </G>

      <G fill={color}>
        <G transform={`rotate(${swing} 50 70)`}>
          <Path d="M48 68l6 0 3 18-7 1z" />
          <Path d="M48 86l10 0 4 5-14 0z" />
        </G>
        <G transform={`rotate(${counter} 64 70)`}>
          <Path d="M62 68l6 0 2 18-7 1z" />
          <Path d="M61 86l10 0 4 5-14 0z" />
        </G>
      </G>

      <Path d="M44 58l10 4-4 6-9-4z" fill={color} opacity={0.9} />
      <Circle cx={84} cy={46} r={1.8} fill="#0A0710" />
      <Circle cx={84} cy={46} r={0.7} fill="#F2E9DC" opacity={0.7} />
    </Svg>
  );
}
