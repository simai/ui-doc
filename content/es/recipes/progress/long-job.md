---
title: "Operaciones de larga duración"
description: "Indica el progreso y el tiempo restante de una importación, una copia de seguridad, la creación de un sitio o una compilación. Permite pausar o cancelar y presenta el informe final con los errores."
---

# Operaciones de larga duración

Una importación de productos, copia de seguridad, creación de sitio, compilación o campaña de correo puede durar desde un minuto hasta varias horas en el servidor. El usuario debe poder comprobar que sigue en marcha, estimar cuánto queda, salir de la página y volver. Ofrece pausa cuando el servidor pueda detener temporalmente la tarea. Al terminar, distingue el éxito de un resultado con errores, muestra los primeros errores y enlaza el informe completo.

## Ejemplo

Selecciona un escenario. Los botones de la tarjeta simulan la respuesta del servidor: «Pausar» detiene temporalmente la tarea, «Contraer» la lleva al panel de la esquina y «Cancelar» la termina.

:::example {id="recipes/long-job/overview" label="Importación de productos" preview=sandbox log="sf-progress-run-pause sf-progress-run-resume sf-progress-run-cancel sf-progress-run-minimize sf-progress-run-expand sf-progress-run-retry sf-progress-run-close sf-progress-run-report" log_console=true log_open=false}
:::

## Cuándo usarlo

| Situación | Solución |
| :--- | :--- |
| Operación en el servidor que dura de segundos a horas y tiene pasos o un contador «N de M» | Usa el componente [Progreso de la operación](/es/smart/feedback/progress-run/) en la página de la tarea |
| La operación continúa cuando el usuario sale de la página | «Contraer» lleva el progreso al panel de la esquina (`look="notice"`). Al terminar, una notificación identifica la tarea |
| Varias operaciones en una tabla, como copias o envíos | `look="row"` en la celda, con una barra fina y «62 % · 3 min» |
| La operación afecta a todo el producto, como el mantenimiento o una actualización | Añade una [barra encima de la cabecera](/es/smart/feedback/alert-bar/) con «Más información» |
| Todavía se desconoce el volumen de trabajo | Usa el mismo indicador sin `total`. Primero se anima sin valor y después muestra el progreso conocido |

Estos casos tienen un patrón propio:

- Carga de archivos con progreso conocido por archivo: [Carga de archivos con progreso](/es/recipes/progress/file-upload-progress/).
- El usuario completa pasos en orden: [Pasos](/es/smart/navigation/steps/).
- El usuario puede completar las tareas en cualquier orden: [Primeros pasos](/es/recipes/progress/onboarding-checklist/).
- El resultado tarda un par de minutos y carece de pasos observables: estado «En preparación» de [Sección vacía](/es/recipes/progress/empty-state/).
- Un botón tarda entre uno y tres segundos: utiliza su propio `loading`.

Mantén la página disponible. Muestra «N de M» junto al porcentaje y evita añadir iconos de estado redundantes junto a la tarjeta.

## Estados

El mismo componente cubre todos los estados. El servidor entrega la tarjeta con sus pasos y botones, por lo que ya tiene la altura necesaria para la carga.

:::example {id="recipes/long-job/states" label="Estados" preview=sandbox}
:::

Al perder la conexión, desactiva «Pausar» y «Cancelar», porque la orden no llegaría al servidor. Conserva el último progreso visible e indica qué comprobar.

## En el móvil

La tarjeta ocupa el ancho de la columna y los botones pasan debajo del progreso. En el teléfono, el panel de la esquina pasa al pie y ocupa casi todo el ancho. Permite que los nombres de archivo pasen enteros a la línea siguiente. Abre el ejemplo a pantalla completa y selecciona el ancho de un teléfono.

:::example {id="recipes/long-job/phone" label="Móvil" preview=sandbox}
:::

## Densidad

En administración, `data-sf-density="compact"` en la raíz reduce un nivel el tamaño del texto, las filas de los pasos y el espaciado. Compara el mismo componente con densidad normal a la izquierda y compacta a la derecha.

:::example {id="recipes/long-job/density" label="Densidad" preview=sandbox}
:::

## Redacción

