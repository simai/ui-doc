---
title: "Configuración del sitio en el panel de administración"
description: "Configura un sitio con el formulario sf-form y una barra fija para guardar o cancelar. Muestra de dónde procede cada valor, confirma los cambios de riesgo y gestiona la publicación y la salida sin guardar."
---

# Configuración del sitio en el panel de administración

Cada sección de la configuración del sitio en Larena o Pro tiene su propia página y una entrada en la columna «Sitio» del menú. La página contiene un formulario `sf-form` y una barra inferior con «Guardar» y «Cancelar». El formulario indica de dónde procede cada valor. Mientras guarda, el botón muestra actividad. Al terminar se lee «Guardado a las 14:35». Si quedan cambios al salir, aparece «¿Salir sin guardar?».

## Ejemplo

Cambia la zona horaria. Debajo del campo aparecerán «Valor propio de tienda.example · Para todos los sitios: Madrid» y «Restaurar valor común». El idioma está bloqueado en un nivel superior y el campo explica el motivo. Activa el mantenimiento y pulsa «Guardar» para ver las consecuencias antes de confirmarlo. «Vista previa» en la barra superior muestra lo que verán los visitantes y «Publicar» aplica el cambio.

:::example {id="recipes/admin-settings/overview" label="Sección «General»" preview=sandbox log="saved reset-field leave published" log_open=false}
:::

## Cuándo usarlo

- El sitio hereda el valor de «Todos los sitios» hasta que se establece uno propio.
- Los cambios se guardan en conjunto. Algunos valores tienen consecuencias que conviene confirmar antes de aplicarlos.

Abre el [menú de preferencias](/es/smart/navigation/settings/) para cambiar la densidad o las columnas. Para los ajustes personales, consulta [Perfil](/es/recipes/edit/profile/).

## Origen del valor

Añade una indicación bajo el campo solo en estos dos casos:

- **Valor propio del sitio.** Muestra «Valor propio de tienda.example · Para todos los sitios: Madrid» y el botón discreto «Restaurar valor común». Este aplica el valor común y emite `sf-form-reset-field`. La página puede cancelar la acción.
- **Bloqueado en un nivel superior.** El campo pasa a solo lectura y explica el motivo: «Bloqueado para todos los sitios: solo el administrador de la instalación puede cambiarlo».

Deja sin marca los valores heredados para mantener despejada la página. Sobre el formulario, indica el nivel una sola vez: «Cambios para el sitio tienda.example». La opción `origin` establece el texto. El nivel de cada campo se define en `origin` de su descripción: `{value}` para un valor común y `{locked, reason}` para un bloqueo.

## Guardado

- Coloca «Guardar» en una única barra fija al pie del formulario (`footer="sticky"`).
- La página gestiona el guardado (`preventDefault()` en `sf-form-submit`) y activa `busy`. «Guardar» indica actividad, «Cancelar» espera y los campos pasan a solo lectura. El evento contiene `value` y `inherited`, las claves de los campos con valores heredados.
- Con `saved()`, muestra «Guardado a las 14:35» hasta la siguiente edición. Para errores de campo usa `setErrors({errors})`. Si no hay conexión, usa `busy = false` y una notificación con «Reintentar», conservando los cambios.
- Antes de guardar un valor de riesgo, como activar el mantenimiento o deshabilitar el código de acceso, abre una confirmación `sf-modal size="question"` con `sf-confirm status="danger"`. Explica las consecuencias y ofrece «Guardar» y «Cancelar».

## Publicación

Los cambios visibles para los visitantes se muestran primero solo a los administradores. Mientras estén pendientes de publicación, añade un elemento a la [barra de estado](/es/smart/feedback/alert-bar/) con una explicación, «Vista previa» y «Publicar». La vista previa abre una [confirmación de cambios](/es/smart/actions/confirm-change/) que compara el valor anterior y el nuevo.

## Salir sin guardar

Con `guard`, si quedan cambios y se pulsa un enlace del menú o de la ruta, el formulario pregunta «¿Salir sin guardar?». «Descartar cambios», en rojo, restaura los valores guardados y sale. «Seguir editando» es discreto, recibe el foco y mantiene el formulario abierto. Si se cierra la pestaña, interviene el navegador. Un enrutador propio puede solicitar la confirmación mediante `confirmLeave()`.

