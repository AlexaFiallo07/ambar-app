# museum-app Specification

## ADDED Requirements

### Requirement: Navegación principal

La app SHALL ofrecer cuatro secciones accesibles desde una barra inferior persistente: Museo, Galería, Jugar y Perfil.

#### Scenario: Cambiar de sección

- **WHEN** el visitante toca una pestaña distinta de la activa
- **THEN** la app muestra esa sección y marca la pestaña con el acento ámbar
- **AND** la sección anterior conserva su estado de scroll

#### Scenario: Sección activa

- **WHEN** una sección está visible
- **THEN** su pestaña se anuncia como seleccionada para lectores de pantalla

### Requirement: Vitrina del T-Rex

La pantalla Museo SHALL mostrar un turntable del T-Rex construido con frames pregrabados, sin requerir WebGL en el dispositivo.

#### Scenario: Rotación automática

- **WHEN** la pantalla Museo está visible
- **THEN** los 24 frames avanzan en bucle y el contador de frame se actualiza

#### Scenario: Girar manualmente

- **WHEN** el visitante arrastra horizontalmente sobre la vitrina
- **THEN** el turntable sigue el gesto, se detiene mientras dura el arrastre y reanuda al soltar

#### Scenario: Rugido

- **WHEN** el visitante toca la vitrina sin arrastrar
- **THEN** se muestra la palabra «RUGIDO», se dispara un haptic medio y el estado vuelve solo tras 750 ms

### Requirement: Galería de fichas

La app SHALL mostrar seis fichas con código, nombre, epíteto, clado y estado de desbloqueo, y SHALL permitir abrir el detalle de cualquier ficha.

#### Scenario: Ficha desbloqueada

- **WHEN** el ámbar acumulado alcanza el umbral de la ficha
- **THEN** la tarjeta se muestra a plena opacidad con la etiqueta «En sala» y abre su detalle

#### Scenario: Ficha bloqueada

- **WHEN** el ámbar acumulado es menor que el umbral
- **THEN** la tarjeta muestra un candado, la lámina atenuada y el ámbar que falta
- **AND** el detalle explica cómo desbloquearla y muestra el progreso

### Requirement: Identidad visual coherente

La app SHALL usar los tokens de ÁMBAR para fondo, texto, acentos, tipografías y espaciado, sin modo claro.

#### Scenario: Tema oscuro

- **WHEN** el sistema operativo está en modo claro
- **THEN** la app mantiene la noche violeta y el texto hueso definidos por el tema
