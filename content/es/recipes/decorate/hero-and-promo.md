---
title: "Portada y banner promocional"
description: "Presenta el sitio en la cabecera de portada y dirige al visitante a la acción principal. Añade un único banner promocional en la página y cuida la legibilidad del texto sobre las imágenes."
---

# Portada y banner promocional

La cabecera de portada presenta el sitio y dirige a la acción principal con un título destacado, una idea, dos botones y un motivo de fondo discreto. Dentro de la página, un único banner presenta una oferta. Reserva esta composición para el sitio público. Los paneles de administración y los formularios requieren un diseño más sobrio.

## Ejemplo

La portada de simai.io y su banner promocional. Activa «Estilo sobrio» para quitar el motivo de fondo y el degradado del texto. El título y los botones siguen visibles. La cruz cierra el banner.

:::example {id="recipes/hero-and-promo/overview" label="Portada de simai.io" preview=sandbox log_console=true log_open=false}
:::

## Cuándo usarlo

| Situación | Solución |
| :--- | :--- |
| Página de inicio o página de destino de un producto | Cabecera de portada con un título de nivel `.title-9` |
| Inicio de sesión, registro o página interior del sitio | Cabecera más baja con un título de nivel `.title-7` |
| Una oferta dentro de una página o un panel de administración | Banner promocional con fondo tintado, icono, texto, botón y botón de cierre |
| Texto que acompaña a una fotografía | Coloca el pie bajo la imagen. Si el texto va sobre la foto, usa un degradado oscuro suave en la parte inferior o un fondo detrás del texto. |
| Panel de administración, tablas o formularios | Evita la promoción. Usa un [aviso](/es/smart/feedback/alert/) con `status="info"`. |

## Variantes

### Inicio de sesión y páginas interiores

En las páginas interiores y de inicio de sesión, reduce la altura de la cabecera y usa un título dos niveles más pequeño, `.title-7`.

:::example {id="recipes/hero-and-promo/variants" label="Acceso a Larena" preview=sandbox}
:::

### Texto sobre una imagen

Por defecto, el pie va debajo de la imagen. Si el texto debe ir sobre la foto, oscurece suavemente la parte inferior. En una imagen con mucho detalle y un pie largo, coloca un fondo detrás del texto.

:::example {id="recipes/hero-and-promo/variants-2" label="Pie de foto y texto sobre la imagen" preview=sandbox}
:::

## Estados

:::example {id="recipes/hero-and-promo/states" label="Estados" preview=sandbox}
:::

## En el móvil

Abre el primer ejemplo con el ancho de un móvil. El título `.title-9` adopta automáticamente el tamaño previsto para móviles. Los botones se apilan y ocupan todo el ancho. En el banner, el botón pasa debajo del texto y la cruz permanece en la esquina.

## Densidad

La cabecera de los sitios públicos usa la densidad normal. El banner también puede aparecer en el panel compacto de Larena, donde el botón y la cruz bajan un nivel de tamaño y el texto se reduce.

:::example {id="recipes/hero-and-promo/density" label="Normal y compacta" preview=sandbox}
:::

## Redacción

- Sobre el título, escribe el nombre del producto o de la sección, por ejemplo «SIMAI Framework 5» o «Larena».
- En el título, expresa una sola ventaja, como «Sitios y paneles de administración sobre una misma base». Aplica el degradado solo a entre una y tres palabras.
- Bajo el título, añade una frase que amplíe la idea. Evita las enumeraciones.
- Nombra los botones por la acción o el destino, por ejemplo «Empezar» y «Documentación».
- El banner presenta una oferta y un botón, por ejemplo «Conecta tu dominio» y «Conectar». El botón de cierre se llama «Ocultar oferta».

## Componentes utilizados

| Elemento | Implementación | Configuración |
| :--- | :--- | :--- |
| Motivo de puntos tenues | Estilo de la página | Espaciado `--sf-space-1` y color principal con opacidad 24 (32 en el tema oscuro). Los puntos se desvanecen hacia el centro y detrás del texto. |
| Antetítulo | Texto | Pequeño, en el color principal y con peso medio |
| Título | `h1` con una [utilidad de tamaño de texto](/es/utilities/) | `.title-9` en la portada y las páginas de destino, `.title-7` en el acceso y las páginas interiores. El tamaño se reduce automáticamente en el móvil. Aplica `text-wrap: balance`. |
| Degradado en el texto | Estilo de la página | Del color principal al violeta, tono 50 (80 en el tema oscuro), solo con `data-sf-style="expressive"` |
| Estilo de la cabecera | `data-sf-style` en la sección | `expressive` muestra el motivo y el degradado. `strict` los oculta, como en el panel de administración. |
| Botones | [Botón](/es/smart/actions/buttons/) | Botón principal relleno y secundario con `appearance="outline"`. Separación de 8. |
| Banner promocional | Superficie `primary-container`, [botón](/es/smart/actions/buttons/) y [botón de cierre](/es/smart/actions/close/) | Una idea y un botón. La cruz oculta el banner. |
| Texto sobre la foto | [Utilidad de oscurecimiento](/es/utilities/background/gradient/) | `gradient-scrim` oscurece suavemente la parte inferior. `gradient-scrim gradient-scrim-plate` añade un fondo. El texto pasa a blanco automáticamente. |

