---
title: "Código de verificación"
description: "Acepta un código único en un campo y lo muestra por celdas."
profile: reference
---

# Código de verificación

:badge[sf-verification]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

El campo de verificación recibe un código de un solo uso procedente de un mensaje o una aplicación y presenta un carácter en cada celda. Bajo las celdas hay un único campo nativo. Por eso, el pegado, el autocompletado desde un mensaje, los gestores de contraseñas y los lectores de pantalla trabajan con el código completo.

## Ejemplo

:::example {id="components/verification/overview" label="Código de seis dígitos" preview=sandbox log="verification:complete" log_console=true log_open=false}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `div.sf-verification-form` contiene la etiqueta `label.sf-verification-form-label`, el bloque `sf-verification` con `input.sf-verification-input` y el texto de ayuda `sf-verification-form-hint`.

- Capa `sf-verification-form` con clase de tamaño contiene configuraciones: `data-length` — número de caracteres (por defecto 6, no más de 12), `data-mode` — qué caracteres puede ingresar el campo. El script del componente encuentra los códigos según `.sf-verification-form`.
- `sf-verification` Con el mismo clase de tamaño — marco de celdas. El script agrega automáticamente celdas a él. `sf-verification-cell` Y las oculta de las tecnologías de asistencia.
- Un `input.sf-verification-input` con `type="text"` almacena el código completo. Es transparente y se coloca sobre las celdas. El script le asigna `maxlength` según la longitud del código, `autocomplete="one-time-code"`, y para el código digital — `inputmode="numeric"`, si no los hay.
- La etiqueta es un `label` cuyo `for` apunta al `id` del campo. Coloca el texto de ayuda junto a la etiqueta, fuera de ella, y asócialo con el campo mediante `aria-describedby`. Así el lector de pantalla usa solo la etiqueta como nombre y lee el texto de ayuda como descripción.
- La etiqueta y la sugerencia no son obligatorias, pero sin etiqueta el botón necesita `aria-label`.
- `sf-verification-separator` — una línea corta entre grupos de celdas, mientras que `sf-verification-form-wrap` — el marcado anterior con un campo separado para cada celda; CSS la dibuja actualmente, por lo que no se necesitan para la nueva marcación.

## Variantes

### Apariencia

