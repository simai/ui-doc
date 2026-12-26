---
title: "Ajustes de visualización"
description: "SF.displaySettings aplica en cada página las preferencias de tamaño del texto, colores, espaciado, imágenes y movimiento."
---

# Ajustes de visualización

El usuario puede ampliar el texto, elegir otros colores, aumentar el espaciado, ocultar las imágenes o reducir el movimiento. `SF.displaySettings` guarda estas preferencias en el navegador y las aplica en todas las páginas del sitio, incluso en las que carecen de un panel de ajustes. Los datos permanecen en el navegador.

## Uso

```js
SF.displaySettings.write({textScale: 150, scheme: 'black-on-white'});
const now = SF.displaySettings.current();                // Ajustes visibles
const stop = SF.displaySettings.subscribe((settings) => redraw(settings));
SF.displaySettings.reset();                              // Recuperar la vista original
```

| Miembro | Función |
|:---|:---|
| `read()` | Devuelve la elección guardada en el navegador. Si no hay ninguna, devuelve los ajustes visibles en la página. |
| `current()` | Lee los ajustes activos de los atributos de `<html>`. |
| `write(settings)` | Guarda las preferencias en el navegador y las aplica inmediatamente. Descarta los campos y valores desconocidos. |
| `reset()` | Borra la elección y restaura la presentación original del sitio. |
| `subscribe(listener)` | Llama a `listener(settings)` cuando cambian las preferencias, incluso si se modifican en otra pestaña del sitio. Devuelve una función para cancelar la suscripción. |
| `reducedMotion()` | Devuelve `true` si el dispositivo o el usuario del sitio solicita reducir el movimiento. |
| `forcedColors()` | Devuelve `true` si el sistema impone los colores, por ejemplo, con un tema de contraste de Windows. |
| `installSkipLink(doc?)` | Añade el enlace «Saltar al contenido» si todavía no existe. |
| `storageKey` | Clave utilizada en el almacenamiento del navegador: `sf-display-settings`. |
| `schemes`, `textScales`, `defaults` | Esquemas de color, escalas de texto admitidas y valores predeterminados. |

## Campos

| Campo | Valores | Atributo de `<html>` |
|:---|:---|:---|
| `scheme` | `''` (colores del sitio), `black-on-white`, `white-on-black`, `yellow-on-black`, `blue-on-sky`, `brown-on-cream` | `data-sf-scheme` |
| `textScale` | `100`, `125`, `150`, `175`, `200`: porcentaje del tamaño de texto del navegador | `data-sf-text-scale` |
| `textSpacing` | `normal`, `wide` | `data-sf-text-spacing` |
| `images` | `colour`, `grey`, `hide` | `data-sf-images` |
| `motion` | `system`, `reduce` | `data-sf-motion` |
| `font` | `site`, `sans`, `serif` | `data-sf-font` |
| `links` | `site`, `underline` | `data-sf-links` |

Los valores predeterminados no añaden atributos. Los estilos del núcleo leen estos atributos, así que, si el servidor ya los ha incluido en `<html>`, se aplican desde el primer renderizado. Tienen prioridad las preferencias guardadas por el usuario en el navegador.

## Disponibilidad

Forma parte del núcleo y está disponible en cuanto se ejecuta `core.js`.

## Ejemplo

Los botones guardan los ajustes mediante `write()`. El botón para recuperar la vista original llama a `reset()`. La línea bajo el texto muestra `current()` y el registro recoge los avisos de `subscribe`. En el marco de este ejemplo no hay almacenamiento del navegador, por lo que las preferencias se pierden al recargar.

:::example {id="guide/functions/display-settings" label="Ajustes de visualización desde un script" preview=sandbox log_console=true}
:::

## Casos especiales

- Si la página tiene una región de contenido principal y aún no ofrece un enlace para saltar a ella, el núcleo lo añade al principio de `<body>`. Puedes desactivarlo con `<html data-sf-skip-link="off">`.
- Si el almacenamiento del navegador no está disponible, los ajustes solo se conservan mientras se permanece en la página.
- Hasta el 1 de enero de 2027, los antiguos nombres de esquemas para usuarios con baja visión (`white`, `black`, `yellow`, `blue`, `green`) se interpretan como el nuevo esquema más cercano y quedan registrados en `SF.deprecations`.
- Estos ajustes por sí solos no acreditan que el sitio cumpla una norma de accesibilidad.

## Véase también

- [Accesibilidad](/es/guide/accessibility/): funciones de SIMAI Framework, normas y panel de ajustes.
- [Preferencias de vista](/es/guide/functions/person/preferences/): cómo recordar la presentación de una tabla o una lista.
