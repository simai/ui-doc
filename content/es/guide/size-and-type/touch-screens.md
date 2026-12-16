---
title: "Pantallas táctiles"
description: "Cómo distingue SIMAI Framework el espacio disponible del tipo de puntero, qué gestos admite, qué opciones muestra en móvil o escritorio y cuándo necesita un área táctil de 44 px."
---

# Pantallas táctiles

En teléfonos y tabletas hay dos decisiones independientes: qué mostrar cuando hay poco espacio y cómo permitir que la persona interactúe con el dedo. Framework las expresa con dos conceptos distintos y comparte las reglas de gestos entre componentes. Así se evitan mediciones y comportamientos incompatibles.

## Disposición y tipo de puntero

- **Disposición.** Se determina por el ancho del espacio disponible para el componente. `phone` significa menos de 600 px en el contenedor de tamaño más cercano (un antepasado con `container-type`) o en la página si no hay contenedor. Desde 600 px se utiliza `desktop`. La disposición determina **qué se muestra**.
- **Puntero.** Describe el modo de entrada. Es `coarse` si la página dispone de un puntero táctil y no hay un puntero preciso como un ratón o panel táctil. En los demás casos es `fine`. Determina qué gestos se admiten y cómo se sustituyen las acciones al pasar el puntero.

Una tableta con teclado puede tener puntero grueso y disposición `desktop`. Una ventana estrecha de un ordenador puede tener puntero preciso y disposición `phone`. El núcleo proporciona ambos valores mediante [`SF.device`](/es/guide/functions/screen/device/). Los componentes deben reutilizar estas mediciones.

## Opciones para móvil o escritorio

Puedes marcar una opción, entrada de menú, pestaña o columna con `devices: ["phone"]` o `devices: ["desktop"]`. En la otra disposición queda **oculta** y conserva su valor. Reserva el estado desactivado con explicación para una opción admisible en esa disposición pero temporalmente indisponible.

