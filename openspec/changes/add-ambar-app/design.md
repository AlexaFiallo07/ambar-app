# Design

## Contexto

La app es la segunda mitad de ÁMBAR. La web ya fijó la identidad y la historia; la app debe reconocerse como el mismo museo sin intentar meter WebGL ni un motor de juego en un APK de demostración. La restricción real es el tiempo: pocos días para construir, compilar y publicar, con un teléfono Android físico como único destino de prueba.

## Decisiones

### Expo + React Native, no Flutter ni Kotlin

El portafolio y la web son TypeScript. Expo permite reutilizar tokens, datos y vocabulario, y compilar un APK sin escribir dos veces la interfaz. Un módulo Kotlin para WebGL habría añadido riesgo sin mejorar la demo: el valor está en el producto, no en la cantidad de lenguajes.

### Turntable en vez de Three.js

El GLB del T-Rex se renderiza 24 veces en la web (three.js) y se exporta como PNG con fondo transparente. En el teléfono, `expo-image` cambia de frame y Reanimated mueve el gesto. Ventajas:

- Cero WebGL en Android, cero riesgo de crashes por GPU.
- Funciona sin conexión y pesa ≈1,2 MB.
- El modelo sigue siendo el mismo activo 3D de la web; la decisión se puede explicar.

El costo es que no hay iluminación en tiempo real ni rotación libre en el eje vertical. Para una vitrina de museo, es un intercambio correcto.

### Juego sin motor

El runner usa `useFrameCallback` de Reanimated 4: gravedad, salto, desplazamiento y colisiones corren en el hilo de UI. React no re-renderiza por frame; solo lee una instantánea cada 90 ms para el marcador. Los obstáculos son tres `Animated.View` con posición compartida, no una lista dinámica.

Se descartó Skia y se descartó un motor 2D: para tres obstáculos y un salto, añadir dependencias nativas solo habría aumentado el tamaño del APK y las posibilidades de fallo.

### Progreso local, sin backend

AsyncStorage guarda un único objeto versionado (`ambar.progress.v1`). El ámbar es acumulativo y nunca se gasta; los umbrales 0/0/0/60/150/320 crean una curva de recompensa que se completa en varias partidas. El perfil permite reiniciar con confirmación.

No hay cuentas ni sincronización. La web y la app comparten narrativa, no datos.

### Navegación con tabs JS

Se usa `Tabs` de `expo-router/js-tabs` con una barra propia para controlar tipografía, indicador y haptics. `NativeTabs` habría dado comportamiento de plataforma, pero no permite la barra de museo que pide el diseño.

### Distribución

El APK se compila localmente con Gradle y se publica como asset del release `latest` en GitHub. La web genera un QR hacia `/app`; esa página redirige a `/api/download`, que apunta al release. Así el QR es estable aunque cambie el binario. La firma de depuración es suficiente para la entrega; se documenta como tal.

## Riesgos

| Riesgo | Mitigación |
|---|---|
| Reanimated 4 no arranca en el APK | El bundle de export compila; probar en dispositivo antes de publicar |
| Fuentes pesadas | Importar solo los pesos usados desde subrutas de `@expo-google-fonts` |
| Frames oscuros o mal recortados | Recorte por alfa unión de los 24 frames y revisión visual |
| Colisiones injustas | Cajas con 8–10 px de margen y salto con 120 px de altura |
| APK rechazado por Play Protect | Instrucciones de instalación y origen del APK en la web |
| Tipado de rutas | `expo export` genera los tipos antes de compilar |

## Estructura

```
src/app/_layout.tsx        fuentes, splash, stack raíz
src/app/(tabs)/            Museo, Galería, Jugar, Perfil
src/app/especimen/[id].tsx detalle de ficha
src/components/            UI, arte SVG, turntable, obstáculos, tab bar
src/data/specimens.ts      colección y umbrales
src/store/progress.tsx     AsyncStorage y desbloqueos
openspec/                  cambio y specs
```
