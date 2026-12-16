---
title: "Bordes, esquinas y elevación"
description: "Los bordes permiten identificar controles y distinguir los límites de una región."
---

# Bordes, esquinas y elevación

El borde, el radio de las esquinas y la elevación definen la forma de un elemento y la capa que ocupa. Aquí encontrarás las escalas y los roles para elegirlos.

## Bordes

El borde ayuda a localizar un control o a reconocer el límite de una región. Esta sección describe sus roles, su grosor y cómo se cuenta el borde al calcular la altura de un control.

### Dos funciones del borde

Un borde puede **identificar un control** o **delimitar una región y sus divisiones internas**. Cada función tiene un rol:

| Elemento | Rol |
|:---|:---|
| Borde de un control: campo, botón con contorno, casilla, botón de opción o interruptor | `--sf-outline` |
| Línea continua que permite localizar un elemento: control de desplazamiento, contorno de etiqueta, insignia o aviso | `--sf-outline` |
| Límite de una región: panel, tarjeta o tabla | `--sf-outline-variant` |
| División interior: fila de tabla o elemento de lista | `--sf-outline-variant` |
| Borde de un control desactivado | `--sf-outline-disabled` |
| Estado de error, éxito o advertencia | `--sf-error-outline` y similares |

El borde de un control mantiene un contraste de 3:1 con su superficie (WCAG 1.4.11). Los bordes de regiones son más discretos y los de controles desactivados, más tenues. Al pasar el puntero, pulsar o enfocar, cambia el color según el estado. Para conocer los valores, el contraste y su comportamiento en los temas, consulta [Bordes](/es/guide/colour/colour-roles/#bordes) y [Contraste](/es/guide/colour/contrast/).

Las utilidades utilizan los mismos roles de color:

```html
<div class="border border-outline-variant radius-surface">…</div>
<input class="border border-outline radius-ui">
<ul class="divide-y-1 divide-outline-variant">…</ul>
```

La clase `border` del núcleo, sin clase de color, dibuja un borde de un píxel con el color de límite de región (`--sf-outline-variant`). En una pantalla suelen abundar más las regiones que los controles con borde propio. Para los estados, utiliza `border-error` y las clases equivalentes. Para el grosor de los separadores, usa `divide-y-1` en las líneas horizontales y `divide-x-1` en las verticales. El color se aplica con otra clase. Consulta [Grosor del borde](/es/utilities/border/border-width/), [Color del borde](/es/utilities/border/border-color/) y [Separadores](/es/utilities/divider/).

### Grosor

Una línea fina utiliza `--sf-px`, exactamente un píxel (consulta [Valores especiales](/es/guide/size-and-type/scales/#valores-especiales)).

- Evita expresar el grosor en `rem`. Al aumentar el tamaño de letra raíz, ese borde crecería mientras que los bordes contiguos definidos en píxeles conservarían su grosor.

Para otros grosores, utiliza clases explícitas como `border-0`, `border-1` y los niveles siguientes.

El borde está incluido en la [altura del control](/es/guide/size-and-type/size-ladder/#cómo-se-calcula-la-altura) y ocupa parte del [relleno vertical](/es/guide/size-and-type/spacing/#relleno-de-controles-y-ejes-compartidos).

### Véase también

- [Bordes](/es/guide/colour/colour-roles/#bordes) y [Contraste](/es/guide/colour/contrast/) describen los colores de borde en cada tema.
- [Valores especiales](/es/guide/size-and-type/scales/#valores-especiales) explica `--sf-px`.
- [Relleno de controles y ejes compartidos](/es/guide/size-and-type/spacing/#relleno-de-controles-y-ejes-compartidos) explica la relación entre borde y relleno vertical.

## Esquinas redondeadas

Los radios se eligen con una escala adaptable y dos roles, uno para controles y otro para bloques. El radio y el relleno juntos permiten distinguir visualmente los bloques anidados.

### Escala de radios

Los radios utilizan la escala adaptable `--sf-radius-*`:

| Nivel | Móvil | Escritorio |
|:---|---:|---:|
| `0` | 0 | 0 |
| `1/3` | 2 px | 2 px |
| `1/2` | 4 px | 4 px |
| `1` | 8 px | 8 px |
| `2` | 12 px | 16 px |
| `3` | 16 px | 24 px |
| `4` | 24 px | 32 px |

Para círculos y formas de píldora hay dos tokens con el mismo valor de 1000 px:

- `--sf-radius-circle` es un nivel de la escala que leen la mayoría de los componentes.
- `--sf-radius-rounded` proporciona el valor de la utilidad `radius-rounded`.

Para modificar las formas de píldora en toda la interfaz, redefine ambos tokens.

### Dos roles

En el código de la aplicación, elige el rol según el uso:

- `--sf-radius--ui` para controles pequeños: campo, botón, casilla o ayuda emergente. Utiliza el nivel `1/2`, equivalente a 4 px.
- `--sf-radius--surface` para bloques: tarjeta, panel, diálogo, menú, lista desplegable, calendario o aviso. Utiliza el nivel `1`, equivalente a 8 px.

En CSS debes escapar la barra de los niveles fraccionarios: `var(--sf-radius-1\/2)`. Sin la barra inversa, la declaración no es válida.

El radio de un bloque es el doble del de un control. Para que se aprecie el anidamiento, la esquina interior debe tener un radio menor que la exterior. Los menús y desplegables se consideran superficies aunque sean flotantes. La ayuda emergente se considera una etiqueta.

Las utilidades correspondientes son `radius-ui`, `radius-surface` y `radius-N` (consulta [Anatomía del nombre de una utilidad](/es/guide/utilities/naming/)).

**Un rol que remite a un nivel sigue siendo adaptable.** Una consulta de medios redefine en `:root` los niveles para el ancho de escritorio. El rol definido en `:root` toma así el valor actual del nivel. Si defines `--sf-radius--surface: var(--sf-radius-2)`, los bloques tendrán un radio de 12 px en pantallas estrechas y 16 px en anchas. Un valor fijo como `8px` elimina esa adaptación.

**Las formas circulares conservan su radio.** Las insignias, botones flotantes, pistas y tiradores de interruptores y círculos de los botones de opción utilizan `--sf-radius-circle`. Seguirán siendo circulares aunque redefinas `--sf-radius--ui`.

**Partes con un nivel fijo.** Estos elementos utilizan directamente un nivel de la escala y conservan su valor al redefinir un rol:

- La forma cuadrada de `sf-featured-icon` utiliza `1/2`, `1` o `2` según el tamaño del icono.
- Los botones de `sf-quantity` utilizan `1/2`.
- El contorno de los puntos del deslizador `sf-slider-dots--framed` utiliza `3`.
- Las muestras de color de `sf-input-color` (`sf-color-chip`, `sf-color-preset`) utilizan `1`.
- La etiqueta, el panel y los botones de acción de texto de `sf-editor-overlay`, además del panel de `sf-editor-inline`, utilizan `1`. Los contornos de selección y de puntero de la capa del editor tienen esquinas rectas.

Redefinir un nivel en `:root` afecta a todos los elementos que lo leen, incluidas las utilidades `radius-N`.

### Anidamiento de rellenos y radios

Elige **el mismo nivel** para el relleno y el radio de un bloque: combina `p-3` con `radius-3`. Para el bloque interior, baja un nivel.

| Nivel de anidamiento | Clases | Relleno (móvil / escritorio) | Radio (móvil / escritorio) |
|:---|:---|---:|---:|
| Exterior | `p-4 radius-4` | 24 / 32 | 24 / 32 |
| | `p-3 radius-3` | 16 / 24 | 16 / 24 |
| | `p-2 radius-2` | 16 / 20 | 12 / 16 |
| Interior | `p-1 radius-1` | 12 / 16 | 8 / 8 |

En cada nivel, el radio es igual o inferior al relleno. Esto permite encajar el contenido interior en la esquina sin dejar huecos y elegir `p-N radius-N` como una sola medida.

El anidamiento de bloques termina en `radius-1`, el radio de bloque predeterminado. Los tamaños inferiores se reservan para controles.

El ejemplo muestra cuatro niveles de anidamiento y un botón dentro del último:

:::example {id="guide/fundamentals/nesting" label="Anidamiento"}
:::

Elige el nivel inicial según la profundidad del diseño. Para una tarjeta plana suele bastar `p-2 radius-2`. Si va a contener otra tarjeta, empieza en un nivel más alto para poder reducirlo dentro.

- **Los controles conservan su propio radio.** Campos, botones y casillas utilizan `--sf-radius--ui` a cualquier profundidad. Su tamaño proviene de la [escala de tamaños](/es/guide/size-and-type/size-ladder/) y no del grado de anidamiento. En el ejemplo, el botón del bloque más interno conserva su radio.

### Véase también

- [Relleno de un bloque](/es/guide/size-and-type/spacing/#relleno-de-un-bloque) explica el espaciado interior.
- [Una escala de tamaños](/es/guide/size-and-type/size-ladder/) describe las medidas de los controles.
- [Anatomía del nombre de una utilidad](/es/guide/utilities/naming/) explica la sintaxis de `radius-*`.

## Elevación sobre la página

La elevación indica que un elemento, como un menú, un diálogo o un panel lateral, flota sobre el contenido. Elige el nivel según el lugar que ocupa en la interfaz.

Cada elemento elevado combina la superficie y la sombra de su nivel. Para conocer el motivo, el comportamiento en el tema oscuro y el nivel de cada componente, consulta [Superficies y sombras](/es/guide/colour/elevation/).

| Posición | Sombra | Aplicación |
|:---|:---|:---|
| En la página | `--sf-shadow-flat` | Tarjeta en el flujo o región cuyo borde se indica con una línea, sin sombra |
| Elevada | `--sf-shadow-raised` | Tarjeta con enlace al pasar el puntero, encabezado al desplazarse, tirador o placa |
| Flotante | `--sf-shadow-overlay` | Menú, menú contextual, desplegable, calendario, ayuda emergente o notificación |
| Modal | `--sf-shadow-modal` | Diálogo o panel lateral sobre un fondo atenuado |

```html
<div class="bg-surface-popup shadow-overlay radius-surface">Menú contextual</div>
```

Una tarjeta con borde dentro del flujo de la página se distingue por su superficie y su contorno. No necesita sombra.

### Qué evitar

- El color de borde de una región no alcanza el contraste de 3:1 necesario para el contorno de un control.
- Usar el color de borde de controles en todas las líneas de una tabla da a cada celda el mismo peso visual.
- Elegir un color directamente de la paleta impide que el borde se adapte como su rol a ambos temas.
- Elevar un elemento solo con una sombra, o definir una sombra a mano, puede hacer imperceptible la elevación en el tema oscuro. Utiliza una de las cuatro sombras de posición junto con su superficie.
- El fondo del nivel ya ajusta el texto atenuado a su superficie. Evita sobrescribir ese color manualmente en un panel elevado.

### Véase también

- [Superficies y sombras](/es/guide/colour/elevation/) describe los cuatro niveles, sus superficies y sombras, y las utilidades `shadow-*` y `bg-surface-*`.
- [Dos funciones del borde](#dos-funciones-del-borde) explica el límite de región.
