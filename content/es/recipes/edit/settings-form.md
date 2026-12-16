---
title: "Formulario de configuración"
description: "Agrupa la configuración de un registro o una aplicación en tarjetas con campos etiquetados y casillas. Guarda los cambios con un solo botón y notifica el resultado."
---

# Formulario de configuración

Divide la configuración del sitio, proyecto o perfil en secciones, cada una dentro de una tarjeta con título. Debajo de la última, coloca «Guardar» y «Cancelar». Muestra los errores junto al campo y confirma el éxito en una esquina.

## Ejemplo

Borra el nombre y pulsa «Guardar». Se enfoca el campo y aparece una explicación. Escribe un nombre para guardar y ver la confirmación. «Cancelar» recupera los valores iniciales.

:::example {id="recipes/settings-form/overview" label="Configuración del sitio" preview=sandbox log="change" log_console=true log_open=false}
:::

## Cuándo usarlo

- Hay más de cinco o seis ajustes que pueden agruparse por finalidad.
- Una sola acción aplica todos los cambios.

Para una o dos preferencias de aplicación inmediata, usa interruptores sin botón «Guardar». Para densidad, columnas y orden, utiliza el [menú de preferencias](/es/smart/navigation/settings/). Para dos o tres campos, usa un diálogo. Si el sitio hereda valores de «Todos los sitios», consulta [Configuración del sitio en el panel de administración](/es/recipes/edit/admin-settings/).

## Estados

Valida al pulsar «Guardar» y explica cada corrección junto al campo. El botón indica actividad y bloquea envíos repetidos. Confirma el guardado con un aviso breve. Si falla, conserva los cambios y ofrece «Reintentar».

:::example {id="recipes/settings-form/states" label="Estados" preview=sandbox}
:::

## En el móvil

En el móvil, apila las secciones y usa campos a todo el ancho con etiquetas encima. Pon «Guardar» y «Cancelar» en una fila debajo del formulario. Prueba el ejemplo a pantalla completa con el ancho de un móvil.

:::example {id="recipes/settings-form/phone" label="Móvil" preview=sandbox}
:::

## Densidad

En el panel de administración, `data-sf-density="compact"` en la raíz reduce un nivel los campos, las casillas y los botones.

:::example {id="recipes/settings-form/density" label="Densidad" preview=sandbox}
:::

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Título y ruta | [Encabezado de página](/es/smart/composite/page-header/) | `heading` con una ruta que pasa por el registro correspondiente |
| Sección | [Tarjeta](/es/components/content/card/) | `section.sf-card` con el título `h2`. Usa `gap-3` entre tarjetas y el espaciado propio dentro de cada una. Limita la columna del formulario a `max-w-h0`. |
| Campos de texto | [Campo de texto](/es/smart/forms/inputs/) y [campo multilínea](/es/smart/forms/textarea/) | `label` sobre el campo. `hint` añade ayuda. Usa `required` y `error-message` para los campos obligatorios. |
| Selección única | [Botones de opción](/es/smart/forms/radio/) | Dentro de `fieldset` con `legend`. Aplica `description` a cada opción. |
| Activar y desactivar | [Casilla](/es/smart/forms/checkbox/) | `label` y `description`. En un formulario con «Guardar», utiliza casillas. Reserva los interruptores para cambios inmediatos. |
| Partes de una misma respuesta | [Campo de texto](/es/smart/forms/inputs/) | Ciudad y código postal en una fila `flex flex-wrap gap-1`. Ajusta el ancho del contenedor al dato: `w-e6` para el código postal y `flex-auto w-f6` para la ciudad. |
| Acciones | [Botón](/es/smart/actions/buttons/) | «Guardar» con `native-type="submit"` y la apariencia predeterminada. «Cancelar» con `native-type="reset"`, `appearance="ghost"` y `scheme="on-surface"`. |
| Resultado | [Notificación](/es/smart/feedback/toast/) | `status="success"` y `duration="5000"` en un contenedor con `role="status"` situado en una esquina |

## Accesibilidad

- Da a cada campo una etiqueta visible. Asocia la ayuda y el error al campo para que el lector de pantalla los anuncie junto con él.
- Si «Guardar» encuentra errores, enfoca el primer campo que deba corregirse.
- El grupo «Quién puede ver el sitio» usa `fieldset` con `legend`.
- Anuncia el resultado: «Configuración guardada».
- Recorrido con el teclado: campos en el orden de las secciones, «Guardar» y «Cancelar».

## Buenas prácticas

:::example {id="recipes/settings-form/do-dont" label="Buenas prácticas"}
:::

- **Usa una apariencia discreta para «Cancelar».** Reserva el rojo para acciones que eliminan datos o que no pueden deshacerse.
- **Sitúa la explicación junto al campo.** Un aviso genérico sobre el formulario obliga a buscar el error. Indica debajo del campo qué debe cambiar.
- **Pon la etiqueta encima del campo.** Debe seguir visible al escribir. Reserva el marcador de posición para un ejemplo del formato.
- **Una sola acción de guardado por formulario.** Si cada tarjeta tiene su botón, resulta difícil saber qué cambios se han guardado.
- **Mantén los campos con borde.** Reserva los campos rellenos para búsquedas y filtros sobre tablas. En fondos grises, coloca primero una tarjeta para la sección. Consulta [Formularios: fondo y agrupación](/es/guide/colour/forms/).

