import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SpecimenArt } from '@/components/art';
import { Icon } from '@/components/icons';
import {
  Button,
  Divider,
  Eyebrow,
  Frame,
  Lede,
  ModalHeader,
  Mono,
  ProgressBar,
  Screen,
} from '@/components/ui';
import { SPECIMENS, isUnlocked } from '@/data/specimens';
import { useProgress } from '@/store/progress';
import { C, F, S } from '@/theme';

export default function EspecimenScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { progress } = useProgress();
  const specimen = SPECIMENS.find((item) => item.id === id) ?? SPECIMENS[0];
  const unlocked = isUnlocked(specimen, progress.amber);
  const missing = Math.max(0, specimen.unlockAt - progress.amber);
  const ratio =
    specimen.unlockAt === 0
      ? 1
      : Math.min(1, progress.amber / specimen.unlockAt);

  return (
    <Screen>
      <SafeAreaView edges={['top', 'bottom']} style={styles.safe}>
        <View style={styles.headerWrap}>
          <ModalHeader
            title={`${specimen.code} · Ficha`}
            onClose={() => router.back()}
          />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <Frame style={styles.artFrame}>
            <View style={styles.artGlow} />
            <View style={styles.artWrap}>
              <SpecimenArt
                kind={specimen.art}
                color={unlocked ? C.amber : C.boneDim}
                width={260}
                height={180}
                opacity={unlocked ? 0.9 : 0.3}
              />
            </View>
            <Mono size={8} color={C.boneDim} style={styles.artCaption}>
              Lámina esquemática · no apta para publicación científica
            </Mono>
            {!unlocked ? (
              <View style={styles.lockBadge}>
                <Icon name="lock" size={12} color={C.amber} />
                <Mono size={8} color={C.amber}>
                  Bloqueada
                </Mono>
              </View>
            ) : null}
          </Frame>

          <Eyebrow>{specimen.clade}</Eyebrow>
          <Text style={styles.name}>
            {specimen.name},{'\n'}
            <Text style={styles.epithet}>{specimen.epithet}</Text>
          </Text>
          <Lede style={styles.note}>{specimen.note}</Lede>

          <View style={styles.data}>
            <Row label="Periodo" value={specimen.period} />
            <Row label="Antigüedad" value={specimen.age} />
            <Row label="Tamaño" value={specimen.size} />
            <Row label="Masa" value={specimen.mass} />
            <Row label="Dieta" value={specimen.diet} last />
          </View>

          {unlocked ? (
            <View style={styles.statusOpen}>
              <View style={styles.statusRow}>
                <Icon name="check" size={14} color={C.patina} />
                <Mono size={8} color={C.patina}>
                  Ficha desbloqueada
                </Mono>
              </View>
              <Text style={styles.statusText}>
                Ya forma parte de tu colección. El museo la muestra cada vez que
                vuelvas.
              </Text>
            </View>
          ) : (
            <View style={styles.statusLocked}>
              <View style={styles.statusRow}>
                <Icon name="lock" size={14} color={C.amber} />
                <Mono size={8} color={C.amber}>
                  Faltan {missing} ámbar
                </Mono>
              </View>
              <Text style={styles.statusText}>
                Se desbloquea con {specimen.unlockAt} ámbar acumulado. El ámbar
                de cada partida se suma, aunque el raptor choque.
              </Text>
              <View style={styles.statusProgress}>
                <ProgressBar value={ratio} height={3} />
                <Mono size={8} color={C.boneDim} style={styles.statusRatio}>
                  {progress.amber} / {specimen.unlockAt}
                </Mono>
              </View>
            </View>
          )}

          <View style={styles.actions}>
            <Button
              label={unlocked ? 'Jugar el yacimiento' : 'Ir a excavar'}
              icon="game"
              onPress={() => router.replace('/yacimiento')}
              full
            />
            <Button
              label="Volver a la galería"
              variant="ghost"
              onPress={() => router.back()}
              full
            />
          </View>

          <Divider style={styles.divider} />
          <Text style={styles.footnote}>
            La versión web de esta ficha vive en la sala del museo. La app
            añade el juego y el progreso local.
          </Text>
        </ScrollView>
      </SafeAreaView>
    </Screen>
  );
}

function Row({
  label,
  value,
  last,
}: {
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <View style={[styles.row, last && styles.rowLast]}>
      <Mono size={8} color={C.boneDim}>
        {label}
      </Mono>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  headerWrap: {
    paddingHorizontal: S.screenX,
    paddingTop: 8,
  },
  content: {
    paddingHorizontal: S.screenX,
    paddingTop: 14,
    paddingBottom: 40,
  },
  artFrame: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    overflow: 'hidden',
  },
  artGlow: {
    position: 'absolute',
    width: '75%',
    height: '80%',
    borderRadius: 999,
    backgroundColor: C.amber,
    opacity: 0.08,
  },
  artWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 190,
  },
  artCaption: {
    marginTop: 8,
    textAlign: 'center',
  },
  lockBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(232, 163, 61, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(232, 163, 61, 0.3)',
    paddingHorizontal: 7,
    paddingVertical: 4,
  },
  name: {
    marginTop: 14,
    fontFamily: F.display,
    fontSize: 34,
    lineHeight: 34,
    letterSpacing: -0.8,
    color: C.bone,
  },
  epithet: {
    fontFamily: F.displayItalic,
    color: C.boneSoft,
  },
  note: {
    marginTop: 12,
  },
  data: {
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: C.line,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
    gap: 12,
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  rowValue: {
    fontFamily: F.sans,
    fontSize: 12,
    color: C.boneSoft,
    textAlign: 'right',
    flexShrink: 1,
  },
  statusOpen: {
    marginTop: 18,
    borderWidth: 1,
    borderColor: 'rgba(78, 124, 106, 0.45)',
    backgroundColor: 'rgba(78, 124, 106, 0.1)',
    padding: 14,
  },
  statusLocked: {
    marginTop: 18,
    borderWidth: 1,
    borderColor: 'rgba(232, 163, 61, 0.35)',
    backgroundColor: 'rgba(232, 163, 61, 0.06)',
    padding: 14,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusText: {
    marginTop: 6,
    fontFamily: F.sans,
    fontSize: 10.5,
    lineHeight: 16,
    color: C.boneSoft,
  },
  statusProgress: {
    marginTop: 10,
  },
  statusRatio: {
    marginTop: 6,
    textAlign: 'right',
  },
  actions: {
    marginTop: 20,
    gap: 8,
  },
  divider: {
    marginTop: 24,
  },
  footnote: {
    marginTop: 12,
    fontFamily: F.mono,
    fontSize: 8,
    lineHeight: 14,
    letterSpacing: 0.7,
    textTransform: 'uppercase',
    color: C.boneDim,
  },
});