## Accesibilidad

Recorrido con el teclado:

1. La cabecera contiene el `h1` de la página. Se llega a él con la tecla de navegación por encabezados. El motivo decorativo lleva `aria-hidden`.
2. Con Tab se recorren «Empezar», «Documentación», «Conectar» y el botón de cierre del banner.
3. Al cerrar el banner, el foco vuelve al título.

| Elemento | Qué anuncia el lector de pantalla | Origen |
| :--- | :--- | :--- |
| Título | «Sitios y paneles de administración sobre una misma base, encabezado de nivel 1» | `h1`. El degradado conserva el texto. |
| Banner | Región «Oferta» | `aria-label` en el elemento `aside` |
| Botón de cierre | «Ocultar oferta» | `aria-label` |
| Fotografía | «Bosque de abetos junto a las colinas» | `role="img"` y `aria-label` |

## Buenas prácticas

:::example {id="recipes/hero-and-promo/do-dont" label="Buenas prácticas" preview=sandbox}
:::

- **Un banner promocional por página.** Tres banners seguidos parecen anuncios y es fácil pasarlos todos por alto.
- **Coloca el pie debajo de la imagen.** Superpón texto solo cuando sea imprescindible y oscurece siempre el fondo.
- **Usa un diseño sobrio en el panel de administración.** Reserva los motivos y degradados para los sitios públicos.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Portada y banner promocional», versión ui-1ed6b6c9a040.
Reglas:
1. Usa un h1 con class="title-9" en la portada y las páginas de destino, y class="title-7" en el acceso, el registro y las páginas interiores. Aplica text-wrap: balance.
2. Sitúa el nombre del producto sobre el título y una frase debajo. Usa un sf-button relleno y otro con appearance="outline", separados por gap-1/3. En el móvil deben apilarse y ocupar todo el ancho.
3. Asigna data-sf-style="expressive" o "strict" a la sección. Solo expressive muestra el motivo de puntos y el degradado en una a tres palabras. Usa --sf-space-1, la escala de opacidad y los tonos de la paleta. Marca el motivo con aria-hidden. Evita estos efectos en el panel de administración.
4. Usa un solo banner por página: aside con aria-label="Oferta", fondo primary-container y texto on-primary-container. Incluye un icono, el texto, un sf-button size="1/2" y un sf-button-close con aria-label="Ocultar oferta". Al cerrar el banner, devuelve el foco al título.
5. Coloca el pie debajo de la foto. Si lo superpones, usa class="gradient-scrim" para oscurecer suavemente la parte inferior o "gradient-scrim gradient-scrim-plate" para añadir un fondo. El texto debe ser blanco.
6. Usa ilustraciones planas en los ejemplos. Mientras cargan, reserva un espacio de 16:9 con el fondo surface-container. -->
<section class="hero">
  <div class="hero-in">
    <p class="hero-eyebrow">SIMAI Framework 5</p>
    <h1 class="title-9">Sitios y paneles de administración <span class="hero-accent">sobre una misma base</span></h1>
    <p class="hero-lead">Componentes, temas y recetas para sitios de Larena, portales y documentación.</p>
    <div class="flex flex-wrap content-main-center gap-1/3">
      <sf-button text="Empezar" icon-end="arrow_forward" href="/start/"></sf-button>
      <sf-button text="Documentación" appearance="outline" href="/docs/"></sf-button>
    </div>
  </div>
</section>
<aside class="promo bg-primary-container color-on-primary-container" aria-label="Oferta">
  <span class="sf-icon" aria-hidden="true">rocket_launch</span>
  <div><p class="m-0 weight-medium">Conecta tu dominio</p><p class="m-0 text-1/2">Incluido en el plan «Empresa».</p></div>
  <sf-button size="1/2" text="Conectar" href="/domain/"></sf-button>
  <sf-button-close size="1/2" aria-label="Ocultar oferta"></sf-button-close>
</aside>
```

## Dónde se utiliza

| Producto | Pantalla |
| :--- | :--- |
| simai.io | Portada y páginas de producto |
| Sitios creados con Larena | Portada, páginas de destino y acceso |
| Panel de administración de Larena | Banner «Conecta tu dominio» |

## Detalles de implementación

Define el motivo de puntos tenues en los estilos de la página con los valores del sistema, como en el ejemplo.

## Véase también

- [Botón](/es/smart/actions/buttons/) para las acciones principal y secundaria
- [Aviso](/es/smart/feedback/alert/) para los mensajes del panel de administración
- [Tarjeta](/es/components/content/card/) para las demás ofertas de la sección