Dentro de un panel lateral, separa los grupos con títulos y líneas sin añadir tarjetas. Véase [Filtros en un panel lateral](/es/recipes/find/filter-drawer/). En el móvil, apila ciudad y código postal y coloca los botones al final.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Formulario de configuración», versión ui-1ed6b6c9a040.
Reglas:
1. Raíz del panel de administración — data-sf-density="compact"; título — sf-header-page con la ruta que pasa por el registro.
2. Formulario — columna max-w-h0; cada sección — section.sf-card con h2 class="m-0 text-1 weight-medium".
3. Cada campo con label encima del campo; placeholder — solo un ejemplo del formato; ayuda — hint. Campos con borde (apariencia predeterminada), appearance="filled" evita. Partes de una misma respuesta (ciudad y código postal) — en una fila flex flex-wrap gap-1; el contenedor ajusta el ancho a la respuesta: código postal en div class="w-e6", ciudad en div class="flex-auto w-f6".
4. Campo obligatorio — required y error-message; en caso de error, la página añade invalid y enfoca el campo. Omite el aviso genérico sobre el formulario.
5. Selección única — sf-radio en fieldset con legend; activar y desactivar — sf-checkbox con label y description (en un formulario con «Guardar» evita sf-switch: se aplica de inmediato).
6. Un único conjunto de acciones por formulario, debajo de la última sección: sf-button native-type="submit" text="Guardar" (apariencia predeterminada) y sf-button native-type="reset" appearance="ghost" scheme="on-surface" text="Cancelar". Evita status="danger".
7. Guardado — sf-toast status="success" icon="check_circle" duration="5000" en un contenedor role="status" en una esquina. -->
<div data-sf-density="compact">
  <sf-header-page heading="Configuración del sitio">
    <sf-breadcrumbs slot="path" aria-label="Ruta de la página" items='[{"label":"Sitios","href":"/sites/"},{"label":"Tienda «Viento del Norte»","href":"/sites/s1/"},{"label":"Configuración"}]'></sf-breadcrumbs>
  </sf-header-page>
  <form id="settings-form" class="flex flex-col gap-3 max-w-h0" novalidate>
    <section class="sf-card" aria-labelledby="settings-main">
      <h2 id="settings-main" class="m-0 text-1 weight-medium">General</h2>
      <sf-input id="settings-name" name="name" label="Nombre del sitio" required error-message="Introduce un nombre"></sf-input>
      <sf-input name="domain" label="Dirección" input-type="url" placeholder="https://example.com" hint="Los visitantes abren el sitio desde esta dirección"></sf-input>
    </section>
    <section class="sf-card" aria-labelledby="settings-access">
      <h2 id="settings-access" class="m-0 text-1 weight-medium">Acceso</h2>
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-2">
        <legend class="p-0 m-bottom-1 text-1/2 color-on-surface-variant">Quién puede ver el sitio</legend>
        <sf-radio name="access" value="all" label="Todos los visitantes" checked></sf-radio>
        <sf-radio name="access" value="link" label="Solo con el enlace" description="El sitio no aparece en los buscadores"></sf-radio>
      </fieldset>
      <sf-checkbox name="index" label="Mostrar en buscadores" checked></sf-checkbox>
    </section>
    <section class="sf-card" aria-labelledby="settings-address">
      <h2 id="settings-address" class="m-0 text-1 weight-medium">Dirección postal</h2>
      <sf-input name="street" label="Calle, número"></sf-input>
      <div class="flex flex-wrap gap-1">
        <div class="flex-auto w-f6"><sf-input name="city" label="Ciudad"></sf-input></div>
        <div class="w-e6"><sf-input name="postcode" label="Código postal" inputmode="numeric"></sf-input></div>
      </div>
    </section>
    <div class="flex flex-wrap gap-2">
      <sf-button native-type="submit" text="Guardar"></sf-button>
      <sf-button native-type="reset" appearance="ghost" scheme="on-surface" text="Cancelar"></sf-button>
    </div>
  </form>
  <div id="settings-toasts" class="fixed block-end-b6 inline-end-b6 z-9 flex flex-col gap-2" role="status"></div>
</div>
<script type="module">
  const form = document.querySelector('#settings-form');
  const name = document.querySelector('#settings-name');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!String(name.value ?? '').trim()) { name.setAttribute('invalid', ''); name.focus(); return; }
    await fetch(form.action || location.href, {method: 'POST', body: new FormData(form)});
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('title', 'Configuración guardada');
    toast.setAttribute('duration', '5000');
    document.querySelector('#settings-toasts').append(toast);
  });
</script>
```

## Véase también

- [Ficha de registro](/es/recipes/edit/record-card/), desde donde se abre la configuración
- [Eliminar un elemento](/es/recipes/remove/delete/): ajustes de riesgo como eliminar un sitio o restablecer los datos