## Sin permiso de edición

Muestra «Solo lectura: …» en la barra y usa `readonly` en el formulario con el motivo en `readonly-reason`. Presenta los valores como texto y omite «Editar» y «Guardar».

:::example {id="recipes/admin-settings/read-only" label="Solo lectura" preview=sandbox}
:::

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Estructura del panel de administración | `sf-admin-shell` (paquete SIMAI Admin) | `width="read"`. Las secciones de configuración son entradas de la columna «Sitio» en `sf-admin-menu`. |
| Título y ruta | [Encabezado de página](/es/smart/composite/page-header/) | `heading` indica el nombre de la sección. Ruta: sitio → «Configuración del sitio». |
| Formulario | [Formulario](/es/smart/forms/form/) | `labels="start"`, `footer="sticky"` y `guard`. `origin` da el texto de la indicación. En el campo, usa `origin: {value}` o `{locked, reason}`. Para el correo electrónico, `propertyType: "email"`. |
| Valor de riesgo | [Diálogo modal](/es/smart/overlays/modal/) y [confirmación](/es/smart/actions/confirm/) | `size="question"`; `sf-confirm appearance="window" status="danger"` |
| Publicación | [Barra de estado](/es/smart/feedback/alert-bar/) y [confirmación de cambios](/es/smart/actions/confirm-change/) | Elemento `level: "info"`, `action` «Vista previa» y `acknowledge` «Publicar» |
| Sin conexión | [Notificación](/es/smart/feedback/toast/) | `status="error"` con la acción «Reintentar» |

## Accesibilidad

- Asigna `role="status"` a la indicación del origen para anunciarla cuando aparezca después de editar.
- Durante el guardado, aplica `aria-busy="true"` al formulario. «Guardar» anuncia su estado de carga.
- En «¿Salir sin guardar?», sitúa el foco en «Seguir editando» para que una pulsación accidental de Intro no descarte los cambios.
- En modo de solo lectura, explica el motivo con texto. No basta con atenuar los campos.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Configuración del sitio en el panel de administración».
Reglas:
1. Sección de configuración — página propia: sf-admin-shell width="read", secciones — entradas de la columna «Sitio» en sf-admin-menu.
2. Una sf-form por página: labels="start" footer="sticky" guard; texto del nivel — origin {own, above}.
3. En un campo que hereda su valor — origin {value: <común>}; bloqueado en el nivel superior — origin {locked: true, reason}.
4. sf-form-submit: preventDefault(), valor de riesgo — confirmación sf-modal size="question" + sf-confirm status="danger"; después form.busy = true; respuesta — form.saved() | form.setErrors({errors}) | form.busy = false y una notificación «Reintentar».
5. Cambios pendientes de publicación — elemento sf-alert-bar: action «Vista previa» (sf-confirm-change en un diálogo), acknowledge «Publicar».
6. Sin permiso — elemento de la barra y sf-form readonly readonly-reason="…". -->
<sf-form labels="start" footer="sticky" guard label="General">
  <script type="application/json" data-sf-settings>
    {"origin": {"own": "Valor propio de tienda.example", "above": "en todos los sitios"},
     "fields": [
       {"key": "name", "label": "Nombre del sitio", "propertyType": "string", "required": true},
       {"key": "from", "label": "Correo del remitente", "propertyType": "email", "required": true},
       {"key": "tz", "label": "Zona horaria", "propertyType": "choice", "template": "dropdown",
        "options": [{"value": "Europe/Madrid", "label": "Madrid"}, {"value": "Atlantic/Canary", "label": "Las Palmas de Gran Canaria"}],
        "origin": {"value": "Europe/Madrid"}},
       {"key": "lang", "label": "Idioma del sitio", "propertyType": "choice", "template": "dropdown",
        "options": [{"value": "es", "label": "Español"}, {"value": "en", "label": "Inglés"}],
        "origin": {"locked": true, "reason": "Bloqueado en el nivel «Todos los sitios»."}}],
     "value": {"name": "SIMAI", "from": "noreply@tienda.example", "tz": "Atlantic/Canary", "lang": "es"}}
  </script>
</sf-form>
```