El componente puede marcar las opciones propias de una disposición (por ejemplo, un ajuste exclusivo de una tabla). Respeta el valor definido por la página y solo añade su marca si falta `devices`. Actualmente [Ajustes](/es/smart/navigation/settings/#móvil-y-escritorio) (`sf-settings`) utiliza esas marcas. Las entradas de menús contextuales, las pestañas y las acciones de listas se muestran en todas las disposiciones.

Configura las columnas de móvil y escritorio en **una sola lista**, con un orden compartido. La casilla controla la columna en escritorio y el interruptor «En el móvil» controla su visibilidad en móvil.

## Gestos

Cada gesto es un atajo con un control visible que permite realizar la misma acción con un toque:

| Gesto | Alternativa visible |
|:---|:---|
| Deslizar entre secciones | Pestaña de la sección |
| Deslizar el panel hacia abajo | «×» y botón del tirador del panel |
| Pulsación prolongada | «Seleccionar» y «⋯» |
| Arrastrar | «Mover a…» |
| Pellizcar | «+» y «−» |

Se admiten los siguientes gestos:

- Toque.
- Pulsación prolongada de 500 ms, igual que para mostrar una ayuda emergente.
- Deslizamiento horizontal solo entre páginas del mismo nivel, como secciones de una ficha, columnas de un tablero o imágenes de una galería.
- Deslizar hacia abajo por el tirador o el encabezado cierra el panel inferior. Deslizar hacia el borde cierra un panel lateral a pantalla completa.

Las filas de lista no se deslizan. Los gestos que parten del borde de la pantalla se reservan a la acción del sistema de volver atrás. El gesto de pellizcar se utiliza únicamente en imágenes y mapas.

## Pulsación prolongada

En una superficie de selección múltiple, la pulsación prolongada activa el modo de selección y selecciona el elemento. En ese modo, un toque alterna su selección. Todos los elementos muestran casillas y la barra de acciones indica el número de seleccionados y las acciones disponibles. Para salir, utiliza «×» o `Escape`. El botón visible «Seleccionar» también permite entrar en ese modo. Si la superficie no admite selección, la pulsación prolongada abre el menú «⋯» del elemento.

Mientras se mantiene el dedo sobre un elemento se suprime el menú nativo de pulsación prolongada, excepto en los campos de entrada. El núcleo mide la duración con [`SF.longPress`](/es/guide/functions/screen/long-press/). Al activarse el modo, se anuncia al lector de pantalla el número de seleccionados. Opcionalmente, se puede emitir una vibración breve si la plataforma lo admite.

## Interacción sin pasar el puntero

Con un puntero grueso, los elementos que se muestran al pasar el ratón, como casillas, tiradores o el menú «⋯», deben estar siempre visibles o aparecer en modo de selección. Si un botón está oculto, elimina el espacio que ocuparía.

## Conflictos entre gestos

- No inicies un deslizamiento sobre botones, campos, deslizadores ni regiones que ya se desplazan en el mismo eje. La región conserva el desplazamiento sin transferirlo a la página al llegar al borde (`overscroll-behavior: contain`).
- Evita anidar dos gestos de deslizamiento en el mismo eje.
- El desplazamiento vertical de la página tiene prioridad hasta que el movimiento sea claramente horizontal.
- Con `prefers-reduced-motion: reduce`, los cambios de página y el ajuste del panel a su posición final se realizan sin animación. Los gestos siguen funcionando.

## Área táctil de 44 px

Con puntero grueso, cada objetivo ofrece una zona de al menos 44 × 44 px (`--sf-hit--touch`). El tamaño visible sigue la [escala de tamaños](/es/guide/size-and-type/size-ladder/). Solo se amplía la zona de interacción. Con puntero preciso se conserva la geometría.

- **Filas contiguas.** Las filas del panel de ajustes, los menús y listas, y las pestañas de cualquier tamaño o estilo alcanzan por sí mismas una altura mínima de 44 px. Sin separación entre filas, extender una zona de 44 px sobre una fila de 28 px invadiría la siguiente y podría activar la fila equivocada. El texto, el espaciado y la línea inferior de la pestaña siguen el tamaño del componente.
- **Controles independientes**, como casillas, interruptores y botones de opción sin texto o botones de icono. Conservan su tamaño visible. Un área invisible los amplía hasta 44 px en cada eje que lo necesite. Esa área se sitúa por debajo de los elementos vecinos: solo ocupa espacio libre y preserva como objetivos los bordes y el texto de los vecinos.
- **Dos controles independientes con centros separados por menos de 44 px** necesitan más separación.
- **Casos sin ampliación propia.** En un elemento con texto, toda la fila ya es el objetivo. En los botones dentro de pestañas o filas de ajustes crece la fila. El botón de eliminación de una etiqueta tiene su propia zona de 24 px. Los botones del encabezado de un panel lateral disponen de una de 44 px.

El núcleo incorpora esta regla automáticamente a los estilos de los componentes. No necesitas código adicional.

## Valores

| Medida | Ubicación | Valor |
|:---|:---|:---|
| Límite superior de la disposición `phone` | `SF.device.PHONE_BELOW` | 600 px |
| Pulsación prolongada | `SF.longPress.ms` | 500 ms |
| Área táctil con puntero grueso | `--sf-hit--touch` (`--sf-d1`) | 44 px |

Estos valores son iguales en escritorio, en una región compacta y en un teléfono.

## Detalles de implementación

- El límite de 600 px coincide con el cambio de presentación de las vistas del paquete `view` (tablero, calendario y tarjetas). Es independiente de los puntos de interrupción `sm`…`xxl`.
- La regla de 44 px se aplica a las partes enumeradas. Las filas que los paquetes renderizan por su cuenta, como tablas de `view` y listas de Pro, la heredan cuando se componen de esas partes.
- Si el padre de un control independiente no genera una caja (`display: contents`), la zona táctil queda por debajo de la caja antepasada más cercana y el elemento visible conserva su condición de objetivo.

## Véase también

- [Dispositivo, disposición y puntero](/es/guide/functions/screen/device/) explica cómo utilizar `SF.device` en un script.
- [Pulsación prolongada](/es/guide/functions/screen/long-press/) describe `SF.longPress`.
- [Tamaños adaptables](/es/guide/size-and-type/adaptive-sizing/) compara los tamaños de móvil y escritorio.
- [Foco](/es/guide/size-and-type/focus/) explica el anillo de foco del teclado.
