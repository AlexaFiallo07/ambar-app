import { Image } from 'expo-image';
import * as Haptics from 'expo-haptics';
import { useEffect, useRef, useState } from 'react';
import {
  Image as RNImage,
  PanResponder,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Mono } from '@/components/ui';
import { C, F } from '@/theme';

const FRAMES = [
  require('../../assets/turntable/frame-00.png'),
  require('../../assets/turntable/frame-01.png'),
  require('../../assets/turntable/frame-02.png'),
  require('../../assets/turntable/frame-03.png'),
  require('../../assets/turntable/frame-04.png'),
  require('../../assets/turntable/frame-05.png'),
  require('../../assets/turntable/frame-06.png'),
  require('../../assets/turntable/frame-07.png'),
  require('../../assets/turntable/frame-08.png'),
  require('../../assets/turntable/frame-09.png'),
  require('../../assets/turntable/frame-10.png'),
  require('../../assets/turntable/frame-11.png'),
  require('../../assets/turntable/frame-12.png'),
  require('../../assets/turntable/frame-13.png'),
  require('../../assets/turntable/frame-14.png'),
  require('../../assets/turntable/frame-15.png'),
  require('../../assets/turntable/frame-16.png'),
  require('../../assets/turntable/frame-17.png'),
  require('../../assets/turntable/frame-18.png'),
  require('../../assets/turntable/frame-19.png'),
  require('../../assets/turntable/frame-20.png'),
  require('../../assets/turntable/frame-21.png'),
  require('../../assets/turntable/frame-22.png'),
  require('../../assets/turntable/frame-23.png'),
];

/**
 * Turntable real: 24 frames del GLB renderizadas en Blender/three desde la web.
 * No usa WebGL en el teléfono, así que funciona offline y no arriesga el APK.
 */
export default function Turntable({
  onTap,
}: {
  onTap?: () => void;
}) {
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [roar, setRoar] = useState(false);
  const frameRef = useRef(0);
  const roarTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const drag = useRef({ start: 0, moved: false });

  useEffect(() => {
    FRAMES.forEach((source) => {
      try {
        Image.prefetch(
          RNImage.resolveAssetSource(source)?.uri ?? '',
        ).catch(() => {});
      } catch {
        // Si el prefetch falla, la imagen se carga al mostrarse.
      }
    });
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setFrame((value) => {
        const next = (value + 1) % FRAMES.length;
        frameRef.current = next;
        return next;
      });
    }, 120);
    return () => clearInterval(id);
  }, [playing]);

  useEffect(
    () => () => {
      if (roarTimer.current) clearTimeout(roarTimer.current);
    },
    [],
  );

  const triggerRoar = () => {
    setRoar(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    onTap?.();
    if (roarTimer.current) clearTimeout(roarTimer.current);
    roarTimer.current = setTimeout(() => setRoar(false), 750);
  };

  const [pan] = useState(() =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dx) > 3,
      onPanResponderGrant: () => {
        setPlaying(false);
        drag.current = { start: frameRef.current, moved: false };
      },
      onPanResponderMove: (_, gesture) => {
        if (Math.abs(gesture.dx) > 4) drag.current.moved = true;
        const step = Math.round(gesture.dx / 14);
        const next =
          (((drag.current.start - step) % FRAMES.length) + FRAMES.length) %
          FRAMES.length;
        frameRef.current = next;
        setFrame(next);
      },
      onPanResponderRelease: (_, gesture) => {
        if (Math.abs(gesture.dx) < 6 && !drag.current.moved) {
          triggerRoar();
        }
        setPlaying(true);
      },
      onPanResponderTerminate: () => setPlaying(true),
    }),
  );

  return (
    <View style={styles.wrap} {...pan.panHandlers}>
      <View pointerEvents="none" style={styles.glow} />
      <View pointerEvents="none" style={styles.violet} />

      <Image
        source={FRAMES[frame]}
        style={styles.image}
        contentFit="contain"
        transition={0}
        cachePolicy="memory-disk"
        accessibilityLabel="Turntable del Tyrannosaurus rex"
      />

      <View pointerEvents="none" style={styles.floor} />
      <View pointerEvents="none" style={styles.vignette} />

      <View style={styles.topRow}>
        <Mono size={8} color={C.boneDim}>
          Vitrina 3D · 24 frames
        </Mono>
        <Mono size={8} color={C.amber}>
          {String(frame + 1).padStart(2, '0')}/24
        </Mono>
      </View>

      <View style={styles.hintRow}>
        <View style={styles.hintDot} />
        <Mono size={8} color={C.boneDim}>
          Arrastra para girar · toca para rugir
        </Mono>
      </View>

      {roar ? (
        <View pointerEvents="none" style={styles.roarWrap}>
          <Text style={styles.roar}>RUGIDO</Text>
        </View>
      ) : null}
    </View>
  );
}

const ABSOLUTE = {
  position: 'absolute' as const,
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
};

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    aspectRatio: 2.15,
    overflow: 'hidden',
    backgroundColor: '#0B0812',
    borderWidth: 1,
    borderColor: C.line,
  },
  glow: {
    position: 'absolute',
    top: '-20%',
    alignSelf: 'center',
    width: '70%',
    height: '120%',
    borderRadius: 999,
    backgroundColor: C.amber,
    opacity: 0.1,
  },
  violet: {
    position: 'absolute',
    bottom: '-30%',
    left: '-10%',
    width: '55%',
    height: '80%',
    borderRadius: 999,
    backgroundColor: C.violet,
    opacity: 0.22,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  floor: {
    position: 'absolute',
    left: '8%',
    right: '8%',
    bottom: 0,
    height: 1,
    backgroundColor: 'rgba(242, 233, 220, 0.2)',
  },
  vignette: {
    ...ABSOLUTE,
    borderWidth: 18,
    borderColor: 'rgba(10, 7, 16, 0.2)',
  },
  topRow: {
    position: 'absolute',
    top: 10,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  hintRow: {
    position: 'absolute',
    bottom: 9,
    left: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  hintDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: C.amber,
  },
  roarWrap: {
    ...ABSOLUTE,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: 18,
  },
  roar: {
    fontFamily: F.monoBold,
    fontSize: 12,
    letterSpacing: 4,
    color: C.amber,
    textShadowColor: 'rgba(232, 163, 61, 0.6)',
    textShadowRadius: 12,
  },
});
