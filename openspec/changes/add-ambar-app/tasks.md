# Tasks

## 1. Base y sistema de diseño

- [x] 1.1 Crear `ambar-app` con Expo SDK 58, expo-router y TypeScript.
- [x] 1.2 Instalar AsyncStorage, expo-haptics, react-native-svg, expo-linear-gradient y fuentes.
- [x] 1.3 Definir tokens de color, tipografía y espaciado en `src/theme.ts`.
- [x] 1.4 Cargar Fraunces, Sora y JetBrains Mono por subruta para no empaquetar todos los pesos.
- [x] 1.5 Configurar stack raíz, splash oscuro, status bar y safe areas.
- [x] 1.6 Construir componentes base: Screen, Frame, Button, Stat, ProgressBar, Mono.
- [x] 1.7 Generar icono, icono adaptativo, splash y favicon de ÁMBAR.

## 2. Navegación y museo

- [x] 2.1 Configurar tabs Museo, Galería, Jugar y Perfil con barra propia.
- [x] 2.2 Renderizar 24 frames del T-Rex desde el GLB de la web.
- [x] 2.3 Añadir giro por arrastre, rotación automática y rugido con haptics.
- [x] 2.4 Construir la sala 01 con ficha física, estadísticas y fósil del día.
- [x] 2.5 Enlazar acciones a Galería y Jugar.

## 3. Galería y fichas

- [x] 3.1 Modelar seis especímenes y umbrales de desbloqueo.
- [x] 3.2 Dibujar seis láminas SVG esquemáticas.
- [x] 3.3 Construir la rejilla con estados bloqueado/desbloqueado.
- [x] 3.4 Crear la pantalla de detalle con datos, progreso y acciones.
- [x] 3.5 Añadir el bloque de siguiente ficha y la nota de ámbar acumulativo.

## 4. Juego

- [x] 4.1 Implementar salto con gravedad en el hilo de UI.
- [x] 4.2 Implementar tres obstáculos, reciclado y dificultad progresiva.
- [x] 4.3 Detectar colisiones con margen justo y terminar la partida.
- [x] 4.4 Construir HUD, capas de inicio, pausa y resultado.
- [x] 4.5 Añadir pausa por AppState y por cambio de sección.
- [x] 4.6 Añadir botón Saltar, botón Pausa y haptics.
- [x] 4.7 Calcular ámbar, récord y fichas nuevas al terminar.

## 5. Progreso y perfil

- [x] 5.1 Persistir ámbar, récords, partidas y fecha en AsyncStorage.
- [x] 5.2 Saneamiento de datos corruptos y escritura tolerante a fallos.
- [x] 5.3 Calcular desbloqueos nuevos comparando umbrales.
- [x] 5.4 Construir perfil con estadísticas, créditos, enlaces y reinicio confirmado.

## 6. Compilación y publicación

- [x] 6.1 Verificar TypeScript y bundle de Android con `expo export`.
- [ ] 6.2 Probar en dispositivo o emulador Android.
- [ ] 6.3 Generar proyecto nativo y compilar `assembleRelease`.
- [ ] 6.4 Crear repositorio `AlexaFiallo07/ambar-app`.
- [ ] 6.5 Publicar `ambar.apk` en el release `latest`.
- [ ] 6.6 Verificar QR de la web y redirección `/api/download`.

## 7. Documentación

- [x] 7.1 Escribir proposal, specs, design y tasks del cambio.
- [ ] 7.2 README con arranque, arquitectura, créditos y despliegue.
- [ ] 7.3 Capturas de la app para la entrega.
