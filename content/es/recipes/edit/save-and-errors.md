---
title: "Guardado y errores de formulario"
description: "Indica cuándo se está guardando, confirma el resultado, enlaza el resumen de errores con el primer campo incorrecto, cuenta los errores por pestaña y gestiona los cambios simultáneos."
---

# Guardado y errores de formulario

La edición de un registro puede durar varios minutos y abarcar varias pestañas. Al guardar, indica si se han aplicado los cambios, dónde está el primer error y si otra persona ha modificado el registro. El botón muestra actividad durante la solicitud. Confirma el éxito con «Guardado» en una esquina. Si hay errores, resume encima del formulario, explica cada uno junto al campo y cuenta los errores por pestaña. Para un cambio simultáneo, ofrece dos opciones.

## Ejemplo

Elige una respuesta del servidor y pulsa «Guardar». Con tres errores, el foco pasa al resumen. «Ir al primer error» abre su pestaña y enfoca el campo.

:::example {id="recipes/save-and-errors/overview" label="Noticia" preview=sandbox log="sf-alert-action sf-tabs-change sf-notification" log_console=true log_open=false}
:::

## Cuándo usarlo

| Situación | Solución |
| :--- | :--- |
| El registro se guarda expresamente con «Guardar» | Esta receta |
| Hay muchos campos repartidos en pestañas | Usa esta receta con un recuento de errores por pestaña. |
| Dos personas pueden editar el registro a la vez | Usa esta receta para gestionar cambios simultáneos. |

Elige otra solución en estos casos:

- Si la preferencia se aplica de inmediato, como un interruptor o la vista de tabla, puedes omitir «Guardado».
- En un formulario de un campo, como búsqueda o suscripción, muestra el error junto al campo y omite el resumen.
- Si hay muchos pasos y deben seguirse en orden, usa un asistente con [Pasos](/es/smart/navigation/steps/).

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| A partir de dos errores, muestra «Sin guardar: N errores» sobre el formulario y enlaza el primero. | [Notificación](/es/smart/feedback/alert/) | `status="error"` y `action-text="Ir al primer error"`. Enfoca el resumen. |
| Recuento de errores en la pestaña | [Pestañas](/es/smart/navigation/tabs/) | `items[].errors`. Para cambiar de pestaña, `goToError()`. |
| Error junto al campo: borde rojo y explicación debajo | [Campo de texto](/es/smart/forms/inputs/) | `invalid`, `error-message` |
| Mantén «Guardar» activo. Durante la solicitud indica que está ocupado. | [Botón](/es/smart/actions/buttons/) | `loading` |
| «Cancelar» discreto, con una separación de 8 | [Botón](/es/smart/actions/buttons/) | `appearance="ghost"` `scheme="on-surface"` |
| «Hay cambios sin guardar» debajo de los botones | Línea de la página | `text-1/2 color-on-surface-variant` |
| La confirmación desaparece automáticamente. «Sin guardar» se conserva hasta cerrar. | [`SF.notify`](/es/guide/functions/actions/notify/) | `status`, `title` y `action`. Para un error, `duration: 0`. |
| Cambios simultáneos: aviso sobre el formulario con dos acciones | [Notificación](/es/smart/feedback/alert/) | `status="warning"`. «Ver su versión» usa `action-text` y «Guardar la mía», `secondary-action-text`. |

## Estados

:::example {id="recipes/save-and-errors/states" label="Estados" preview=sandbox}
:::

Abre el nuevo registro con los campos vacíos. Valida después del primer intento de guardar, sin mostrar errores mientras se escribe por primera vez.

## En el móvil

En el móvil, usa una columna. Las pestañas se reparten el ancho a partes iguales y los botones comparten una fila debajo del formulario. Abre el ejemplo a pantalla completa para probarlo.

:::example {id="recipes/save-and-errors/phone" label="Móvil" preview=sandbox}
:::

## Densidad

En el panel, `data-sf-density="compact"` en la raíz reduce un nivel los campos, las pestañas y los botones al mismo tiempo.

:::example {id="recipes/save-and-errors/density" label="Densidad" preview=sandbox}
:::

## Redacción

| Situación | Solución | Evita |
| :--- | :--- | :--- |
| Confirmación | «Guardado» | «¡Los datos se han guardado correctamente!» |
| Resumen | «Sin guardar: 3 errores» · «Ir al primer error» | «El formulario es incorrecto» |
| Campo | «Solo letras latinas, números y guiones». | «Formato incorrecto» |
| Cambios simultáneos | «Ana Costa modificó el registro a las 14:32» · «Ver su versión» · «Guardar la mía» | «Conflicto de versiones (409)» |
| Sin conexión | «Sin guardar: no hay conexión. Los cambios siguen en el formulario». · «Reintentar» | «Network error» |

## Accesibilidad

