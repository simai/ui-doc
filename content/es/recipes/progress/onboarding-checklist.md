---
title: "Primeros pasos"
description: "Presenta las tareas de inicio con un recuento como «3 de 5». Cada fila lleva a la tarea, el orden es libre y, al terminarlas todas, la lista agradece el esfuerzo y se oculta."
---

# Primeros pasos

Después de instalar el sitio, conectar SIMAI Pro o registrarse en el portal, el usuario tiene varias tareas, como elegir un diseño, añadir el logotipo, crear una página, conectar un dominio o invitar al equipo. Cada persona puede elegir el orden y dejar algunas tareas para más adelante. Usa una lista que permita abrir cada tarea y ver el progreso total. Al terminar aparece «Todo listo». En la siguiente visita, la lista se oculta.

## Ejemplo

Pulsa una tarea pendiente para marcarla como completada en este ejemplo. En el producto, la fila abre la tarea y el servidor la marca cuando se ha completado. La barra y «N de M» se actualizan automáticamente. Tras la última tarea aparece «Todo listo».

:::example {id="recipes/onboarding-checklist/overview" label="Primeros pasos" preview=sandbox log="sf-list-open sf-button-group-change" log_console=true log_open=false}
:::

## Cuándo usarlo

| Situación | Solución |
| :--- | :--- |
| Varias tareas iniciales que se pueden completar en cualquier orden | Una tarjeta con una [Lista](/es/smart/content/list/), «N de M» y una [Barra de progreso](/es/smart/feedback/progress-bar/) |
| Una tarea lleva a una sección que todavía está vacía | La sección muestra un estado de primera visita con un solo botón principal. Consulta [Sección vacía](/es/recipes/progress/empty-state/) |
| Todas las tareas están completadas | Tras la última tarea aparecen «Todo listo» y «Ocultar lista». La lista permanece oculta en la siguiente visita |

Estos casos tienen un patrón propio:

- El usuario debe seguir un orden, como al instalar el producto o completar un pedido: [Pasos](/es/smart/navigation/steps/).
- El servidor realiza el trabajo: [Operación prolongada](/es/recipes/progress/long-job/).
- Un punto concreto de la pantalla necesita una indicación: [Notificación](/es/smart/feedback/alert/).

## Estados

:::example {id="recipes/onboarding-checklist/states" label="Estados" preview=sandbox}
:::

Muestra la lista inicial al administrador del sitio. Ocúltala por completo a editores y visitantes para evitar un aviso de acceso innecesario. Si una tarea conduce a una sección restringida, esa sección explica los requisitos de acceso.

## En el móvil

La tarjeta ocupa todo el ancho. «3 de 5» queda a la derecha del título y la barra debajo de la explicación. Los nombres largos se ajustan a varias líneas. «Ocultar lista» queda debajo a la derecha. Abre el ejemplo a pantalla completa y selecciona el ancho de un teléfono.

:::example {id="recipes/onboarding-checklist/phone" label="Móvil" preview=sandbox}
:::

## Densidad

La administración y SIMAI Pro usan densidad compacta. `data-sf-density="compact"` en el elemento raíz reduce un nivel las filas, el texto y la barra. A la izquierda aparece la densidad normal y a la derecha la compacta.

:::example {id="recipes/onboarding-checklist/density" label="Densidad" preview=sandbox}
:::

## Redacción

| Dónde | Solución | Evita |
| :--- | :--- | :--- |
| Título | «Primeros pasos», «Por dónde empezar» | «Onboarding», «Asistente de configuración» |
| Tarea | Verbo y objeto, por ejemplo, «Añadir un logotipo» y «Conectar un dominio» | «Logotipo» o «Dominio» dejan la acción sin especificar |
| Segunda línea | Duración prevista («2 minutos») o «Completada» | «Sin completar», «¡Obligatorio!» |
| Progreso | «3 de 5» | «60 %» para representar solo cinco tareas |
| Finalización | «Todo listo. El sitio está en funcionamiento» | «¡Enhorabuena! Has completado el onboarding al 100 %» |
| Ocultar | «Ocultar lista». Para recuperarla, «Ayuda → Primeros pasos» | «No volver a mostrar» sin posibilidad de recuperarla |

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Título y «3 de 5» | Marcado de la página | Encabezado del nivel de la tarjeta. El total usa un color discreto y se oculta al lector de pantalla porque la barra ya lo anuncia |
| Finalidad en una línea | Texto | «Completa estas cinco tareas para poner en marcha el sitio. Puedes hacerlas en cualquier orden». |
| Progreso general | [Barra de progreso](/es/smart/feedback/progress-bar/) | `value` = completadas ÷ total × 100, `value-text="3 de 5 tareas"` y `label`. Al terminar todas, `status="success"` |
| Tareas | [Lista](/es/smart/content/list/) | El script define las filas con `text`, `supporting` y `icon`. Para las completadas usa `check_circle` y «Completada». Para las pendientes usa `radio_button_unchecked` y la duración prevista. `sf-list-open` abre la tarea |
| Ocultar | [Botón](/es/smart/actions/buttons/) | `appearance="ghost"` `scheme="on-surface"`. «Ocultar lista» está disponible en cualquier momento |
| Sección vacía a la que conduce la tarea | [Estado vacío](/es/smart/feedback/empty-state/) | `kind="first-use"`, `icon` de la sección y una acción «Conectar dominio» |

Usa un icono y una palabra para marcar las tareas completadas. La forma y el texto permiten reconocerlas sin depender del color ni añadir un estado específico a la fila.

