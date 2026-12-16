---
title: "Elegir el tipo de mensaje"
description: "Decide cuándo usar una barra de avisos, un aviso en la página, una notificación emergente, el centro de notificaciones o una pregunta de confirmación."
---

# Elegir el tipo de mensaje

Todo mensaje debe explicar qué ha pasado y qué se puede hacer. Elige dónde mostrarlo según su alcance: todo el producto, la página actual, la última acción, el historial o una decisión pendiente. Un error de guardado en la barra global resulta alarmante. Un aviso de disco lleno que desaparece en una esquina puede pasar inadvertido.

## Ejemplo

Elige un evento para ver dónde se muestra su mensaje. «Registro guardado» y «Sin conexión» abren una notificación emergente en la esquina.

:::example {id="recipes/which-message/overview" label="Qué ha ocurrido" preview=sandbox log="sf-alert-bar-navigate sf-alert-action sf-confirm-answer sf-list-open sf-notification" log_console=true log_open=false}
:::

## Cuándo usarlo

| Qué ha ocurrido | Ubicación | Componente | Cuándo desaparece |
| :--- | :--- | :--- | :--- |
| Estado de todo el producto que requiere actuar, como una incidencia de espacio, licencia o disponibilidad | Barra sobre la cabecera | [Barra de avisos del sistema](/es/smart/feedback/alert-bar/) | Cuando se resuelve la causa. Los errores solo pueden contraerse. |
| Estado de una página o sección: solo lectura, registros ocultos por los filtros o acceso parcial | Inicio de la página o sección | [Notificación](/es/smart/feedback/alert/) | Al resolverse la causa |
| Respuesta a una acción: guardado, envío o fallo de conexión | En una esquina, en una pila | [`SF.notify`](/es/guide/functions/actions/notify/) → [notificación emergente](/es/smart/feedback/toast/) | La confirmación desaparece sola. El error permanece hasta cerrarlo. |
| Errores de los campos al guardar el formulario | Resumen sobre el formulario y mensaje junto al campo | [Aviso](/es/smart/feedback/alert/) y [campo](/es/smart/forms/inputs/) | Al corregir los errores |
| Historial de eventos y acciones de los usuarios | Menú del panel de administración | Centro de notificaciones de Larena | Se conserva |
| Decisión pendiente: eliminar, sobrescribir o salir sin guardar | Junto al botón o en un diálogo | [Confirmación](/es/smart/actions/confirm/) | Tras responder |

Casos que conviene distinguir:

- Evita usar la barra global para «Guardado». Una confirmación local en la cabecera de todo el producto puede alarmar al usuario.
- Muestra los errores junto al campo y en un resumen sobre el formulario. Reserva la notificación emergente para errores de guardado por falta de conexión o de permisos.
- Elimina los elementos personales recuperables sin pedir confirmación y ofrece «Deshacer». Véase [Eliminar un elemento](/es/recipes/remove/delete/).
- Para una nota en el texto de un artículo, usa un aviso `info` con borde y sin botones.

## Componentes utilizados

Los componentes de esta familia comparten las mismas piezas:

| Elemento | Convención de la familia | Configuración |
| :--- | :--- | :--- |
| Estado indicado con palabras y color | Mismos términos en todos los componentes | `status`: `neutral`, `info`, `success`, `warning`, `error` |
| Acción principal gris tonal y acción secundaria discreta | Un mismo par de botones | `action-text`, `secondary-action-text` |
| Botones en la fila del texto, o debajo si falta ancho | Misma regla | `actions-layout="auto"` o `"under"` |
| Reserva el enlace en el texto para «Más información». | Misma posición | En `supporting-text` |
| Una altura común para los botones | Menor altura en la barra | Automático |

## Estados

En esta receta, los propios mensajes ilustran los estados de cada ubicación.

:::example {id="recipes/which-message/states" label="Estados" preview=sandbox}
:::

## En el móvil

Los botones pasan debajo del texto y se alinean con su inicio. Abre el ejemplo a pantalla completa y elige el ancho de un móvil.

:::example {id="recipes/which-message/phone" label="Móvil" preview=sandbox}
:::

## Densidad

En el panel de administración, `data-sf-density="compact"` en la raíz reduce un nivel el texto, los márgenes internos y los botones, en consonancia con la densidad de la pantalla.

