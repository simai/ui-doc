---
title: "Eliminar un elemento"
description: "Elige la confirmación según a quién afecte la eliminación y si puede deshacerse. Permite deshacer al instante, pide confirmación en la fila o exige escribir el nombre en un diálogo."
---

# Eliminar un elemento

Antes de pedir confirmación, determina si otras personas perderán el elemento y si se puede recuperar. Elimina de inmediato los elementos personales recuperables y ofrece «Deshacer» en una notificación. Para elementos compartidos, pregunta en la propia fila. Si la pérdida es irreversible y afecta a muchas personas, abre un diálogo que explique las consecuencias, advierta que no se puede deshacer y pida escribir el nombre.

## Ejemplo

### Elemento personal: eliminación inmediata

Elimina el filtro desde «⋯». Desaparece de inmediato y aparece una notificación con «Deshacer» en una esquina.

:::example {id="recipes/delete/own" label="Filtro personal" preview=sandbox log="sf-list-apply sf-toast-action" log_console=true log_open=false}
:::

### Elemento compartido: confirmación en la fila

Pulsa la papelera para convertir la fila en una pregunta. «Cancelar» restaura la fila y devuelve el foco a la papelera.

:::example {id="recipes/delete/shared" label="Archivo del proyecto" preview=sandbox log="sf-confirm-answer" log_console=true log_open=false}
:::

### Operación irreversible: diálogo de confirmación

Pulsa «Eliminar sitio» y después el botón rojo sin escribir el nombre. El foco pasa al campo y aparece debajo una indicación.

:::example {id="recipes/delete/final" label="Eliminación de un sitio" preview=sandbox log="sf-modal-open sf-modal-closed" log_console=true log_open=false}
:::

## Cuándo usarlo

| Qué se elimina | Cómo confirmarlo |
| :--- | :--- |
| Elemento personal recuperable, como un filtro propio, un borrador o una vista personal de la tabla | Elimina de inmediato y ofrece «Deshacer» en una notificación. |
| Elemento compartido, como un archivo del proyecto, un comentario o un participante | Pregunta en la fila donde se pulsó «Eliminar». |
| Operación irreversible o con muchos afectados, por ejemplo eliminar un sitio, una base de datos o todos los datos | Abre un diálogo con las consecuencias, la advertencia «Esta acción no se puede deshacer» y un campo para escribir el nombre. |

Aplica las mismas dos preguntas a otras acciones de riesgo, como detener un sitio o restablecer la configuración.

## Estados

Elimina de inmediato los elementos personales recuperables y muestra una notificación con «Deshacer». Mientras se procesa la eliminación, el botón indica que está ocupado. Si falla, explica el motivo y ofrece reintentar. Si la lista queda vacía, indica dónde se encuentra lo eliminado.

:::example {id="recipes/delete/states" label="Estados" preview=sandbox}
:::

## En el móvil

En el móvil, el diálogo de confirmación ocupa toda la pantalla. Los botones se apilan a todo el ancho, con la acción de riesgo primero. Abre el ejemplo a pantalla completa y elige el ancho de un móvil.

:::example {id="recipes/delete/phone" label="Móvil" preview=sandbox}
:::

## Densidad

En el panel de administración, aplica la densidad compacta a la confirmación. `data-sf-density="compact"` reduce un nivel el texto, el campo y los botones.

:::example {id="recipes/delete/density" label="Densidad" preview=sandbox}
:::

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| «Eliminar» en el menú de la fila | [Lista](/es/smart/content/list/) | Acción `{id: 'delete', destructive: true}` en `actions` |
| «Deshacer» | [Notificación](/es/smart/feedback/toast/) | `title` identifica el elemento eliminado. Configura `action-text="Deshacer"` y `duration="8000"`. |
| Papelera en la fila | [Botón con icono](/es/smart/actions/icon-buttons/) | `icon="delete"`, `appearance="ghost"` y `scheme="on-surface-variant"`, con el nombre en `aria-label` |
| Confirmación en la fila | [Confirmación](/es/smart/actions/confirm/) | `question` nombra el elemento que se eliminará y a quién afecta. Configura `status="danger"` y `accept-text="Eliminar"`. |
| Botón que abre el diálogo | [Botón](/es/smart/actions/buttons/) | `status="danger"` `appearance="outline"`, `data-sf-modal-open` |
| Diálogo | [Diálogo](/es/smart/overlays/modal/) | `heading` pregunta por el elemento concreto. Formulario en `slot="content"` con `show-footer="false"`. |
| Consecuencias | promocional | `bg-surface-container radius-surface p-1`. Pon la advertencia principal en una línea aparte con `weight-5`. |
| Campo para escribir el nombre | [Campo de texto](/es/smart/forms/inputs/) | Etiqueta «Para confirmar, escribe…». `error-message` explica qué falta si se pulsa el botón antes de tiempo. |
| Respuestas del diálogo | [Botón](/es/smart/actions/buttons/) | Primero un botón rojo relleno con `status="danger"`. Después, «Cancelar» con `appearance="ghost"` y `scheme="on-surface"`. |

