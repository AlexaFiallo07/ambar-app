import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SpecimenArt } from '@/components/art';
import { Icon } from '@/components/icons';
import Turntable from '@/components/turntable';
import {
  AppHeader,
  Button,
  Divider,
  Eyebrow,
  Frame,
  Lede,
  Mono,
  ProgressBar,
  Screen,
  Stat,
  Title,
} from '@/components/ui';
import {
  SPECIMENS,
  nextLocked,
  unlockedCount,
} from '@/data/specimens';
import { useProgress } from '@/store/progress';
import { C, F, S } from '@/theme';

export default function MuseoScreen() {
  const { progress } = useProgress();
  const unlocked = unlockedCount(progress.amber);
  const next = nextLocked(progress.amber);
  const daily = SPECIMENS[new Date().getDate() % SPECIMENS.length];

  return (
    <Screen>
      <SafeAreaView edges={['top']} style={styles.safe}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <AppHeader
            right={
              <View style={styles.salaChip}>
                <Mono size={8} color={C.boneSoft}>
                  Sala 01
                </Mono>
              </View>
            }
          />

          <View style={styles.intro}>
            <Eyebrow>Sala 01 · Cretácico tardío</Eyebrow>
            <Title size={36} style={styles.title}>
              El Cretácico,{'\n'}en tu{' '}
              <Text style={styles.titleAccent}>bolsillo</Text>.
            </Title>
            <Lede style={styles.lede}>
              Seis fichas, una vitrina que gira y un raptor que no se queda
              quieto. Todo el museo, sin conexión.
            </Lede>
          </View>

          <Frame style={styles.vitrina}>
            <Turntable />
            <View style={styles.boneLabel}>
              <View style={styles.boneTop}>
                <Mono size={8} color="#6B5A45">
                  AMB-001 · Réplica cinética
                </Mono>
                <View style={styles.live}>
                  <View style={styles.liveDot} />
                  <Mono size={8} color="#4A3B2C">
                    3D
                  </Mono>
                </View>
              </View>
              <Text style={styles.boneName}>
                Tyrannosaurus <Text style={styles.boneItalic}>rex</Text>
              </Text>
              <View style={styles.boneMeta}>
                <Mono size={8} color="#4A3B2C">
                  Cretácico tardío
                </Mono>
                <Mono size={8} color="#4A3B2C">
                  68–66 Ma
                </Mono>
              </View>
            </View>
          </Frame>

          <View style={styles.stats}>
            <Stat label="Piezas" value="04" />
            <Stat label="Fichas" value={`${unlocked}/6`} />
            <Stat label="Ámbar" value={progress.amber} unit="◆" align="right" />
          </View>

          <View style={styles.actions}>
            <Button
              label="Jugar el yacimiento"
              icon="game"
              onPress={() => router.push('/yacimiento')}
              full
            />
            <Button
              label="Ver la galería"
              icon="gallery"
              variant="ghost"
              onPress={() => router.push('/galeria')}
              full
            />
          </View>

          <View style={styles.sectionHead}>
            <Eyebrow>Fósil del día</Eyebrow>
            <Mono size={8} color={C.boneFaint}>
              {String(new Date().getDate()).padStart(2, '0')} · 12
            </Mono>
          </View>

          <Frame style={styles.daily}>
            <View style={styles.dailyArt}>
              <SpecimenArt
                kind={daily.art}
                color={C.amber}
                width={190}
                height={130}
                opacity={0.82}
              />
            </View>
            <View style={styles.dailyBody}>
              <Mono size={8} color={C.amber}>
                {daily.code}
              </Mono>
              <Text style={styles.dailyName}>
                {daily.name} {daily.epithet}
              </Text>
              <Text style={styles.dailyNote} numberOfLines={2}>
                {daily.note}
              </Text>
              <View style={styles.dailyLink}>
                <Mono size={8} color={C.bone}>
                  Abrir ficha
                </Mono>
                <Icon name="arrow" size={13} color={C.amber} />
              </View>
            </View>
          </Frame>

          <View style={styles.sectionHead}>
            <Eyebrow>Continúa la visita</Eyebrow>
          </View>

          <View style={styles.continueRow}>
            <ContinueCard
              title="Galería"
              line={`${unlocked} de 6 fichas`}
              footer={
                next
                  ? `${next.unlockAt - progress.amber} ámbar para ${next.name}`
                  : 'Colección completa'
              }
              progress={unlocked / 6}
              onPress={() => router.push('/galeria')}
            />
            <ContinueCard
              title="Récord"
              line={
                progress.bestDistance
                  ? `${progress.bestDistance} m`
                  : 'Sin marcar'
              }
              footer={
                progress.runs
                  ? `${progress.runs} partidas`
                  : 'Aún no has excavado'
              }
              progress={Math.min(1, progress.bestDistance / 800)}
              onPress={() => router.push('/yacimiento')}
            />
          </View>

          <Divider style={styles.footerDivider} />
          <Text style={styles.footer}>
            ÁMBAR · Colección Fiallo · 2026{'\n'}
            Un museo de bolsillo, sin backend y sin atajos.
          </Text>
        </ScrollView>
      </SafeAreaView>
    </Screen>
  );
}

