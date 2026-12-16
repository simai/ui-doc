---
title: "Selección de filas y acciones masivas"
description: "Aplica una acción a varias filas. Sustituye la barra de herramientas por el recuento de filas seleccionadas y sus acciones, deja hasta tres iconos por fila y confirma las acciones irreversibles."
---

# Selección de filas y acciones masivas

En una lista de registros, una tabla o una bandeja de correo, el usuario puede seleccionar filas para publicarlas, retirarlas o eliminarlas en conjunto. Al seleccionar la primera fila, la barra de herramientas se sustituye por el número de filas seleccionadas y las acciones disponibles. Cada fila muestra hasta tres iconos de uso frecuente y un menú «⋯» para el resto. Si el cambio cuesta deshacerlo, pide confirmación con un botón rojo relleno. Después, informa del resultado, por ejemplo «Se han eliminado 3 noticias», y ofrece «Deshacer».

## Ejemplo

Selecciona dos o tres noticias para ver el recuento sobre la tabla. «Retirar de la publicación» es reversible y se aplica de inmediato. «Eliminar» pide confirmación y luego ofrece «Deshacer».

:::example {id="recipes/bulk-actions/overview" label="Noticias" preview=sandbox log="sf-view-table-select sf-confirm-answer sf-modal-closed" log_console=true log_open=false}
:::

La tabla utiliza la [vista de datos](/es/sets/view/table/) del paquete Pro. La página crea la barra de selección cuando recibe el evento correspondiente.

## Cuándo usarlo

| Situación | Solución |
| :--- | :--- |
| Aplicar la misma operación a varios registros, por ejemplo publicar, mover o eliminar | Casillas en las filas y barra con el recuento de la selección |
| Hay muchos registros y se seleccionan mediante búsquedas o filtros | Igual que en el caso anterior, con «Seleccionar todo» en la cabecera |
| La fila tiene entre una y tres acciones frecuentes | Iconos en la fila y el resto en «⋯» |
| Una sola acción afecta siempre al conjunto completo, como «Vaciar la papelera» | Botón sobre la lista, sin selección |
| La selección responde a una pregunta del formulario, por ejemplo a quién enviar algo | Usa un campo de selección en el formulario. |
| Elemento personal y recuperable, como una vista o un filtro | Ofrece «Deshacer» sin pedir confirmación. Véase [Eliminar un elemento](/es/recipes/remove/delete/). |

## Estados

:::example {id="recipes/bulk-actions/states" label="Estados" preview=sandbox}
:::

## En el móvil

En el móvil solo se muestra la lista. Selecciona una fila con su casilla o manteniéndola pulsada. Encima aparece el recuento y debajo de este, las acciones. La confirmación se abre en un diálogo. Abre el ejemplo a pantalla completa y elige el ancho de un móvil.

:::example {id="recipes/bulk-actions/phone" label="Móvil" preview=sandbox}
:::

## Densidad

Las tablas del panel de administración usan la densidad compacta. Aplica `data-sf-density="compact"` a la raíz de la pantalla para reducir un nivel las casillas, los iconos y la barra de selección.

:::example {id="recipes/bulk-actions/density" label="Densidad" preview=sandbox}
:::

## Redacción

| Ubicación | Solución | Evita |
| :--- | :--- | :--- |
| Barra de selección | «3 seleccionadas» · «Quitar selección» | «Se han marcado 3 elementos» |
| Pregunta | «¿Eliminar 3 noticias?» | «¿Seguro?» |
| Consecuencia | «Dejarán de aparecer en el sitio y en los resultados de búsqueda. Puedes recuperarlas de la papelera durante 30 días». | «¡Esta acción es irreversible!» |
| Botón | «Eliminar 3 noticias» / «Cancelar» | «Sí» / «No» |
| Después | «Se han eliminado 3 noticias» · «Deshacer» | «La operación ha finalizado correctamente» |

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Casilla por fila y «Seleccionar todo» en la cabecera | [Vista de datos](/es/sets/view/table/) | Selección integrada. Evento `sf-view-table-select` con `ids`. |
| Barra de selección en lugar de la barra de herramientas | Página | Con `sf-view-table-select`: recuento, «Quitar selección» y acciones separadas por 8 |
| Botones con borde para las acciones de selección. Coloca la acción de riesgo al final. | [Botón](/es/smart/actions/buttons/) | `appearance="outline"` y `scheme="on-surface"`. Para «Eliminar», `status="danger"` |
| Hasta tres iconos por fila y el resto en «⋯» | [Vista de datos](/es/sets/view/table/) | `quick-actions`, `row-actions-visible="always"` |
| Confirmación con «Eliminar» relleno y «Cancelar» discreto. Sitúa el foco en «Cancelar». | [Diálogo](/es/smart/overlays/modal/) y [Confirmación](/es/smart/actions/confirm/) | `sf-modal size="question" initial-focus="safe"` con `sf-confirm status="danger" destructive appearance="window"` dentro |
| Después, recuento de elementos eliminados y «Deshacer» | [`SF.notify`](/es/guide/functions/actions/notify/) | `action: {label: 'Deshacer'}` |

