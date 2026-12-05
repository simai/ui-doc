---
title: "Resaltado de código"
description: "Resalta el sintaxis en bloques de código y agrega un panel con el lenguaje y la copia."
profile: reference
---

# Resaltado de código

:badge[sf-highlight]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

El resaltado de código aplica colores de sintaxis a los bloques `pre code`. La barra superior indica el lenguaje y ofrece un botón para copiar el código. Úsalo para ejemplos de código en documentación o interfaces para desarrolladores. Para un identificador breve en un párrafo basta con el elemento `code`.

## Ejemplo

:::example {id="components/highlight/overview" label="Bloque de código con resaltado de sintaxis"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `<pre><code data-lang="html">` con el texto del código. El script construye alrededor de él una envoltura `sf-highlight sf-code-surface`, un panel y una barra de desplazamiento; no es necesario escribirlos manualmente.

- Indica el lenguaje mediante `data-lang` o la clase `language-*` en `code`. Se incluyen `xml` (también `html`), `css`, `scss`, `javascript` (`js`), `typescript` (`ts`), `json`, `bash` (`sh`, `shell`), `php`, `python`, `sql`, `yaml` (`yml`), `markdown` (`md`), `blade`, `dotenv` (`env`), `1c` y `plaintext` (`text`).
- Los espacios en blanco y las líneas vacías al principio y al final del código los elimina el script.
- El código dentro de `code` envuélvalo: `&lt;` en lugar de `<`.
- El bloque se desplaza horizontalmente y no rompe líneas largas hasta que el usuario activa el salto mediante el botón en la barra; el código siempre se muestra de izquierda a derecha, incluso en una página con texto que fluye de derecha a izquierda.

## Variantes

### Panel

`data-chrome` en `code` o en la envoltura define el panel sobre el código: `auto` (por defecto) — el nombre del lenguaje y el botón de copia; `none` — solo el código, para fragmentos cortos dentro del texto; `static` — sin panel ni envoltura de desplazamiento, cuando la página los construye ella misma. El bloque `static` el marco no proporciona desplazamiento ni foco: una larga cadena desde el teclado puede leerse solo si la página otorga al bloque `tabindex="0"` y desplazamiento, como en el ejemplo.

:::example {id="components/highlight/chrome" label="Bloque con panel y sin panel"}
:::

### Nombre del archivo

`data-title` en `code`, en `pre` o en la capa pone el nombre del archivo en lugar del nombre del idioma; el resaltado sigue aplicándose a `data-lang`. En el bloque del terminal (`sf-highlight--terminal`) el nombre del archivo aparece en lugar de su etiqueta, el icono permanece.

:::example {id="components/highlight/title" label="Nombre del archivo en el panel"}
:::

### Traslado de líneas largas

Junto al botón de copia, la barra incluye otro botón para alternar entre desplazamiento horizontal (predeterminado) y ajuste de las líneas largas. La página no necesita un control adicional encima del bloque.

`data-wrap="true"` en la capa del bloque incluye el salto inmediato, `data-wrap-control="none"` elimina el botón por completo — para bloques donde el salto no es apropiado. El botón presionado informa a través de `aria-pressed`, y su nombre accesible puede establecerse con un texto personalizado en `data-wrap-label`.

:::example {id="components/highlight/wrap" label="Traslado de líneas largas"}
:::

### Números de fila

Aplica `data-lines` a `code` para numerar las líneas. Cada línea ocupa una fila con el número en su propia columna y el código al lado. `data-lines="false"` desactiva la numeración. La primera línea lleva el número uno por defecto. Usa `data-start` para indicar el número de la primera línea si muestras un fragmento de un archivo mayor. Los números se excluyen de la selección, así que al copiar un fragmento solo se copia el código.

:::example {id="components/highlight/line-numbers" label="Números de fila"}
:::

### Idioma

El lenguaje del conjunto se resalta mediante su gramática. Si el lenguaje no está en el conjunto o no está especificado, el código se muestra como texto común sin resaltado, y el panel muestra el nombre especificado en `data-lang`. El atributo `data-highlight-state` en la capa toma los valores `ready` y `unsupported`.

:::example {id="components/highlight/fallback" label="Lenguaje conocido y desconocido"}
:::

## Accesibilidad

- El botón de copiado obtiene el nombre «Copiar código» en el idioma de la página, y el resultado se carga en la zona oculta de estado. Sus propios textos se definen en `data-copy-label` y `data-copy-success` en `code` o en la capa.
- El área de desplazamiento obtiene el foco desde la tecla: se puede leer la línea larga con las flechas.
- Los números de línea se ocultan a las tecnologías de asistencia para que el lector de pantalla lea únicamente el código.
- No transmita el significado solo a través del color de resaltado: el código se lee incluso sin él.
- En modo de alta contraste, la superficie obtiene un borde del color del texto del sistema.

## JavaScript

El script resalta los bloques `pre code` al cargar la página y también cuando se añaden más tarde. El objeto `SF.Highlight` ofrece dos funciones:

- `SF.Highlight.highlight(code)` — resalta un elemento `code` si aún no está resaltado; devuelve una promesa con `true`.
- `SF.Highlight.refresh(target, source)` vuelve a aplicar el resaltado a todos los bloques dentro de `target`. Si le pasas la cadena `source`, la usa como nuevo texto de código. Devuelve una promesa con la lista de bloques.

```js
const block = document.querySelector('#snippet');
await SF.Highlight.refresh(block, 'const total = price * count;');
```

El componente no emite eventos. El motor de resaltado está disponible como `window.hljs`. El componente lo registra con el nombre `hljs` y `SF.Loader.ready('hljs', callback)` ejecuta la función cuando se completa el registro. `SF.Loader` está disponible cuando `window` recibe el evento `sf-loader-init`.

## Clases

**`sf-highlight`**

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-highlight` |
| Partes | `sf-highlight__head`, `sf-highlight__language`, `sf-highlight__language-text`, `sf-highlight__status`, `sf-highlight__wrap`, `sf-highlight__wrap-toggle` |
| Modificadores | `sf-highlight--terminal`, `sf-highlight--wrap` |

**`sf-code-surface`**

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-code-surface` |
| Partes | `sf-code-surface__scroll` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-code-surface`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-highlight-radius` | Radio de las esquinas del bloque de código. El elemento que lo contiene, por ejemplo un mensaje de chat, puede asignarle su propio radio. | `var(--sf-radius--surface)` |
| `--sf-highlight-background-color` | Relleno del bloque de código bajo la cabecera y el código. | `var(--sf-surface-container)` |
| `--sf-highlight-color` | Color del texto del bloque de código allí donde no hay un color asignado a parte del código. | `var(--sf-on-surface)` |
| `--sf-highlight-border-color` | Color de la línea del marco del bloque y de la línea bajo su encabezado. | `var(--sf-outline-variant)` |
| `--sf-highlight-border-width` | Grosor del borde del bloque y de la línea situada bajo su cabecera. | `var(--sf-px)` |

```css
.sf-code-surface {
  --sf-highlight-radius: 0;
}
```

## Véase también

- [Copiar al portapapeles](/es/components/actions/clipboard/)
- [Documentación](/es/components/content/doc/)
- Recetas: [Copiar al portapapeles](/es/recipes/notify/copy/).
