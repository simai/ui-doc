---
title: "Roles de color"
description: "Los roles de color nombran el uso de un color y lo vinculan con un tono de la paleta para cada tema."
---

# Roles de color

Los roles de color nombran el uso de un color y lo vinculan con un tono de la paleta para cada tema. Permiten utilizar el mismo marcado en los temas claro y oscuro.

## Qué es un rol de color

Un **rol de color** es un token que expresa la función del color, como «énfasis principal», «fondo de región», «texto sobre fondo de error» o «borde de control». Vincula esa función con un tono concreto en cada tema.

Los componentes y las utilidades utilizan roles. El botón solicita `--sf-primary` y el tema determina el tono concreto.

Los estados de puntero, selección y pulsación tienen roles propios (`-hover`, `-active`, `-state-*`). Puedes aplicarlos con una propiedad CSS o una utilidad, sin añadir un elemento superpuesto.

## Rol, contenido y contenedor

Cada rol de color es una **familia** con la misma estructura para `primary`, `secondary`, `tertiary`, `success`, `warning`, `error` e `info`. Este es el ejemplo de `primary`:

| Función | Uso | Tema claro | Tema oscuro |
|:---|:---|:---|:---|
| `--sf-primary` | Relleno intenso, texto e iconos de énfasis | Tono 40 | Tono 80 |
| `--sf-primary-hover` / `-active` | Los mismos elementos al pasar el puntero o pulsar | 35 / 30 | 85 / 90 |
| `--sf-on-primary` | Texto e iconos sobre `--sf-primary` | Blanco | Tono 20 |
| `--sf-primary-container` | Contenedor de baja intensidad en el tono del rol | Tono 50, 12 % | Tono 50, 24 % |
| `--sf-primary-container-hover` / `-active` | Contenedor al pasar el puntero o pulsar | 16 % / 20 % | 28 % / 32 % |
| `--sf-on-primary-container` | Texto e iconos sobre el contenedor | Tono 10 | Tono 90 |
| `--sf-on-primary-container-graphic` | Gráficos grandes sobre el contenedor | Tono 50 | Tono 60 |
| `--sf-primary-state-hover` / `-select` / `-active` | Capa de estado sobre cualquier superficie | Tono 50: 4 / 8 / 12 % | Tono 90: 4 / 8 / 12 % |
| `--sf-primary-container-strong` | Superposición intensa en el tono del rol | Tono 50, 24 % | Tono 90, 24 % |
| `--sf-primary-outline` | Borde en el tono del rol | Tono 50 | Tono 60 |

Reglas del sistema:

- **Utiliza la pareja de fondo y contenido.** Sobre `--sf-primary` utiliza `--sf-on-primary` y sobre `--sf-primary-container`, `--sf-on-primary-container`. Cada par conserva el contraste en ambos temas. Una combinación de familias distintas, como `--sf-on-surface` sobre `--sf-primary`, puede funcionar en uno y fallar en el otro.
- **El rol intenso y el contenedor ofrecen dos intensidades del mismo color.** Reserva el relleno intenso para la acción principal de la pantalla y utiliza el contenedor para un botón tonal, un indicador de estado o una fila seleccionada.
- **El contenedor es translúcido.** Su fondo superpone el tono 50 a la superficie. Así se distingue por igual sobre una página blanca, un fondo gris o un panel elevado. Consulta [Transparencia](/es/guide/colour/transparency/).
- **El tema oscuro tiene su propia combinación de tonos.** El rol intenso es más claro (tono 80) y el texto que se lee sobre él, más oscuro (tono 20). Esta combinación mantiene la legibilidad.

El botón ilustra cómo utiliza los roles un componente:

| Apariencia del botón | Fondo | Texto e iconos |
|:---|:---|:---|
| Relleno (`default`) | `--sf-primary` | `--sf-on-primary` |
| Tonal (`tonal`) | `--sf-primary-container` | `--sf-on-primary-container` |
| Con contorno (`outline`) o transparente (`ghost`) | Transparente | `--sf-primary` |
| Deshabilitado, con relleno o tonal | `--sf-surface-disabled` | `--sf-on-surface-disabled` |

