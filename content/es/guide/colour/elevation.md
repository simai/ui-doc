---
title: "Superficie y sombra"
description: "Cuatro niveles de elevación y sus sombras distinguen los elementos de la página, los elevados, los emergentes y las ventanas que bloquean el fondo."
---

# Superficie y sombra

La sombra indica la posición de un elemento respecto a la página. Puede descansar sobre ella, elevarse, aparecer por encima del contenido o bloquear la página hasta que se cierre. El framework define cuatro niveles, cada uno con una superficie y una sombra. Los componentes comparten estas cuatro sombras para que el mismo nivel tenga una apariencia coherente en todos los productos y en ambos temas. Consulta qué fondo y contenido corresponden a cada nivel en [Fondos](/es/guide/colour/surfaces/).

## Cuatro niveles

| Posición | Sombra | Superficie | Destino |
|:---|:---|:---|:---|
| En la página | `--sf-shadow-flat` sin sombra. Una línea `--sf-outline-variant` delimita el borde | `--sf-surface-page`, `--sf-surface-area`, `--sf-surface-card` | Página, región o tarjeta en reposo |
| Elevada | `--sf-shadow-raised` | `--sf-surface-raised` | Tarjeta enlazada bajo el puntero, cabecera mientras se desplaza el contenido por debajo, tirador del deslizador o fondo del segmento seleccionado |
| Flotante | `--sf-shadow-overlay` | `--sf-surface-popup` | Lista desplegable, menú, menú contextual, popover, ayuda, calendario o notificación |
| Ventana | `--sf-shadow-modal` | `--sf-surface-popup` | Diálogo o panel lateral, siempre sobre una capa de oscurecimiento |

El desplazamiento y el desenfoque de las sombras proceden de la escala de tamaños:

| Sombra | Corta (principal) | Amplia (ambiental) |
|:---|:---|:---|
| `--sf-shadow-raised` | `0 1px 2px` | `0 2px 8px` |
| `--sf-shadow-overlay` | `0 2px 4px` | `0 8px 16px` |
| `--sf-shadow-modal` | `0 4px 8px` | `0 16px 32px` |

Cuanto mayor es la elevación, más desplazada y suave es la sombra. La vista distingue estos cuatro niveles (plano, elevado, emergente y ventana) con más facilidad que una gradación más fina.

## Dos colores de sombra

Cada sombra consta de dos capas. Cada capa tiene su propio nivel de negro en la [escala de transparencia](/es/guide/colour/transparency/).

| Color | Tema claro | Tema oscuro | Función |
|:---|:---|:---|:---|
| `--sf-shadow-key-color` | Negro 16 | Negro 28 | Borde oscuro y corto justo debajo del elemento |
| `--sf-shadow-ambient-color` | Negro 8 | No | Sombra amplia y suave alrededor del elemento |

El tema oscuro omite la sombra ambiental porque el negro difuso apenas se aprecia sobre una página casi negra. La superficie indica la elevación: cada nivel es más claro que el anterior, desde la tarjeta hasta la superficie elevada y la emergente. Para todo elemento que esté por encima de la página, utiliza **tanto la sombra como la superficie del nivel**.

Las sombras son neutras. Un resplandor de color puede confundirse con un foco o un estado. El [anillo](/es/utilities/outline/ring/) indica el foco y el color del elemento comunica el estado.

## Oscurecimiento

Mientras un diálogo o un panel modal está abierto, no se puede interactuar con la página de fondo. El token `--sf-scrim-color` lo indica con el nivel negro 64 de la escala de transparencia en ambos temas. Esta capa separa la ventana de la página. La ventana utiliza la sombra compartida `--sf-shadow-modal`.

## Nivel de cada componente

| Posición | Componentes |
|:---|:---|
| En la página | Tarjeta en reposo, cabecera al inicio de la página, barra inferior del menú de administración (separada por una línea) |
| Elevada | Tarjeta con enlace o con acción bajo el puntero, cabecera al desplazar la página, fondo del segmento seleccionado, barra de paginación, botón de inserción en una lista ordenable, flechas y puntos de un carrusel, tiradores de un control de rango e icono de énfasis |
| Flotante | Ayuda, popover, lista desplegable, submenú, menú contextual, selector de prefijo telefónico, calendario, notificación, índice, icono de ayuda, selector de perfil, búsqueda, campo con búsqueda, navegación por una fuente de contenido, editores sobre la página y valor del control de rango |
| Ventana | Diálogo (`sf-modal`), panel lateral (`sf-drawer`), panel de la cabecera en móvil y panel del editor de composición |

## Cómo aplicar los niveles

Aplica la sombra con una clase: [`shadow-flat`, `shadow-raised`, `shadow-overlay` o `shadow-modal`](/es/utilities/shadows/element-shadow/). Las utilidades de [sombra proyectada](/es/utilities/shadows/drop-shadow/) usan los mismos nombres de nivel. Aplica el fondo y el color de texto secundario con [`bg-surface-card`, `bg-surface-popup` o `bg-surface-popup-nested`](/es/utilities/background/background-color/). Combina las clases, por ejemplo `bg-surface-popup shadow-overlay`. Las clases antiguas [`elevation-N`](/es/utilities/shadows/elevation/) funcionan hasta el 2027-01-01.

Cuando escribas estilos, utiliza la sombra y la superficie del mismo nivel:

```css
.project-popup {
  background: var(--sf-surface-popup);
  box-shadow: var(--sf-shadow-overlay);
  --sf-on-surface-variant: var(--sf-on-surface-popup-variant);
}

.project-tile:hover {
  background: var(--sf-surface-raised);
  box-shadow: var(--sf-shadow-raised);
}
```

Reglas:

- Selecciona una de las cuatro sombras del componente. Evita añadir `rgb()`, `color-mix` o desplazamientos propios.
- Una tarjeta en el flujo de la página tiene un borde `--sf-outline-variant`. La sombra aparece al pasar el puntero sobre una tarjeta con enlace.
- Un diálogo o panel modal siempre se abre sobre la capa de oscurecimiento.

## Configuración en el tema

Las clases del tema pueden cambiar los dos colores de la sombra para todos los componentes. Este ejemplo suaviza las sombras del tema claro:

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-shadow-key-color: light-dark(var(--sf-black--alfa-12), var(--sf-black--alfa-28));
  }
}
```

También puedes redefinir la sombra completa de un nivel. El cambio afecta a todos los componentes de ese nivel:

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-shadow-overlay: 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-key-color);
  }
}
```

## Véase también

- [Fondos](/es/guide/colour/surfaces/) describe las cinco superficies, sus capas, la selección y los estados.
- [Superficies y contenido](/es/guide/colour/colour-roles/#superficies-y-contenido) describe sus roles.
- [Contraste de los roles neutros](/es/guide/colour/contrast/#contraste-de-los-roles-neutros) indica el contraste del texto secundario en superficies elevadas.
- [Elevación sobre la página](/es/guide/size-and-type/borders-and-radii/#elevación-sobre-la-página) asigna niveles a los elementos.
- [Sombra del elemento](/es/utilities/shadows/element-shadow/) y [Color de fondo](/es/utilities/background/background-color/) documentan las utilidades. Consulta las clases antiguas en [Elevación](/es/utilities/shadows/elevation/).
- [Tema propio del proyecto](/es/guide/colour/themes/#tema-propio-del-proyecto) explica cómo cambiar las sombras del tema.