- Después de un intento fallido, enfoca el resumen si hay dos errores o más, o el campo si solo hay uno.
- Marca el campo como no válido y asócialo con el texto de error para que ambos se anuncien juntos.
- El lector de pantalla anuncia la pestaña con el recuento: «Búsqueda, 2 errores».
- El botón ocupado anuncia que la solicitud está en curso. Una segunda pulsación no vuelve a enviar nada.
- Tab recorre los campos, «Guardar» y «Cancelar». Las flechas ← y → recorren las pestañas.

## Buenas prácticas

- **Mantén activo «Guardar».** Al pulsarlo, explica qué debe corregirse y ofrece un enlace al primer error.
- **Muestra los errores junto a los campos.** Reserva el aviso emergente para el caso en que la solicitud no llegue al servidor.
- **Protege los cambios simultáneos.** Permite ver la otra versión o guardar la propia de forma explícita.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Guardado y errores de formulario», versión ui-1ed6b6c9a040.
Reglas:
1. «Guardar» — sf-button, nunca disabled; durante la solicitud loading.
2. Confirmación — SF.notify({status: 'success', title: 'Guardado'}); desaparece automáticamente.
3. Errores del servidor: junto a los campos invalid + error-message; en las pestañas tabs.items[].errors; a partir de dos errores — sf-alert status="error" sobre el formulario «Sin guardar: N errores», action-text="Ir al primer error" → tabs.goToError(); enfoca el resumen. Un error — enfoca el campo.
4. Sin conexión o sin permisos — SF.notify({status: 'error', duration: 0, action: {label: 'Reintentar'}}); los cambios siguen en el formulario, línea «Hay cambios sin guardar» Debajo de los botones.
5. Cambios simultáneos — sf-alert status="warning" sobre el formulario: «Modificó el registro <quién> en <hora>», action-text="Ver su versión", secondary-action-text="Guardar la mía".
6. «Cancelar» — appearance="ghost" scheme="on-surface", con una separación de 8 después de «Guardar». -->
<div id="summary"></div>
<sf-tabs id="tabs" aria-label="Secciones del registro" items='[{"id":"main","label":"General"},{"id":"seo","label":"Búsqueda"}]'>
  <div slot="panel-0"><sf-input id="slug" name="slug" label="Dirección de la página" required></sf-input></div>
  <div slot="panel-1"><sf-input id="seo-desc" name="seo-desc" label="Descripción para buscadores" required></sf-input></div>
</sf-tabs>
<div class="flex flex-wrap gap-1/3 m-top-2">
  <sf-button id="save" text="Guardar"></sf-button>
  <sf-button appearance="ghost" scheme="on-surface" text="Cancelar"></sf-button>
</div>
<script type="module">
  const save = document.querySelector('#save');
  const tabs = document.querySelector('#tabs');
  save.addEventListener('click', async () => {
    save.setAttribute('loading', '');
    try {
      const answer = await fetch('/api/news/1', {method: 'PUT', body: new FormData()});
      if (answer.ok) return SF.notify({status: 'success', title: 'Guardado'});
      const {errors} = await answer.json(); // [{field, tab, message}]
      errors.forEach(({field, message}) => {
        const input = document.querySelector('#' + field);
        input.setAttribute('invalid', '');
        input.setAttribute('error-message', message);
      });
      tabs.items = tabs.items.map((tab) => ({...tab, errors: errors.filter((e) => e.tab === tab.id).length || undefined}));
      if (errors.length > 1) {
        const alert = document.createElement('sf-alert');
        alert.setAttribute('status', 'error');
        alert.setAttribute('heading', `Sin guardar: ${errors.length} errores`);
        alert.setAttribute('action-text', 'Ir al primer error');
        alert.addEventListener('sf-alert-action', () => tabs.goToError());
        document.querySelector('#summary').replaceChildren(alert);
        const focusBox = () => {
          const box = alert.querySelector('.sf-alert'); // el componente anfitrión espera antes de mostrar el borde
          if (!box) return requestAnimationFrame(focusBox);
          box.tabIndex = -1;
          box.focus();
        };
        focusBox();
      }
    } catch {
      SF.notify({status: 'error', title: 'Sin guardar: sin conexión', text: 'Los cambios siguen en el formulario.', duration: 0});
    } finally {
      save.removeAttribute('loading');
    }
  });
</script>
```

## Dónde se utiliza

- Formulario de registro de Larena para noticias, productos y páginas.
- Ficha de registro de SIMAI Pro.
- Correo: borrador y envío de mensajes.

## Detalles de implementación

Combina campos, pestañas y avisos como en el ejemplo. La página gestiona el resumen, el foco y el texto «Hay cambios sin guardar».

## Véase también

- [Elegir el tipo de mensaje](/es/recipes/notify/which-message/)
- [Ficha de registro](/es/recipes/edit/record-card/)
- [Pestañas](/es/smart/navigation/tabs/), [campo de texto](/es/smart/forms/inputs/) y [aviso](/es/smart/feedback/alert/)