## Accesibilidad

- La tarjeta es una región cuyo nombre procede del encabezado «Primeros pasos» (`aria-labelledby`).
- La barra se llama «Primeros pasos» y expresa el valor en palabras, por ejemplo, «3 de 5 tareas». Oculta al lector de pantalla el contador junto al título para evitar repetirlo.
- El lector anuncia el título y la segunda línea, por ejemplo, «Completada» o «2 minutos». Así el icono va acompañado de texto.
- La página anuncia cada tarea completada en una región de prioridad normal (`role="status"`), por ejemplo, «Completada: Añadir un logotipo. 4 de 5». También anuncia «Todo listo» de la misma forma.
- Orden del foco: `Tab` para entrar en la lista, flechas para recorrer las filas y `Enter` para abrir una tarea. Después viene «Ocultar lista». Al ocultarla, el foco pasa al texto que explica cómo recuperarla.
- La barra pasa a verde al mostrar «Todo listo».

## Buenas prácticas

:::example {id="recipes/onboarding-checklist/do-dont" label="Buenas prácticas"}
:::

- **Distingue las tareas independientes de los pasos consecutivos.** Una lista permite, por ejemplo, conectar el dominio antes de añadir el logotipo.
- **Muestra el número de tareas.** Para cinco tareas, «3 de 5» comunica el avance de forma directa.
- **Muestra una sola vez el final.** «Todo listo» aparece al completar la última tarea. En la siguiente visita se oculta la tarjeta.
- **Permite ocultar y recuperar la lista.** Ofrece «Ocultar lista» en cualquier momento y permite recuperarla desde el menú de ayuda.

## Bloque para el asistente de IA

Copia el bloque completo, que incluye el marcado de la tarjeta y sus reglas de composición.

```html
<!-- Receta SIMAI Framework «Primeros pasos», versión ui-1ed6b6c9a040.
Reglas:
1. Tareas en cualquier orden — tarjeta con una lista sf-list y una barra sf-progress-bar, evita sf-steps (pasos — solo en orden).
2. Encabezado del nivel de la tarjeta; al lado «N de M» en un color discreto, aria-hidden="true" — la barra anuncia el progreso.
3. sf-progress-bar: value = completadas ÷ total × 100, value-text «N de M tareas», label — nombre de la tarjeta; todas completadas — status="success".
4. Filas sf-list: text — verbo y objeto; completadas — icon check_circle y supporting «Listo»; pendiente — icon radio_button_unchecked y supporting «duración prevista». La fila conserva sus estados habituales.
5. Al pulsar la fila (sf-list-open) abre la tarea; el servidor la marca, cuando se completa.
6. La página anuncia el progreso en su propia región role="status": «Listo: Añadir el logotipo. 4 de 5».
7. «Todo listo» — justo después de completar la última tarea; la lista se oculta en la siguiente visita. «Ocultar lista» — sf-button appearance="ghost" scheme="on-surface", deshacer — desde el menú de ayuda.
8. La tarea conduce a una sección vacía — allí sf-empty-state kind="first-use" con una acción. Panel de administración — data-sf-density="compact". -->
<section class="sf-card flex flex-col gap-1" data-sf-density="compact" aria-labelledby="start-title">
  <div class="flex content-main-between items-cross-baseline gap-1">
    <h3 id="start-title" class="m-0 text-1 weight-medium">Primeros pasos</h3>
    <span class="text-1/2 color-on-surface-variant" aria-hidden="true">3 de 5</span>
  </div>
  <p class="m-0 text-1/2 color-on-surface-variant">El sitio estará listo cuando completes estas cinco tareas. Puedes hacerlas en cualquier orden.</p>
  <sf-progress-bar value="60" label="Primeros pasos" value-text="3 de 5 tareas"></sf-progress-bar>
  <sf-list id="start-list" label="Tareas iniciales"></sf-list>
  <div class="flex content-main-end"><sf-button appearance="ghost" scheme="on-surface" text="Ocultar lista"></sf-button></div>
  <p class="sr-only" role="status" id="start-live"></p>
</section>
<script type="module">
  const list = document.querySelector('#start-list');
  await customElements.whenDefined('sf-list');
  list.setItems({items: [
    {id: 'theme', text: 'Elegir el diseño', supporting: 'Listo', icon: 'check_circle'},
    {id: 'logo', text: 'Añadir el logotipo', supporting: 'Listo', icon: 'check_circle'},
    {id: 'page', text: 'Crear la primera página', supporting: 'Listo', icon: 'check_circle'},
    {id: 'domain', text: 'Conectar el dominio', supporting: '5 minutos', icon: 'radio_button_unchecked'},
    {id: 'team', text: 'Invitar al equipo', supporting: '1 minuto', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => { location.href = `/admin/start/${event.detail.id}/`; });
</script>
```

## Dónde se utiliza

| Producto | Pantalla |
| :--- | :--- |
| Panel de administración de Larena | primera puesta en marcha del sitio |
| SIMAI Pro | primeros pasos |
| Portal simai.io | «Por dónde empezar» |

## Véase también

- [Lista](/es/smart/content/list/): filas, iconos y segunda línea
- [Barra de progreso](/es/smart/feedback/progress-bar/): progreso y valor en palabras
- [Sección vacía y primera acción](/es/recipes/progress/empty-state/): destino de la tarea
- [Operación prolongada](/es/recipes/progress/long-job/): tareas que realiza el servidor
