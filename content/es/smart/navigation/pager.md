---
title: "Navegación entre páginas"
description: "Lleva a la página o al paso contiguo. Sirve para enlazar documentos o entradas, recorrer asistentes o lecciones y mostrar un contador."
---

# Navegación entre páginas

:badge[sf-pager]{variant=outline scheme=on-surface size=1/2} :badge[1.4.7]{variant=outline scheme=on-surface size=1/2}

Este componente lleva al elemento anterior o siguiente de una secuencia: otra página de documentación, una entrada de blog, un producto o una ficha administrativa. Para una lista numerada (1, 2, 3…), usa [Paginación](/es/smart/navigation/pagination/). Para las etapas de un proceso, usa [Pasos](/es/smart/navigation/steps/), y para las secciones de una página, [Índice](/es/smart/navigation/contents/).

## Ejemplo

:::example {id="smart-components/pager/overview" label="Dos tarjetas al pie de la página" preview=sandbox log="sf-pager-navigate sf-pager-change" log_console=true log_open=false}
:::

Las tarjetas de esta página enlazan con documentación. Los ejemplos cancelan la navegación para mantenerlo en la página. El registro muestra la `sf-pager-navigate` solicitud.

## Marcado

Elige una de estas dos formas de proporcionar los datos.

- **Destinos anteriores y siguientes.** Usa `prev-href`, `prev-title`, `next-href` y `next-title` para `cards` y `row`. El servidor renderiza enlaces ordinarios que funcionan sin JavaScript.
- **Una lista y su posición actual.** Usa `items` para una lista de `{id, title, href?}` elementos y `current` para el índice basado en cero. El `counter` utiliza este formato. Los estilos `cards` y `row` también leen sus destinos de la lista cuando los atributos individuales de destino no están presentes.

```html
<sf-pager prev-href="/docs/install/" prev-title="Instalación"
  next-href="/docs/fields/" next-title="Campos de entrada"></sf-pager>

<sf-pager appearance="counter" current="2" total="240" list-href="/orders/?page=1" keys>
  <script type="application/json" data-sf-settings>
    {"items": [{"id": "1040", "title": "Solicitud 1040"}, {"id": "1041", "title": "Solicitud 1041"},
               {"id": "1042", "title": "Solicitud 1042"}, {"id": "1043", "title": "Solicitud 1043"}]}
  </script>
</sf-pager>
```

Pasa `items` como una propiedad o dentro de un JSON island dentro del elemento, como en la segunda etiqueta. No es un atributo.

El pager muestra enlaces, botones y texto de posición, maneja la entrada por teclado y solicita permiso antes de navegar. La página carga el siguiente lote de registros y abre el registro seleccionado.

## Variantes

Coloca `appearance` para elegir el diseño. Los textos de Atrás y Siguiente y la posición siguen el idioma de la página.

### Tarjetas

