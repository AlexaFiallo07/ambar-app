import Constants from 'expo-constants';
import * as Haptics from 'expo-haptics';
import { Alert, Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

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
import { SPECIMENS, unlockedCount } from '@/data/specimens';
import { useProgress } from '@/store/progress';
import { C, F, S } from '@/theme';

const WEB_URL = 'https://ambar-web-omega.vercel.app';
const REPO_URL = 'https://github.com/AlexaFiallo07/ambar-app';

export default function PerfilScreen() {
  const { progress, reset } = useProgress();
  const unlocked = unlockedCount(progress.amber);
  const version = Constants.expoConfig?.version ?? '1.0.0';

  const confirmReset = () => {
    Alert.alert(
      'Reiniciar la visita',
      'Se borran el ámbar, las fichas desbloqueadas y los récords de este teléfono. No se puede deshacer.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Reiniciar',
          style: 'destructive',
          onPress: () => {
            Haptics.notificationAsync(
              Haptics.NotificationFeedbackType.Warning,
            ).catch(() => {});
            reset();
          },
        },
      ],
    );
  };

  return (
    <Screen>
      <SafeAreaView edges={['top']} style={styles.safe}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <AppHeader
            right={
              <Mono size={8} color={C.boneDim}>
                v{version}
              </Mono>
            }
          />

          <View style={styles.intro}>
            <Eyebrow>Perfil · Visita</Eyebrow>
            <Title size={34} style={styles.title}>
              Tu recorrido{'\n'}por el museo
            </Title>
            <Lede style={styles.lede}>
              Todo se guarda en este teléfono. Sin cuenta, sin servidor y sin
              anuncios: el museo solo recuerda lo que tú has excavado.
            </Lede>
          </View>

          <View style={styles.collection}>
            <View style={styles.collectionTop}>
              <Mono size={8} color={C.boneDim}>
                Colección
              </Mono>
              <Mono size={8} color={C.amber}>
                {unlocked} / {SPECIMENS.length} fichas
              </Mono>
            </View>
            <ProgressBar value={unlocked / SPECIMENS.length} height={4} />
            <View style={styles.collectionStats}>
              <Stat label="Ámbar" value={progress.amber} unit="◆" />
              <Stat label="Partidas" value={progress.runs} align="right" />
            </View>
          </View>

          <View style={styles.recordRow}>
            <Frame style={styles.recordCard}>
              <Mono size={8} color={C.boneDim}>
                Mejor distancia
              </Mono>
              <Text style={styles.recordValue}>
                {progress.bestDistance}
                <Text style={styles.recordUnit}> m</Text>
              </Text>
              <Text style={styles.recordFoot}>
                {progress.runs
                  ? 'Marca guardada tras la última partida.'
                  : 'Aún sin marcar. El yacimiento espera.'}
              </Text>
            </Frame>
            <Frame style={styles.recordCard}>
              <Mono size={8} color={C.boneDim}>
                Mejor tirada
              </Mono>
              <Text style={styles.recordValue}>
                {progress.bestRunAmber}
                <Text style={styles.recordUnit}> ◆</Text>
              </Text>
              <Text style={styles.recordFoot}>
                Ámbar recogido en una sola partida.
              </Text>
            </Frame>
          </View>

          <View style={styles.sectionHead}>
            <Eyebrow>Cómo se hizo</Eyebrow>
          </View>
          <View style={styles.madeList}>
            <Made
              n="01"
              title="Diseño antes que código"
              text="Paleta, tipografías y anti-plantilla documentados en un plan de diseño; luego OpenSpec fija los requisitos."
            />
            <Made
              n="02"
              title="La vitrina, renderizada aparte"
              text="24 frames del T-Rex salen de un GLB en Blender/three. La app los anima con Reanimated, sin WebGL."
            />
            <Made
              n="03"
              title="Un juego sin motor"
              text="Física de salto y colisiones en el hilo de UI con Reanimated. React solo pinta el marcador."
            />
            <Made
              n="04"
              title="Sin backend"
              text="Progreso en AsyncStorage, descarga del APK por GitHub Releases y QR servido desde la web."
            />
          </View>

          <View style={styles.links}>
            <LinkRow
              label="Abrir la web del museo"
              value={WEB_URL.replace(/^https?:\/\//, '')}
              url={WEB_URL}
            />
            <LinkRow
              label="Código de la app"
              value="github.com/AlexaFiallo07/ambar-app"
              url={REPO_URL}
            />
          </View>

          <Divider style={styles.divider} />

          <View style={styles.about}>
            <View style={styles.aboutMark}>
              <View style={styles.aboutDot} />
              <Text style={styles.aboutWordmark}>ÁMBAR</Text>
            </View>
            <Text style={styles.aboutText}>
              Un museo cretácico de bolsillo. Seis fichas, una vitrina y un
              raptor que corre. Hecho por Alexandra Fiallo para la entrega de
              diciembre de 2026.
            </Text>
            <Mono size={7.5} color={C.boneDim} style={styles.aboutMeta}>
              Expo SDK 58 · React Native 0.88 · TypeScript
            </Mono>
          </View>

          <Button
            label="Reiniciar la visita"
            variant="ghost"
            icon="reset"
            onPress={confirmReset}
            full
          />
          <Text style={styles.dangerNote}>
            Borra el progreso local de este dispositivo.
          </Text>
        </ScrollView>
      </SafeAreaView>
    </Screen>
  );
}

function Made({
  n,
  title,
  text,
}: {
  n: string;
  title: string;
  text: string;
}) {
  return (
    <View style={styles.made}>
      <Mono size={9} color={C.amber}>
        {n}
      </Mono>
      <View style={styles.madeBody}>
        <Text style={styles.madeTitle}>{title}</Text>
        <Text style={styles.madeText}>{text}</Text>
      </View>
    </View>
  );
}

function LinkRow({
  label,
  value,
  url,
}: {
  label: string;
  value: string;
  url: string;
}) {
  return (
    <Button
      label={label}
      variant="ghost"
      icon="arrow"
      full
      onPress={() => {
        Haptics.selectionAsync().catch(() => {});
        Linking.openURL(url).catch(() => {
          Alert.alert('No se pudo abrir el enlace', url);
        });
      }}
      accessibilityLabel={`${label}: ${value}`}
    />
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  content: {
    paddingHorizontal: S.screenX,
    paddingBottom: 108,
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
  collection: {
    marginTop: 20,
    borderWidth: 1,
    borderColor: C.line,
    backgroundColor: 'rgba(23, 16, 32, 0.45)',
    padding: 14,
  },
  collectionTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  collectionStats: {
    marginTop: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  recordRow: {
    marginTop: 10,
    flexDirection: 'row',
    gap: 8,
  },
  recordCard: {
    flex: 1,
    padding: 12,
  },
  recordValue: {
    marginTop: 6,
    fontFamily: F.display,
    fontSize: 28,
    letterSpacing: -0.6,
    color: C.bone,
  },
  recordUnit: {
    fontFamily: F.mono,
    fontSize: 11,
    color: C.amber,
  },
  recordFoot: {
    marginTop: 6,
    fontFamily: F.sans,
    fontSize: 9,
    lineHeight: 13,
    color: C.boneDim,
  },
  sectionHead: {
    marginTop: 28,
  },
  madeList: {
    marginTop: 8,
  },
  made: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  madeBody: {
    flex: 1,
  },
  madeTitle: {
    fontFamily: F.display,
    fontSize: 15.5,
    color: C.bone,
  },
  madeText: {
    marginTop: 3,
    fontFamily: F.sans,
    fontSize: 10.5,
    lineHeight: 16,
    color: C.boneSoft,
  },
  links: {
    marginTop: 18,
    gap: 8,
  },
  divider: {
    marginTop: 26,
  },
  about: {
    marginTop: 20,
    marginBottom: 20,
  },
  aboutMark: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  aboutDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: C.amber,
  },
  aboutWordmark: {
    fontFamily: F.display,
    fontSize: 15,
    letterSpacing: 5,
    color: C.bone,
  },
  aboutText: {
    marginTop: 8,
    fontFamily: F.sans,
    fontSize: 10.5,
    lineHeight: 17,
    color: C.boneSoft,
  },
  aboutMeta: {
    marginTop: 10,
  },
  dangerNote: {
    marginTop: 8,
    fontFamily: F.mono,
    fontSize: 8,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: C.boneDim,
    textAlign: 'center',
  },
});
