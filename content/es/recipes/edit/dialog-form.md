---
title: "Formulario en un diálogo"
description: "Recoge dos o tres datos en un diálogo, muestra los errores junto al campo y guarda sin salir de la página. Pide confirmación si se intenta cerrar con cambios pendientes."
---

# Formulario en un diálogo

Abre un formulario breve en un diálogo para rellenar dos o tres campos sin salir de la lista. Muestra los errores junto a los campos y espera la respuesta del servidor al guardar. Si se pulsa Esc con cambios pendientes, pide confirmación antes de cerrar.

## Ejemplo

Pulsa «Nueva página» y luego «Crear página» sin rellenar el formulario. Se enfoca el nombre y aparece su error. Introduce un espacio en la dirección para provocar un segundo error: aparecerá un resumen con enlaces a ambos campos. Escribe algo y pulsa Esc para probar la confirmación de salida. Activa «Simular error del servidor» para ver el fallo de guardado.

:::example {id="recipes/dialog-form/overview" label="Nueva página" preview=sandbox log="sf-modal-open sf-modal-close sf-modal-closed" log_console=true log_open=false}
:::

## Cuándo usarlo

| Situación | Solución |
| :--- | :--- |
| Crear o cambiar el nombre de un registro con entre uno y cinco campos, sin salir de la lista | Esta receta |
| Más de cinco campos, pestañas o secciones | Usa una página independiente como en [Formulario de configuración](/es/recipes/edit/settings-form/) o un [panel lateral](/es/smart/overlays/drawer/). |
| Pregunta de sí o no sin campos | Diálogo de pregunta o [confirmación](/es/smart/actions/confirm/) |
| Un único valor en una fila | Edición directamente en la fila de la [lista](/es/smart/content/list/) |

## Estados

Los ejemplos siguientes muestran los diálogos dentro del flujo para poder compararlos. En el producto, los estados pertenecen a un único diálogo superpuesto.

:::example {id="recipes/dialog-form/states" label="Estados del diálogo" preview=sandbox}
:::

Limita el diálogo a cinco campos. Usa una página para formularios más extensos.

## En el móvil

Abre el ejemplo con el ancho de un móvil. Los botones del pie se reparten la fila a partes iguales y la acción principal va primero. Un diálogo de un campo flota sobre la página. Uno de cuatro campos ocupa toda la pantalla.

:::example {id="recipes/dialog-form/phone" label="Diálogos en el móvil" preview=sandbox}
:::

## Densidad

En el panel, el diálogo compacto es un nivel más estrecho, los campos y botones son más bajos y las acciones del pie están más juntas. Define la densidad una sola vez para toda la aplicación.

:::example {id="recipes/dialog-form/density" label="Normal y compacta" preview=sandbox}
:::

## Redacción

- El título nombra la acción y el objeto, por ejemplo «Nueva página» o «Renombrar sección».
- El botón principal nombra la acción: «Crear página» o «Guardar». Evita «Aceptar».
- El error bajo el campo indica qué hacer: «Introduce el nombre de la página» o «Solo letras latinas, números y guiones».
- Indica cuántos campos deben corregirse, por ejemplo «Corrige 2 campos», y enlaza cada uno.
- Si falla el servidor, explica que el texto se conserva: «El servidor no ha respondido. Los datos siguen en el diálogo. Vuelve a pulsar Crear página».
- Al cerrar, pregunta «¿Cerrar sin guardar?» y ofrece «Descartar cambios» y «Seguir editando».
- Puedes omitir el recordatorio de cambios pendientes: el diálogo ya los protege al cerrarse.

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Diálogo | [Diálogo](/es/smart/overlays/modal/) | `heading` nombra la acción. Usa `initial-focus="first"` y `close-on-overlay="false"` para impedir que un clic en el fondo cierre un diálogo con campos. |
| Resumen de errores | [Aviso](/es/smart/feedback/alert/) | `status="error"` con enlaces a los campos. El contenedor con `tabindex="-1"` recibe el foco. Muestra el resumen a partir de dos errores. |
| Campos | [Campo de texto](/es/smart/forms/inputs/), [lista desplegable](/es/smart/navigation/dropdown/) y [casilla](/es/smart/forms/checkbox/) | Etiqueta sobre el campo. Usa una columna y `required` y `error-message` para los obligatorios. |
| Acciones | [Botón](/es/smart/actions/buttons/) | Acción principal al inicio con `native-type="submit"` y `form`. «Cancelar» al final con `appearance="ghost"` y `scheme="on-surface"`. Separa los botones con `gap-1/3`. |
| Guardado | [Botón](/es/smart/actions/buttons/) | `loading` en el botón principal y `readonly` en los campos. Desactiva «Cancelar» e impide cerrar durante el guardado. |
| ¿Cerrar sin guardar? | [Diálogo](/es/smart/overlays/modal/) | Segundo diálogo `size="question"`. Al recibir `sf-modal-close` con cambios pendientes, aplica `preventDefault()` y pregunta. «Descartar cambios» con `status="danger"` va primero. «Seguir editando» es discreto y recibe el foco. |

## Accesibilidad

Recorrido con el teclado:

1. Llega a «Nueva página» con Tab y pulsa Intro. El diálogo se abre con el foco en «Nombre» y lo mantiene dentro.
2. Orden de Tab: campos, «Crear página», «Cancelar» y botón de cierre.
3. Intro envía el formulario desde un campo de una línea. Con un error, enfoca el campo. Con dos o más, enfoca el resumen con enlaces.
4. Esc cierra el diálogo si no hay cambios. Si los hay, abre la confirmación con el foco en «Seguir editando». Al cerrarse, el foco vuelve al botón que lo abrió.

| Elemento | Qué anuncia el lector de pantalla | Origen |
| :--- | :--- | :--- |
| Diálogo | Diálogo «Nueva página» | `heading` |
| Botón de cierre | «Cerrar» | Diálogo, en el idioma de la página |
| Campo con error | «Nombre, obligatorio, valor no válido, introduce el nombre de la página» | `required`, `invalid`, `error-message` |
| Guardado | «Crear página, ocupado» | `loading` |
| Total | «Se ha creado la página Bombas de agua para el jardín» | Línea con `role="status"` en la página |

## Buenas prácticas

:::example {id="recipes/dialog-form/do-dont" label="Buenas prácticas" preview=sandbox}
:::

- **Mantén activo el botón principal.** Al pulsarlo con errores, muestra qué falta y enfoca el campo. Un botón desactivado no explica cómo continuar.
- **Un clic en el fondo conserva el diálogo abierto.** Así no se pierde accidentalmente el contenido del formulario.
- **Indica el error junto al campo.** A partir de dos errores, añade un resumen superior con enlaces.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Formulario en un diálogo», versión ui-1ed6b6c9a040.
Reglas:
1. Diálogo — sf-modal con heading-con una acción, initial-focus="first", close-on-overlay="false". Máximo de cinco campos, en una columna, etiqueta sobre el campo.
2. Formulario — <form slot="content" novalidate>; botón principal del pie — sf-button native-type="submit" form="<id del formulario>"; Enter en un campo de una línea también envía.
3. Pie del diálogo: primero la acción principal, «Cancelar» al final (appearance="ghost" scheme="on-surface"), separación gap-1/3. Acción independiente sobre el registro («Eliminar producto») — en el extremo opuesto.
4. Errores: invalid y error-message junto al campo; un error — foco en el campo; dos o más — sf-alert status="error" con enlaces encima de los campos, foco en el contenedor tabindex="-1". El botón principal permanece activo.
5. Guardado: loading en el botón principal, campos readonly, «Cancelar» disabled, sf-modal-close se cancela, mientras se espera al servidor. Acceso denegado — sf-alert status="error" en un diálogo, se conserva el texto introducido.
6. Cambios pendientes al cerrar: unsaved en el diálogo; con sf-modal-close con cambios pendientes — preventDefault() y un segundo diálogo size="question": «Descartar cambios» status="danger" primero, «Seguir editando» acción discreta con el foco (data-sf-safe, initial-focus="safe").
7. El texto «Hay cambios sin guardar» se omite en el diálogo. -->
<sf-modal id="new-page" heading="Nueva página" initial-focus="first" close-on-overlay="false">
  <form slot="content" id="new-page-form" class="flex flex-col gap-1" novalidate>
    <sf-input name="title" label="Nombre" required error-message="Introduce el nombre de la página"></sf-input>
    <sf-input name="slug" label="Dirección" hint="Resultado: tienda.example/catalog/dirección"></sf-input>
    <sf-dropdown name="parent" label="Sección" options='[{"text":"Catálogo","value":"catalog","selected":true}]'></sf-dropdown>
    <sf-checkbox name="menu" value="1" label="Mostrar en el menú del sitio"></sf-checkbox>
  </form>
  <div slot="footer" class="flex flex-wrap items-cross-center gap-1/3 w-full">
    <sf-button text="Crear página" native-type="submit" form="new-page-form"></sf-button>
    <sf-button text="Cancelar" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
</sf-modal>
<sf-modal id="new-page-question" heading="Cerrar sin guardar?" size="question" initial-focus="safe">
  <p slot="content" class="m-0">Se perderán el nombre y la dirección de la página nueva.</p>
  <div slot="footer" class="flex flex-wrap items-cross-center gap-1/3 w-full">
    <sf-button text="Descartar cambios" status="danger"></sf-button>
    <sf-button text="Seguir editando" appearance="ghost" scheme="on-surface" data-sf-safe></sf-button>
  </div>
</sf-modal>
```

## Dónde se utiliza

| Producto | Pantalla |
| :--- | :--- |
| Panel de administración de Larena | Nueva página, nueva sección del catálogo y cambio de nombre |
| SIMAI Pro | Nueva carpeta y propiedades de un registro |
| Portal simai.io | Nuevo sitio e invitación a un proyecto |

## Detalles de implementación

Combina los campos para formar el formulario. La página gestiona la confirmación de salida y la disposición móvil, como en los ejemplos anteriores.

## Véase también

- [Diálogo](/es/smart/overlays/modal/): configuración completa
- [Formulario de configuración](/es/recipes/edit/settings-form/) para más de cinco campos
- [Eliminar un elemento](/es/recipes/remove/delete/): confirmación de una acción de riesgo
