---
title: "Degradados"
description: "Seis gradientes listos para usar en la página: brillo, tono, parche brillante, portada, sombreado bajo la etiqueta y atenuación del borde."
---

# Degradados

Los gradientes decoran el lugar de la página sin interferir en la lectura: brillo detrás del primer pantalla, tono suave bajo la cabecera de sección, marca brillante de tarifa, portada-ocultamiento sin imagen, oscurecimiento bajo la etiqueta en la imagen y disminución hacia el borde del texto largo. Cada apariencia corresponde a una clase `gradient-<apariencia>`; los colores se toman únicamente de los tonos de la paleta y de los pasos de transparencia, por lo que el gradiente se adapta automáticamente a la temática clara o oscura. El gradiente siempre se sitúa sobre un fondo sólido del lugar.

Los traslados arbitrarios desde sus puntos permanecen en las páginas [Gradiente de apariencia](/es/utilities/background/background-gradient-type/) y [Puntos de gradiente](/es/utilities/background/background-gradient-stops/).

## Ejemplo

### Seis variantes

:::example {id="utilities/background/gradient" label="gradient-glow, -tint, -duo, -cover, -scrim, -fade"}
:::

### Color y dirección

El color define `gradient-color-<tono>`, el segundo color — `gradient-to-<tono>`, la dirección — `gradient-dir-<lado>`. Sin ellos se usan los temas primary y tertiary.

:::example {id="utilities/background/gradient-colour" label="gradient-color-*, gradient-to-*, gradient-dir-*"}
:::

### Fuerza

Fuerza de tipos transparentes (`gradient-glow`, `gradient-tint`): cuatro niveles de transparencia: 8, 12, 16 (por defecto) y 24. Debajo del texto, usa 8 o 12.

:::example {id="utilities/background/gradient-strength" label="gradient-strength-*"}
:::

### Pie sobre la imagen

`gradient-scrim` oscurece gradualmente el fondo de la imagen para que la etiqueta blanca sea legible en cualquier foto; `gradient-scrim-plate` — una capa oscura continua bajo la etiqueta corta.

:::example {id="utilities/background/gradient-scrim" label="gradient-scrim y gradient-scrim-plate"}
:::

## Clases

| Clase | Función |
| :--- | :--- |
| `gradient-glow` | dos manchas suaves de color en los ángulos superiores, transparentes; para la primera pantalla y estados vacíos |
| `gradient-glow-spot` | Junto con `gradient-glow`: un solo punto circular (`--sf-gradient--spot-x`, `--sf-gradient--spot-y`, `--sf-gradient--spot-size`) |
| `gradient-tint` | tono transparente desde el borde, disminuyendo en `--sf-gradient--tint-size` |
| `gradient-duo` | Transición continua de dos tonos; el texto, iconos y botones dentro toman color blanco |
| `gradient-cover` | Transición clara (en modo oscuro — oscura) de un tono con texto del mismo tono; para portadas-ocultas |
| `gradient-scrim` | oscurecimiento bajo la etiqueta en la imagen, texto blanco |
| `gradient-scrim-plate` | Junto con `gradient-scrim`: una marca oscura continua en lugar del enlace |
| `gradient-fade` | mask: el borde del elemento desaparece suavemente en `--sf-gradient--fade-size` |
| `gradient-text` | degradado en las letras del texto |
| `gradient-color-<tono>` | color principal: `primary`, `secondary`, `tertiary` o tono de paleta (`red` … `gray`); lo mismo para `sf-hue-<tono>` |
| `gradient-to-<tono>` | segundo color de la transición |
| `gradient-strength-8`, `-12`, `-16`, `-24` | intensidad de las variantes transparentes |
| `gradient-dir-t`, `-tr`, `-r`, `-br`, `-b`, `-bl`, `-l`, `-tl` | dirección de la transición |

## Variables

| Variable | Qué controla |
| :--- | :--- |
| `--sf-gradient--angle` | ángulo de transición; clases `gradient-dir-*` lo modifican |
| `--sf-gradient--strength` | Fuerza de tipos transparentes, predeterminada 16 |
| `--sf-gradient--tint-size` | distancia a la que se desvanece `gradient-tint` |
| `--sf-gradient--fade-size` | ancho del desvanecimiento de `gradient-fade` |
| `--sf-gradient--scrim-ramp` | altura de la transición gradual de `gradient-scrim` |
| `--sf-gradient--spot-x`, `--sf-gradient--spot-y`, `--sf-gradient--spot-size` | posición y tamaño de la mancha `gradient-glow-spot` |

## Uso

| Tarea | Clase |
| :--- | :--- |
| primera pantalla o estado vacío | `gradient-glow` |
| cabecera de sección o tarjeta de ajustes | `gradient-tint` |
| superficie destacada para un plan o una llamada a la acción | `gradient-duo` |
| Portada sin foto, tapa desde 64 px | `gradient-cover` |
| pie superpuesto a una foto | `gradient-scrim` |
| indicación de que hay más texto tras el recorte | `gradient-fade` |

```html
<section class="gradient-glow bg-surface-page p-6">…</section>
<div class="gradient-duo gradient-color-teal radius-2 p-4">…</div>
```

## Limitaciones

- El gradiente define `background-image` y reemplaza la imagen de fondo del mismo elemento; coloca la foto en un elemento separado bajo `gradient-scrim`.
- Los tipos transparentes se dibujan sobre el fondo del área: especifique al elemento un fondo sólido (`bg-surface-page`, `bg-surface-container`).
- Los avatares permanecen planos; `gradient-cover` — para tapones de 64 px.

## Véase también

- [Tipo de degradado](/es/utilities/background/background-gradient-type/)
- [Paradas de color del degradado](/es/utilities/background/background-gradient-stops/)
- [Color de fondo](/es/utilities/background/background-color/)
