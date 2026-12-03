# ÁMBAR — app Android

La versión de bolsillo del museo cretácico: seis fichas, una vitrina 3D pregrabada y el **Runner del raptor**. Construida con Expo SDK 58, React Native 0.88, expo-router, Reanimated 4 y AsyncStorage. Sin backend, sin cuentas y sin conexión.

![Museo](docs/screenshots/museo.png)

## Secciones

| Pestaña | Qué hace |
|---|---|
| **Museo** | Vitrina del T-Rex con 24 frames, arrastre para girar, toque para rugir, ficha física y fósil del día. |
| **Galería** | Seis fichas con láminas SVG, progreso de colección y detalle por espécimen. |
| **Jugar** | Runner lateral con salto, tres obstáculos, dificultad progresiva, pausa y ámbar acumulable. |
| **Perfil** | Récords, estadísticas, créditos, enlaces y reinicio confirmado del progreso. |

El ámbar nunca se gasta. Los umbrales de desbloqueo son 0, 0, 0, 60, 150 y 320. Cada 10 metros de carrera suman 1 ámbar.

## Arrancar

```bash
npm install
npx expo start          # QR para Expo Go o emulador
npm run android         # emulador o dispositivo conectado
```

## Compilar el APK

Requisitos: JDK 17+ (Android Studio JBR sirve), Android SDK con platform-tools y build-tools.

```powershell
$env:JAVA_HOME="C:\Program Files\Android\Android Studio\jbr"
$env:ANDROID_HOME="$env:LOCALAPPDATA\Android\Sdk"
npx expo prebuild -p android --clean
cd android
.\gradlew.bat :app:assembleRelease --no-daemon
```

El APK queda en `android\app\build\outputs\apk\release\app-release.apk`.

La build de release usa la firma de depuración de Expo, suficiente para instalar por sideload en la demo. Para producción habría que generar un keystore propio y configurar `signingConfigs.release`.

## Probar en el emulador

```powershell
& "$env:LOCALAPPDATA\Android\Sdk\emulator\emulator.exe" -avd Pixel_6_Pro
adb install -r android\app\build\outputs\apk\release\app-release.apk
adb shell am start -n com.alexafiallo.ambar/.MainActivity
```

## Arquitectura

```
src/app/_layout.tsx          fuentes, splash y stack raíz
src/app/(tabs)/              Museo · Galería · Jugar · Perfil
src/app/especimen/[id].tsx   detalle de ficha
src/components/              UI, arte SVG, turntable, obstáculos, tab bar
src/data/specimens.ts        colección y umbrales
src/store/progress.tsx       AsyncStorage, récords y desbloqueos
src/theme.ts                 tokens de ÁMBAR
assets/turntable/            24 frames PNG del T-Rex
android/                     proyecto nativo generado por prebuild (no versionado)
openspec/                    cambio SDD add-ambar-app
```

### El turntable

No hay WebGL en el teléfono. `ambar-web/scripts/render-turntable.mjs` abre el GLB `trex_hero.glb` en un canvas de three.js y guarda 24 rotaciones; `scripts/trim-turntable.cjs` recorta el área útil con alfa. La app alterna esos PNG con Reanimated y `expo-image`. Resultado: el mismo modelo 3D de la web, ≈1,3 MB y cero riesgo de GPU.

### El juego

`useFrameCallback` de Reanimated ejecuta gravedad, salto, desplazamiento y colisiones en el hilo de UI. React solo lee una instantánea cada 90 ms para el marcador. Los obstáculos son tres vistas animadas que se reciclan cuando salen de pantalla.

## Datos y privacidad

Todo vive en `AsyncStorage` bajo `ambar.progress.v1`: ámbar, mejor distancia, mejor ámbar de una partida, número de partidas y fecha de creación. No se envía nada a ningún servidor.

## Skills y metodología

| Evidencia | Dónde |
|---|---|
| Diseño antes que código | `docs/design-plan.md` en la web; tokens y crítica anti-plantilla |
| SDD / OpenSpec | `openspec/changes/add-ambar-app/` con proposal, specs, design y tasks |
| React Native moderno | expo-router, Reanimated 4, safe areas, haptics, AsyncStorage |
| Accesibilidad | roles, etiquetas, estados de tab, alternativa de botón al gesto |
| Distribución | APK en GitHub Releases; la web lo enlaza por QR y `/api/download` |

## Créditos

- **Robot T-Rex:** modelo CC0 de [Quaternius](https://quaternius.com/), renderizado a frames para la app.
- **Tipografías:** Fraunces, Sora y JetBrains Mono (Google Fonts, OFL), empaquetadas con `@expo-google-fonts`.
- **Iconos y láminas:** SVG dibujados para este proyecto.
- Hecho por Alexandra Fiallo, diciembre de 2026.
