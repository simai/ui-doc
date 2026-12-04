---
title: "Copiar al portapapeles"
description: "Copia el valor o el texto del elemento al búfer de intercambio y informa el resultado."
profile: reference
---

# Copiar al portapapeles

:badge[sf-clipboard]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

Un botón puede copiar al portapapeles un valor predefinido o el texto de otro elemento, como un comando, una clave o un código de pedido. Colócalo junto al texto que se va a copiar. El componente Smart [Botón de copia](/es/smart/actions/copy-button/) genera el marcado por ti. El texto también debe quedar visible para que se pueda seleccionar y copiar a mano. El componente Smart incluye la etiqueta y la ayuda contextual.

## Ejemplo

:::example {id="components/clipboard/overview" label="Copiar un comando"}
:::

## Marcado

El marcado mínimo se muestra en el ejemplo anterior: un botón nativo `<button type="button">` con icono `sf-icon` y un atributo que indica que debe copiarse. Cualquier botón con este atributo se copia; no es necesario una clase especial para la copia. El aspecto del botón se define mediante clases de botón: sin ellas, el botón se dibuja como un botón original del navegador. A lado del texto, usa un icono de botón sin fondo `sf-icon-button sf-icon-button--icon sf-icon-button--plain`.

- `data-sf-copy` — valor propio: `data-sf-copy="PED-2048"`.
- `data-sf-copy-target` contiene el `#id` del elemento cuyo texto se copia por completo. Para `<input>` y `<textarea>` se toma `value`. En un bloque de código se copia el texto sin números de línea. Si defines ambos orígenes, la copia devuelve un error.
- Los mismos atributos funcionan en `sf-button` y `sf-button-icon`.
- El botón sin texto visible necesita `aria-label`, que indica que se copia: «Copiar código del pedido».
- Los mensajes definen `data-success` y `data-error`; sin ellos, se escucha «Copiado». Para el hablador de pantalla, el texto se muestra en el elemento de `data-status="#id"`, y sin él, en la zona de estado invisible creada después del botón.
- `data-duration` define, después de cuántos milisegundos el icono vuelve a su estado inicial: entre 1000 y 10000, por defecto 2000.

## Variantes

### Apariencia

