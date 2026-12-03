import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SpecimenArt } from '@/components/art';
import { Icon } from '@/components/icons';
import {
  AppHeader,
  Button,
  Eyebrow,
  Frame,
  Lede,
  Mono,
  ProgressBar,
  Screen,
  Title,
} from '@/components/ui';
import {
  SPECIMENS,
  isUnlocked,
  nextLocked,
  unlockedCount,
  type Specimen,
} from '@/data/specimens';
import { useProgress } from '@/store/progress';
import { C, F, S } from '@/theme';

export default function GaleriaScreen() {
  const { progress } = useProgress();
  const { width } = useWindowDimensions();
  const unlocked = unlockedCount(progress.amber);
  const next = nextLocked(progress.amber);
  const cardWidth = (width - S.screenX * 2 - 8) / 2;

  return (
    <Screen>
      <SafeAreaView edges={['top']} style={styles.safe}>
        <ScrollView
          showsVerticalScrollIndicator={false}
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
            <Eyebrow>Galería · {unlocked} de 6</Eyebrow>
            <Title size={36} style={styles.title}>
              La colección
            </Title>
            <Lede style={styles.lede}>
              Tres fichas abiertas desde el inicio. Las otras tres se ganan
              excavando: cada ámbar del yacimiento se acumula aquí.
            </Lede>
          </View>

          <View style={styles.progressBlock}>
            <View style={styles.progressTop}>
              <Mono size={8} color={C.boneDim}>
                Progreso de la colección
              </Mono>
              <Mono size={8} color={C.amber}>
                {Math.round((unlocked / SPECIMENS.length) * 100)}%
              </Mono>
            </View>
            <ProgressBar value={unlocked / SPECIMENS.length} />
            <Text style={styles.nextLine}>
              {next
                ? `Siguiente: ${next.name} ${next.epithet} · faltan ${
                    next.unlockAt - progress.amber
                  } ámbar`
                : 'Colección completa. El museo ya es tuyo.'}
            </Text>
          </View>

          <View style={styles.grid}>
            {SPECIMENS.map((specimen) => (
              <SpecimenCard
                key={specimen.id}
                specimen={specimen}
                amber={progress.amber}
                width={cardWidth}
              />
            ))}
          </View>

          <Frame style={styles.tip} tone="soft">
            <Icon name="game" size={18} color={C.amber} />
            <View style={styles.tipBody}>
              <Text style={styles.tipTitle}>El ámbar no se gasta</Text>
              <Text style={styles.tipText}>
                Es progreso acumulado. Correr otra vez siempre suma, incluso si
                el raptor tropieza.
              </Text>
            </View>
          </Frame>

          <Button
            label="Ir al yacimiento"
            icon="play"
            onPress={() => router.push('/yacimiento')}
            full
          />
        </ScrollView>
      </SafeAreaView>
    </Screen>
  );
}

function SpecimenCard({
  specimen,
  amber,
  width,
}: {
  specimen: Specimen;
  amber: number;
  width: number;
}) {
  const unlocked = isUnlocked(specimen, amber);
  const missing = Math.max(0, specimen.unlockAt - amber);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${specimen.name} ${specimen.epithet}, ${
        unlocked ? 'desbloqueado' : `bloqueado, faltan ${missing} ámbar`
      }`}
      onPress={() => {
        Haptics.selectionAsync().catch(() => {});
        router.push(`/especimen/${specimen.id}`);
      }}
      style={({ pressed }) => [
        styles.card,
        { width },
        unlocked && styles.cardOpen,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={styles.cardTop}>
        <Mono size={8} color={unlocked ? C.amber : C.boneDim}>
          {specimen.code}
        </Mono>
        {unlocked ? (
          <View style={styles.openTag}>
            <View style={styles.openDot} />
            <Mono size={7} color={C.patina}>
              En sala
            </Mono>
          </View>
        ) : (
          <Icon name="lock" size={12} color={C.boneDim} />
        )}
      </View>

      <View style={styles.cardArt}>
        <SpecimenArt
          kind={specimen.art}
          color={unlocked ? C.bone : C.boneDim}
          width={width - 30}
          height={(width - 30) * 0.62}
          opacity={unlocked ? 0.9 : 0.22}
        />
      </View>

      <Text style={[styles.cardName, !unlocked && styles.cardNameLocked]}>
        {specimen.name}
      </Text>
      <Text style={styles.cardEpithet}>{specimen.epithet}</Text>

      <View style={styles.cardFooter}>
        {unlocked ? (
          <>
            <Mono size={7.5} color={C.boneDim}>
              Abrir ficha
            </Mono>
            <Icon name="arrow" size={12} color={C.amber} />
          </>
        ) : (
          <Mono size={7.5} color={C.boneDim}>
            Faltan {missing} ámbar
          </Mono>
        )}
      </View>
    </Pressable>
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
    marginTop: 22,
  },
  title: {
    marginTop: 12,
  },
  lede: {
    marginTop: 10,
  },
  progressBlock: {
    marginTop: 20,
    borderWidth: 1,
    borderColor: C.line,
    padding: 14,
    backgroundColor: 'rgba(23, 16, 32, 0.4)',
  },
  progressTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  nextLine: {
    marginTop: 8,
    fontFamily: F.sans,
    fontSize: 10,
    lineHeight: 15,
    color: C.boneSoft,
  },
  grid: {
    marginTop: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  card: {
    borderWidth: 1,
    borderColor: C.line,
    backgroundColor: 'rgba(23, 16, 32, 0.45)',
    padding: 12,
  },
  cardOpen: {
    borderColor: 'rgba(242, 233, 220, 0.22)',
    backgroundColor: 'rgba(23, 16, 32, 0.7)',
  },
  cardPressed: {
    opacity: 0.72,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 16,
  },
  openTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  openDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: C.patina,
  },
  cardArt: {
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
  },
  cardName: {
    marginTop: 8,
    fontFamily: F.display,
    fontSize: 17,
    lineHeight: 19,
    color: C.bone,
  },
  cardNameLocked: {
    color: C.boneSoft,
  },
  cardEpithet: {
    marginTop: 1,
    fontFamily: F.displayItalic,
    fontSize: 13,
    color: C.boneDim,
  },
  cardFooter: {
    marginTop: 9,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: C.line,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tip: {
    marginTop: 18,
    marginBottom: 14,
    padding: 14,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
  },
  tipBody: {
    flex: 1,
  },
  tipTitle: {
    fontFamily: F.display,
    fontSize: 15,
    color: C.bone,
  },
  tipText: {
    marginTop: 3,
    fontFamily: F.sans,
    fontSize: 10,
    lineHeight: 15,
    color: C.boneSoft,
  },
});
