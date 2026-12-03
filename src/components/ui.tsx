import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { Icon, type IconName } from '@/components/icons';
import { C, F, S } from '@/theme';

/** Fondo común: noche, dos resplandores y ningún degradado de más. */
export function Screen({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[styles.screen, style]}>
      <LinearGradient
        colors={[C.bg2, C.bg, C.bg3]}
        locations={[0, 0.52, 1]}
        style={StyleSheet.absoluteFill}
      />
      <View pointerEvents="none" style={styles.glowAmber} />
      <View pointerEvents="none" style={styles.glowViolet} />
      {children}
    </View>
  );
}

export function AppHeader({
  right,
  eyebrow = 'Colección Fiallo',
}: {
  right?: ReactNode;
  eyebrow?: string;
}) {
  return (
    <View style={styles.header}>
      <View style={styles.wordmarkRow}>
        <View style={styles.dotWrap}>
          <View style={styles.dotGlow} />
          <View style={styles.dot} />
        </View>
        <Text style={styles.wordmark}>ÁMBAR</Text>
      </View>
      {right ?? <Text style={styles.headerMeta}>{eyebrow}</Text>}
    </View>
  );
}

export function Eyebrow({
  children,
  rule = true,
}: {
  children: ReactNode;
  rule?: boolean;
}) {
  return (
    <View style={styles.eyebrowRow}>
      {rule ? <View style={styles.eyebrowRule} /> : null}
      <Text style={styles.eyebrow}>{children}</Text>
    </View>
  );
}

