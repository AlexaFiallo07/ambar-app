# app-progress Specification

## ADDED Requirements

### Requirement: Persistencia local

La app SHALL guardar el progreso en el dispositivo y SHALL restaurarlo al volver a abrir.

#### Scenario: Cerrar y abrir

- **WHEN** el visitante cierra la app después de una partida
- **THEN** al abrirla de nuevo el ámbar, las partidas y los récords conservan su valor

#### Scenario: Dato corrupto

- **WHEN** el almacenamiento contiene un valor ilegible
- **THEN** la app arranca con progreso cero sin bloquear la navegación

### Requirement: Desbloqueo por ámbar

La app SHALL desbloquear fichas al alcanzar umbrales acumulados y SHALL informar del siguiente objetivo.

#### Scenario: Primer desbloqueo

- **WHEN** el ámbar total llega a 60
- **THEN** Ankylosaurus pasa a «En sala» y se anuncia en el resultado de la partida

#### Scenario: Colección completa

- **WHEN** el ámbar total alcanza 320
- **THEN** las seis fichas están desbloqueadas y la galería muestra el 100 %

### Requirement: Récords

La app SHALL conservar la mejor distancia y el mejor ámbar de una sola partida.

#### Scenario: Nuevo récord

- **WHEN** una partida supera la mejor distancia guardada
- **THEN** el resultado se marca como «Nuevo récord» y el perfil muestra la nueva marca

### Requirement: Reinicio explícito

La app SHALL permitir borrar el progreso local solo mediante confirmación.

#### Scenario: Confirmar reinicio

- **WHEN** el visitante pulsa «Reiniciar la visita» y confirma el diálogo
- **THEN** el ámbar, los récords y las fichas vuelven al estado inicial

#### Scenario: Cancelar reinicio

- **WHEN** el visitante cancela el diálogo
- **THEN** el progreso no cambia

### Requirement: Sin backend

La app SHALL funcionar sin conexión y SHALL no enviar datos de progreso a ningún servidor.

#### Scenario: Modo avión

- **WHEN** el dispositivo no tiene red
- **THEN** museo, galería, juego y perfil siguen funcionando con los datos locales
