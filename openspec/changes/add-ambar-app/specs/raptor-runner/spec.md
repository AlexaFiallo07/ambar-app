# raptor-runner Specification

## ADDED Requirements

### Requirement: Partida de runner

El juego SHALL simular una carrera lateral con salto, obstáculos en movimiento y dificultad creciente.

#### Scenario: Iniciar partida

- **WHEN** el visitante pulsa «Empezar a excavar»
- **THEN** la distancia, el ámbar de la partida y la velocidad vuelven a su valor inicial
- **AND** los tres obstáculos se colocan por delante del raptor

#### Scenario: Saltar

- **WHEN** el visitante toca el campo de juego o el botón «Saltar» mientras el raptor está en el suelo
- **THEN** el raptor inicia un salto con gravedad y no puede encadenar otro salto en el aire

#### Scenario: Colisión

- **WHEN** la caja del raptor se superpone a un obstáculo sin haberlo saltado
- **THEN** la partida termina, se registra el resultado y se ofrece repetir o volver al museo

#### Scenario: Dificultad progresiva

- **WHEN** la distancia recorrida aumenta
- **THEN** la velocidad de desplazamiento sube hasta un máximo y la separación entre obstáculos se mantiene jugable

### Requirement: Puntuación y recompensa

La partida SHALL convertir la distancia en ámbar acumulable sin que el ámbar se gaste.

#### Scenario: Terminar una partida

- **WHEN** la partida termina por colisión o por decisión del visitante
- **THEN** se muestran los metros, el ámbar ganado, el récord si aplica y las fichas desbloqueadas
- **AND** el ámbar se suma al progreso total

#### Scenario: Repetir

- **WHEN** el visitante pulsa «Otra partida»
- **THEN** el juego se reinicia sin salir de la sección

### Requirement: Pausa y ciclo de vida

El juego SHALL pausarse sin perder la partida cuando la app deja el primer plano o se cambia de sección.

#### Scenario: Volver a la app

- **WHEN** la app vuelve a estar activa tras una pausa automática
- **THEN** el juego permanece detenido y ofrece «Continuar» o «Terminar»

#### Scenario: Pausa manual

- **WHEN** el visitante pulsa el botón de pausa
- **THEN** el bucle se detiene y aparece la capa de pausa

### Requirement: Accesibilidad del juego

El juego SHALL ofrecer controles con rol de botón y etiquetas, y SHALL comunicar el estado sin depender solo del color.

#### Scenario: Lector de pantalla

- **WHEN** el visitante navega con un lector
- **THEN** el campo se anuncia como botón «Campo de juego. Toca para saltar»
- **AND** los botones de saltar y pausar tienen etiquetas explícitas
