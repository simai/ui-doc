---
title: "Barra de desplazamiento"
description: "Todas las zonas desplazables comparten una barra que aparece durante el desplazamiento y se oculta en reposo. Su espacio se mantiene reservado."
profile: reference
---

# Barra de desplazamiento

:badge[sf-scrollbar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

Cada zona desplazable de SIMAI Framework recibe la misma barra automáticamente. La barra ocupa 14 px: deja 4 px entre el contenido y el control de arrastre, que mide 6 px, y otros 4 px hasta el borde. La pista es transparente y los extremos del control son redondos. El control usa el color de borde local (`--sf-outline`) y, mientras se arrastra, el del texto secundario. Como se reserva el espacio de la barra, el texto no se mueve al mostrarse u ocultarse.

De forma predeterminada, la barra aparece al desplazarse, al acercar el puntero al borde, cuando hay foco dentro de la zona y al mostrarse la zona por primera vez. Se oculta tras un segundo de inactividad. En pantallas táctiles y en modo de colores forzados se usa la barra del sistema. Firefox respeta el color y el comportamiento de ocultación, pero determina su propio grosor.

`sf-scrollbar` envuelve una única zona `sf-scrollbar__viewport`. Le da un nombre y una parada de teclado, atenúa el borde cuando hay más contenido fuera de la vista y convierte los valores de `data-mode` en clases de la barra.

## Ejemplo

:::example {id="components/scrollbar/overview" label="Lista con barra de desplazamiento"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: la raíz `sf-scrollbar` y su hijo directo `sf-scrollbar__viewport`, que contiene el contenido desplazable.

- El contexto de uso determina la altura disponible, o el ancho para el desplazamiento horizontal. El contenido se desplaza dentro de esos límites.
- Solo se desplaza el hijo directo `sf-scrollbar__viewport`.
- Proporciona un nombre accesible a la zona mediante `aria-label` o `aria-labelledby`.

## Variantes

### Aspecto de la barra

Aplica las clases a la zona desplazable y combínalas según necesites. En `sf-scrollbar`, escribe los mismos valores separados por espacios en `data-mode`, por ejemplo `data-mode="thin flush"`.

| Clase | Valor `data-mode` | Función | Dónde usarlo |
| :--- | :--- | :--- | :--- |
| `scrollbar-always` | `always` | siempre visible | tablas, registros, código y listas de contenido extensas |
| `scrollbar-thin` | `thin` | fina: 2, en el borde: 6 | navegación lateral e índice |
| `scrollbar-flush` | `flush` | sin espacio junto al borde | zona sin borde junto al extremo de una ventana o un panel |
| `scrollbar-square` | `square` | sin esquinas redondeadas | zonas rectangulares y contenido multimedia |
| `scrollbar-hidden` | `hidden` | ocultar | filas de etiquetas y pestañas con desvanecimiento o flechas |

Para menús, selectores, paneles laterales, ventanas, listas con borde, áreas de texto y páginas completas, usa la barra sin modificadores.

:::example {id="components/scrollbar/modes" label="Barra predeterminada y variantes always, thin y hidden"}
:::

### Eje

`data-axis="horizontal"` crea una pista horizontal. La zona se desplaza lateralmente y el desvanecimiento sigue la dirección de escritura.

:::example {id="components/scrollbar/horizontal" label="Desplazamiento horizontal"}
:::

## Uso

### Desvanecimiento en el borde

Cuando hay contenido más allá de un borde, el borde se desvanece para indicar que se puede seguir desplazando. El script marca esos bordes con `data-sf-scrollbar-more` (`start`, `end` o `both`). Los estilos aplican un desvanecimiento de `--sf-scrollbar-fade-size` (por defecto `--sf-space-2`). Si todo el contenido cabe o ya se ha alcanzado el extremo, el desvanecimiento desaparece. `0px` desactiva el efecto para esa zona. La barra permanece fuera del área atenuada.

### Valores anteriores

Hasta el 2027-01-01, estos valores siguen funcionando y su uso se registra en `SF.deprecations` junto con la alternativa recomendada:

| Antes | Usa |
| :--- | :--- |
| `data-mode="overlay"`, `data-mode="standard"` | ninguno: es el comportamiento predeterminado |
| `data-mode="persistent"` | `data-mode="always"` |
| `data-sf-scrollbar` | `data-mode` |
| `scroll-hover` | ninguno: la barra se oculta automáticamente |
| `scroll-subtle`, `scroll-bg-*`, `scroll-*` con color | ninguno: el color se hereda del contexto |
| `scroll-radius-1…4`, `scroll-bg-radius-1…4` | ninguno (extremos redondeados) o `scrollbar-square` |
| `scroll-1…4`, `scroll-bg-1…4` | ninguno: se usa un solo grosor. Para la variante fina, usa `scrollbar-thin`. |
| clase `scrollbar` | ninguno: cada zona tiene su propia barra |

## Accesibilidad

- La zona `sf-scrollbar__viewport` recibe `tabindex="0"` si todavía no lo tiene y adopta el rol `region`. El nombre se obtiene de `aria-label` o `aria-labelledby` en la propia zona, después de `aria-label` en el contenedor y, por último, de la traducción de «Desplazamiento» al idioma de la página. Puedes desplazarte con las flechas, RePág, AvPág, Inicio y Fin.
- Evita `scrollbar-hidden` cuando la barra sea el único indicio de que hay más contenido. Deja visible un borde del contenido recortado.
- Si está activada la reducción de movimiento, la barra aparece y desaparece sin animación.

## JavaScript

El script localiza las raíces `.sf-scrollbar` al cargar la página y cuando se añade marcado posteriormente. `SF.Scrollbar.init(target)` inicializa las raíces dentro de `target` y `SF.Scrollbar.destroy(root)` elimina los controladores. El script escribe en los atributos de la raíz `data-sf-scrollbar-overflow` (`true` cuando se puede desplazar el contenido) y `data-sf-scrollbar-more`. El componente no emite eventos.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-scrollbar` |
| Partes | `sf-scrollbar__viewport` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

La tabla muestra cómo se define el aspecto del componente. Los modificadores asignan valores a las variables y el componente los lee. Estas variables son internas y tanto sus nombres como su funcionamiento pueden cambiar. Para personalizar el aspecto del proyecto, usa los tokens compartidos. Para modificar en profundidad el aspecto de un componente Smart, usa su plantilla (consulta [Variables del componente](/es/guide/components/what-is/#variables-del-componente)). El valor predeterminado procede de la regla base del bloque (`.sf-scrollbar`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-scrollbar--fade-direction` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-scrollbar__viewport`: `to bottom` | `mask-image` |
| `--sf-scrollbar--fade-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-scrollbar__viewport`: `0px` | `mask-image` |
| `--sf-scrollbar--fade-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-scrollbar__viewport`: `0px` | `mask-image` |

## Véase también

- [Índice](/es/smart/navigation/contents/)
