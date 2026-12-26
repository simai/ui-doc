---
title: "Escalas y unidad base"
description: "Las escalas definen series de medidas compartidas por toda la interfaz."
---

# Escalas y unidad base

Las medidas de Framework proceden de escalas. Aquí se explican la unidad base, la escala de primitivas y los niveles proporcionales.

## Elegir las medidas en las escalas

Las escalas definen series de medidas admitidas. Dan ritmo a la interfaz y permiten ajustar los tamaños desde un único lugar mediante una variable.

### Para qué sirven las escalas

Una interfaz se lee con más facilidad cuando utiliza un número limitado de medidas relacionadas entre sí. Las escalas aportan tres ventajas:

- **Ritmo.** El espaciado, las alturas y los tamaños de letra siguen una cuadrícula común.
- **Ajuste centralizado.** El proyecto puede cambiar una variable en lugar de cientos de valores CSS.
- **Adaptación al ancho.** El valor de cada rol cambia entre móvil y escritorio. Los componentes pueden prescindir de reglas propias por ancho de pantalla (consulta [Tamaños adaptables](/es/guide/size-and-type/adaptive-sizing/)).

### Tres niveles de medidas

| Nivel | Descripción | Ejemplos | Cuándo utilizarlo |
|:---|:---|:---|:---|
| Primitivas | Niveles fijos de la escala base en `rem` | `--sf-b6`, `--sf-c2`, `--sf-px` | Para una medida exacta del sistema o como base de un token propio |
| Escalas adaptables | Niveles proporcionales con valores para móvil y escritorio | `--sf-space-1`, `--sf-text--size-3`, `--sf-radius-2` | Para el ritmo de la interfaz y el texto |
| Roles | Medidas con una función concreta | `--sf-content--space-block`, `--sf-heading-2--size`, `--sf-radius--surface`, `--sf-ui-1--control-height`, `--sf-focus--width` | Para la mayoría de los estilos de la aplicación |

Un rol remite a un nivel de la escala y este a una primitiva. Al redefinir la escala en el proyecto, también se ajustan los roles que la utilizan.

### Orden de elección

Para establecer una medida en el CSS del proyecto, considera por orden:

1. Una utilidad existente o un token con el rol que necesitas.
2. Un nivel de la escala adaptable.
3. Una primitiva de `--sf-a0` a `--sf-i9` si necesitas una medida exacta.
4. Un token propio del proyecto que haga referencia a uno del sistema.

Reglas:

- Evita los números arbitrarios en el CSS de la aplicación.
- Los píxeles de las tablas son equivalencias para facilitar la lectura.
- La geometría medida por el navegador, como las coordenadas de un panel flotante, la posición durante el arrastre o el ancho de la barra de desplazamiento, se conserva en píxeles. Estos valores proceden de mediciones.

### Tipos de valores

Cada medida pertenece a un tipo. Para conocer la notación de las clases, consulta [Valores](/es/guide/utilities/values/).