| Dónde | Solución | Evita |
| :--- | :--- | :--- |
| Título | La tarea y su objeto, por ejemplo, «Importación de productos de “Precios_noviembre.xlsx”» o «Copia de seguridad de shop.test» | «Operación», «Tarea n.º 4812», «Espera, por favor» |
| Progreso | «4.812 de 12.000 productos · 40 %», «quedan unos 6 min» | Solo «40 %» o una estimación demasiado precisa, como «quedan 5 min 47 s» |
| Resultado con errores | «No se han cargado 18 filas. Corrígelas y vuelve a intentar las que fallaron» | «Completado correctamente» pese a los errores |
| Fallo | Indica la causa y una acción, como «No hay espacio suficiente en disco. Libera 2 GB y vuelve a intentarlo» | «Error 500», «Algo ha salido mal» |
| Mensaje final | Identifica la tarea, por ejemplo, «Importación de productos: completada con errores» | «Listo» |

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Título y descripción | [Progreso de la operación](/es/smart/feedback/progress-run/) | `label` describe la tarea en términos familiares, `caption` indica dónde y cuándo, y `heading-level` define el nivel del encabezado |
| Barra, «N de M · %» y tiempo restante aproximado | [Progreso de la operación](/es/smart/feedback/progress-run/) | `value`, `total`, `unit` (formas mediante `\|`) y `remaining` en milisegundos o calculado a partir de la velocidad |
| Contadores en una línea | [Progreso de la operación](/es/smart/feedback/progress-run/) | Propiedad `counters`: `{id, label, value, status, zero}` |
| Pasos y registro del paso | [Progreso de la operación](/es/smart/feedback/progress-run/) | Propiedad `steps` y método `step({id, state, value})`. Para el registro, `chunk({text, step})` |
| Pausar, cancelar y contraer | [Progreso de la operación](/es/smart/feedback/progress-run/) | `pausable` solo si la operación realmente se puede pausar, además de `cancelable` y `minimizable` |
| Resultado, primeros errores e informe | [Progreso de la operación](/es/smart/feedback/progress-run/) | `run-state`, `result-text`, `errors`, `errors-total`, `retryable` y `hideable`. Evento `sf-progress-run-report` |
| Panel en la esquina | Estilo de la página | `look="notice"` en un contenedor propio al borde de la pantalla. «Contraer» y «Expandir» cambian la vista |
| Mensaje final | [`SF.notify`](/es/guide/functions/actions/notify/) | `status` al terminar. El éxito desaparece automáticamente. Los fallos y los resultados con errores se cierran manualmente |

La página compone el panel de la esquina. El producto decide la posición, la sombra y la disposición de varias tareas.

## Accesibilidad

- La tarjeta es una región con el nombre de `label`. Su título es un encabezado real de nivel `heading-level` que aparece en el índice de la página.
- La barra de progreso lleva el nombre de la operación. En pausa, el lector anuncia «en pausa». Mientras se desconozca el total, la barra carece de valor numérico.
- La página anuncia los cambios de estado mediante una región de prioridad normal (`role="status"`), como en el ejemplo: en pausa, completado, con errores o fallido. Omite los anuncios de cada cambio de porcentaje.
- El registro de cada paso se lee a petición del usuario.
- Orden del foco: encabezado → «Pausar» → «Cancelar» → «Contraer» → «Salida». Después de contraer, la página coloca el foco en «Expandir» en el panel de la esquina.
- Expresa el estado con palabras además del color de la barra. El resultado con errores usa el color de advertencia. Reserva el verde para el éxito.

## Buenas prácticas

:::example {id="recipes/long-job/do-dont" label="Buenas prácticas"}
:::

- **Informa del resultado real.** Si hubo errores, muestra una advertencia con el número, los primeros errores y «Reintentar fallidos».
- **Incluye la pausa si funciona.** Ofrece «Pausar» solo si el servidor puede detener la operación temporalmente.
- **Permite continuar con otras tareas.** La operación sigue aunque el usuario contraiga la tarjeta, cambie de página y regrese.

## Bloque para el asistente de IA

Copia el bloque completo con el marcado del progreso y sus reglas de composición.

