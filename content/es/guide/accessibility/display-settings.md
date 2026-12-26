---
title: "Preferencias de visualización"
description: "El panel sf-display-settings permite ampliar el texto hasta el 200 %, elegir entre cinco esquemas de color y ajustar el espaciado, las imágenes y el movimiento."
---

# Preferencias de visualización

Con este panel puedes ampliar el texto, cambiar los colores, aumentar el espaciado, mostrar las imágenes en escala de grises u ocultarlas y detener el movimiento. Los ajustes se aplican a todas las páginas del sitio. Se guardan en tu navegador, sin enviar datos al servidor ni crear cookies.

## Ejemplo

Prueba los botones del panel para cambiar el texto, los colores y el espaciado de todo el ejemplo. Puedes consultar el código en la pestaña JavaScript.

:::example {id="guide/accessibility/display-settings" label="Preferencias de visualización" preview=sandbox log="sf-display-settings-change" log_open=false}
:::

## Cómo añadir el panel

Usa el elemento `sf-display-settings`. Con `layout="disclosure"` (predeterminado), aparece un botón que despliega el panel debajo. Puedes colocarlo en la cabecera o en el pie de página. Con `layout="panel"`, los controles quedan visibles, por ejemplo en una página dedicada a las preferencias.

```html
<sf-display-settings></sf-display-settings>
<sf-display-settings label="Opciones para personas con baja visión"></sf-display-settings>
<sf-display-settings layout="panel" show-font show-links></sf-display-settings>
```

Por defecto, el botón lleva el nombre de las preferencias de visualización. Si los visitantes conocen esta función por un nombre anterior, como ocurre en algunos sitios rusos, puedes conservar ese nombre con `label`. Añade `show-font` para ofrecer una elección de fuente y `show-links` para ofrecer el subrayado de enlaces. Ambos controles son opcionales.

## Opciones del panel

| Grupo | Opciones | Efecto |
|:---|:---|:---|
| Texto | 100, 125, 150, 175 o 200 % | Multiplica el tamaño de letra elegido en el navegador. La ampliación al 200 % se relaciona con el criterio 1.4.4 de las WCAG y con la orden rusa n.º 953. Comprueba también que la página se lea sin desplazamiento horizontal. |
| Color | Colores del sitio, negro sobre blanco, blanco sobre negro, amarillo sobre negro, azul sobre azul claro o marrón sobre crema | En los cinco esquemas de SIMAI Framework, el contraste mínimo es de 13:1 para el texto y 7:1 para los enlaces. Los enlaces aparecen subrayados. |
| Espaciado | Normal o amplio | El espaciado amplio usa los valores del criterio 1.4.12 de las WCAG, en proporción al tamaño de letra: 1,5 para la altura de línea, 2 para el espacio entre párrafos, 0,12 entre letras y 0,16 entre palabras. |
| Imágenes | En color, en escala de grises u ocultas | Cuando se oculta una imagen, en su lugar aparece su texto alternativo (`alt`). |
| Movimiento | Seguir las preferencias del sistema o detener el movimiento | Detiene animaciones, desplazamientos automáticos y efectos, incluso si la persona no ha activado esa opción en su dispositivo. |
| Restablecer la vista original | — | Recupera la presentación del sitio y borra las preferencias guardadas. |

## Preferencias del dispositivo

El panel respeta los ajustes que ya están activos:

- Los tamaños de texto se calculan a partir del tamaño de letra del navegador.
- Si Windows tiene activo un tema de contraste (`forced-colors`), el grupo de color se desactiva e indica que el sistema controla los colores.
- Si el dispositivo ya reduce el movimiento, la opción que sigue las preferencias del sistema lo indica.

## Uso sin el panel

El núcleo aplica las preferencias en todas las páginas, incluidas las que carecen de panel. También puedes elegir el esquema del sitio mediante un atributo en `<html>` o desde JavaScript con [`SF.displaySettings`](/es/guide/functions/person/display-settings/).

## Alcance del panel

El panel no lee el texto en voz alta ni ofrece una «fuente para la dislexia», una guía de lectura o perfiles por diagnóstico. Algunas de estas funciones se resuelven mejor en el sistema y otras carecen de un beneficio demostrado. La conformidad del sitio se evalúa en su conjunto. Consulta [Normas y declaración de conformidad](/es/guide/accessibility/standards/).

## Accesibilidad

- El control que abre el panel es un botón con `aria-expanded`. Al pulsar `Escape`, el panel se cierra y devuelve el foco al botón.
- El panel es un grupo cuyo nombre procede de `label`. Cada ajuste se presenta como un grupo de botones con `aria-pressed`, de los que solo uno está seleccionado.
- Los botones para reducir y ampliar el texto anuncian el nuevo tamaño sin interrumpir la lectura del lector de pantalla.