`appearance` • `cards` predeterminado • [referencia de atributos](#atributos)

Usa `appearance="cards"` (predeterminado) para dos tarjetas debajo de una página de documentación: “‹ Atrás / título” y “Siguiente › / título”. Si la destino está ausente, aún reserva su espacio, así que la tarjeta Siguiente permanece en la segunda columna en la primera página.

:::example {id="smart-components/pager/first-page" label="Tarjetas"}
:::

### Fila

`appearance` • `cards` predeterminado • [referencia de atributos](#atributos)

Usa `appearance="row"` justo debajo de un artículo de blog, un dato de noticias o un producto. Los títulos aparecen en los extremos opuestos de una fila, cada uno ocupando hasta dos líneas. En móviles se alinean uno encima del otro. La dirección se anuncia a lectores de pantalla y está oculta visualmente.

:::example {id="smart-components/pager/row" label="Fila"}
:::

### Contador

`appearance`, `total`, `has-next`, `list-href`, `keys` • [referencia de atributos](#atributos)

Usa `appearance="counter"` para una vista de registro con una posición como “‹ 3 de 240 ›”. Alguien que abrió una solicitud desde una lista puede moverse entre solicitudes vecinas sin volver a abrir la lista.

- **Cuenta toda la lista.** Coloca `total` con el total de registros y `current` con la posición del registro abierto dentro de ella. Mantiene solo los registros cargados en `items`. Al borde del lote cargado, el paginador sigue solicitando navegación. El evento `sf-pager-navigate` lleva el `index` del siguiente registro y un `id` vacío. Carga el siguiente lote y agrégalo a `items`.
- **Cuenta desconocida.** Sin `total`, la posición indica “3 de muchos”. El siguiente sigue disponible mientras `has-next` indica otro registro.
- **Teclado.** Permite que `keys` navegue con `←`, `→`, `[` o `]` cuando el foco está fuera de un campo de entrada.
- **Volver a la lista.** Establece `list-href` con la URL de la lista original, preservando los filtros y el número de página. Un ícono de enlace "Volver a la lista" con bajo énfasis aparece antes de las flechas.

La lista de ejemplo tiene 240 solicitudes, con los primeros 20 cargados. Navega hasta la solicitud 1060 para cargar la segunda página.

:::example {id="smart-components/pager/counter" label="Contador" log="sf-pager-navigate sf-pager-change" log_open=false}
:::

### Tamaño

`size` • valor predeterminado `1` • [referencia de atributos](#atributos)

Usa `size` para elegir `1` (predeterminado) o `1/2` de la escala de tamaños. Los botones, el texto, las imágenes y el espacio interior de las tarjetas se escalan juntos.

:::example {id="smart-components/pager/sizes" label="Dos tamaños"}
:::

## Comportamiento

### Tarjetas o paginación

Usa un pager para moverse a una página relacionada o a un registro adyacente. Para páginas numeradas de una lista larga con un selector de tamaño de página, usa [Paginación](/es/smart/navigation/pagination/). Para un proceso, usa [Pasos](/es/smart/navigation/steps/). Para contadores de imágenes y puntos, consulta [Galería](/es/smart/content/gallery/) y [Carrusel](/es/smart/content/slider/).

### Permitir o cancelar la navegación

Antes de iniciar cualquier navegación, incluso al seguir un enlace, el componente emite la solicitud cancelable `sf-pager-navigate` con `{direction, index, id, href}`. El campo `direction` contiene `prev`, `next` o `go-to`. `index` indica la posición del destino en la lista, o `null` cuando el destino se proporciona mediante `prev-href` o `next-href`. Llama a `preventDefault()` para conservar el registro actual si hay cambios sin guardar o para que la página gestione la navegación.

:::example {id="smart-components/pager/validation" label="Permitir o cancelar la navegación"}
:::

```js
pager.addEventListener('sf-pager-navigate', (event) => {
  if (form.dataset.dirty === 'true') event.preventDefault();
});
```

En modo `counter`, un elemento con `href` se abre cuando se permite la solicitud.

### Después de navegar

Cuando un usuario navega dentro de `items`, `sf-pager-change` informa `{previous, current, complete, item}`. La navegación del navegador a través de un enlace no emite este evento. Las acciones programáticas y los valores asignados externamente tampoco lo emiten.

### Acciones

Usa `prev()`, `next()` y `goTo({index})` para navegar después de que el usuario presione, con la misma solicitud cancelable. Estos métodos omiten `sf-pager-change`. Cada uno devuelve `applied` o `refused`. La navegación se rechaza en una frontera, para el elemento actual, o si la solicitud se cancela.

### Rótulos

Coloca `label` para nombrar el marcador de navegación. Su nombre predeterminado es “Páginas adyacentes”. Usa `prev-label` y `next-label` para reemplazar Atrás y Siguiente.

### Apariencia

El pager utiliza roles themáticos: `--sf-primary` para enlaces, `--sf-on-surface-variant` para notas, `--sf-surface-card` para tarjetas y `--sf-outline-variant` para los bordes de las tarjetas (`--sf-primary-outline` cuando se pasa el foco).

| Variable | Valor predeterminado | Controles |
|:---|:---|:---|
| `--sf-pager-gap` | `var(--sf-ui-1--text-space-x)` | Espacio entre partes |
| `--sf-pager-card-background-color` | `var(--sf-surface-card)` | Relleno de la tarjeta |
| `--sf-pager-card-border-color` | `var(--sf-outline-variant)` | Borde de la tarjeta |
| `--sf-pager-card-radius` | `var(--sf-radius--ui)` | Radio de esquina de la tarjeta |
| `--sf-pager-link-color` | `var(--sf-primary)` | Títulos en tarjetas y filas |
| `--sf-pager-meta-color` | `var(--sf-on-surface-variant)` | Etiquetas de dirección y texto de posición |

### Visualización inicial

Las tarjetas y las filas son enlaces definidos por configuraciones de cadena. Su snapshot coincide con el markup renderizado por el servidor, funciona antes de que cargue JavaScript y reserva el mismo espacio. El contador reserva espacio desde sus configuraciones y trunca el texto de posición en una sola línea con un ellipsis.

## Accesibilidad

- El componente representa un `<nav>` llamado por `label`.
- Los enlaces tienen `rel="prev"` y `rel="next"`. Sus nombres incluyen la dirección y el título.
- El texto de la posición es una región en tiempo real amable. Los lectores de pantalla anuncian la nueva posición tras la navegación.
- Los botones con icono se llaman “Registro anterior” y “Registro siguiente”. El enlace con icono se llama “Volver a la lista”.
- Si un botón se vuelve deshabilitado al final de la lista, el foco se mueve al otro botón.
- `keys` deja los teclados de flecha en los campos de entrada sin modificar y ignora las teclas ya manejadas por otro componente. Los botones de flecha se invierten en una right-to-left página.
- Las animaciones de transición se detienen cuando `prefers-reduced-motion` está activado.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `appearance` | string | `cards` | `cards`, `row`, `steps`, `course`, `counter` | La disposición de tarjetas muestra los títulos de las páginas anterior y siguiente de la documentación. La disposición en fila muestra los títulos de los artículos contiguos en dos líneas como máximo y los apila en el teléfono. El contador indica la posición del registro entre todas las páginas y admite `total`, `has-next`, atajos de teclado y `list-href`. Hasta el 1 de enero de 2027 se conservan dos modos anteriores (historial `value-pager-steps-course-retired`): `steps` muestra «Atrás», «Paso 2 de 5» y «Siguiente» en un asistente (usa `sf-wizard` para el asistente propiamente dicho). `course` muestra indicadores de lección y la siguiente lección, sin implementación en el producto. Para los contadores e indicadores de imágenes, consulta `sf-gallery` y `sf-slider`. |
| `size` | string | `1` | `1/2`, `1` | La barra de la escalera: los botones la toman, y las líneas de texto, las imágenes y los recuadros de tarjetas la siguen. |
| `prev-href` | string | vacío | — | La dirección de la página anterior (tarjetas, fila). Con un título, el lado es un enlace plano que imprime un servidor, que funciona sin el script |
| `prev-title` | string | vacío | — | El título de la página anterior (tarjetas, fila). Sin prev-href y prev-title el lado se toma de los elementos, de lo contrario se queda vacío y mantiene su lugar |
| `next-href` | string | vacío | — | La dirección de la página siguiente (tarjetas, fila) |
| `next-title` | string | vacío | — | Título de la página siguiente (tarjetas, fila) |
| `total` | integer | `0` | 0 o superior | Número total de registros en todas las páginas. El contador muestra una posición como “3 de 240”. El valor cero basado en `current` es relativo a la lista completa. Cuando el usuario se mueve más allá de la página cargada `items`, la solicitud de navegación incluye el índice para que el host cargue esa página. Con 0, el contador sigue el tamaño de `items`, o permanece desconocido con `has-next`. |
| `has-next` | boolean | false | — | Sin `total`, indica que sigue otro registro. El contador muestra “3 de muchos” y mantiene Next habilitado mientras true. |
| `list-href` | string | vacío | — | URL de la lista original, incluyendo filtros y número de página proporcionados por el host. Añade un enlace de icono “Volver a la lista” antes de las flechas. |
| `label` | string | vacío | — | Nombre de la región de navegación. En inglés, el valor predeterminado es «Adjacent pages». |
| `prev-label` | string | vacío | — | Etiqueta para retroceder. En inglés, el valor predeterminado es «Back». |
| `next-label` | string | vacío | — | Etiqueta para avanzar. En inglés, el valor predeterminado es «Next». |
| `done-label` | string | vacío | — | Etiqueta para completar el último paso o lección. En inglés, el valor predeterminado es «Done». |
| `keys` | boolean | false | — | En la página, ArrowLeft y ArrowRight mueven al elemento anterior y siguiente (reflejado en una página right-to-left), y para el contador [ y ] también, a menos que el foco esté en un campo o una tecla fue tomada por otro componente. Para la vista del contador |
| `current` | integer | `0` | 0 o superior | El lugar del elemento actual en los elementos, a partir de 0 |
| `complete` | boolean | false | — | El recorrido ha terminado: se realizó el último paso o se completó el curso (pasos, curso) |
| `items` | array | `[]` | — | Ordena páginas, pasos, lecciones o registros con `{id, title, href?, meta?}`. El índice `current` identifica la posición. Envía una propiedad o un área JSON renderizada en el servidor. Usa `meta` para una nota de lección como “6 minutos”. |

#### Común a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nombre de la variante de plantilla. |
| `root-class` | string | vacío | — | Clases que se añaden al elemento raíz renderizado por el componente. |
| `root-style` | string | vacío | — | Estilos en línea del elemento raíz renderizado por el componente, incluidas las propiedades personalizadas. |

Cada atributo tiene una propiedad en camelCase en el elemento. Por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad de `template` es `templateName`.

### Métodos

| Método | Devuelve | Descripción |
|:---|:---|:---|
| `prev()` | object | Mueve al elemento anterior. Pide sf-pager-navigate primero y es rechazado cuando la página lo cancela; no envía ningún cambio, ya que un valor establecido desde fuera no se reporta (§8). Rechazado en el primer elemento |
| `next()` | object | Mueve al siguiente elemento; en el paso o lección final finaliza el recorrido (dirección de finalización, completo true). Pide sf-pager-navigate primero y no envía ningún cambio (§8). Se rechaza cuando no hay más contenido o una página cancela la solicitud |
| `goTo(args: object)` | object | Mueve al elemento en el índice (limitado a los elementos) después de la misma solicitud, sin un evento de cambio; se rechaza para el elemento actual o cuando la página lo cancela. |

### Eventos

Los eventos se emiten en el elemento y se propagan. Sus nombres siguen el [vocabulario compartido](/es/guide/smart-components/names/). Para los eventos del elemento base, consulta [Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

| Event | `detail` | Cuándo se emite |
|:---|:---|:---|
| `sf-pager-navigate` | `{ direction: "prev" \| "next" \| "finish" \| "restart" \| "go-to", index: number\|null, id: string\|null, href: string\|null }` | Una persona pide otra página, paso o registro: pide que la página se cancele para mantener la actual (un paso aún no válido) o para ir allí mismo. Índice es el lugar del objetivo dentro de los elementos (el actual para finalizar), null en un lado dado por prev-href/next-href; después de que se haga clic en un enlace, el navegador sigue el enlace. |
| `sf-pager-change` | `{ previous: number, current: number, complete: boolean, item: object\|null }` | El hecho después de un movimiento en elementos que una persona realizó (un clic, una tecla, un desplazamiento desde elementos): el lugar anterior y el lugar actual, si el recorrido ha terminado, y el elemento actual. Las acciones y un valor establecido desde fuera envían nada (§8) |

### Acerca del componente

| | |
|:---|:---|
| Etiqueta | `<sf-pager>`, contrato `smart.pager` versión `1.4.7` |
| Distribución | Versión del framework `ui-da57c86bfa12` |
| [Estado](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Está documentado y probado en su propio escenario. Sigue pendiente su validación en productos y puede cambiar en versiones futuras. |
| Antes de cargar el código | El servidor reserva espacio mediante un bloque provisional (`data-sf-skeleton="block"`). Véase [Espacio reservado antes de que se cargue el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Lugar de navegación destacado. `Tab` avanza a través de enlaces y botones. `Enter` o `Space` activa un botón. `Enter` sigue un enlace. Con `keys`, `←` y `→` navega a registros adyacentes. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/pager` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-pager` |

## Véase también

- [Paginación](/es/smart/navigation/pagination/) navega una lista por número de página.
- [Pasos](/es/smart/navigation/steps/) muestra etapas de proceso sin botones de navegación.
- [Índice](/es/smart/navigation/contents/) enlaza a secciones en una página.