:::example {id="recipes/which-message/density" label="Densidad" preview=sandbox}
:::

## Redacción

- **Título:** indica qué ha ocurrido, por ejemplo «Registro guardado» o «Disco ocupado al 98 %».
- **Explicación:** aclara qué significa el problema y qué hacer, por ejemplo «Los sitios dejarán de guardar archivos».
- **Botón:** usa un verbo concreto, como «Reintentar», «Deshacer» o «Liberar espacio». Evita «Aceptar».
- Evita exclamaciones y códigos de error en el título. Incluye el código en la explicación si lo necesita el equipo de soporte.

## Accesibilidad

- La región compartida de notificaciones anuncia los errores de inmediato y los demás mensajes sin interrumpir. El temporizador se detiene mientras el puntero o el foco permanecen sobre el aviso.
- La barra forma una región llamada «Avisos importantes». No se anuncia al cargar la página, pero sí cuando aparece un aviso nuevo.
- El aviso de la página conserva el foco actual. Sus botones se recorren normalmente con Tab.
- Tras un intento fallido de guardar, lleva el foco al resumen situado sobre el formulario. «Ir al primer error» lo mueve al primer campo incorrecto.
- En la confirmación, sitúa el foco en la respuesta segura. Esc cancela e Intro no elimina nada.

## Buenas prácticas

- **Muestra cada resultado una sola vez.** Evita duplicar «Guardado» en una notificación emergente y en un aviso de la página.
- **Muestra los errores junto a los campos.** Una notificación que solo diga «El formulario contiene errores» desaparecerá antes de que se encuentre el campo.
- **Reserva la barra para el estado del producto completo.**

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Elegir el tipo de mensaje», versión ui-1ed6b6c9a040.
Reglas:
1. Estado general del producto que requiere una acción — sf-alert-bar sobre la cabecera; permanece visible, mientras persista la causa.
2. Estado de esta página o sección — sf-alert al principio de la página; desaparece al resolverse la causa.
3. Respuesta a una acción — SF.notify({status, title, text, action}); la confirmación desaparece sola, error — duration: 0.
4. Errores de los campos — sf-alert status="error" en un resumen sobre el formulario («Sin guardar: N errores», «Ir al primer error») y invalid + error-message junto a los campos. SF.notify — solo cuando la solicitud de guardado no ha llegado al servidor (sin conexión, sin permisos).
5. Historial — centro de notificaciones del producto, en lugar de una pila de avisos emergentes.
6. Decisión — sf-confirm; acción de riesgo status="danger" destructive, foco en «Cancelar». Elemento personal recuperable — sin pedir confirmación, con «Deshacer».
7. Título — qué ha ocurrido, botón — verbo. Evita «!» y códigos en el título. -->
<sf-alert status="warning" heading="Sección «Catálogo» en modo de solo lectura"
  supporting-text="Los productos se están trasladando a otro almacén, podrás volver a editar hacia las 15:00."></sf-alert>
<sf-confirm status="danger" destructive appearance="card" question="Eliminar sección «Ofertas»?"
  consequence="También se eliminarán 24 registros. No se puede deshacer." accept-text="Eliminar sección" decline-text="Cancelar"></sf-confirm>
<script type="module">
  async function save(record) {
    try {
      const answer = await fetch('/api/news/1', {method: 'PUT', body: JSON.stringify(record)});
      if (answer.ok) SF.notify({status: 'success', title: 'Registro guardado'});
      else showSummary(await answer.json()); // resumen sobre el formulario y errores junto a sus campos
    } catch {
      SF.notify({status: 'error', title: 'Sin guardar: sin conexión', text: 'Los cambios siguen en el formulario.', duration: 0,
        action: {label: 'Reintentar', onSelect: () => save(record)}});
    }
  }
</script>
```

## Dónde se utiliza

Panel de administración de Larena, panel de servidor de SIMAI Pro, correo, portal y sitios de clientes.

## Véase también

- [Barra de avisos del sistema](/es/recipes/notify/system-bar/)
- [Guardado y errores de formulario](/es/recipes/edit/save-and-errors/)
- [Eliminar un elemento](/es/recipes/remove/delete/)
- [Notificaciones de `SF.notify`](/es/guide/functions/actions/notify/)