Botón de copia — botón normal. Al lado del texto, en el bloque de código y en el campo de toma [botón de icono sin fondo](/es/components/actions/icon-buttons/#sin-fondo) `sf-icon-button--plain`: no hay fondo, en estado de reposo el icono está desvanecido, al pasar el cursor el icono es normal, al hacer clic el icono es principal. Si el botón está entre otras acciones en la barra, forme él como botón de icono con fondo o como [botón](/es/components/actions/buttons/) con etiqueta: el comportamiento es el mismo.

:::example {id="components/clipboard/appearance" label="Apariencia"}
:::

### Tamaño

Los tamaños se definen mediante las clases de la etiqueta de la acción de copiar: para la etiqueta de icono, se usan `sf-icon-button--size-1/3`, `--size-1/2`, `--size-1`, `--size-2` y `--size-3`, según la escala lineal de altura. En la fila con el tamaño `1/2`, utilice la etiqueta de tamaño `1/2`.

:::example {id="components/clipboard/sizes" label="Tamaño de la etiqueta del botón de copiar"}
:::

### Posición

`sf-clipboard--overlay` · [Referencia](#clases)

`sf-clipboard--overlay` aprieta el botón al ángulo superior derecho del bloque de texto en varias líneas; al bloque le es necesario `position: relative` (utilidad `relative`). Para una sola línea — comandos, código, enlace — el botón se coloca en el flujo después del texto: línea `flex items-cross-center gap-1/2`, botón en la última.

:::example {id="components/clipboard/position" label="Botón sobre un bloque y en una fila"}
:::

## Estados

### Copiar al portapapeles

Mientras se realiza la carga en el búfer, el script asigna al botón `aria-disabled="true"`: un nuevo clic no produce efecto. Después de la carga, el atributo se quita.

Mientras tanto, el botón parece deshabilitado. El icono se atenúa, el botón no reacciona al pasar el puntero ni al pulsarlo y el cursor conserva su forma habitual. El foco permanece en el botón.

:::example {id="components/clipboard/state-pending" label="Copiar al portapapeles"}
:::

### Resultado

Si la copia se realiza correctamente, el icono cambia a `check` durante 2 segundos y el lector de pantalla anuncia sin interrumpir el texto de `data-success` («Copiado» de forma predeterminada). Si falla, el icono cambia a `error` y el texto de `data-error` aparece encima del botón. Si el navegador impide escribir en el portapapeles, el script selecciona el texto de origen e indica «Texto seleccionado: pulsa Ctrl+C» (⌘C en Mac). Los elementos contiguos conservan su posición. Prueba los botones del ejemplo. El segundo carece de origen y muestra el error.

:::example {id="components/clipboard/state-result" label="Éxito y fracaso en la copia"}
:::

## Accesibilidad

- Use native `<button>`: obtiene el foco y se activa con Enter y espacio.
- El nombre accesible indica el objeto: «comando Copiar», en lugar de «Copiar».
- La región de estado recibe `role="status"`, `aria-live="polite"` y `aria-atomic="true"`: el lector de pantalla lee el resultado.
- El nombre del botón sin etiqueta muestra una sugerencia del marco al pasar el cursor y al enfocar; el atributo `title` no es necesario.
- El texto copiado sigue visible y se puede seleccionar en la página.
- En modo de alta contraste, la etiqueta y el anillo de foco adoptan los colores del sistema.
- El botón sobre el bloque está en el extremo final y se refleja al escribir de derecha a izquierda.

## JavaScript

El script conecta los botones con `data-sf-copy` y `data-sf-copy-target` al cargar la página y los botones agregados posteriormente. El objeto `SF.Clipboard` proporciona tres funciones:

- `SF.Clipboard.bind(button)` — conecta manualmente el botón;
- `SF.Clipboard.copy(button)` — copia el valor del botón, como al hacer clic;
- `SF.Clipboard.unbind(button)` — desactiva el botón y elimina la zona de estado creada.

La copia se realiza a través de `navigator.clipboard` en una página protegida, y si no está disponible, a través de un campo temporal oculto. La misma funcionalidad sin botón la ejecuta la función `SF.copyText`.

El botón envía eventos pop-up:

| Evento | Cuando | `detail` |
| :--- | :--- | :--- |
| `sf:copy-success` | el valor se ha registrado en el búfer | `method` contiene `native` o `legacy`. `text` contiene el texto copiado. |
| `sf:copy-error` | el valor no se ha registrado | `code` — `missing_source`, `missing_target`, `ambiguous_source`, `empty_source` o `denied` (el navegador no permitió grabar) |

La página escucha ambos eventos y escribe la etiqueta debajo del botón, indicando que se copió o el motivo por el cual no se logró.

:::example {id="components/clipboard/events" label="Eventos de copia" preview=sandbox log="sf:copy-success sf:copy-error" log_open=true}
:::

El componente registra la clase `Copy`, que agrega un botón a partir de los parámetros (`text`, `copy`, `done`, `error`, `label`, `size`, `type`, `scheme`). `SF.Loader` se muestra al evento `sf-loader-init` en `window`; `SF.Loader.ready('Copy', callback)` transmite la clase cuando está registrado.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Copy', (Copy) => {
  const copy = new Copy({param: {copy: 'PED-2048', label: 'Copiar código de pedido', done: 'El código del pedido se copió'}});
  document.querySelector('#order').append(copy.render());
}));
```

## Clases

| Tipo | Clases |
| :--- | :--- |
| Partes | `sf-clipboard-fallback`, `sf-clipboard-holder`, `sf-clipboard-name`, `sf-clipboard-result`, `sf-clipboard-status` |
| Modificadores | `sf-clipboard--overlay` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

La tabla muestra cómo se define el aspecto del componente. Los modificadores asignan valores a las variables y el componente los lee. Estas variables son internas y tanto sus nombres como su funcionamiento pueden cambiar. Para personalizar el aspecto del proyecto, usa los tokens compartidos. Para modificar en profundidad el aspecto de un componente Smart, usa su plantilla (consulta [Variables del componente](/es/guide/components/what-is/#variables-del-componente)). El valor predeterminado procede de la regla base del bloque (`.sf-clipboard`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-clipboard--box` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-clipboard--size-1/3:not(.sf-button):not(.sf-icon-button)`: `var(--sf-ui-1/3--control-height)` | `--sf-clipboard--overlay-box`, `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-clipboard--icon` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-clipboard--size-1/3:not(.sf-button):not(.sf-icon-button)`: `var(--sf-text-height-1/3)` | `--sf-clipboard--overlay-glyph`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-clipboard--overlay-box` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-clipboard--overlay`: `var(--sf-clipboard--box, var(--sf-ui-1--control-height))` | `top`, `inset-block-start`, `inset-inline-end` |
| `--sf-clipboard--overlay-glyph` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-clipboard--overlay`: `var(--sf-clipboard--icon, var(--sf-text-height-1))` | `inset-inline-end` |
| `--sf-clipboard--overlay-inset` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-clipboard--overlay`: `var(--sf-clipboard-overlay-inset, var(--sf-space-2))` | `top`, `inset-block-start`, `inset-inline-end` |

## Véase también

- [Botón de copia](/es/smart/actions/copy-button/) — componente Smart: copia el contenido de otro elemento y informa sobre el resultado
- [Botones de icono](/es/components/actions/icon-buttons/)
- [Resaltado de código](/es/components/content/highlight/)
