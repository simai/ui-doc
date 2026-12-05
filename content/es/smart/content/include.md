---
title: "Contenido de una URL"
description: "Carga un fragmento del sitio de inmediato o al acercarse al área visible. Reserva espacio mientras carga y permite reintentar en caso de error."
---

# Contenido de una URL

:badge[sf-include]{variant=outline scheme=on-surface size=1/2} :badge[1.2.4]{variant=outline scheme=on-surface size=1/2}

El componente carga desde una URL un fragmento que el servidor entrega por separado. Puede ser un bloque de noticias, una lista generada en el servidor o el pie de una página que convenga cargar cuando el lector se acerque a él.

## Ejemplo

:::example {id="smart-components/include/overview" label="Noticias"}
:::

Bloque superior — noticias desde la dirección, bloque inferior — parte de la página con componentes internos: ellos se activan solos.

## Marcado

Las partes necesitan solo una dirección:

```html
<sf-include src="/parts/news/"></sf-include>
```

`src` — dirección del fragmento. Se considera desde la página como un enlace. El nuevo `src` carga el nuevo fragmento en el lugar del anterior; el vacío `src` no solicita nada y permanece como plantilla. Su plantilla temporal durante la carga se coloca en el slot `placeholder`:

```html
<sf-include src="/parts/news/">
  <div slot="placeholder"><p>Cargando noticias…</p></div>
</sf-include>
```

## Estados

### Carga

