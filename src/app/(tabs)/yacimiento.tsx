import { router, useFocusEffect } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AppState,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type AppStateStatus,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useFrameCallback,
  useSharedValue,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { RunnerRaptor } from '@/components/art';
import { Icon } from '@/components/icons';
import { Obstacle, type ObstacleKind } from '@/components/obstacle';
import {
  AppHeader,
  Button,
  Eyebrow,
  Frame,
  Lede,
  Mono,
  ProgressBar,
  Screen,
  Stat,
  Title,
} from '@/components/ui';
import { nextLocked, type Specimen } from '@/data/specimens';
import { useProgress } from '@/store/progress';
import { C, F, S } from '@/theme';

const ARENA_H = 320;
const GROUND = 46;
const RAPTOR_X = 46;
const RAPTOR_W = 54;
const RAPTOR_H = 42;
const GRAVITY = 2400;
const JUMP = -790;
const BASE_SPEED = 250;
const MAX_SPEED = 540;
const PX_PER_METER = 12;
const AMBER_PER_METER = 10;

const OBSTACLES: { kind: ObstacleKind; w: number; h: number }[] = [
  { kind: 'rock', w: 34, h: 34 },
  { kind: 'fern', w: 30, h: 48 },
  { kind: 'crystal', w: 38, h: 30 },
];

const STARS = Array.from({ length: 26 }, () => ({
  x: Math.random() * 96 + 2,
  y: Math.random() * 62 + 4,
  r: Math.random() * 1.4 + 0.6,
  o: Math.random() * 0.5 + 0.16,
}));

type Phase = 'ready' | 'running' | 'paused' | 'over';

interface Result {
  meters: number;
  amber: number;
  record: boolean;
  newUnlocks: Specimen[];
}

