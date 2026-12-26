---
title: "Niveles de Framework"
description: "Los niveles de SIMAI Framework y cómo elegir el adecuado."
---

# Niveles de Framework

Framework se organiza en niveles, desde los tokens de diseño y las utilidades hasta los componentes Smart y los diseños. Esta página explica qué aporta cada nivel y cuándo utilizarlo.

## Niveles de Framework

Cada nivel se apoya en los anteriores y los complementa.

| Nivel | Qué aporta | Ejemplo | Cuándo utilizarlo |
|:---|:---|:---|:---|
| Tokens de diseño (Core) | Valores compartidos de color, tamaño, espaciado, tipografía y temas | `--sf-primary`, `--sf-space-1` | Siempre: son la base de los demás niveles |
| Utilidades | Una clase por propiedad del elemento | `p-4`, `gap-2`, `bg-surface-container` | Disposición y ajustes puntuales |
| Componentes | Estructura y presentación reutilizables de un elemento | `.sf-button` | Para elementos sin comportamiento propio |
| Componentes Smart | Una etiqueta personalizada con comportamiento, estado y eventos | `<sf-button>`, `<sf-tabs>` | Cuando se necesitan entradas, estado, eventos o datos |
| Componentes Smart compuestos | Varios componentes Smart coordinados mediante una lógica común | `<sf-input-date>` o una tabla de datos con búsqueda y filtros | Cuando se repite una interacción completa |
| Diseños | Una página completa expresada como datos verificables | Documento JSON de página | Cuando hace falta gestionar la estructura de la página |

### Tokens de diseño y Core

**Core** es la base obligatoria. Incluye los estilos fundamentales, los tokens de diseño, los temas, el orden de las capas de la cascada y el Loader.

Un **token de diseño** es una variable CSS con el prefijo `--sf-` que representa una decisión de diseño. Hay dos niveles de tokens:

- **Primitivas**: valores de base, como los tonos de la paleta (`--sf-primary-40`, `--sf-neutral-90`) y los pasos de tamaño.
- **Roles**: valores con significado para la interfaz, como el color principal (`--sf-primary`), el texto sobre una superficie (`--sf-on-surface`), el borde de un control (`--sf-outline`) o el primer paso de espaciado (`--sf-space-1`).

Un rol hace referencia a una primitiva. Por ejemplo, Core define:

```css
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));
```

Los temas claro y oscuro asignan valores distintos a un mismo rol. La interfaz utiliza roles; las primitivas no se insertan directamente en el marcado. Core selecciona el tema con la clase `theme-light` o `theme-dark` en `<html>`. Por defecto, sigue la preferencia del sistema.

