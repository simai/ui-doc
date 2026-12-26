---
title: "Ficha de registro"
description: "Presenta un registro con un enlace de regreso a la lista, un título con acciones, los detalles en pares de etiqueta y valor y el historial de cambios."
---

# Ficha de registro

Abre la ficha desde una fila para ver todos los detalles de un sitio, un pedido o un usuario. Sitúa arriba la ruta de regreso y las acciones del registro. Debajo, presenta los datos en pares de etiqueta y valor, una acción «Editar» y el historial de cambios.

## Ejemplo

Deja las acciones secundarias en el menú «⋯» de la cabecera. La de riesgo va al final, tras un separador. En pantallas estrechas, el historial pasa debajo de los datos.

:::example {id="recipes/record-card/overview" label="Sitio" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

## Cuándo usarlo

- El usuario quiere consultar un registro y quizá corregirlo.
- Los detalles son breves, como dirección, tipo, plazo, responsable e importe.

Si los campos se editan por separado con frecuencia, usa [Propiedades del registro](/es/sets/view/properties/) con edición en línea. Usa las [tarjetas de resumen](/es/recipes/notify/dashboard/) para destacar entre dos y cuatro cifras sin una columna de etiquetas.

## Estados

Durante la carga, reserva la altura de cada sección con un esqueleto. Para un valor vacío escribe «Sin especificar». Señala los problemas en la fila con un estado y una explicación breve. Si el registro no existe o falta permiso, ofrece un estado vacío con un siguiente paso.

:::example {id="recipes/record-card/states" label="Estados" preview=sandbox}
:::

## En el móvil

En el móvil, apila las secciones con el historial después de los detalles. Mantén «⋯» en la cabecera y «Editar» como icono junto a la sección. Abre el ejemplo a pantalla completa para probar el ancho móvil.

:::example {id="recipes/record-card/phone" label="Móvil" preview=sandbox}
:::

## Densidad

En el panel de administración, `data-sf-density="compact"` en la raíz reduce un nivel las filas de detalles y los botones.

:::example {id="recipes/record-card/density" label="Densidad" preview=sandbox}
:::

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Ruta y nombre | [Encabezado de página](/es/smart/composite/page-header/) | `heading` contiene el nombre del registro. La [ruta de navegación](/es/smart/navigation/breadcrumbs/) va en el slot `path` con el último elemento sin enlace. |
| Enlace al sitio | [Botón](/es/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"`, `href` |
| Otras acciones | [Botón con icono](/es/smart/actions/icon-buttons/) y [menú contextual](/es/smart/navigation/context-menu/) | `icon="more_horiz"`, `aria-label` y `aria-haspopup="menu"`. Pon la acción de riesgo al final con `danger: true`. |
| Sección | [Tarjeta](/es/components/content/card/) | `section.sf-card` con el título `h2` y el botón «Editar» con `appearance="ghost"` y `scheme="on-surface"` |
| Detalles | [Lista de detalles](/es/smart/content/list-description/) | `empty-text="Sin especificar"`. Usa `status` para el estado de la fila y `mono` y `copy` para la ruta. |
| Historial | [Cronología](/es/smart/content/list-timeline/) | `size="1/2"`, con los eventos más recientes primero |

## Accesibilidad

- Usa `section` con un encabezado `h2` por sección para permitir la navegación por títulos.
- Usa una lista de pares de etiqueta y valor. El lector de pantalla anuncia cada par completo y lee el estado como texto.
- Llama al botón «⋯» «Más acciones del sitio» e indica que abre un menú. Pon al final la acción de riesgo.
- El botón para copiar la ruta anuncia «Copiado».
- Recorrido con el teclado: ruta, «Abrir sitio», «⋯», «Editar» y filas de detalles con acciones.

## Buenas prácticas

:::example {id="recipes/record-card/do-dont" label="Buenas prácticas"}
:::

- **Expresa los valores vacíos con palabras.** «Sin especificar» evita que un guion se interprete como un fallo de carga.
- **Presenta los valores como texto.** Ofrece «Editar» junto a la sección. Una serie de campos de solo lectura parece un formulario bloqueado.
- **Usa una lista de detalles.** Los bordes de una tabla separarían las etiquetas de los valores que se leen juntos.
- **Un botón de enlace y las demás acciones en «⋯».** La cabecera contiene el enlace y el menú. Coloca «Eliminar» en ese menú para que no compita con «Editar».

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Ficha de registro», versión ui-1ed6b6c9a040.
Reglas:
1. Raíz del panel de administración — data-sf-density="compact".
2. sf-header-page: heading — nombre del registro; sf-breadcrumbs en slot="path", último elemento sin href.
3. En slot="actions": enlace — sf-button appearance="outline" scheme="on-surface" href; las demás acciones — sf-button-icon icon="more_horiz" con aria-label y aria-haspopup="menu", abre sf-menu-context popup; acción de riesgo — danger: true, al final, después de separator.
4. Sección — section.sf-card: h2 class="m-0 text-1 weight-medium" y sf-button appearance="ghost" scheme="on-surface" icon-start="edit" text="Editar".
5. Detalles — sf-list-description empty-text="Sin especificar"; estado — status en la fila; ruta y clave — mono y copy. Evita campos readonly y tablas con bordes.
6. Historial — sf-list-timeline size="1/2" junto a los detalles (md:grid-col-3, detalles md:col-span-2), debajo en pantallas estrechas. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="Tienda «Viento del Norte»">
      <sf-breadcrumbs slot="path" aria-label="Ruta de la página" items='[{"label":"Sitios","href":"/sites/"},{"label":"Tienda «Viento del Norte»"}]'></sf-breadcrumbs>
      <sf-button slot="actions" appearance="outline" scheme="on-surface" icon-start="open_in_new" text="Abrir sitio" href="https://viento-del-norte.example/"></sf-button>
      <sf-button-icon slot="actions" id="record-more" icon="more_horiz" appearance="outline" scheme="on-surface" aria-label="Más acciones del sitio" aria-haspopup="menu"></sf-button-icon>
    </sf-header-page>
    <sf-menu-context id="record-menu" popup aria-label="Acciones del sitio"></sf-menu-context>
    <div class="grid grid-col-1 md:grid-col-3 gap-3 items-cross-start">
      <section class="sf-card md:col-span-2" aria-labelledby="record-facts">
        <div class="flex items-cross-center gap-2">
          <h2 id="record-facts" class="flex-1 m-0 text-1 weight-medium">Detalles</h2>
          <sf-button appearance="ghost" scheme="on-surface" icon-start="edit" text="Editar"></sf-button>
        </div>
        <sf-list-description empty-text="Sin especificar">
          <script type="application/json" data-sf-settings>{"items": [
            {"label": "Dirección", "value": "viento-del-norte.example", "href": "https://viento-del-norte.example/"},
            {"label": "Certificado", "value": "Válido hasta 14 de diciembre", "status": "success"},
            {"label": "Raíz del sitio", "value": "/var/www/nord-wind/public", "mono": true, "copy": true},
            {"label": "Responsable", "value": ""}
          ]}</script>
        </sf-list-description>
      </section>
      <section class="sf-card" aria-labelledby="record-history">
        <h2 id="record-history" class="m-0 text-1 weight-medium">Historial</h2>
        <sf-list-timeline size="1/2" label="Historial del sitio">
          <script type="application/json" data-sf-settings>{"items": [
            {"id": "h1", "time": "2026-11-10T04:00:00+03:00", "status": "success", "title": "Copia de seguridad creada"}
          ]}</script>
        </sf-list-timeline>
      </section>
    </div>
  </div>
</div>
<script type="module">
  const anchor = document.querySelector('#record-more');
  const menu = document.querySelector('#record-menu');
  await customElements.whenDefined('sf-menu-context');
  menu.entries = [
    {id: 'stop', text: 'Detener', icon: 'pause_circle'},
    {type: 'separator'},
    {id: 'delete', text: 'Eliminar sitio', icon: 'delete', danger: true},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
</script>
```

Cada sección tiene su propia lista de detalles y su propia columna de etiquetas.

## Véase también

- [Lista de registros](/es/recipes/find/resource-list/) desde la que se abre la ficha
- [Formulario de configuración](/es/recipes/edit/settings-form/) que abre «Editar»
- [Eliminar un elemento](/es/recipes/remove/delete/) desde la opción «Eliminar» del menú «⋯»