```html
<!-- Receta SIMAI Framework «Operaciones de larga duración», versión ui-1ed6b6c9a040.
Reglas:
1. Operación en el servidor — sf-progress-run en la página de la tarea: label — tarea expresada en términos familiares, caption — dónde y cuándo.
2. Progreso: value y total en unidades de trabajo, unit — formas mediante «|»; remaining en milisegundos o calculado a partir de la velocidad. Volumen desconocido — evita total: barra animada, la misma barra muestra después el progreso conocido.
3. Pasos — propiedad steps {id, title, state waiting|running|done|failed|skipped}; un método actualiza cada paso step({id, state, value}).
4. pausable — solo cuando el servidor admite pausar la operación; cancelable, minimizable; eventos sf-progress-run-pause/-resume/-cancel — solicitudes: run-state lo configura la página.
5. Total: run-state done|partial|failed|cancelled; «con errores» — partial con errors (primeros 5), errors-total y retryable, evita done.
6. «Contraer» (sf-progress-run-minimize) — la página muestra look="notice" en su panel de la esquina; «Expandir» (sf-progress-run-expand) — de nuevo. Panel en la esquina — la página lo compone.
7. Al final, si el usuario sale de la página, — SF.notify, que identifica la operación; la confirmación desaparece sola, «con errores» y el error esperan a que se cierren.
8. La página anuncia los cambios de estado en su propia región role="status". Panel de administración — data-sf-density="compact". -->
<div data-sf-density="compact">
  <sf-progress-run id="import-run" label="Importación de productos de «Precios_noviembre.xlsx»" caption="Catálogo «Electrónica» · iniciado a las 14:02"
    value="4812" total="12000" unit="producto|productos|productos" cancelable pausable minimizable retryable hideable>
    <script type="application/json" data-sf-settings>
      {"steps": [
        {"id": "read", "title": "Lectura del archivo", "state": "done", "duration": 8200},
        {"id": "write", "title": "Guardado de productos", "state": "running"},
        {"id": "images", "title": "Imágenes", "state": "waiting"}
      ],
      "counters": [
        {"id": "added", "label": "Añadidos", "value": 3610},
        {"id": "updated", "label": "Actualizados", "value": 1202},
        {"id": "errors", "label": "{n} error|{n} errores|{n} errores", "value": 0, "status": "error", "zero": "sin errores"}
      ]}
    </script>
  </sf-progress-run>
  <p class="sr-only" role="status" id="import-live"></p>
</div>
<script type="module">
  const run = document.querySelector('#import-run');
  const live = document.querySelector('#import-live');
  run.addEventListener('sf-progress-run-pause', async () => { await api.pause(); run.setAttribute('run-state', 'paused'); live.textContent = 'Importación en pausa'; });
  run.addEventListener('sf-progress-run-resume', async () => { await api.resume(); run.setAttribute('run-state', 'running'); });
  run.addEventListener('sf-progress-run-cancel', async () => { await api.cancel(); run.setAttribute('run-state', 'cancelled'); });
  run.addEventListener('sf-progress-run-minimize', () => run.setAttribute('look', 'notice')); // la página lo traslada al panel de la esquina
  run.addEventListener('sf-progress-run-expand', () => run.setAttribute('look', 'full'));
  api.onProgress((p) => { run.setAttribute('value', String(p.done)); run.step({id: 'write', state: 'running', value: p.done, total: p.total}); });
</script>
```

## Dónde se utiliza

| Producto | Pantalla |
| :--- | :--- |
| Panel de administración de Larena | importación de productos, copias de seguridad y actualizaciones |
| Docara | compilación de la documentación |
| Correo de SIMAI Pro | envío de correo |
| Panel del servidor | creación de un sitio |

## Detalles de implementación

La página compone su propio panel de la esquina.

## Véase también

- [Progreso de la operación](/es/smart/feedback/progress-run/): configuración del componente
- [Carga de archivos con progreso](/es/recipes/progress/file-upload-progress/): cargas de archivos
- [Primeros pasos](/es/recipes/progress/onboarding-checklist/): tareas que el usuario puede realizar en cualquier orden
- [Barra encima de la cabecera](/es/smart/feedback/alert-bar/): operaciones que afectan a todo el producto
