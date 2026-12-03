# Proposal

## Why

La web de ÁMBAR ya presenta el museo, pero la entrega pide una app Android que lleve la misma identidad a un formato táctil y añada una sección de juego. Sin app no hay APK, sin APK no hay QR útil y la historia del producto queda a medias.

La app no replica la web: la continúa. La vitrina 3D se convierte en un turntable pregrabado que funciona sin WebGL, la galería gana progreso local y el yacimiento se convierte en un juego que desbloquea fichas. Todo sin backend, sin cuentas y sin conexión.

## What Changes

- Nueva app Expo + React Native + TypeScript (`ambar-app`) con tabs Museo, Galería, Jugar y Perfil.
- Tema oscuro propio con los mismos tokens de la web: noche violeta, ámbar, hueso, pátina; Fraunces, Sora y JetBrains Mono.
- Turntable del T-Rex con 24 frames renderizados desde el GLB; arrastre para girar, toque para rugir y haptics.
- Galería de seis fichas con láminas SVG, estados bloqueado/desbloqueado y detalle por espécimen.
- Juego «Runner del raptor»: salto, obstáculos, dificultad progresiva, pausa y ámbar acumulado.
- Progreso persistente en AsyncStorage: ámbar total, récords, partidas y desbloqueos.
- APK de Android compilado localmente y publicado en GitHub Releases; la web enlaza a él mediante QR y `/api/download`.

## Capabilities

### New Capabilities

- `museum-app`: navegación, identidad visual, vitrina animada, galería y fichas de la app.
- `raptor-runner`: bucle de juego, colisiones, puntuación, pausa y accesibilidad táctil.
- `app-progress`: persistencia local del ámbar, récords y desbloqueo de fichas.

### Modified Capabilities

<!-- Ninguna: la app es un proyecto nuevo. -->

## Impact

- Código nuevo en `ambar-app/` con expo-router, Reanimated 4, AsyncStorage, expo-haptics y react-native-svg.
- Activos: 24 frames PNG del T-Rex (≈1,2 MB), iconos y splash generados para ÁMBAR.
- Dependencias nuevas respecto al scaffold: `expo-haptics`, `@react-native-async-storage/async-storage`, `react-native-svg`, `expo-linear-gradient` y las fuentes de Expo Google Fonts.
- Distribución: `com.alexafiallo.ambar`, versión 1.0.0 (versionCode 1), APK en GitHub Releases.
- Sin backend, sin autenticación, sin permisos de red más allá de abrir enlaces.