export function Title({
  children,
  size = 34,
  style,
}: {
  children: ReactNode;
  size?: number;
  style?: StyleProp<TextStyle>;
}) {
  return (
    <Text
      style={[
        styles.title,
        { fontSize: size, lineHeight: Math.round(size * 0.98) },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export function Lede({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
}) {
  return <Text style={[styles.lede, style]}>{children}</Text>;
}

export function Mono({
  children,
  color = C.boneDim,
  size = 10,
  style,
}: {
  children: ReactNode;
  color?: string;
  size?: number;
  style?: StyleProp<TextStyle>;
}) {
  return (
    <Text
      style={[
        styles.mono,
        { color, fontSize: size, letterSpacing: size * 0.14 },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export function Button({
  label,
  onPress,
  variant = 'solid',
  icon,
  full,
  disabled,
  compact,
  accessibilityLabel,
}: {
  label: string;
  onPress?: () => void;
  variant?: 'solid' | 'ghost' | 'quiet';
  icon?: IconName;
  full?: boolean;
  disabled?: boolean;
  compact?: boolean;
  accessibilityLabel?: string;
}) {
  const solid = variant === 'solid';
  const quiet = variant === 'quiet';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        compact && styles.buttonCompact,
        solid && styles.buttonSolid,
        variant === 'ghost' && styles.buttonGhost,
        quiet && styles.buttonQuiet,
        full && styles.buttonFull,
        disabled && styles.buttonDisabled,
        pressed && !disabled && styles.buttonPressed,
      ]}
    >
      {icon ? (
        <Icon
          name={icon}
          size={compact ? 14 : 16}
          color={solid ? C.ink : C.bone}
        />
      ) : null}
      <Text
        style={[
          styles.buttonText,
          compact && styles.buttonTextCompact,
          { color: solid ? C.ink : C.bone },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function Frame({
  children,
  style,
  tone = 'dark',
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  tone?: 'dark' | 'soft';
}) {
  return (
    <View style={[styles.frame, tone === 'soft' && styles.frameSoft, style]}>
      <View pointerEvents="none" style={[styles.tick, styles.tickTL]} />
      <View pointerEvents="none" style={[styles.tick, styles.tickTR]} />
      <View pointerEvents="none" style={[styles.tick, styles.tickBL]} />
      <View pointerEvents="none" style={[styles.tick, styles.tickBR]} />
      {children}
    </View>
  );
}

export function ProgressBar({
  value,
  color = C.amber,
  height = 3,
}: {
  value: number;
  color?: string;
  height?: number;
}) {
  const clamped = Math.max(0, Math.min(1, value));
  return (
    <View
      style={styles.progressTrack}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
    >
      <View
        style={[
          styles.progressFill,
          { width: `${clamped * 100}%`, height, backgroundColor: color },
        ]}
      />
    </View>
  );
}

export function Stat({
  label,
  value,
  unit,
  align = 'left',
}: {
  label: string;
  value: string | number;
  unit?: string;
  align?: 'left' | 'right';
}) {
  return (
    <View style={{ alignItems: align === 'right' ? 'flex-end' : 'flex-start' }}>
      <Mono size={9}>{label}</Mono>
      <Text style={styles.statValue}>
        {value}
        {unit ? <Text style={styles.statUnit}> {unit}</Text> : null}
      </Text>
    </View>
  );
}

export function Divider({ style }: { style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.divider, style]} />;
}

export function Dot({ color = C.amber }: { color?: string }) {
  return <View style={[styles.chipDot, { backgroundColor: color }]} />;
}

export function ModalHeader({
  title,
  onClose,
}: {
  title: string;
  onClose: () => void;
}) {
  return (
    <View style={styles.modalHeader}>
      <Mono size={9}>{title}</Mono>
      <Pressable
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel="Cerrar ficha"
        hitSlop={12}
        style={({ pressed }) => [
          styles.closeButton,
          pressed && { backgroundColor: C.boneFaint },
        ]}
      >
        <Icon name="close" size={16} color={C.bone} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: C.bg,
  },
  glowAmber: {
    position: 'absolute',
    top: -120,
    right: -110,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: C.amber,
    opacity: 0.07,
  },
  glowViolet: {
    position: 'absolute',
    top: 240,
    left: -160,
    width: 360,
    height: 360,
    borderRadius: 180,
    backgroundColor: C.violet,
    opacity: 0.12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 44,
  },
  wordmarkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dotWrap: {
    width: 10,
    height: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotGlow: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: C.amber,
    opacity: 0.3,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: C.amber,
  },
  wordmark: {
    fontFamily: F.display,
    fontSize: 17,
    color: C.bone,
    letterSpacing: 5.4,
  },
  headerMeta: {
    fontFamily: F.mono,
    fontSize: 8,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    color: C.boneDim,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  eyebrowRule: {
    width: 26,
    height: 1,
    backgroundColor: C.amber,
    opacity: 0.75,
  },
  eyebrow: {
    fontFamily: F.monoMedium,
    fontSize: 9,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: C.boneDim,
  },
  title: {
    fontFamily: F.display,
    color: C.bone,
    letterSpacing: -0.8,
  },
  lede: {
    fontFamily: F.sans,
    fontSize: 13,
    lineHeight: 21,
    color: C.boneSoft,
  },
  mono: {
    fontFamily: F.mono,
    textTransform: 'uppercase',
  },
  button: {
    minHeight: 44,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: C.lineStrong,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: S.radius,
  },
  buttonCompact: {
    minHeight: 34,
    paddingHorizontal: 12,
    gap: 6,
  },
  buttonSolid: {
    backgroundColor: C.amber,
    borderColor: C.amber,
  },
  buttonGhost: {
    backgroundColor: 'transparent',
    borderColor: C.lineStrong,
  },
  buttonQuiet: {
    borderColor: 'transparent',
    backgroundColor: 'transparent',
    paddingHorizontal: 0,
    minHeight: 0,
  },
  buttonFull: {
    alignSelf: 'stretch',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonPressed: {
    opacity: 0.72,
  },
  buttonText: {
    fontFamily: F.sansSemi,
    fontSize: 11,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  buttonTextCompact: {
    fontSize: 9.5,
    letterSpacing: 0.9,
  },
  frame: {
    borderWidth: 1,
    borderColor: C.line,
    backgroundColor: 'rgba(23, 16, 32, 0.55)',
  },
  frameSoft: {
    backgroundColor: 'rgba(23, 16, 32, 0.32)',
  },
  tick: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderColor: C.lineStrong,
  },
  tickTL: {
    top: -1,
    left: -1,
    borderTopWidth: 1,
    borderLeftWidth: 1,
  },
  tickTR: {
    top: -1,
    right: -1,
    borderTopWidth: 1,
    borderRightWidth: 1,
  },
  tickBL: {
    bottom: -1,
    left: -1,
    borderBottomWidth: 1,
    borderLeftWidth: 1,
  },
  tickBR: {
    bottom: -1,
    right: -1,
    borderBottomWidth: 1,
    borderRightWidth: 1,
  },
  progressTrack: {
    width: '100%',
    backgroundColor: C.boneFaint,
    overflow: 'hidden',
  },
  progressFill: {
    backgroundColor: C.amber,
  },
  statValue: {
    marginTop: 3,
    fontFamily: F.display,
    fontSize: 22,
    color: C.bone,
    letterSpacing: -0.4,
  },
  statUnit: {
    fontFamily: F.mono,
    fontSize: 9,
    color: C.boneDim,
  },
  divider: {
    height: 1,
    backgroundColor: C.line,
  },
  chipDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  closeButton: {
    width: 34,
    height: 34,
    borderWidth: 1,
    borderColor: C.lineStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