function ContinueCard({
  title,
  line,
  footer,
  progress,
  onPress,
}: {
  title: string;
  line: string;
  footer: string;
  progress: number;
  onPress: () => void;
}) {
  return (
    <View style={styles.continueCard}>
      <Text style={styles.continueTitle}>{title}</Text>
      <Text style={styles.continueLine}>{line}</Text>
      <ProgressBar value={progress} height={2} />
      <Text style={styles.continueFooter} numberOfLines={2}>
        {footer}
      </Text>
      <Button
        label="Abrir"
        variant="quiet"
        icon="arrow"
        compact
        onPress={onPress}
        accessibilityLabel={`Abrir ${title}`}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  content: {
    paddingHorizontal: S.screenX,
    paddingBottom: 110,
  },
  salaChip: {
    borderWidth: 1,
    borderColor: C.line,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  intro: {
    marginTop: 24,
  },
  title: {
    marginTop: 14,
  },
  titleAccent: {
    color: C.amber,
  },
  lede: {
    marginTop: 12,
    maxWidth: 320,
  },
  vitrina: {
    marginTop: 22,
  },
  boneLabel: {
    backgroundColor: '#EFE5D6',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  boneTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  live: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  liveDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#3E9D7B',
  },
  boneName: {
    marginTop: 4,
    fontFamily: F.display,
    fontSize: 25,
    letterSpacing: -0.4,
    color: '#17101F',
  },
  boneItalic: {
    fontFamily: F.displayItalic,
    color: '#4A3B2C',
  },
  boneMeta: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(23, 16, 31, 0.15)',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stats: {
    marginTop: 18,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: C.line,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actions: {
    marginTop: 18,
    gap: 8,
  },
  sectionHead: {
    marginTop: 30,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  daily: {
    flexDirection: 'row',
    overflow: 'hidden',
  },
  dailyArt: {
    width: '43%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    backgroundColor: 'rgba(232, 163, 61, 0.05)',
  },
  dailyBody: {
    flex: 1,
    padding: 14,
  },
  dailyName: {
    marginTop: 4,
    fontFamily: F.display,
    fontSize: 19,
    lineHeight: 22,
    color: C.bone,
  },
  dailyNote: {
    marginTop: 5,
    fontFamily: F.sans,
    fontSize: 10.5,
    lineHeight: 16,
    color: C.boneSoft,
  },
  dailyLink: {
    marginTop: 9,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  continueRow: {
    flexDirection: 'row',
    gap: 8,
  },
  continueCard: {
    flex: 1,
    borderWidth: 1,
    borderColor: C.line,
    backgroundColor: 'rgba(23, 16, 32, 0.5)',
    padding: 13,
  },
  continueTitle: {
    fontFamily: F.display,
    fontSize: 17,
    color: C.bone,
  },
  continueLine: {
    marginTop: 2,
    marginBottom: 10,
    fontFamily: F.mono,
    fontSize: 9,
    letterSpacing: 0.5,
    color: C.boneSoft,
  },
  continueFooter: {
    marginTop: 8,
    minHeight: 26,
    fontFamily: F.sans,
    fontSize: 9.5,
    lineHeight: 13,
    color: C.boneDim,
  },
  footerDivider: {
    marginTop: 30,
  },
  footer: {
    marginTop: 14,
    fontFamily: F.mono,
    fontSize: 8,
    lineHeight: 14,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: C.boneDim,
  },
});