export default function YacimientoScreen() {
  const { progress, addRun } = useProgress();
  const [phase, setPhase] = useState<Phase>('ready');
  const [arenaW, setArenaW] = useState(340);
  const [hud, setHud] = useState({ meters: 0, amber: 0 });
  const [legPhase, setLegPhase] = useState(0);
  const [airborne, setAirborne] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const phaseRef = useRef<Phase>('ready');
  const endedRef = useRef(false);

  const lift = useSharedValue(0);
  const velocity = useSharedValue(0);
  const distancePx = useSharedValue(0);
  const speed = useSharedValue(BASE_SPEED);
  const dead = useSharedValue(0);
  const running = useSharedValue(0);

  const o0 = useSharedValue(1200);
  const o1 = useSharedValue(1500);
  const o2 = useSharedValue(1800);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  const finish = useCallback(() => {
    if (endedRef.current) return;
    endedRef.current = true;

    const meters = Math.max(0, Math.floor(distancePx.value / PX_PER_METER));
    const amber = Math.floor(meters / AMBER_PER_METER);
    const record = meters > progress.bestDistance;
    const { newUnlocks } = addRun({ distance: meters, amber });
    setResult({ meters, amber, record, newUnlocks });
    setPhase('over');
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(
      () => {},
    );
  }, [addRun, distancePx, progress.bestDistance]);

  // El bucle vive en el hilo de UI; React solo lee instantáneas cada 90 ms.
  const frame = useFrameCallback((info) => {
    'worklet';
    if (running.value !== 1 || dead.value === 1) return;

    const dt = Math.min((info.timeSincePreviousFrame ?? 16) / 1000, 0.034);

    distancePx.value += speed.value * dt;
    speed.value = Math.min(
      MAX_SPEED,
      BASE_SPEED + distancePx.value * 0.09,
    );

    velocity.value += GRAVITY * dt;
    lift.value += velocity.value * dt;
    if (lift.value >= 0) {
      lift.value = 0;
      velocity.value = 0;
    }

    const step = speed.value * dt;
    o0.value -= step;
    o1.value -= step;
    o2.value -= step;

    const far = Math.max(o0.value + 34, o1.value + 30, o2.value + 38);
    if (o0.value < -90) o0.value = far + 230 + Math.random() * 200;
    if (o1.value < -90) o1.value = far + 230 + Math.random() * 200;
    if (o2.value < -90) o2.value = far + 230 + Math.random() * 200;

    const rx1 = RAPTOR_X + 6;
    const rx2 = RAPTOR_X + RAPTOR_W - 10;
    const hit = (x: number, w: number, h: number) =>
      x < rx2 && x + w - 6 > rx1 && lift.value < h - 10;

    if (
      hit(o0.value, OBSTACLES[0].w, OBSTACLES[0].h) ||
      hit(o1.value, OBSTACLES[1].w, OBSTACLES[1].h) ||
      hit(o2.value, OBSTACLES[2].w, OBSTACLES[2].h)
    ) {
      dead.value = 1;
    }
  }, false);

  useEffect(() => {
    running.value = phase === 'running' ? 1 : 0;
    frame.setActive(phase === 'running');
  }, [frame, phase, running]);

  useEffect(() => {
    if (phase !== 'running') return;
    const id = setInterval(() => {
      if (dead.value === 1) {
        finish();
        return;
      }
      const meters = Math.floor(distancePx.value / PX_PER_METER);
      setHud({ meters, amber: Math.floor(meters / AMBER_PER_METER) });
      setLegPhase((value) => (value + 0.34) % 1);
      setAirborne(lift.value > 3);
    }, 90);
    return () => clearInterval(id);
  }, [dead, distancePx, finish, lift, phase]);

  useEffect(() => {
    const onChange = (status: AppStateStatus) => {
      if (status !== 'active' && phaseRef.current === 'running') {
        setPhase('paused');
      }
    };
    const subscription = AppState.addEventListener('change', onChange);
    return () => subscription.remove();
  }, []);

  useFocusEffect(
    useCallback(() => {
      return () => {
        if (phaseRef.current === 'running') setPhase('paused');
      };
    }, []),
  );

  const start = () => {
    endedRef.current = false;
    setResult(null);
    setHud({ meters: 0, amber: 0 });
    setAirborne(false);
    setLegPhase(0);
    dead.value = 0;
    lift.value = 0;
    velocity.value = 0;
    distancePx.value = 0;
    speed.value = BASE_SPEED;
    o0.value = arenaW + 90;
    o1.value = arenaW + 350;
    o2.value = arenaW + 610;
    setPhase('running');
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  };

  const jump = () => {
    if (phaseRef.current !== 'running') return;
    if (lift.value <= 0.5) {
      velocity.value = JUMP;
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }
  };

  const raptorStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -lift.value }],
  }));

  const o0Style = useAnimatedStyle(() => ({
    transform: [{ translateX: o0.value }],
  }));
  const o1Style = useAnimatedStyle(() => ({
    transform: [{ translateX: o1.value }],
  }));
  const o2Style = useAnimatedStyle(() => ({
    transform: [{ translateX: o2.value }],
  }));

  const best = Math.max(progress.bestDistance, result?.meters ?? 0);
  const next = nextLocked(progress.amber);

  return (
    <Screen>
      <SafeAreaView edges={['top']} style={styles.safe}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          scrollEnabled={phase !== 'running'}
          contentContainerStyle={styles.content}
        >
          <AppHeader
            right={
              <View style={styles.amberChip}>
                <View style={styles.amberDot} />
                <Mono size={9} color={C.amber}>
                  {progress.amber} ámbar
                </Mono>
              </View>
            }
          />

          <View style={styles.intro}>
            <Eyebrow>Yacimiento · Juego</Eyebrow>
            <Title size={34} style={styles.title}>
              Runner del raptor
            </Title>
            <Lede style={styles.lede}>
              El museo cierra y algo se mueve entre las rocas. Salta, aguanta y
              recoge ámbar para abrir las fichas que faltan.
            </Lede>
          </View>

          <View style={styles.hud}>
            <Stat label="Distancia" value={`${hud.meters}`} unit="m" />
            <View style={styles.hudMid}>
              <Mono size={8} color={C.boneDim}>
                Récord {best} m
              </Mono>
              <View style={styles.hudTicks}>
                {[0, 1, 2, 3, 4, 5].map((tick) => (
                  <View
                    key={tick}
                    style={[
                      styles.hudTick,
                      hud.meters > tick * 40 && styles.hudTickOn,
                    ]}
                  />
                ))}
              </View>
            </View>
            <Stat
              label="Ámbar"
              value={`+${hud.amber}`}
              unit="◆"
              align="right"
            />
          </View>

          <Frame style={styles.arenaFrame}>
            <Pressable
              onPressIn={jump}
              onLayout={(event) => {
                const width = event.nativeEvent.layout.width;
                if (width > 0) setArenaW(width);
              }}
              accessibilityRole="button"
              accessibilityLabel="Campo de juego. Toca para saltar"
              style={styles.arena}
            >
              <View pointerEvents="none" style={styles.sky}>
                {STARS.map((star, index) => (
                  <View
                    key={index}
                    style={[
                      styles.star,
                      {
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                        width: star.r * 2,
                        height: star.r * 2,
                        borderRadius: star.r,
                        opacity: star.o,
                      },
                    ]}
                  />
                ))}
                <View style={styles.moon} />
                <View style={styles.haze} />
                <View style={styles.ridgeBack} />
                <View style={styles.ridgeFront} />
              </View>

              <View pointerEvents="none" style={styles.ground} />
              <View pointerEvents="none" style={styles.groundLine} />

              <Animated.View style={[styles.obstacle, o0Style]}>
                <Obstacle
                  kind={OBSTACLES[0].kind}
                  width={OBSTACLES[0].w}
                  height={OBSTACLES[0].h}
                />
              </Animated.View>
              <Animated.View style={[styles.obstacle, o1Style]}>
                <Obstacle
                  kind={OBSTACLES[1].kind}
                  width={OBSTACLES[1].w}
                  height={OBSTACLES[1].h}
                />
              </Animated.View>
              <Animated.View style={[styles.obstacle, o2Style]}>
                <Obstacle
                  kind={OBSTACLES[2].kind}
                  width={OBSTACLES[2].w}
                  height={OBSTACLES[2].h}
                />
              </Animated.View>

              <Animated.View style={[styles.raptor, raptorStyle]}>
                <View style={styles.raptorShadow} />
                <RunnerRaptor
                  width={62}
                  height={50}
                  legPhase={legPhase}
                  airborne={airborne}
                />
              </Animated.View>

              <View pointerEvents="none" style={styles.arenaTag}>
                <Mono size={7.5} color={C.boneDim}>
                  YAC-01 · Sector norte
                </Mono>
                <Mono size={7.5} color={C.amber}>
                  {Math.round(BASE_SPEED + hud.meters * 12 * 0.09)}
                </Mono>
              </View>

              {phase === 'ready' ? (
                <View style={styles.overlay}>
                  <Mono size={8} color={C.amber}>
                    Antes de entrar
                  </Mono>
                  <Text style={styles.overlayTitle}>
                    Toca la pantalla{'\n'}para saltar.
                  </Text>
                  <Text style={styles.overlayText}>
                    Las rocas, helechos y cristales vienen a 250 px/s. La
                    velocidad sube con la distancia.
                  </Text>
                  <Button label="Empezar a excavar" icon="play" onPress={start} />
                </View>
              ) : null}

              {phase === 'paused' ? (
                <View style={styles.overlay}>
                  <Mono size={8} color={C.amber}>
                    Pausa
                  </Mono>
                  <Text style={styles.overlayTitle}>El raptor espera.</Text>
                  <Text style={styles.overlayText}>
                    El progreso de esta partida sigue aquí.
                  </Text>
                  <View style={styles.overlayActions}>
                    <Button
                      label="Continuar"
                      icon="play"
                      onPress={() => setPhase('running')}
                    />
                    <Button
                      label="Terminar"
                      variant="ghost"
                      onPress={finish}
                    />
                  </View>
                </View>
              ) : null}

              {phase === 'over' && result ? (
                <View style={styles.overlay}>
                  <Mono size={8} color={C.amber}>
                    {result.record ? 'Nuevo récord' : 'Fin de la partida'}
                  </Mono>
                  <Text style={styles.overlayTitle}>
                    {result.meters} m recorridos
                  </Text>
                  <Text style={styles.overlayText}>
                    +{result.amber} ámbar para la colección.
                    {result.newUnlocks.length > 0
                      ? ` Nueva ficha: ${result.newUnlocks
                          .map((item) => item.name)
                          .join(', ')}.`
                      : ''}
                  </Text>
                  <View style={styles.overlayActions}>
                    <Button
                      label="Otra partida"
                      icon="reset"
                      onPress={start}
                    />
                    <Button
                      label="Volver al museo"
                      variant="ghost"
                      onPress={() => router.push('/')}
                    />
                  </View>
                </View>
              ) : null}
            </Pressable>
          </Frame>

          <View style={styles.controls}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Saltar"
              disabled={phase !== 'running'}
              onPressIn={jump}
              style={({ pressed }) => [
                styles.jumpPad,
                phase !== 'running' && styles.jumpPadOff,
                pressed && phase === 'running' && styles.jumpPadPressed,
              ]}
            >
              <Icon name="arrow" size={16} color={C.ink} />
              <Text style={styles.jumpLabel}>Saltar</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={phase === 'paused' ? 'Continuar' : 'Pausar'}
              disabled={phase !== 'running' && phase !== 'paused'}
              onPress={() =>
                setPhase((value) => (value === 'paused' ? 'running' : 'paused'))
              }
              style={({ pressed }) => [
                styles.pauseButton,
                pressed && { opacity: 0.7 },
              ]}
            >
              <View style={styles.pauseBars}>
                <View style={styles.pauseBar} />
                <View style={styles.pauseBar} />
              </View>
            </Pressable>
          </View>

          {next ? (
            <View style={styles.unlockBlock}>
              <View style={styles.unlockTop}>
                <Mono size={8} color={C.boneDim}>
                  Siguiente ficha
                </Mono>
                <Mono size={8} color={C.amber}>
                  {progress.amber} / {next.unlockAt}
                </Mono>
              </View>
              <View style={styles.unlockBar}>
                <ProgressBar
                  value={
                    next.unlockAt === 0
                      ? 1
                      : Math.min(1, progress.amber / next.unlockAt)
                  }
                />
              </View>
              <Text style={styles.unlockText}>
                {next.name} {next.epithet} · faltan{' '}
                {Math.max(0, next.unlockAt - progress.amber)} ámbar
              </Text>
            </View>
          ) : (
            <View style={styles.unlockBlock}>
              <Mono size={8} color={C.patina}>
                Colección completa · todas las fichas están en sala
              </Mono>
            </View>
          )}

          <View style={styles.rulesHead}>
            <Eyebrow>Cómo se juega</Eyebrow>
          </View>
          <View style={styles.rules}>
            <Rule
              n="01"
              title="Toca para saltar"
              text="Un toque en el campo o en el botón. El salto dura lo justo para pasar un helecho alto."
            />
            <Rule
              n="02"
              title="Suma ámbar"
              text="Cada 10 metros dejan 1 ámbar. El ámbar nunca se gasta: es progreso acumulado."
            />
            <Rule
              n="03"
              title="Abre fichas"
              text="Ankylosaurus a 60, Oviraptor a 150 y Velociraptor a 320. La galería se llena sola."
            />
          </View>

          <View style={styles.statsRow}>
            <Stat label="Partidas" value={progress.runs} />
            <Stat label="Mejor tirada" value={progress.bestRunAmber} unit="◆" />
            <Stat label="Ámbar total" value={progress.amber} unit="◆" align="right" />
          </View>
        </ScrollView>
      </SafeAreaView>
    </Screen>
  );
}

