---
title: "Qué es un componente"
description: "Un componente proporciona un elemento de interfaz listo para usar y acorde con el tema. Puedes reutilizarlo en cualquier página."
---

# Qué es un componente

Esta página explica qué es un componente, cómo se carga en la página, cuáles son sus partes y cómo funciona por dentro.

## Qué es un componente

Un componente proporciona un elemento de interfaz listo para usar y acorde con el tema. Puedes reutilizarlo en cualquier página. Aquí verás qué lugar ocupa entre los distintos niveles del framework.

Un **componente** es un elemento reutilizable con una estructura HTML estable y estilos propios, como un botón, un campo, una casilla, una notificación o un grupo de pestañas. Define el aspecto del elemento y las partes que lo componen.

El componente utiliza los valores y recursos descritos en las secciones anteriores.

- Los **tokens** definen colores, tamaños, radios, sombras y duraciones. Consulta [Tokens, color y temas](/es/guide/colour/) y [Tamaño, espacio, texto y forma](/es/guide/size-and-type/).
- Las **utilidades** distribuyen sus partes. Consulta [Quién controla la disposición del componente](/es/guide/utilities/layout/#quién-controla-la-disposición-del-componente).
- Su **CSS propio** asigna tokens a las partes y define las variantes y los estados.
- Un **pequeño script de JavaScript**, cuando hace falta, asocia una etiqueta al campo, aplica una máscara de entrada o restaura los estilos al restablecer el formulario.

Por eso un cambio de tema o de idioma también afecta a los componentes. Leen los mismos tokens que el resto de la página.

Así se relacionan los componentes con los demás niveles del framework.

| Nivel | Qué aporta | Ejemplo |
|:---|:---|:---|
| Utilidad | Una propiedad | `gap-2`, `flex`, `shadow-raised` |
| Componente | La estructura y los estilos de un elemento completo | `.sf-button`, `.sf-input` |
| Componente inteligente | Comportamiento, estado y eventos sobre las mismas clases | `<sf-button>` |

El componente delega los datos y las decisiones. El `<input>` nativo guarda el valor, el navegador envía el formulario y el proyecto gestiona las peticiones al servidor.

**Consulta también:** [Quién controla la disposición del componente](/es/guide/utilities/layout/#quién-controla-la-disposición-del-componente) explica la disposición de las partes. [Componentes inteligentes](/es/guide/smart-components/) describe cómo añadir comportamiento a las mismas clases.

## Cómo se carga un componente en la página

Para cargar el componente, **añade su clase al marcado**. Loader recorre la página y, al encontrar la clase raíz, carga el CSS y el JavaScript correspondientes. Cada componente tiene su regla. Por ejemplo, el atributo `class` con `sf-button` carga el botón y con `sf-input` carga el campo. Consulta [Cómo funciona Loader](/es/guide/connection/loader/).

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
  <span class="sf-button-text-container">Guardar cambios</span>
</button>
```

Loader también procesa el marcado que se añade más tarde, por ejemplo, al recibir una respuesta del servidor.

El JavaScript de un componente convencional busca sus elementos en la página, incluidos los que se añaden después, e inicializa cada uno una sola vez. Al inicializar un campo, por ejemplo, asigna un identificador al control y lo asocia con su etiqueta y su texto de ayuda. Consulta [Campos de formulario](/es/guide/components/form-fields/).

**Consulta también:** [Cómo funciona Loader](/es/guide/connection/loader/) y [Cómo se cargan las utilidades en la página](/es/guide/utilities/loading/).

## Anatomía del componente

Todos los componentes siguen la misma convención de nombres. La clase indica si se trata de una raíz, una parte, una variante o un estado.

| Elemento | Convención | Ejemplo |
|:---|:---|:---|
| Raíz | `sf-<componente>` | `sf-button`, `sf-input`, `sf-checkbox` |
| Parte | `sf-<componente>-<parte>` | `sf-button-text-container`, `sf-input-field`, `sf-checkbox-box` |
| Modificador | `sf-<componente>--<valor>` | `sf-button--outline`, `sf-button--primary`, `sf-input--filled` |
| Modificador de tamaño | `sf-<componente>--size-<nivel>` | `sf-button--size-1`, `sf-input--size-1/2` |
| Estado | Clase corta sin prefijo o estado nativo | `error`, `active`, `loading`, `disabled`, `:disabled` |
| Clases compartidas | Sin prefijo del componente | `sf-icon`, `radius-rounded` |

Loader detecta la raíz, de la que dependen las demás partes. Un guion separa la raíz del nombre de la parte, como en `sf-input-label`, `sf-input-text`, `sf-input-field` y `sf-input-hint-text-wrap`. Dos guiones introducen el modificador que selecciona una variante. El estado se expresa con una palabra independiente. Un error o una pulsación tienen el mismo significado en distintos componentes.

Ejemplo completo de un campo:

```html
<label class="sf-input sf-input--size-1 sf-input--bordered flex flex-col">
  <span class="sf-input-label flex"><span class="sf-input-text">Correo del trabajo</span></span>
  <span class="sf-input-field items-cross-center transition flex">
    <i class="sf-icon" aria-hidden="true">mail</i>
    <input type="email" name="email" autocomplete="email" placeholder="nombre@example.com">
  </span>
  <span class="sf-input-hint-text-wrap">Solo lo usamos para las notificaciones</span>
</label>
```

El ejemplo contiene la raíz `sf-input` con dos modificadores (tamaño y apariencia), las partes `sf-input-label`, `sf-input-text`, `sf-input-field` y `sf-input-hint-text-wrap`, el icono compartido `sf-icon` y las utilidades de disposición `flex`, `flex-col`, `items-cross-center` y `transition`.

**Las utilidades del marcado forman parte de la estructura del componente.** Distribuyen las partes en filas o columnas y controlan la alineación. El componente evita duplicar estas reglas en su CSS. Al copiar los ejemplos de la referencia, conserva las utilidades aplicadas a cada parte.

La sección «Clases públicas» de la página de cada componente en la referencia (`/es/components/…`) enumera sus partes y modificadores.

**Consulta también:** [Definición](/es/guide/utilities/what-is/#definición) distingue las utilidades de los modificadores. [Opciones compartidas de los componentes](/es/guide/components/settings/#opciones-compartidas-de-los-componentes) y [Estados](/es/guide/components/states/) describen las opciones y los estados.

## Cómo se construye un componente

Esta sección describe las variables que utilizan las variantes y los estados para cambiar el aspecto del componente, las capas de cascada y la organización del código fuente.

### Variables del componente

El componente evita fijar colores o espacios directamente en la regla. Cada parte lee **su propia variable**. Las variantes y los estados cambian el valor de esa variable.

```css
.sf-button {
  background-color: var(--sf-button--background-color);
}
.sf-button.sf-button--default.sf-button--primary {
  --sf-button--background-color: var(--sf-primary);
}
```

El nombre de la variable deriva de la parte, como en `--sf-button--background-color`, `--sf-input-field--border-color` y `--sf-checkbox-box--border-color`. El valor procede de un token, ya sea un rol de color (`--sf-primary`, `--sf-outline` o `--sf-surface-page`), un nivel de transparencia o un nivel de tamaño. Así, la variante, el estado y el tema comparten una variable sin competir por la propiedad.

Hay dos tipos de variables.

- **Públicas.** Cada componente puede exponer unas pocas variables para ajustar colores, bordes, redondeo y espaciado. Un guion sigue al nombre del bloque, como en `--sf-badge-color` y `--sf-button-radius`. Sus nombres son estables. Si cambian o desaparecen, se avisa en el historial de cambios. El framework no fija sus valores. Puedes definirlos en el componente o en un antecesor. Configuran el aspecto en reposo. Los estilos de puntero, foco, deshabilitado y error se superponen y siguen siendo visibles.
- **Internas.** Las demás variables llevan dos guiones después del bloque, como en `--sf-button--background-color`. Los modificadores les asignan valores y las partes los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión. Evita asignarles valores en el proyecto.

```css
/* Mayor radio de esquina para los botones de las tarjetas de tarifas */
.pricing-card .sf-button {
  --sf-button-radius: var(--sf-radius-circle);
}
```

La referencia de cada componente recoge las variables públicas en «Variables → Configuración» y las internas en «Estructura». Algunos componentes solo tienen variables internas. Para cambiar el aspecto general del proyecto, modifica los tokens compartidos. Para personalizar en profundidad un componente inteligente, modifica su plantilla. Consulta [Cómo cambiar el diseño](/es/guide/colour/themes/#cómo-cambiar-el-diseño).

### Capas de cascada

Los estilos se organizan, por orden, en las capas `sf.reset`, `sf.tokens`, `sf.base`, `sf.paint`, `sf.utilities`, `sf.components`, `sf.overrides` y `sf.states`. El relleno, el borde y el color van en `sf.paint`, antes de las utilidades, por lo que una utilidad de color puede recolorear el componente. La geometría va en `sf.components`, después de las utilidades. Los estados de puntero, foco, pulsación y deshabilitado van en `sf.states`. Al ser la última capa, el estado permanece visible aunque la variante tenga un selector más específico. Consulta [Capas de cascada](/es/guide/colour/cascade-layers/).

### Carpeta del componente en el código fuente

Si consultas el código fuente del framework o creas un componente, encontrarás sus archivos en `src/component/<nombre>/`.

| Archivo o carpeta | Función |
|:---|:---|
| `index.js` | Punto de entrada que carga los estilos y el script |
| `rule.js` | Regla que indica a Loader qué clase debe detectar |
| `scss/` | Estilos. `index.scss` importa los archivos `_css__…` y, si los hay, `_var__…` |
| `js/` | Script del componente, si lo necesita |
| `json/<raíz>.utility.json` | Utilidades de disposición que aplica el componente a sus partes, si las hay. Por ejemplo, `buttons/json/button.utility.json` |
| `docs/docs.md` | Notas para quien desarrolla el componente, con el marcado, los ejes públicos y los estados, si existen |

La distribución publicada `ui` se genera a partir de estas fuentes. Edita los archivos de origen para introducir cambios. Consulta [Código fuente y archivos distribuidos](/es/guide/connection/delivery/#código-fuente-y-archivos-compilados).

**Consulta también:** [Capas de cascada](/es/guide/colour/cascade-layers/) y [Código fuente y archivos distribuidos](/es/guide/connection/delivery/#código-fuente-y-archivos-compilados).