Los estilos se distribuyen en capas con un orden fijo: `sf.reset`, `sf.tokens`, `sf.base`, `sf.paint`, `sf.utilities`, `sf.components`, `sf.overrides`, `sf.states`. El orden de las capas establece la prioridad sin depender de diferencias accidentales de especificidad. Consulta [Tokens, color y temas](/es/guide/colour/), [Tokens de diseño](/es/guide/colour/design-tokens/), [Capas de la cascada](/es/guide/colour/cascade-layers/) y [Temas](/es/guide/colour/themes/#temas). Para personalizar el diseño, consulta [Cómo cambiar el diseño](/es/guide/colour/themes/#cómo-cambiar-el-diseño). Para los tamaños, consulta [Una escala de tamaños común](/es/guide/size-and-type/size-ladder/).

### Utilidades

Una **utilidad** es una clase CSS breve que define una propiedad, como espaciado, color, redondeo, posición o tamaño de letra. Su valor procede de los tokens: `gap-2` representa `gap: var(--sf-space-2)`, sin fijar un valor de 16 píxeles.

```html
<div class="flex flex-col gap-2 p-4 bg-surface-page">
  <h1 class="text-2">Título</h1>
  <p class="color-on-surface-variant">Texto de la página.</p>
</div>
```

#### Ejemplo

El espaciado y la posición de los elementos del panel se definen solo con utilidades.

:::example {id="guide/utility-panel" label="Espaciado y disposición"}
:::

Las utilidades no llevan el prefijo `sf-`, reservado a los componentes. Una utilidad puede ser condicional. Por ejemplo, `md:gap-2` se aplica a partir de una anchura determinada. Consulta [Nombres de utilidades](/es/guide/utilities/naming/), [Condiciones](/es/guide/utilities/conditions/) y [Disposición](/es/guide/utilities/layout/).

### Componentes

Un **componente** combina una estructura HTML estable con la presentación y las variantes de un elemento reutilizable: botón, campo, tarjeta o pestañas. Sus clases empiezan por `sf-` y las variantes se indican con un guion doble:

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
  <span class="sf-button-text-container">Guardar</span>
</button>
```

El proyecto escribe el marcado. Framework proporciona la presentación y, cuando corresponde, comportamientos sencillos como abrir o cerrar. Los componentes utilizan los mismos tokens que las utilidades, por lo que responden a los temas y a la escala común de tamaños. Comprueba los nombres exactos de las clases, las variantes y los estados en la página del componente.

#### Ejemplo

:::example {id="components/buttons/basic" label="Botón basado en clases"}
:::

Consulta [Anatomía: raíz, partes, modificadores y estados](/es/guide/components/what-is/#anatomía-del-componente) y [Configuración: un lenguaje común para los componentes](/es/guide/components/settings/#opciones-compartidas-de-los-componentes).

### Componentes Smart

Un **componente Smart** es un elemento HTML personalizado que se carga automáticamente, lee su configuración, mantiene su estado, se vuelve a representar y comunica las acciones del usuario mediante eventos.

```html
<sf-button text="Guardar" scheme="primary" size="1"></sf-button>
```

Por ejemplo, un filtro de catálogo muestra los parámetros seleccionados y avisa a la aplicación cuando cambian. La aplicación recibe el evento, solicita los productos correspondientes y devuelve los datos a la interfaz.

:::internal_preview {size="tall" title="Botón Smart"}
[Abrir la demostración](/es/demos/guide/smart-button/)
:::

:::code {src="../../../../examples/guide/smart-button/index.es.html" lang="html" title="index.html"}
:::

Un componente convencional define el aspecto del elemento. El componente Smart añade comportamiento y genera el mismo marcado con las mismas clases. Por eso un botón Smart y un botón basado en clases tienen el mismo aspecto.

Los niveles comparten los nombres de las opciones: `appearance` (aspecto), `status` (lo que comunica), `kind` (tipo de elemento), `size` (nivel de la escala) y `scheme` (rol de color). Un **manifiesto** describe las opciones, eventos, estados y grado de preparación de cada componente Smart en un formato legible por máquinas. Consulta [Componentes Smart](/es/guide/smart-components/), [Modelo de componente](/es/guide/smart-components/model/) y [Directorio del componente y manifiesto](/es/guide/smart-components/folder/).

### Componentes Smart compuestos

Un **componente Smart compuesto** coordina otros componentes Smart para resolver una tarea. Una tabla con búsqueda, filtros, ordenación y paginación puede constituir un único componente que evita conectar manualmente las cuatro partes. El selector de fecha (`<sf-input-date>`) también es compuesto: el campo, los botones y el calendario funcionan como un conjunto.

Un selector de productos compuesto puede coordinar variantes, precio, disponibilidad y botón de compra. Cambiar la variante actualiza las demás piezas dentro de una misma interfaz.

:::internal_preview {size="tall" title="Componente compuesto"}
[Abrir la demostración](/es/demos/guide/smart-composition/)
:::

:::code {src="../../../../examples/guide/smart-composition/index.es.html" lang="html" title="index.html"}
:::

:::code {src="../../../../examples/guide/smart-composition/index.es.js" lang="javascript" title="index.js"}
:::

El componente compuesto mantiene la coherencia entre sus partes. Los datos, los permisos y las decisiones siguen en el proyecto. El componente comunica una intención («el usuario quiere eliminar estos registros») y la aplicación decide y devuelve el resultado. Consulta [Composiciones](/es/guide/smart-components/assemblies/) y [Datos del servidor](/es/guide/smart-components/data/).

Cada componente compuesto tiene su responsable. Framework ofrece componentes compuestos de uso general. Si un componente solo lo necesita un producto, por ejemplo para presentar los registros de su interfaz de administración, ese producto lo mantiene y distribuye en su paquete. Consulta [Paquetes de componentes de productos](/es/guide/introduction/structure/#paquetes-de-componentes-de-productos). El componente se comunica con los datos de la aplicación mediante un [puerto público de Framework](/es/guide/smart-components/data/#puerto).

### Diseños y bloques

Un **diseño** describe una página como un documento JSON verificable con el esquema `simai.composition.document`. Especifica qué secciones, columnas y componentes contiene y en qué orden. Core convierte el árbol en HTML a través de la API de navegador `SF.Composition`. El diseño guarda referencias a los datos; la información, los permisos y las operaciones se mantienen en el proyecto.

Una página convencional se puede escribir directamente en HTML. Añade un diseño si necesitas guardar la estructura, intercambiarla entre sistemas, editarla con una herramienta o generarla a partir de la configuración del sitio. Consulta [Diseños y composición](/es/guide/layouts/).

Por ejemplo, en un catálogo, el nodo raíz describe la página, una sección contiene el título y las columnas separan los filtros de las tarjetas de producto. Una referencia indica al proyecto qué productos debe solicitar. El documento no contiene los productos, permisos ni operaciones.

:::internal_preview {size="tall" title="Catálogo generado a partir de un diseño JSON"}
[Abrir la demostración](/es/demos/guide/layout-inspector/)
:::

:::code {src="../../../../examples/guide/layout-inspector/assets/catalog.es.json" lang="json" title="Diseño JSON del catálogo"}
:::

Un **bloque** es un ejemplo reutilizable de composición para una finalidad concreta, como una cabecera de presentación, una lista de ventajas o un listado de productos. El proyecto puede guardarlo como plantilla Recipe. Consulta [Plantillas, inserciones y variantes](/es/guide/layouts/building/recipe-templates-and-variants/). Un bloque se construye con las mismas secciones, columnas, componentes y componentes Smart que cualquier diseño. No tiene esquema propio ni constituye otro tipo o nivel de Framework.

El siguiente ejemplo es un bloque HTML del proyecto con un título, una descripción, un precio y un botón. No declara un nuevo tipo de Framework.

:::internal_preview {size="tall" title="Bloque de producto"}
[Abrir la demostración](/es/demos/guide/product-block/)
:::

:::code {src="../../../../examples/guide/product-block/index.es.html" lang="html" title="index.html"}
:::

### Cómo se relacionan los niveles

Sigue el recorrido de un mismo botón por todos los niveles:

1. `--sf-primary` almacena el color principal. Su valor cambia en el tema oscuro.
2. Las utilidades y los estilos del componente obtienen los colores y espacios de los tokens.
3. La clase `sf-button` combina esos valores para dar forma al botón.
4. La etiqueta `<sf-button>` genera el mismo marcado con `sf-button` y añade estado de carga, bloqueo y eventos.
5. Un componente compuesto utiliza esos botones en una barra de acciones y los vincula a la selección de filas de una tabla.
6. El diseño indica en qué lugar de la página aparece la tabla.

Así, **un cambio en un nivel inferior se propaga a los superiores**. Cambiar el valor de un rol actualiza las utilidades, los componentes y los componentes Smart sin reescribir el proyecto.

## Cómo elegir un nivel

**Elige el nivel más sencillo que resuelva toda la tarea sin duplicar trabajo.**

- Para ajustar una propiedad, como espacio, color o alineación, usa una utilidad.
- Para repetir un elemento con un aspecto uniforme, usa un componente.
- Para entrada de datos, estados, eventos o datos dinámicos, usa un componente Smart.
- Para una interacción recurrente con varias piezas interactivas, usa un componente Smart compuesto.
- Para guardar y generar la estructura de la página como datos, usa un diseño.

Evita niveles más complejos de lo necesario. Una etiqueta estática no necesita ser un componente Smart y un solo ajuste de margen no justifica crear otro componente. Usa una utilidad para un ajuste puntual dentro de un componente.