| Tipo | Ejemplos | Origen |
|:---|:---|:---|
| Dimensiones | `0`, `px`, `a4`, `c2` | Escala de primitivas (consulta [Unidad base y escala de primitivas](#unidad-base-y-escala-de-primitivas)) |
| Proporcionales | `1/4`, `1/3`, `1/2`, `1`…`12` | Escalas adaptables (consulta [Niveles proporcionales](#niveles-proporcionales)) |
| Porcentajes y fracciones | `25`, `50`, `full` | Fracciones del ancho o de la altura |
| Colores | `primary`, `surface-container` | [Roles de color](/es/guide/colour/colour-roles/) |
| Direcciones y alineación | `inline-start`, `start`, `center` | Lados lógicos (consulta [Dirección del texto](/es/guide/size-and-type/directions/)) |

### Véase también

- [Unidad base y escala de primitivas](#unidad-base-y-escala-de-primitivas) describe la escala base.
- [Tamaños adaptables](/es/guide/size-and-type/adaptive-sizing/) explica cómo cambian las medidas.
- [Valores](/es/guide/utilities/values/) muestra cómo escribirlos en las clases.

## Unidad base y escala de primitivas

La escala de primitivas es la serie fija de medidas en `rem` en la que se apoyan las demás escalas. Puedes utilizarla para seleccionar medidas exactas y convertir los píxeles de un diseño en niveles, y viceversa.

### Por qué utilizar `rem`

Framework expresa sus tamaños en `rem`, relativos al tamaño de letra raíz del navegador. **Conserva ese tamaño raíz** tanto en móvil como en escritorio. Si la persona aumenta la fuente en el navegador, el texto, los botones, el espaciado y los radios aumentan de forma proporcional.

Las equivalencias en píxeles dependen de la configuración del navegador. Todas las tablas de esta sección suponen `1rem = 16px`. Con otro tamaño raíz, cambiarán los píxeles equivalentes pero no la escala.

Asigna el tamaño de letra principal a `body` o al contenedor exterior de la aplicación. Conserva el tamaño predeterminado de `html`.

### Una letra y un dígito

Cada primitiva se identifica con una letra y un dígito: `a4`, `b6`, `d2`. La letra identifica el grupo, que tiene un valor inicial y un incremento. El dígito indica la posición dentro del grupo. Hay nueve grupos de diez niveles.

| Grupo | Inicio | Incremento | Último nivel |
|:---|---:|---:|---:|
| A | 0 px | 1 px | a9 = 9 px |
| B | 10 px | 1 px | b9 = 19 px |
| C | 20 px | 2 px | c9 = 38 px |
| D | 40 px | 4 px | d9 = 76 px |
| E | 80 px | 8 px | e9 = 152 px |
| F | 160 px | 16 px | f9 = 304 px |
| G | 320 px | 32 px | g9 = 608 px |
| H | 640 px | 64 px | h9 = 1216 px |
| I | 1280 px | 128 px | i9 = 2432 px |

A partir de B, cada letra duplica tanto el valor inicial como el incremento del grupo anterior. El grupo A comprende los píxeles del 0 al 9.

La escala conserva una precisión relativa: en las medidas pequeñas distingue píxeles individuales y en las grandes, decenas de píxeles. Una diferencia de uno o dos píxeles se vuelve imperceptible a gran escala y no necesita un nivel separado.

Las noventa primitivas, con las equivalencias en píxeles para `1rem = 16px`:

| Token | rem | px | Token | rem | px | Token | rem | px |
|:---|---:|---:|:---|---:|---:|:---|---:|---:|
| `--sf-a0` | 0 | 0 | `--sf-b0` | 0.625 | 10 | `--sf-c0` | 1.25 | 20 |
| `--sf-a1` | 0.0625 | 1 | `--sf-b1` | 0.6875 | 11 | `--sf-c1` | 1.375 | 22 |
| `--sf-a2` | 0.125 | 2 | `--sf-b2` | 0.75 | 12 | `--sf-c2` | 1.5 | 24 |
| `--sf-a3` | 0.1875 | 3 | `--sf-b3` | 0.8125 | 13 | `--sf-c3` | 1.625 | 26 |
| `--sf-a4` | 0.25 | 4 | `--sf-b4` | 0.875 | 14 | `--sf-c4` | 1.75 | 28 |
| `--sf-a5` | 0.3125 | 5 | `--sf-b5` | 0.9375 | 15 | `--sf-c5` | 1.875 | 30 |
| `--sf-a6` | 0.375 | 6 | `--sf-b6` | 1 | 16 | `--sf-c6` | 2 | 32 |
| `--sf-a7` | 0.4375 | 7 | `--sf-b7` | 1.0625 | 17 | `--sf-c7` | 2.125 | 34 |
| `--sf-a8` | 0.5 | 8 | `--sf-b8` | 1.125 | 18 | `--sf-c8` | 2.25 | 36 |
| `--sf-a9` | 0.5625 | 9 | `--sf-b9` | 1.1875 | 19 | `--sf-c9` | 2.375 | 38 |

| Token | rem | px | Token | rem | px | Token | rem | px |
|:---|---:|---:|:---|---:|---:|:---|---:|---:|
| `--sf-d0` | 2.5 | 40 | `--sf-e0` | 5 | 80 | `--sf-f0` | 10 | 160 |
| `--sf-d1` | 2.75 | 44 | `--sf-e1` | 5.5 | 88 | `--sf-f1` | 11 | 176 |
| `--sf-d2` | 3 | 48 | `--sf-e2` | 6 | 96 | `--sf-f2` | 12 | 192 |
| `--sf-d3` | 3.25 | 52 | `--sf-e3` | 6.5 | 104 | `--sf-f3` | 13 | 208 |
| `--sf-d4` | 3.5 | 56 | `--sf-e4` | 7 | 112 | `--sf-f4` | 14 | 224 |
| `--sf-d5` | 3.75 | 60 | `--sf-e5` | 7.5 | 120 | `--sf-f5` | 15 | 240 |
| `--sf-d6` | 4 | 64 | `--sf-e6` | 8 | 128 | `--sf-f6` | 16 | 256 |
| `--sf-d7` | 4.25 | 68 | `--sf-e7` | 8.5 | 136 | `--sf-f7` | 17 | 272 |
| `--sf-d8` | 4.5 | 72 | `--sf-e8` | 9 | 144 | `--sf-f8` | 18 | 288 |
| `--sf-d9` | 4.75 | 76 | `--sf-e9` | 9.5 | 152 | `--sf-f9` | 19 | 304 |

| Token | rem | px | Token | rem | px | Token | rem | px |
|:---|---:|---:|:---|---:|---:|:---|---:|---:|
| `--sf-g0` | 20 | 320 | `--sf-h0` | 40 | 640 | `--sf-i0` | 80 | 1280 |
| `--sf-g1` | 22 | 352 | `--sf-h1` | 44 | 704 | `--sf-i1` | 88 | 1408 |
| `--sf-g2` | 24 | 384 | `--sf-h2` | 48 | 768 | `--sf-i2` | 96 | 1536 |
| `--sf-g3` | 26 | 416 | `--sf-h3` | 52 | 832 | `--sf-i3` | 104 | 1664 |
| `--sf-g4` | 28 | 448 | `--sf-h4` | 56 | 896 | `--sf-i4` | 112 | 1792 |
| `--sf-g5` | 30 | 480 | `--sf-h5` | 60 | 960 | `--sf-i5` | 120 | 1920 |
| `--sf-g6` | 32 | 512 | `--sf-h6` | 64 | 1024 | `--sf-i6` | 128 | 2048 |
| `--sf-g7` | 34 | 544 | `--sf-h7` | 68 | 1088 | `--sf-i7` | 136 | 2176 |
| `--sf-g8` | 36 | 576 | `--sf-h8` | 72 | 1152 | `--sf-i8` | 144 | 2304 |
| `--sf-g9` | 38 | 608 | `--sf-h9` | 76 | 1216 | `--sf-i9` | 152 | 2432 |

Ejemplo de uso de primitivas en el CSS del proyecto:

```css
.project-card {
    inline-size: var(--sf-f0); /* 160 px */
    padding: var(--sf-c2);     /* 24 px */
    gap: var(--sf-b2);         /* 12 px */
}
```

Si una medida tiene una función estable en la interfaz, define una variable del proyecto con un nombre que describa esa función y haz que remita a la primitiva.

### Convertir entre niveles y píxeles

De un nivel a píxeles:

```text
píxeles = inicio del grupo + incremento × dígito

c8 = 20 + 2 × 8 = 36 px
d6 = 40 + 4 × 6 = 64 px
f2 = 160 + 16 × 2 = 192 px
```

De píxeles a un nivel:

1. Busca el grupo con el mayor valor inicial que no supere la medida.
2. Resta ese valor inicial.
3. Divide el resto por el incremento del grupo. El resultado es el dígito.

```text
48 px → grupo D (40): 48 − 40 = 8, 8 ÷ 4 = 2 → d2
16 px → grupo B (10): 16 − 10 = 6, 6 ÷ 1 = 6 → b6
```

Si la división no da un entero, elige el nivel más cercano. La escala es una serie compartida de medidas. Una excepción suele tener un coste mayor que una diferencia de un par de píxeles.

**Cálculo mental.** Recuerda los valores iniciales, que se duplican en cada grupo: 10, 20, 40, 80, 160, 320, 640 y 1280. Los incrementos son 1, 2, 4, 8, 16, 32, 64 y 128. La letra determina ambos valores.

### Valores especiales

- `--sf-0` equivale a cero.
- `--sf-auto` — `auto`.
- `--sf-px` equivale a un píxel CSS exacto. Se reserva para líneas finas: bordes, separadores, contornos y anillos de foco. `--sf-a1` se expresa en `rem` y crecería junto con la letra, mientras que una línea fina debe conservar su grosor.

### Dimensiones de la disposición

Estas tres medidas sirven para páginas con paneles. La página debe limitarlas al espacio disponible:

| Variable | Valor | Uso |
|:---|:---|:---|
| `--sf-layout-reading-width` | `var(--sf-h2)`, 48rem | Ancho de la columna de lectura para una conversación o un artículo entre paneles |
| `--sf-layout-floating-panel-width` | `g2 + b6`, 25rem | Ancho de un panel flotante en una esquina de la página, como una ventana de chat o de ayuda |
| `--sf-layout-floating-panel-height` | `h0 + d0`, 42.5rem | Altura de ese panel |

El ancho de lectura corresponde a un único nivel. Las dimensiones del panel flotante se expresan como sumas de dos niveles porque no coinciden con una primitiva individual. Si un paquete necesita un panel flotante, utiliza estas medidas.

```css
.conversation {
  inline-size: 100%;
  max-inline-size: var(--sf-layout-reading-width);
  margin-inline: auto;
}

.chat-window {
  position: fixed;
  inset-block-end: var(--sf-space-2);
  inset-inline-end: var(--sf-space-2);
  inline-size: min(var(--sf-layout-floating-panel-width), 100vi - 2 * var(--sf-space-2));
  block-size: min(var(--sf-layout-floating-panel-height), 100vb - 2 * var(--sf-space-2));
}
```

Los paneles que se fijan a los lados de la columna de lectura suelen necesitar su propio umbral para quedar anclados. Consulta [Panel lateral](/es/smart/overlays/drawer/#panel-acoplado).

### Múltiplos de cuatro

La altura final de un elemento visible (botón, campo, fila de lista o línea de texto) es múltiplo de `0.25rem`, es decir, 4 px cuando `1rem = 16px`. Las partes internas pueden tener otras medidas. La regla se aplica a todos los controles y al interlineado del texto principal. En los títulos hay tres excepciones de altura de línea, con valores de 18 y 26 px (consulta [Una escala de tamaños](/es/guide/size-and-type/size-ladder/) y [Tipografía](/es/guide/size-and-type/typography/)).

### Véase también

- [Niveles proporcionales](#niveles-proporcionales) explica la notación de las escalas adaptables.
- [Grosor](/es/guide/size-and-type/borders-and-radii/#grosor) describe el borde de un píxel `--sf-px`.
- [Todas las variables](/es/guide/colour/all-tokens/) enumera los roles y niveles adaptables que utilizan primitivas.

## Niveles proporcionales

Los niveles proporcionales comparten una notación entre las escalas adaptables. Puedes conocer el tamaño relativo a partir del nombre.

En casi todas las escalas adaptables, `1` indica el nivel normal. Las fracciones indican tamaños inferiores y los enteros mayores que uno, tamaños superiores.

```text
… 1/4  1/3  1/2  [1]  2  3  4 …
Menor                     Normal                     Mayor
```

`1/2` significa «menor de lo normal» y `3`, «notablemente mayor». Para los tamaños se evitan abreviaturas como `sm` y `lg`, que se reservan a los [puntos de interrupción por ancho de pantalla](/es/guide/utilities/conditions/#ancho-de-pantalla-y-puntos-de-interrupción).

El mismo nivel de familias distintas expresa **el mismo rol** y puede tener valores distintos en píxeles. `--sf-space-1` (12/16 px), `--sf-text--size-1` (14/16 px) y `--sf-radius-1` (8 px) son los niveles normales de sus respectivas familias. Cuando las escalas deben corresponderse, la relación es explícita: la altura de un control de tamaño `1` se calcula a partir de la altura de línea del texto `1` (consulta [Una escala de tamaños](/es/guide/size-and-type/size-ladder/)). El radio del bloque de nivel `3` corresponde al relleno del mismo nivel (consulta [Esquinas redondeadas](/es/guide/size-and-type/borders-and-radii/#esquinas-redondeadas)).

### Véase también

- [Tamaños adaptables](/es/guide/size-and-type/adaptive-sizing/) enumera las medidas de cada nivel en móvil y escritorio.
- [Una escala de tamaños](/es/guide/size-and-type/size-ladder/) describe los niveles que utilizan los componentes.
- [Puntos de interrupción por ancho de pantalla](/es/guide/utilities/conditions/#ancho-de-pantalla-y-puntos-de-interrupción) explica los prefijos de ancho.