## Accesibilidad

- El diálogo de confirmación usa `role="alertdialog"` y un título en forma de pregunta. Al abrirlo, sitúa el foco en «Cancelar» para evitar que se active «Eliminar» por accidente.
- `Escape` cierra el diálogo y devuelve el foco al botón que lo abrió.
- Asocia el campo de nombre con las instrucciones que explican qué hay que escribir.
- En la notificación, «Deshacer» es un botón con un nombre accesible que describe la acción. La notificación permanece visible mientras tiene el foco.

## Buenas prácticas

:::example {id="recipes/delete/do-dont" label="Buenas prácticas"}
:::

- **Nombra lo que se eliminará.** «¿Eliminar “Presupuesto de diciembre.xlsx”?» permite reconocer el archivo antes de actuar. Una pregunta genérica como «¿Seguro?» con un botón «Confirmar» invita a aceptar sin leer.
- **Distingue el peligro del error aunque ambos se muestren en rojo.** En botones y opciones de menú, usa `status="danger"` para las acciones de riesgo. En campos, mensajes y notificaciones, usa `error` para los errores.
- **Omite la confirmación en las eliminaciones personales reversibles.** Preguntar cuando basta con ofrecer «Deshacer» acostumbra al usuario a pulsar «Eliminar» sin leer, incluso cuando la advertencia sí importa.
- **Muestra siempre relleno el botón rojo del diálogo.** Mantenlo activo aunque falte el nombre. Si se pulsa antes de tiempo, lleva el foco al campo y explica qué escribir.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Eliminar un elemento», versión ui-1ed6b6c9a040.
Reglas:
1. Elige el nivel de confirmación según dos criterios: si la eliminación afecta a otras personas y si se puede recuperar.
2. Elemento personal recuperable — sin pedir confirmación: elimínalo de inmediato y muestra sf-toast con title «… eliminado», action-text="Deshacer", duration="8000"; sf-toast-action recupera el registro.
3. Elemento compartido — sf-confirm en la propia fila: question indica el elemento y a quién afecta, status="danger", accept-text="Eliminar"; «Cancelar» restaura la fila y devuelve el foco a la papelera.
4. Operación irreversible — sf-modal: heading — pregunta que incluye el nombre; formulario en slot="content", show-footer="false"; consecuencias en un aviso con bg-surface-container radius-surface p-1; «Esta acción no se puede deshacer» en una línea aparte weight-5; campo «Para confirmar, escribe <nombre>».
5. Botón rojo del diálogo — sf-button native-type="submit" status="danger", relleno, primero; después «Cancelar» appearance="ghost" scheme="on-surface" data-sf-modal-close. Si se pulsa antes de tiempo — invalid en el campo y mueve allí el foco.
6. El diálogo muestra una copia del formulario: registra los controladores de submit e input en document.
7. Botones y opciones de menú — status="danger"; campos y mensajes — error. Evita «¿Seguro?». -->
<div data-sf-overlay-container data-sf-density="compact">
  <sf-button status="danger" appearance="outline" icon-start="delete" text="Eliminar sitio" data-sf-modal-open="delete-site"></sf-button>
  <sf-modal modal-id="delete-site" heading="¿Eliminar sitio shop-example?" show-footer="false" width="var(--sf-g4)">
    <form slot="content" data-delete-form class="flex flex-col" novalidate>
      <div class="bg-surface-container radius-surface p-1 flex flex-col gap-1/2">
        <p class="m-0">Se eliminarán el sitio, 3 bases de datos, 1,2 GB de archivos y 14 copias de seguridad.</p>
        <p class="m-0 weight-medium">Esta acción no se puede deshacer.</p>
      </div>
      <div class="m-top-2"><sf-input name="confirm" label="Para confirmar, escribe shop-example" autocomplete="off" error-message="Escribe shop-example para confirmar que deseas eliminarlo"></sf-input></div>
      <div class="m-top-3 flex flex-wrap gap-2">
        <sf-button native-type="submit" status="danger" text="Eliminar sitio"></sf-button>
        <sf-button appearance="ghost" scheme="on-surface" text="Cancelar" data-sf-modal-close="delete-site"></sf-button>
      </div>
    </form>
  </sf-modal>
</div>
<script type="module">
  document.addEventListener('submit', async (event) => {
    const form = event.target;
    if (!form.matches?.('[data-delete-form]')) return;
    event.preventDefault();
    const field = form.querySelector('sf-input[name="confirm"]');
    if (String(field.value ?? '').trim() !== 'shop-example') { field.setAttribute('invalid', ''); field.focus(); return; }
    await fetch('/sites/shop-example/', {method: 'DELETE'});
    document.querySelector('sf-modal[modal-id="delete-site"]').close();
  });
</script>
```

`width` determina el ancho del diálogo. La página se encarga de construir el aviso con las consecuencias.

## Véase también

- [Lista de registros](/es/recipes/find/resource-list/)
- [Ficha de registro](/es/recipes/edit/record-card/) con «Eliminar» en el menú «⋯»