function Rule({
  n,
  title,
  text,
}: {
  n: string;
  title: string;
  text: string;
}) {
  return (
    <View style={styles.rule}>
      <Mono size={9} color={C.amber}>
        {n}
      </Mono>
      <View style={styles.ruleBody}>
        <Text style={styles.ruleTitle}>{title}</Text>
        <Text style={styles.ruleText}>{text}</Text>
      </View>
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
  safe: {
    flex: 1,
  },
  content: {
    paddingHorizontal: S.screenX,
    paddingBottom: 108,
  },
  amberChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(232, 163, 61, 0.35)',
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  amberDot: {
    width: 5,
    height: 5,
    backgroundColor: C.amber,
    transform: [{ rotate: '45deg' }],
  },
  intro: {
    marginTop: 20,
  },
  title: {
    marginTop: 10,
  },
  lede: {
    marginTop: 10,
  },
  hud: {
    marginTop: 18,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: C.line,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  hudMid: {
    alignItems: 'center',
    gap: 6,
  },
  hudTicks: {
    flexDirection: 'row',
    gap: 3,
  },
  hudTick: {
    width: 8,
    height: 2,
    backgroundColor: C.boneFaint,
  },
  hudTickOn: {
    backgroundColor: C.amber,
  },
  arenaFrame: {
    marginTop: 14,
  },
  arena: {
    height: ARENA_H,
    overflow: 'hidden',
    backgroundColor: '#0B0812',
  },
  sky: {
    ...ABSOLUTE,
  },
  star: {
    position: 'absolute',
    backgroundColor: C.bone,
  },
  moon: {
    position: 'absolute',
    top: 30,
    right: 34,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: C.bone,
    opacity: 0.16,
  },
  haze: {
    position: 'absolute',
    left: '12%',
    right: '12%',
    bottom: 34,
    height: 120,
    borderRadius: 999,
    backgroundColor: C.violet,
    opacity: 0.2,
  },
  ridgeBack: {
    position: 'absolute',
    left: -20,
    right: '38%',
    bottom: GROUND + 30,
    height: 70,
    borderTopLeftRadius: 90,
    borderTopRightRadius: 60,
    backgroundColor: '#140E20',
    transform: [{ skewX: '-12deg' }],
  },
  ridgeFront: {
    position: 'absolute',
    left: '42%',
    right: -30,
    bottom: GROUND + 12,
    height: 92,
    borderTopLeftRadius: 70,
    borderTopRightRadius: 120,
    backgroundColor: '#171027',
    transform: [{ skewX: '10deg' }],
  },
  ground: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: GROUND,
    backgroundColor: '#0D0915',
  },
  groundLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: GROUND,
    height: 1,
    backgroundColor: 'rgba(232, 163, 61, 0.32)',
  },
  obstacle: {
    position: 'absolute',
    left: 0,
    bottom: GROUND,
  },
  raptor: {
    position: 'absolute',
    left: RAPTOR_X,
    bottom: GROUND - 2,
    width: 62,
    height: 52,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  raptorShadow: {
    position: 'absolute',
    bottom: -3,
    width: 46,
    height: 7,
    borderRadius: 4,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  arenaTag: {
    position: 'absolute',
    top: 8,
    left: 10,
    right: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  overlay: {
    ...ABSOLUTE,
    backgroundColor: 'rgba(10, 7, 16, 0.88)',
    alignItems: 'flex-start',
    justifyContent: 'center',
    padding: 20,
  },
  overlayTitle: {
    marginTop: 8,
    fontFamily: F.display,
    fontSize: 26,
    lineHeight: 28,
    letterSpacing: -0.5,
    color: C.bone,
  },
  overlayText: {
    marginTop: 8,
    marginBottom: 16,
    maxWidth: 280,
    fontFamily: F.sans,
    fontSize: 11,
    lineHeight: 17,
    color: C.boneSoft,
  },
  overlayActions: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  controls: {
    marginTop: 10,
    flexDirection: 'row',
    gap: 8,
  },
  jumpPad: {
    flex: 1,
    minHeight: 46,
    backgroundColor: C.amber,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  jumpPadOff: {
    opacity: 0.35,
  },
  jumpPadPressed: {
    opacity: 0.75,
  },
  jumpLabel: {
    fontFamily: F.sansSemi,
    fontSize: 11,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: C.ink,
  },
  pauseButton: {
    width: 46,
    height: 46,
    borderWidth: 1,
    borderColor: C.lineStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pauseBars: {
    flexDirection: 'row',
    gap: 5,
  },
  pauseBar: {
    width: 3,
    height: 14,
    backgroundColor: C.bone,
  },
  unlockBlock: {
    marginTop: 18,
    borderWidth: 1,
    borderColor: C.line,
    padding: 13,
    backgroundColor: 'rgba(23, 16, 32, 0.4)',
  },
  unlockTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  unlockBar: {
    marginBottom: 8,
  },
  unlockText: {
    fontFamily: F.sans,
    fontSize: 10,
    lineHeight: 15,
    color: C.boneSoft,
  },
  rulesHead: {
    marginTop: 26,
  },
  rules: {
    marginTop: 8,
  },
  rule: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  ruleBody: {
    flex: 1,
  },
  ruleTitle: {
    fontFamily: F.display,
    fontSize: 16,
    color: C.bone,
  },
  ruleText: {
    marginTop: 3,
    fontFamily: F.sans,
    fontSize: 10.5,
    lineHeight: 16,
    color: C.boneSoft,
  },
  statsRow: {
    marginTop: 20,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: C.line,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
