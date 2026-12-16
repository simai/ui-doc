---
title: "Opciones y tamaño"
description: "Cada opción controla un aspecto del componente: la apariencia, el estado semántico, el contenido, el tamaño o el esquema de color."
---

# Opciones y tamaño

Los componentes comparten opciones de apariencia, estado semántico, contenido y esquema de color. También utilizan una misma escala de tamaños.

## Opciones compartidas de los componentes

Cada opción tiene un nombre que indica qué modifica: la apariencia, el estado semántico, el contenido, el tamaño o el esquema de color. Estas son las opciones canónicas y sus valores.

### Qué pregunta responde cada opción

Un componente puede tener varias opciones independientes. Los nombres son comunes a los componentes convencionales e inteligentes. En el marcado convencional se expresan mediante modificadores y en un componente inteligente mediante atributos de la etiqueta.

| Nombre | Pregunta | Ejemplos de clases |
|:---|:---|:---|
| `appearance` | ¿Cómo se dibuja el elemento? | `sf-button--outline`, `sf-input--filled` |
| `status` | ¿Qué comunica el elemento? | `sf-alert--error`, `sf-badge--success` |
| `kind` | ¿Qué contiene o qué tipo de elemento es? | Valores como `icon`, `avatar`, `checkbox` o `file` |
| `size` | ¿Qué nivel de la escala de tamaños utiliza? | `sf-button--size-1`, `sf-input--size-2` |
| `scheme` | ¿Qué familia semántica de colores utiliza? | `sf-button--primary`, `sf-button--on-surface` |

Valores habituales:

- `appearance` admite, por ejemplo, `default`, `tonal`, `outline` y `ghost` para un botón, o `bordered` y `filled` para un campo.
- `status` utiliza el mismo vocabulario en todos los mensajes: `neutral`, `info`, `success`, `warning`, `error`. Los botones, botones de icono y elementos de menú solo admiten `danger`, que indica una acción destructiva.
- `scheme` — `primary`, `secondary`, `on-surface`, `on-surface-variant`.
- `size` selecciona un [nivel de la escala común de tamaños](#una-escala-de-tamaños-para-todos-los-componentes).

Las opciones se combinan. Por ejemplo, una etiqueta puede contener una casilla (`kind`), comunicar éxito (`status`) y utilizar la apariencia transparente (`appearance`).

### Esquema de color y estado semántico

`scheme` selecciona la **familia de colores**. Cualquier apariencia está disponible en todos los esquemas. Por ejemplo, `outline primary` y `outline on-surface` tienen la misma forma de botón y distintos colores.

`status` indica **qué comunica** el elemento. En un botón, el único estado semántico es `status="danger"`, que colorea una acción destructiva. El modificador del botón reserva una sola posición para el color, por lo que el estado semántico tiene prioridad sobre el esquema:

```html
<!-- «Eliminar»: botón con contorno para una acción destructiva -->
<button type="button" class="sf-button sf-button--outline sf-button--danger sf-button--size-1">
  <span class="sf-button-text-container">Eliminar</span>
</button>
```

### Nombres canónicos y compatibilidad

En el marcado, utiliza los nombres canónicos de opciones y valores que se indican en [Qué pregunta responde cada opción](#qué-pregunta-responde-cada-opción). Consulta cómo se tratan y retiran los nombres antiguos en [Ciclo de vida de los cambios](/es/guide/connection/change-lifecycle/).

Los nombres antiguos funcionan durante el periodo de compatibilidad. Si un elemento contiene el nombre antiguo y el canónico, prevalece el canónico. [Ciclo de vida de los cambios](/es/guide/connection/change-lifecycle/) y las tablas de la referencia de componentes recogen los nombres antiguos.

**Cómo interpretar una opción.** Para cambiar la apariencia, busca `appearance`. Para comunicar un error, busca `status`. Para cambiar el tipo de contenido, busca `kind`. Si un componente todavía ofrece solo `type`, consulta sus valores para identificar qué controlan.

### Otras propiedades

- `mode` indica **cómo se comporta** el elemento. Por ejemplo, una ventana puede cargarse inmediatamente o bajo demanda, y una lista puede seleccionar o añadir etiquetas.
- El atributo nativo `type` de `<input>` y `<button>` lo define HTML.
- La altura (`height`) y el redondeo (`radius`) son opciones adicionales de determinados componentes. La altura cambia el espaciado vertical y con ello la altura del control, conservando el nivel de tamaño. El botón inteligente ofrece el atributo `height`. El botón basado en clases ofrece `sf-button--height-low`, `sf-button--height-high` y `sf-button--height-highest`. La altura normal no necesita clase. Consulta [Altura: `height`](/es/guide/size-and-type/size-ladder/#altura-height).

**Consulta también:** [Ciclo de vida de los cambios](/es/guide/connection/change-lifecycle/), [Altura: `height`](/es/guide/size-and-type/size-ladder/#altura-height), [Una escala de tamaños para todos los componentes](#una-escala-de-tamaños-para-todos-los-componentes) y [El componente y su equivalente inteligente](/es/guide/components/smart-twin/).

## Una escala de tamaños para todos los componentes

Todos los componentes utilizan la [misma escala de tamaños](/es/guide/size-and-type/size-ladder/), de modo que los del mismo tamaño se alinean sin ajustes. Cada componente utiliza solo los niveles que necesita, con los nombres comunes. Para cada nivel se fijan la altura de línea del texto, la altura del control, el tamaño del icono y el espacio entre imagen y etiqueta.

**Un campo y un botón con el mismo `size` tienen la misma altura.** Por ejemplo, un campo y un botón de tamaño `1` quedan alineados directamente.

**Los campos de formulario tienen tres tamaños: `1/2`, `1` y `2`.** Los botones y otros componentes ofrecen más niveles. Consulta la página de cada componente.

El [estándar de geometría](/es/guide/size-and-type/geometry/#geometría-estándar-y-verificación) exige que cada parte mida lo que la línea de su nivel. Si no cabe, ajusta el espaciado. El borde se incluye en la altura, por lo que los botones con y sin contorno miden lo mismo. Las partes relacionadas, como un campo y su lista desplegable o una etiqueta y su control, alinean el inicio de su contenido. Consulta las fórmulas en [Partes del componente](/es/guide/size-and-type/size-ladder/#las-partes-del-componente-siguen-su-nivel) y [Espaciado interior del control y ejes compartidos](/es/guide/size-and-type/spacing/#relleno-de-controles-y-ejes-compartidos). Las pruebas en navegador miden cada regla con anchos de escritorio y móvil, con tolerancia cero.

**Consulta también:** [Una escala de tamaños](/es/guide/size-and-type/size-ladder/), [Estándar de geometría](/es/guide/size-and-type/geometry/#geometría-estándar-y-verificación) y [Apariencia y tamaño de los campos](/es/guide/components/form-fields/#apariencia-y-tamaño-de-los-campos).