La opción `scheme` selecciona la familia. Por ejemplo, `scheme="primary"` utiliza la familia primaria y `scheme="on-surface"`, el contenido neutro. Consulta [Opciones compartidas de los componentes](/es/guide/components/settings/#opciones-compartidas-de-los-componentes).

Las muestras utilizan variables de la versión actual. Cambia de tema en los ajustes de la documentación. El fondo y el texto de las tarjetas cambiarán automáticamente porque utilizan roles.

:::example {label="Pares"}
```html
<div class="sf-doc-color-role-grid">
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-primary); --sf-doc-role-color: var(--sf-on-primary)">
        <strong>Primary</strong>
        <code>--sf-primary / --sf-on-primary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-secondary); --sf-doc-role-color: var(--sf-on-secondary)">
        <strong>Secondary</strong>
        <code>--sf-secondary / --sf-on-secondary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-tertiary); --sf-doc-role-color: var(--sf-on-tertiary)">
        <strong>Tertiary</strong>
        <code>--sf-tertiary / --sf-on-tertiary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-info); --sf-doc-role-color: var(--sf-on-info)">
        <strong>Info</strong>
        <code>--sf-info / --sf-on-info</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-success); --sf-doc-role-color: var(--sf-on-success)">
        <strong>Success</strong>
        <code>--sf-success / --sf-on-success</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-warning); --sf-doc-role-color: var(--sf-on-warning)">
        <strong>Warning</strong>
        <code>--sf-warning / --sf-on-warning</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-error); --sf-doc-role-color: var(--sf-on-error)">
        <strong>Error</strong>
        <code>--sf-error / --sf-on-error</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-page); --sf-doc-role-color: var(--sf-on-surface)">
        <strong>Surface 0</strong>
        <code>--sf-surface-page / --sf-on-surface</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-container); --sf-doc-role-color: var(--sf-on-surface)">
        <strong>Surface Container</strong>
        <code>--sf-surface-container / --sf-on-surface</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-inverse); --sf-doc-role-color: var(--sf-on-surface-inverse)">
        <strong>Surface Inverse</strong>
        <code>--sf-surface-inverse / --sf-on-surface-inverse</code>
    </div>
</div>
```
```css
.sf-doc-color-role-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
  gap: 1rem;
}

.sf-doc-color-role {
  display: grid;
  gap: .5rem;
  padding: 1.25rem;
  border-radius: 1rem;
  color: var(--sf-doc-role-color);
  background: var(--sf-doc-role-background);
}

.sf-doc-color-role code {
  color: inherit;
  overflow-wrap: anywhere;
}
```
:::

## Roles de énfasis

- **Primary** identifica la acción más importante o el estado seleccionado. Limita el énfasis primario a uno o dos elementos por pantalla para que sigan destacando.
- **Secondary** es una versión más tenue de la familia primaria. Sirve para elementos frecuentes, como opciones de menú, pestañas o botones en listas.
- **Tertiary** contrasta con la familia primaria y destaca elementos especiales sin competir con la acción principal. También colorea los enlaces visitados y el fondo del código.

Los tres roles crean una jerarquía: primario para lo principal, secundario para lo frecuente y terciario para lo especial.

La ilustración muestra el uso del rol primario y su pareja `on-primary`:

![Ejemplos del rol primary: botón principal, pestaña seleccionada y mensaje propio en un chat](/es/guide/colour/assets/role-primary-usage.png){ratio=auto fit=contain}

## Roles de estado

- **Info** comunica información.
- **Success** indica un resultado satisfactorio.
- **Warning** advierte de una situación que requiere atención.
- **Error** indica un error o una acción peligrosa.

Los roles de estado siguen la [misma estructura que los de énfasis](#rol-contenido-y-contenedor). Corresponden a los valores `info`, `success`, `warning` y `error` de la opción `status`. Consulta [Opciones compartidas de los componentes](/es/guide/components/settings/#opciones-compartidas-de-los-componentes). El valor `neutral` utiliza la familia `--sf-neutral`, `--sf-on-neutral` y `--sf-neutral-container`.

Las paletas de estado permanecen fijas al cambiar el [color de marca](/es/smart/forms/color/#color-de-la-marca). Este modifica las paletas de énfasis y la neutra, mientras `info`, `success`, `warning` y `error` conservan sus matices de la paleta estática. Por ejemplo, `info` utiliza el azul `--sf-blue-50`, independientemente de la marca.

Un estado comunica significado. Aplica el rol de error al borde, al texto del mensaje y al icono para que los tres aparezcan en rojo. Las pruebas de contrato detectan los iconos de error que quedan en gris neutro.

Las ilustraciones muestran el rol intenso, su contenedor y un borde del mismo color en la interfaz.

![Ejemplos del rol error: mensaje de error, botón de eliminación y aviso de error](/es/guide/colour/assets/role-error-usage.png){ratio=auto fit=contain}

![Ejemplos del rol warning: etiqueta de descuento, aviso de advertencia e indicador de batería](/es/guide/colour/assets/role-warning-usage.png){ratio=auto fit=contain}

![Ejemplos del rol success: estado en línea, confirmación de pago y aviso de éxito](/es/guide/colour/assets/role-success-usage.png){ratio=auto fit=contain}

## Superficies y contenido

Una **superficie** (`surface`) es el fondo neutro de una página, región o panel. Consulta [Fondos](/es/guide/colour/surfaces/) para elegir según la ubicación. Esta sección describe los roles.

| Función | Uso |
|:---|:---|
| `--sf-surface-page`, `--sf-surface-area` | Página y región adyacente. La página es blanca en el tema claro y utiliza el tono más oscuro en el tema oscuro |
| `--sf-surface-card`, `--sf-surface-raised`, `--sf-surface-popup`, `--sf-surface-popup-nested` | Niveles por encima de la página: tarjeta, elevado, emergente y emergente anidado. En el tema claro coinciden con la página. En el oscuro, cada nivel es más claro que el anterior |
| `--sf-surface-2` … `--sf-surface-5` | Niveles de la paleta neutra que forman las superficies del tema oscuro. Los componentes usan los roles de superficie |
| `--sf-surface-container` (+ `-hover`, `-active`) | Contenedor neutro translúcido, por ejemplo para un campo relleno o un botón tonal sin énfasis |
| `--sf-surface-inverse` | Superficie inversa: oscura en tema claro y clara en tema oscuro, para ayudas y avisos breves |
| `--sf-surface-veil` | Superposición ligera de negro o blanco al 8 %. Bajo una ventana o un panel lateral se usa `--sf-scrim-color` |
| `--sf-on-surface` | Texto e iconos principales |
| `--sf-on-surface-hover` / `-active` | Texto principal al pasar el puntero o pulsar |
| `--sf-on-surface-variant` | Texto secundario e iconos auxiliares |
| `--sf-on-surface-container-variant` | Texto secundario sobre `--sf-surface-container`. Los componentes con este fondo lo aplican automáticamente |
| `--sf-on-surface-muted` | Nivel de menor intensidad reservado a elementos deshabilitados y decorativos |
| `--sf-on-surface-inverse` | Texto sobre la superficie inversa |

Los roles con sufijo `-fixed` (`--sf-on-surface-fixed`, `--sf-surface-inverse-fixed`, `--sf-on-surface-inverse-fixed`) permanecen constantes cuando cambia el tema. Utilízalos para elementos que deban tener el mismo aspecto en ambos temas.

**Los niveles de superficie cumplen dos funciones.**

La *zona de la pantalla* se fija al construir el diseño. **Cuanto más próxima esté la zona al contenido principal, más se parecerá su superficie a la de la página.**

| Zona | Superficie |
|:---|:---|
| Área de trabajo | `--sf-surface-page` |
| Panel auxiliar, como una lista o una columna lateral | `--sf-surface-area` |
| Estructura auxiliar, como una barra de iconos o una barra de navegación lateral | `--sf-surface-area` y línea `--sf-outline-variant` |

Dentro de una zona, la tarjeta utiliza `--sf-surface-card` y un borde `--sf-outline-variant`. Una tarjeta anidada conserva solo el borde, sin fondo propio. Así, el texto secundario mantiene el contraste en todos los niveles de anidación.

El ejemplo muestra tres zonas, tarjetas en la página y un menú emergente por encima:

:::example {id="guide/fundamentals/surfaces" label="Superficies en el diseño"}
:::

En el tema oscuro, la página es la superficie más oscura. La región es un nivel más clara y el resto se aclara al aumentar la elevación.

La *elevación* cambia con el estado, por ejemplo al abrir un menú o un diálogo. Cada nivel tiene su par de [superficie y sombra](/es/guide/colour/elevation/). Los niveles `--sf-surface-2` … `--sf-surface-5` componen las superficies del tema oscuro. No los asignes directamente a las zonas.

![Ejemplos de roles surface: fondo de página, tarjeta de producto, teclado y lista de resultados](/es/guide/colour/assets/role-surface-usage.png){ratio=auto fit=contain}

**Tres intensidades para el texto.** Utiliza `on-surface` para el contenido principal, `variant` para explicaciones y `muted` para elementos deshabilitados o decorativos. `muted` alcanza unos 3,2 : 1 en el tema claro y 2,9 : 1 en el oscuro, insuficientes para texto y gráficos informativos. Las pruebas detectan su uso en etiquetas, ayudas, marcadores de posición e iconos. No existe una utilidad de texto para `muted`. Utiliza `color-on-surface` y `color-on-surface-variant`. Consulta [Color del texto](/es/utilities/text-formatting/text-color/).

**Texto secundario sobre un contenedor.** En el tema oscuro, el fondo translúcido `--sf-surface-container` es más claro que la superficie inferior. El color de texto secundario habitual cae por debajo de 4,5 : 1. Utiliza el rol específico `--sf-on-surface-container-variant`. Los componentes con ese fondo (etiquetas, avatares con iniciales, notificaciones, acordeones, campos de entrada, teclas y avisos breves, entre otros) lo aplican automáticamente: dentro de ellos, `var(--sf-on-surface-variant)` ya devuelve el valor adecuado. `bg-surface-container` ajusta el rol igual que `bg-surface-card` y `bg-surface-popup`. Si defines el contenedor mediante CSS propio, redefine el rol como en una superficie elevada:

```css
.project-chip {
  background: var(--sf-surface-container);
  --sf-on-surface-variant: var(--sf-on-surface-container-variant);
}
```

### Papel y área hundida

Dos roles representan un documento dentro de la interfaz, como un correo, una página o un diseño de impresión.

| Función | Tema claro | Tema oscuro | Uso |
|:---|:---|:---|:---|
| `--sf-paper` | Blanco | Blanco | Hoja sobre la que se dibuja el documento |
| `--sf-on-paper` | `neutral-10` | `neutral-10` | Texto sobre la hoja que no forma parte del documento |
| `--sf-surface-well` | `neutral-95` | `neutral-5` | Región hundida alrededor del lienzo o la hoja |
| `--sf-paper-primary` | `primary-40` | `primary-40` | Marco de selección y otras marcas del editor sobre la hoja |
| `--sf-paper-outline` | `neutral-50` | `neutral-50` | Contorno al pasar el puntero sobre la hoja |
| `--sf-paper-hover` | `primary-50`, 4 % | `primary-50`, 4 % | Resaltado del bloque bajo el puntero |
| `--sf-paper-select` | `primary-50`, 8 % | `primary-50`, 8 % | Resaltado del bloque seleccionado |

**El papel conserva el color en ambos temas.** El documento utiliza colores pensados para una hoja blanca, por lo que el papel sigue siendo blanco y su texto oscuro incluso en el tema oscuro. `--sf-on-paper` sobre `--sf-paper` alcanza 17,2 : 1 en ambos temas. Mantén los controles fuera del papel y utiliza `--sf-on-surface` para el texto de la interfaz.

**El área que rodea al papel queda hundida.** En el tema claro se sitúa un nivel por debajo de `--sf-surface-area` y la hoja se separa de ella con `--sf-shadow-raised`. En el tema oscuro utiliza el nivel más oscuro y la hoja destaca por sí sola. Para el texto de esa área, como una etiqueta de ancho de vista previa, utiliza `--sf-on-surface` y `--sf-on-surface-variant`.

```html
<div style="background: var(--sf-surface-well); padding: var(--sf-space-3)">
  <iframe title="Vista previa del correo" style="background: var(--sf-paper); box-shadow: var(--sf-shadow-raised)"></iframe>
</div>
```

**Las marcas sobre el papel utilizan los colores del tema claro.** El editor coloca sobre la hoja el marco del bloque seleccionado, el contorno bajo el puntero y el resaltado. Los roles normales del tema oscuro darían colores claros sobre el papel blanco. Por eso los cuatro roles `--sf-paper-*` conservan los valores del tema claro. `--sf-paper-primary` alcanza 6,5 : 1 sobre el papel y `--sf-paper-outline`, más de 3 : 1. Puedes usarlos incluso desde una capa de la página anfitriona sobre el `iframe`. Dentro de la hoja, `class="theme-light"` aplica el tema claro a todos los roles, incluidos los controles.

```js
// La capa de la página anfitriona marca el bloque seleccionado en la hoja.
mark.style.outline = '2px solid var(--sf-paper-primary)';
mark.style.background = 'var(--sf-paper-select)';
```

## Roles interactivos

Los roles expresan el estado del elemento. La forma de aplicarlos depende de si tiene un relleno propio.

**Con relleno**, el estado cambia su tono: `--sf-primary` → `--sf-primary-hover` → `--sf-primary-active`. Para un contenedor utiliza `-container-hover` y `-container-active`.

**Sin relleno**, como en un elemento de menú, una fila de tabla o un botón con contorno, el estado superpone una capa translúcida a la superficie:

| Función | Estado |
|:---|:---|
| `--sf-{rol}-state-hover` | Puntero encima |
| `--sf-{rol}-state-select` | Elemento marcado dentro de un grupo, como una fila con casilla o un elemento arrastrable |
| `--sf-{rol}-state-active` | Pulsado |

La capa se adapta a la superficie que tiene debajo. Para elementos neutros, utiliza la familia `--sf-surface-state-*`. Para un elemento seleccionado o actual, como una opción de menú, una pestaña en forma de píldora o un chip, utiliza `--sf-primary-container` con texto `--sf-on-primary-container`. Esta combinación es común a todos los componentes. Consulta [Elementos seleccionados y actuales](/es/guide/colour/surfaces/#elementos-seleccionados-y-actuales).

## Bordes

Los bordes neutros tienen **dos roles con funciones distintas**.

- **`--sf-outline`** permite **localizar un control**: campo de texto, campo multilínea, lista desplegable, casilla, botón de opción, interruptor o botón con contorno. Debe mantener un contraste mínimo de **3 : 1** con la superficie. Consulta [Contraste](/es/guide/colour/contrast/).
- **`--sf-outline-variant`** dibuja el borde de una **región** y sus líneas interiores, como las de un panel, tarjeta, tabla o fila. Sirven para dividir el espacio. Su contraste bajo (aproximadamente 1,3 : 1 y 1,9 : 1) es insuficiente para el borde de un control.

El estado del borde del control se indica **cambiando el color**. Al pasar el puntero utiliza `--sf-primary`. El anillo de foco utiliza `--sf-focus`, el error `--sf-error` y el estado deshabilitado `--sf-outline-disabled`. Consulta [Foco](/es/guide/size-and-type/focus/). Este ejemplo muestra el campo de entrada:

```css
--sf-input-field--border-color: var(--sf-outline); /* En reposo */
--sf-input-field--border-color: var(--sf-primary); /* Puntero encima */
--sf-input-field--border-color: var(--sf-error); /* Error */
--sf-input-field--border-color: var(--sf-outline-disabled); /* Deshabilitado */
```

Los bordes de color `--sf-{rol}-outline` (`--sf-primary-outline`, `--sf-error-outline`, etc.) utilizan el tono 50 en el tema claro y el 60 en el oscuro.

Los controles rellenos, como los botones tonales y los campos rellenos, carecen de borde. Se reconocen por el relleno, la etiqueta persistente y el estado.

El borde de un control se aproxima al umbral de 3 : 1. Alcanza 3,1 : 1 en el tema claro y 4,1 : 1 en el oscuro. Para obtener mayor contraste en todos los controles del producto, redefine un solo rol en el CSS del proyecto:

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-outline: light-dark(var(--sf-neutral-50), var(--sf-neutral-60));
  }
}
```

## Estado deshabilitado

| Función | Uso |
|:---|:---|
| `--sf-surface-disabled` | Relleno del elemento deshabilitado |
| `--sf-on-surface-disabled` | Texto e icono del elemento deshabilitado |
| `--sf-outline-disabled` | Borde del elemento deshabilitado |

Todos los elementos siguen la misma transición al deshabilitarse: los rellenos (`primary`, `primary-container`) pasan a `surface-disabled`; el contenido (`on-primary`, `on-primary-container`) pasa a `on-surface-disabled` y cualquier borde pasa a `outline-disabled`.

Reglas:

1. **El estado deshabilitado prevalece sobre la selección.** Una casilla marcada, un botón de opción seleccionado y un interruptor activado utilizan el color primario. Al deshabilitarlos, aplica el rol de deshabilitado. De lo contrario, una selección bloqueada parecerá editable.
2. **`--sf-surface-disabled` es un relleno.** Una opacidad del 12 % basta para el fondo, pero resulta insuficiente para el texto. La etiqueta y el icono deshabilitados utilizan `--sf-on-surface-disabled`.
3. **El borde deshabilitado es más tenue que el activo**, pero sigue siendo visible. Así el control conserva su forma.

![Ejemplos del estado deshabilitado: botón de catálogo, fila de carrito y botón de formulario](/es/guide/colour/assets/role-disable-usage.png){ratio=auto fit=contain}

Los requisitos de contraste de WCAG eximen a los elementos deshabilitados. En el framework, sus etiquetas siguen siendo legibles con aproximadamente 3,1 : 1 en el tema claro y 4,1 : 1 en el oscuro. Así, por ejemplo, la marca de una casilla bloqueada sigue comunicando el valor seleccionado.

## Roles auxiliares

- **Link:** `--sf-link` y los estados `-hover`, `-active` y `-visited`. Un enlace utiliza tonos primarios. Después de visitarlo, utiliza tonos terciarios.
- **Focus:** `--sf-focus` colorea el anillo con `--sf-primary-50` en el tema claro y `--sf-primary-90` en el oscuro. Si cambias la paleta `primary`, el anillo cambia con ella. El anillo es sólido para mantener el umbral de 3 : 1. Consulta su grosor, separación y reglas en [Foco](/es/guide/size-and-type/focus/).
- **Mark:** `--sf-mark` resalta texto, por ejemplo coincidencias de búsqueda o anotaciones. Utiliza el tono 50 de `yellow` al 24 % en el tema claro y el tono 90 en el oscuro.
- **Code:** `--sf-code` utiliza un tono terciario translúcido para el fondo de un fragmento de código.

![Ejemplos de foco y resaltado: anillo en un campo de formulario y coincidencias en texto y resultados de búsqueda](/es/guide/colour/assets/role-focus-mark-usage.png){ratio=auto fit=contain}

## Tres roles de color para los iconos

El icono se lee junto al texto adyacente. Su color corresponde a la intensidad visual del texto. Hay tres roles:

| Función | Cuándo se emite |
|:---|:---|
| `--sf-on-surface` | Icono que aporta tanto significado como el texto, por ejemplo en un título, un elemento de menú o un botón de acción |
| `--sf-on-surface-variant` | Icono auxiliar, como un tirador de arrastre, cerrar, configurar, ayuda o una flecha de ordenación |
| `--sf-on-surface-disabled` | Elemento deshabilitado |

Dentro de un control de color, el icono toma el color del texto del propio control: `--sf-on-primary` en un botón relleno o `--sf-error` en un campo con error. Fuera del control, un icono de énfasis o estado utiliza el rol intenso correspondiente (`--sf-primary`, `--sf-error`, etc.), que en la tabla se identifica como el color del texto e icono de énfasis.

Evita estos roles:

- `--sf-on-surface-muted` tiene un contraste demasiado bajo para gráficos que transmiten información.
- `--sf-outline`, `--sf-outline-variant` y `--sf-outline-disabled` corresponden a bordes. Si se aplicaran a iconos, una personalización de bordes también modificaría su color.

Por defecto, el icono utiliza `currentColor`, el color del texto circundante. Para personalizarlo en el marcado, aplica una utilidad de color al icono o a un antecesor:

```html
<div class="my-card-actions color-on-surface-variant">…</div>
```

La regla del icono se declara en `sf.base` para que funcionen las utilidades `color-*`. Dentro de un componente, la variable interna `--sf-icon--color` transmite el color. El proyecto no configura esa variable.

### Marca y SVG integrado

Un símbolo de marca monocromo en la cabecera puede utilizar los mismos roles que un icono. Aplica `fill-*` y `stroke-*` directamente a `<svg>` o a sus partes, por ejemplo `fill-primary` para una marca de énfasis y `fill-on-surface` para una neutra. Así cambia con el tema. Consulta [Color de relleno](/es/utilities/svg/svg-fill-color/).

```html
<a href="/" aria-label="Inicio">
  <svg class="svg-3 fill-primary" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</a>
```

También puedes usar `fill="currentColor"` o `stroke="currentColor"` en el SVG y aplicar una utilidad `color-*` al símbolo o al enlace que lo contiene. El símbolo heredará el color del texto.

Un logotipo multicolor conserva sus colores de marca. Comprueba el contraste sobre la superficie en ambos temas. Para los símbolos de redes sociales, utiliza las clases de [relleno de marca](/es/utilities/svg/svg-fill-brand/).

## Véase también

- [Transparencia](/es/guide/colour/transparency/) describe los niveles de opacidad de los roles.
- [Todas las variables](/es/guide/colour/all-tokens/) muestra los valores en ambos temas.
- [Contraste](/es/guide/colour/contrast/) indica el contraste de los roles.
- [Foco](/es/guide/size-and-type/focus/) describe el anillo de foco.
- [Opciones compartidas de los componentes](/es/guide/components/settings/#opciones-compartidas-de-los-componentes) explica `scheme` y `status`.