`sf-verification--filled` · [Referencia](#clases)

Sin modificador, un borde separa las celdas. `sf-verification--filled` en `sf-verification` las distingue mediante un fondo tonal. Cuando el campo tiene el foco, las celdas adoptan el color de la superficie y un borde. En ambas variantes, la celda que recibirá el siguiente carácter se destaca con el color principal.

:::example {id="components/verification/styles" label="Celdas con borde y celdas con relleno"}
:::

### Tamaño

`sf-verification--size-1/3`, `sf-verification--size-1/2`, `sf-verification--size-1`, `sf-verification--size-2`, `sf-verification--size-3` · [Referencia](#clases)

Hay cinco niveles de tamaño, de `sf-verification--size-1/3` a `sf-verification--size-3` en el marco, con los `sf-verification-form--size-*` correspondientes en el contenedor. Cada celda tiene la altura de un botón o campo del mismo nivel: 28, 32, 40, 48 y 56 px, o 24, 28, 36, 44 y 52 px en el teléfono. El tamaño cambia tanto la celda como el texto. Usa el mismo nivel que en los demás campos del formulario.

:::example {id="components/verification/sizes" label="Tamaños del código"}
:::

### Caracteres

`data-mode="numeric"` (por defecto) deja solo dígitos, `data-mode="alphanumeric"` — letras latinas y dígitos, cualquier otro valor — todos los símbolos excepto espacios. El script innecesario se elimina al introducir o pegar.

Su alfabeto sin símbolos similares (sin 0, O, 1 y I), la conversión de letras a mayúsculas y el separador de grupos «3 + 3» está disponible en [campo inteligente de código](/es/smart/forms/code-input/): los atributos `charset`, `uppercase` y `groups`.

:::example {id="components/verification/modes" label="Caracteres"}
:::

### Longitud

`data-length` define el número de celdas y el límite de entrada. Sin él, la longitud se obtiene del campo `maxlength`, y sin ambos, seis caracteres.

:::example {id="components/verification/length" label="Códigos de cuatro y seis caracteres"}
:::

## Estados

El campo nativo controla el foco y el estado deshabilitado. Una clase en el contenedor indica los errores. El componente dibuja su propio cursor de texto.

### Error

La clase `error` en la capa colorea las celdas y la sugerencia con el color de error. Asocie la sugerencia con texto de error al campo mediante `aria-describedby`, el campo obtiene `aria-invalid="true"`. Tan pronto como la persona comienza a introducir de nuevo el código, el script quita la clase y `aria-invalid`.

:::example {id="components/verification/state-error" label="Código incorrecto"}
:::

### Desactivado

El `disabled` nativo en el campo apaga las celdas; el campo no recibe enfoque ni se envía con el formulario.

:::example {id="components/verification/state-disabled" label="Código deshabilitado"}
:::

### Foco

El foco se muestra en la celda que recibirá el siguiente carácter. Al hacer clic o llegar con Tab se aplica el mismo aspecto, como en los campos de texto. El borde adopta el color de foco y un grosor de 2 px hacia el interior. No se dibuja un anillo exterior ni cambian las dimensiones de la celda. Haz clic en el campo del ejemplo o llega con Tab para probarlo.

:::example {id="components/verification/state-focus" label="Código con foco"}
:::

## Accesibilidad

- El código se introduce en un solo campo: el lector de pantalla lo lee en su totalidad, no por celdas. Las celdas están ocultas de las tecnologías de asistencia.
- `autocomplete="one-time-code"` permite al teléfono insertar el código del mensaje; la inserción desde el búfer también coloca el código completo.
- Los dígitos del código siempre van de izquierda a derecha, incluso al escribir de derecha a izquierda.
- La sugerencia indica cuántos caracteres introducir y dónde obtener el código; informe los errores como texto.
- En modo de colores forzados, las celdas y el marco de enfoque se dibujan con colores del sistema.

## JavaScript

Cuando se introduce el último carácter, se produce un evento pop-up en la capa `verification:complete`; `detail.value` — el código introducido. El componente no envía la forma: esto lo resuelve la aplicación.

:::example {id="components/verification/complete" label="Comprobar el código" preview=sandbox log="verification:complete" log_open=true}
:::

`SF.Verification` proporciona tres funciones; `target` — la capa o cualquier elemento dentro de ella:

| Método | Descripción |
| :--- | :--- |
| `SF.Verification.getValue(target)` | devuelve el código introducido, filtrado según `data-mode` |
| `SF.Verification.setValue(target, value)` | Registra el código, vuelve a dibujar las celdas y devuelve `true`; para el código completo crea `verification:complete` |
| `SF.Verification.initAll(root)` | Conecta los códigos dentro de `root`; los nuevos códigos en la página los carga el script mismo |

## Clases

**`sf-verification`**

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-verification` |
| Partes | `sf-verification-cell`, `sf-verification-cells`, `sf-verification-input`, `sf-verification-separator` |
| Modificadores | `sf-verification--filled` |
| Tamaños | `sf-verification--size-1`, `sf-verification--size-1/2`, `sf-verification--size-1/3`, `sf-verification--size-2`, `sf-verification--size-3` |

**`sf-verification-form`**

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-verification-form` |
| Partes | `sf-verification-form-hint`, `sf-verification-form-label`, `sf-verification-form-wrap` |
| Modificadores | `sf-verification-form--filled` |
| Tamaños | `sf-verification-form--size-1`, `sf-verification-form--size-1/2`, `sf-verification-form--size-1/3`, `sf-verification-form--size-2`, `sf-verification-form--size-3` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-verification`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-verification-background-color` | Relleno de la celda en estado inactivo: superficie en forma de bordered, relleno tonal en forma de filled; en el código, filled en estado de foco, errores y campo no accesible propios. | `var(--sf-transparent)`; depende de la apariencia |
| `--sf-verification-border-color` | Contorno de la celda en estado inactivo; al pasar el cursor, en la celda actual, en error o en un campo no accesible, suyo, en el código filled no lo tiene. | `var(--sf-outline)` |
| `--sf-verification-border-width` | Grosor del borde de la celda. | `var(--sf-px)` |
| `--sf-verification-radius` | Radio de las esquinas de las celdas y del anillo de foco que las rodea. | `var(--sf-radius--ui)` |
| `--sf-verification-color` | Color de los símbolos en las celdas; el de error y del campo no accesible. | `var(--sf-on-surface)` |
| `--sf-verification-cell-size` | Anchura y altura de la celda; si se especifica, igual en todos los tamaños. | `var(--sf-ui-1--control-height)`; depende del tamaño |
| `--sf-verification-gap` | Espacio entre celdas. | `var(--sf-space-1/3)` |
| `--sf-verification-invalid-border-color` | Borde de la celda cuando el código es incorrecto. | `var(--sf-error)` |

```css
.sf-verification {
  --sf-verification-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de las reglas base del bloque (`.sf-verification`, `.sf-verification-form`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-verification--border-width` | `var(--sf-verification-border-width, var(--sf-px))` | `border-width` |
| `--sf-verification--cell-size` | `var(--sf-verification-cell-size, var(--sf-ui-1--control-height))` | `flex`, `min-width`, `min-inline-size`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-verification--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-verification--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-verification--gap` | `var(--sf-verification-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-verification--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-verification--size-1/2`: `var(--sf-text-height-1/2)` | `line-height`, `height`, `block-size` |
| `--sf-verification--radius` | `var(--sf-verification-radius, var(--sf-radius--ui))` | `border-radius` |

## Véase también

- [Campos de texto](/es/components/forms/inputs/)