## Accesibilidad

- La tabla ocupa una sola parada en la secuencia de Tab. Las flechas ↑ y ↓ recorren las filas, la barra espaciadora selecciona la fila y Mayús+F10 o la tecla de menú abre su menú contextual.
- El nombre accesible de cada casilla incluye el título de la fila, por ejemplo «Seleccionar Rebajas de otoño».
- Se anuncia el recuento, por ejemplo «3 seleccionadas».
- Al abrirse la confirmación, el foco está en «Cancelar». Intro y la barra espaciadora no eliminan nada. Esc cancela. Tras responder, el foco vuelve al botón de la acción.

## Buenas prácticas

- **Usa botones con borde para las acciones de selección.** Reserva el único botón principal relleno para la acción de la pantalla. Coloca «Eliminar» al final y usa un borde del color de peligro.
- **Nombra lo que se eliminará.** Pregunta «¿Eliminar 3 noticias?» y llama al botón «¿Eliminar 3 noticias». Evita la pregunta genérica «¿Seguro?» con un botón «Sí».
- **Borra la selección al terminar.** El recuento de filas seleccionadas desaparece y vuelve la barra de herramientas.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Selección de filas y acciones masivas», versión ui-1ed6b6c9a040.
Reglas:
1. Tabla Pro sf-view-table toolbar="false" quick-actions="edit,view" row-actions-visible="always"; bulkActions no configures — la página construye la barra de selección.
2. Por sf-view-table-select (detail.ids): ids.length > 0 — oculta la barra de herramientas de la lista, muestra la barra «Selección: N» · «Quitar selección» (ghost on-surface) y acciones separadas por 8: normales — outline on-surface, «Eliminar» — outline status="danger" al final.
3. Reversible (retirar de la publicación) — sin pedir confirmación, SF.notify con «Deshacer».
4. Eliminar un elemento — sf-modal size="question" initial-focus="safe" con sf-confirm status="danger" destructive appearance="window": question «¿Eliminar N noticias?», consequence — qué se perderá y si puede recuperarse, accept-text «Eliminar N noticias».
5. Después — SF.notify({status: 'neutral', icon: 'delete', title: 'Eliminadas N noticias', action: {label: 'Deshacer'}}); quita la selección (clearSelection). -->
<div id="selection-bar" class="flex flex-wrap items-cross-center gap-1" hidden>
  <div class="flex items-cross-center gap-1/3"><span id="selected-count" class="weight-medium" aria-live="polite"></span><sf-button appearance="ghost" scheme="on-surface" text="Quitar selección"></sf-button></div>
  <div class="flex flex-wrap gap-1/3">
    <sf-button appearance="outline" scheme="on-surface" text="Publicar"></sf-button>
    <sf-button appearance="outline" scheme="on-surface" status="danger" icon-start="delete" text="Eliminar"></sf-button>
  </div>
</div>
<sf-view-table id="news" toolbar="false" quick-actions="edit,view" row-actions-visible="always"></sf-view-table>
<script type="module">
  const table = document.querySelector('#news');
  table.addEventListener('sf-view-table-select', (event) => {
    const ids = event.detail?.ids ?? [];
    document.querySelector('#selection-bar').hidden = !ids.length;
    document.querySelector('#selected-count').textContent = `Selección: ${ids.length}`;
  });
</script>
```

## Dónde se utiliza

- Listas de noticias, productos y páginas en el panel de administración de Larena.
- Tablas de SIMAI Pro.
- Correo electrónico: archivar, marcar como leído o eliminar.

## Detalles de implementación

La página construye la barra de selección como en el ejemplo. Evita configurar las acciones de selección propias de la tabla: se mostrarían como tres botones rellenos.

## Véase también

- [Barra de herramientas de una lista](/es/recipes/find/list-toolbar/)
- [Eliminar un elemento](/es/recipes/remove/delete/)
- [Elegir el tipo de mensaje](/es/recipes/notify/which-message/)
- [Vista de datos](/es/sets/view/table/) y [Confirmación](/es/smart/actions/confirm/)