`lines` • por defecto `3` • [guía](#atributos)

Por defecto, durante la carga del componente se dibuja [esqueleto](/es/smart/feedback/skeleton/) de `lines` filas: entre 1 y 20, por defecto 3, la última es más corta; sin nombre accesible, el componente mantiene el esqueleto. El esqueleto de la ranura `placeholder` reemplaza al esqueleto.

La plantilla se vuelve a cargar y al volver a cargar. Si la altura de la parte es conocida, asigne su valor a la variable `--sf-include-min-block-size`, para que la página no se desplace cuando la parte llegue.

:::example {id="smart-components/include/state-loading" label="Plantilla de cuatro líneas"}
:::

### Error

Fallo de red, denegación de CORS o respuesta fuera del rango 200–299 muestran una sola línea: una icono, el mensaje «No se pudo cargar esta parte de la página» y un botón «Reintentar», que activa `refresh()`.

:::example {id="smart-components/include/state-error" label="La dirección no respondió"}
:::

## Comportamiento

### Momento de carga

`load` define cuándo se realiza la solicitud:

- `now` (por defecto) — inmediatamente, al momento en que el elemento aparece en la página;
- `view` — una vez, cuando el bloque se acerca al pantalla a menos de 200 px. Allí donde el navegador no puede monitorear la visibilidad, parte se carga inmediatamente.

```html
<sf-include src="/parts/news/"></sf-include>
<sf-include src="/parts/reviews/" load="view"></sf-include>
```

### Lo que se inserta

La respuesta se lee como texto e inserta como HTML; al documento completo se le aplica `<body>`.

- ** Los scripts no se cumplen.** Código de `<script>`, procesadores como `onclick` y direcciones `javascript:` se limpian. Sólo se deja una JSON con configuración (`<script type="application/json" data-sf-settings>`): lee estos componentes de la parte. El comportamiento se traslada a los componentes y no a los scripts de la parte.
- **Los componentes están en marcha.** Los componentes Smart, los componentes de las clases y los soportes se cargan y pintan como en el resto de la página.
- **Esto no es limpieza HTML.** Parte 4 - Diseño propio del sitio. HTML De la fuente no segura, pase a través [`SF.sanitizeHtml`](/es/guide/functions/text/sanitize-html/).

### Solicitud

El componente realiza `fetch(src)` con `credentials: 'same-origin'` y con título `Accept: text/html`. La dirección de su sitio web se carga desde el cookie de la página; la de un sitio ajeno solo si el servidor de éste lo permite mediante CORS, y sin cookie. El pedido siempre es uno: un nuevo `src` o `refresh()` anula el anterior, y la eliminación de un elemento también. Quien puede ver parte lo decide el servidor: éste entrega marcado o rechaza con estado.

### Reintento

`refresh()` vuelve a cargar el fragmento y devuelve una promesa con el resultado: `{outcome: 'applied'}`, `{outcome: 'refused', reason}` con el motivo `no-src`, `network` o `http`, o bien `{outcome: 'cancelled'}` si otra carga ha sustituido a la anterior o se ha quitado el elemento. Un botón de la página puede iniciarlo sin JavaScript adicional: `data-sf-action="<id>.refresh"`.

### Eventos

- `sf-include-loaded` — `{src, status}`: parte ya en la página, el oyente la encuentra dentro del elemento.
- `sf-include-load-failed` — `{src, status, reason}`: `reason` — `network` (`status` igual a `null`) o `http` (`status` — código de respuesta del servidor).

```js
document.querySelector('#news').addEventListener('sf-include-load-failed', (event) => {
  console.warn('Las noticias no se cargaron.', event.detail.status);
});
```

## Accesibilidad

- Mientras se carga la parte, el área muestra `aria-busy="true"`.
- El mensaje de error aparece en una región de estado con anuncios no intrusivos para que lo lea el lector de pantalla.
- Si el foco estaba en el botón "Repetir", al cargar nuevamente permanece dentro del área del componente.
- Los títulos y referencias de la sección deben mantener la estructura de la página: la sección se incorpora al documento como una marcación habitual.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `src` | cadena | vacío | — | Dirección del componente: página del servidor propio del sitio que responde con HTML. Por defecto, el mismo origen; otro solo si el servidor lo permite mediante CORS. Una nueva dirección carga un nuevo componente; vacío no solicita nada y permanece en estado de reserva. |
| `load` | cadena | `now` | `now`, `view` | Cuándo se carga el fragmento. `now`: en cuanto se incorpora el elemento a la página. `view`: una sola vez, cuando el elemento está a menos de 200 px del área visible (mediante IntersectionObserver). Si el navegador no lo admite, la carga es inmediata. |
| `lines` | entero | `3` | de 1; a 20 | ¿Cuántas filas de texto dibuja el esqueleto mientras se carga parte del contenido, si la página no ha proporcionado su plantilla. |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `refresh()` | objeto | Vuelve a cargar `src` inmediatamente, independientemente de lo que indique `load`. Responde `applied` cuando parte de la carga llega; `refused {reason: no-src \| network \| http}` cuando no hay direcciones o la carga falla; `cancelled` cuando se produce una nueva carga (otro `src`, otro `refresh`) o cuando el elemento se elimina. Se activa desde el botón «Reintentar» en estado de error. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-include-loaded` | `{ src: string, status: number }` | El fragmento se ha cargado y se ha insertado en la página. `src` es la dirección tal como se indicó y `status`, el estado HTTP. El evento se emite después de insertar el marcado, por lo que el controlador ya puede acceder a él dentro del elemento. |
| `sf-include-load-failed` | `{ src: string, status: number\|null, reason: "network" \| "http" }` | La carga ha fallado. `reason` vale `network` si la solicitud ha fallado o si otro origen ha denegado el acceso mediante CORS (en ese caso `status` vale `null`). Vale `http` si el servidor ha devuelto un código fuera del intervalo 200–299 (`status` contiene ese código). El elemento muestra el error y permite reintentar. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-include>`, contrato `smart.include` versión `1.2.4` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente aparece una plantilla «bloque» (el servidor escribe `data-sf-skeleton="block"`); mientras espera datos, el componente muestra su apariencia. Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | No tiene función para el hablante de pantalla; el nombre del componente se establece por sí mismo; desde el teclado: `Tab` llega hasta «Repetir» cuando aparece el error; `Enter` o `Barra espaciadora` presionan «Repetir». |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/include` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-include` |

## Véase también

- [Esqueleto](/es/smart/feedback/skeleton/) — plantilla predeterminada.
- [Tipo de animación](/es/utilities/animation/animation-type/) — aparición del bloque al aparecer en la pantalla.
