---
title: "Tokens de diseño"
description: "Los tokens de diseño son valores de estilo con nombre que utilizan todos los componentes y utilidades del framework."
---

# Tokens de diseño

Todos los componentes y utilidades del framework se construyen con valores de estilo que tienen nombre: los tokens de diseño. Al cambiarlos, puedes modificar toda la interfaz sin editar cada componente.

## Qué es un token de diseño

Un **token de diseño** es un valor de estilo expresado como variable CSS con el prefijo `--sf-`, por ejemplo `--sf-primary`, `--sf-surface-page`, `--sf-space-2` o `--sf-focus--width`.

El token indica qué valor corresponde a un lugar mediante un nombre. Un botón usa el «énfasis principal», `--sf-primary`, para su fondo. El tema y la paleta del proyecto determinan si el valor concreto de ese rol es `#005bbe` u otro color.

Los tokens aportan tres ventajas:

- **Un cambio afecta a toda la interfaz.** Actualizar un token modifica todo lo que lo utiliza sin editar los componentes.
- **Nombres que expresan la función.** `--sf-on-error-container` indica dónde aplicar el color incluso sin conocer su valor.
- **Temas sin duplicación.** El marcado y los nombres son los mismos. Cambian los valores que representan.

## Dos fuentes de valores

El framework define valores numéricos en **dos lugares**:

1. **Primitivos de color:** tonos de la paleta y sus niveles translúcidos (`--sf-neutral-50`, `--sf-primary-50--alfa-12`).
2. **Escala de tamaños:** los niveles de la escala y un píxel físico. Consulta [Unidad base y escala de primitivos](/es/guide/size-and-type/scales/#unidad-base-y-escala-de-primitivas) y [Niveles proporcionales](/es/guide/size-and-type/scales/#niveles-proporcionales).

Los demás tokens, incluidos roles, tokens de componentes y tokens de utilidades, hacen referencia a estas dos fuentes. Por eso sustituir una paleta o una escala modifica toda la interfaz de manera coherente.

Los literales se admiten en estos casos especiales:

- Como alternativa dentro de `var()`: `var(--sf-black, #000)` sigue haciendo referencia a un token, con un color de respaldo.
- El cero, que es igual en todos los sistemas.
- El radio de píldora `1000px`, deliberadamente mayor que el bloque para lograr el redondeo completo.

El contrato `token-derivation` detecta colores o longitudes definidos directamente fuera de los primitivos.

## Tres niveles: primitivo → rol → token del componente

Los tokens forman una cadena en la que cada nivel hace referencia al anterior.

| Nivel | Qué almacena | Ejemplo | Depende del tema |
|:---|:---|:---|:---|
| Primitivo | Un color o tamaño concreto | `--sf-primary-40`, `--sf-neutral-50--alfa-80` | Ninguno |
| Rol (token semántico) | La función de un color o tamaño | `--sf-primary`, `--sf-on-surface`, `--sf-outline` | Sí |
| Token del componente | Una propiedad de una parte concreta del componente | `--sf-button--background-color`, `--sf-icon--color` | Mediante el rol |

Este ejemplo muestra la cadena para un botón relleno con el color de énfasis:

```css
/* Primitivo declarado en :root */
--sf-primary-40: #005bbe;

/* Rol declarado en las clases de tema, con ambas variantes juntas */
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));

/* Token del componente en los estilos del botón */
.sf-button.sf-button--default.sf-button--primary {
  --sf-button--background-color: var(--sf-primary);
}
```

El componente solo hace referencia al rol y el rol utiliza los primitivos. Cada nivel cumple su función:

- El **primitivo** define el color concreto. Modifícalo cuando cambie el color de marca.
- El **rol** expresa la función y el tema. Modifícalo cuando cambie una regla, por ejemplo si el borde de los campos debe ser más tenue.
- El **token del componente** conecta internamente las variantes y los estados con el aspecto de una parte. El proyecto no configura los tokens internos.

**Cómo elegir el nivel:**

- Para la interfaz y tus estilos, utiliza **roles**.
- Utiliza un primitivo directamente solo para configurar el tema o para un color que deba permanecer fijo al cambiar de tema.
- Personaliza el diseño mediante los tokens compartidos. Para cambiar en profundidad un componente inteligente, modifica su plantilla. Evita asignar valores a sus tokens internos. Consulta [Cómo cambiar el diseño](/es/guide/colour/themes/#cómo-cambiar-el-diseño).

## Convenciones de nombres

Los nombres siguen unas pocas reglas que permiten interpretar un token sin consultar la referencia.

**Prefijo.** Los tokens del framework empiezan por `--sf-`. Utiliza un prefijo propio para los del proyecto, por ejemplo `--project-…`, para distinguirlos y evitar conflictos en las actualizaciones.

**Un guion** une las palabras del nombre, como en `--sf-surface-container` y `--sf-on-primary-container`.

**Dos guiones** separan el propietario de su propiedad o variante.

| Nombre | Propietario | Propiedad |
|:---|:---|:---|
| `--sf-focus--color` | Anillo de foco | Color |
| `--sf-primary-50--alfa-12` | Tono 50 de la paleta primaria | Nivel de transparencia del 12 % |
| `--sf-button--background-color` | Botón | Color de fondo |
| `--sf-input-field--border-color` | Campo de entrada, parte «field» | Color del borde |

**Los números representan niveles.** Un token de color indica el tono de la paleta (`-40`) o el porcentaje de opacidad (`--alfa-12`). Un token de tamaño indica el nivel de la escala (`--sf-space-2`, `--sf-radius-1\/2`). Para leer un nivel fraccionario, escapa la barra: `var(--sf-space-1\/2)`. Si falta la barra inversa, el navegador descarta la declaración sin reconocer la referencia.

**Los modificadores de los roles** se repiten en todas las familias de color:

| Parte del nombre | Valor | Ejemplo |
|:---|:---|:---|
| `on-` | Color del contenido (texto o icono) sobre el fondo del rol | `--sf-on-primary` |
| `-container` | Relleno suave de una región pequeña en el tono del rol | `--sf-error-container` |
| `-hover`, `-active` | El mismo rol al pasar el puntero o pulsar | `--sf-primary-hover` |
| `-state-…` | Capa de estado translúcida sobre la superficie: `-hover`, `-select`, `-active` | `--sf-primary-state-select` |
| `-strong` | Superposición intensa en el tono del rol | `--sf-primary-container-strong` |
| `-variant` | Versión del rol con menor contraste | `--sf-on-surface-variant`, `--sf-outline-variant` |
| `surface-<ubicación>` | Fondo según la ubicación: `page`, `area`, `card`, `raised`, `popup`, `popup-nested` ([Fondos](/es/guide/colour/surfaces/)) | `--sf-surface-card` |
| `-inverse` | Par inverso: oscuro sobre claro y viceversa | `--sf-surface-inverse` |
| `-fixed` | Valor que permanece igual al cambiar el tema | `--sf-on-surface-fixed` |
| `-outline` | Borde en el tono del rol | `--sf-error-outline` |
| `-disabled` | Elemento deshabilitado | `--sf-surface-disabled`, `--sf-on-surface-disabled` |

Los nombres de los primitivos de transparencia utilizan `alfa`, como en `--sf-primary-50--alfa-12`. La parte neutra de la escala se llama `--sf-alpha-*`. Consulta [Escala neutra de transparencia](/es/guide/colour/transparency/#escala-neutra-de-transparencia).

## Dónde se declaran los tokens

El archivo `core.css` distribuye los tokens del núcleo. Los primitivos y roles de color, los niveles de escala, las sombras y la transparencia se declaran en `sf.base`. Las variables internas de la ventana están en `sf.tokens`. Las unidades base de tamaño (`--sf-px`, `--sf-a0` … `--sf-i9`) y los niveles de `z-index` se declaran en `:root`, fuera de las capas. Consulta [Capas de cascada](/es/guide/colour/cascade-layers/).

- Los **primitivos de color** se declaran una vez en `:root`, independientemente del tema.
- Los **roles de color** se declaran en `.theme-light` y `.theme-dark`. Consulta [Temas](/es/guide/colour/themes/#temas).
- Los **tokens del componente** se declaran en sus estilos, sobre el selector raíz o una de sus partes.

**Los roles de color solo existen dentro de un elemento con clase de tema.** Normalmente el script del núcleo añade esa clase a `<html>`. Consulta [Selección del tema de la página](/es/guide/colour/themes/#selección-del-tema-de-la-página). Si desactivas u omites el script, escribe la clase en el marcado. De lo contrario, los roles quedan sin declarar y los componentes pierden sus colores.

[Todas las variables](/es/guide/colour/all-tokens/) enumera las variables del núcleo con sus valores por defecto. Las páginas de las paletas, las escalas de tamaños y la transparencia describen sus primitivos. La referencia se genera automáticamente a partir del núcleo compilado. También puedes consultar el valor exacto de cualquier token de la versión en `distr/core/css/core.css`. Para los tokens adaptables, el valor de escritorio aparece dentro de la consulta de medios de escritorio.

## Tamaños de icono

Los iconos utilizan dos escalas según su ubicación.

La escala `--sf-icon-size-*` se aplica a los **iconos independientes**, como un símbolo de estado, un marcador o un elemento decorativo. Los valores permanecen constantes en todos los anchos de pantalla.

| Token | Tamaño | Token | Tamaño |
|:---|---:|:---|---:|
| `--sf-icon-size-1/4` | 10 px | `--sf-icon-size-2` | 20 px |
| `--sf-icon-size-1/3` | 12 px | `--sf-icon-size-3` | 24 px |
| `--sf-icon-size-1/2` | 14 px | `--sf-icon-size-4` | 28 px |
| `--sf-icon-size-1` | 16 px | `--sf-icon-size-5` | 32 px |
| | | `--sf-icon-size-6` | 36 px |
| | | `--sf-icon-size-7` | 40 px |

**Dentro de un control**, como un botón, campo, etiqueta o elemento de lista, el icono sigue la altura de línea. Tanto la caja como el símbolo miden lo mismo que la línea y no aumentan su altura. Este ejemplo lo muestra con un botón de tamaño `1`:

```css
.sf-button.sf-button--size-1 .sf-icon {
  --sf-icon--font-size: var(--sf-text-height-1);
  --sf-icon--height: var(--sf-text-height-1);
  --sf-icon--width: var(--sf-text-height-1);
}
```

En una pantalla ancha, el tamaño de fuente y el icono independiente del nivel `1` coinciden. Sin embargo, el tamaño del texto [se adapta](/es/guide/size-and-type/adaptive-sizing/) y la escala de iconos permanece fija. En una pantalla estrecha, el nivel `1` utiliza texto de 14 px y una altura de línea de 20 px, mientras que `--sf-icon-size-1` conserva 16 px. Al seguir la línea, el icono del control se reduce junto con el texto.

| Nivel `1` | Pantalla ancha | Pantalla estrecha |
|:---|---:|---:|
| Texto | 16 px | 14 px |
| Altura de línea, que es también el tamaño del icono dentro del control | 24 px | 20 px |
| `--sf-icon-size-1` para un icono independiente | 16 px | 16 px |

Para el color del icono, consulta [Tres roles de color para los iconos](/es/guide/colour/colour-roles/#tres-roles-de-color-para-los-iconos).

## Otros tokens del núcleo

Además de colores y tamaños, el núcleo declara las siguientes familias. Consulta sus valores en [Todas las variables](/es/guide/colour/all-tokens/):

- **Ancho del contenedor:** de `--sf-container-1--size-max` a `--sf-container-8--size-max`, entre 60 y 112 rem. Se aplican desde el punto de interrupción `lg`.
- **Opacidad del elemento:** de `--sf-opacity-10` a `--sf-opacity-90`, entre el 10 y el 90 %, en pasos de 10.
- **Orden de apilamiento:** `--sf-z-index--1` (`-1`), `--sf-z-index-0` (`0`) y `--sf-z-index-1` … `--sf-z-index-9` (de `10` a `90` en pasos de `10`).

Los niveles de `z-index` establecen un orden relativo. Puedes asignarles roles en el proyecto, por ejemplo `--project-layer-modal: var(--sf-z-index-8)`.

## Cómo utilizar tokens en el proyecto

**Selecciona un rol para expresar la función.** El siguiente bloque de una nota utiliza únicamente roles:

```css
.project-note {
  background: var(--sf-surface-container);
  color: var(--sf-on-surface);
  border: var(--sf-px) solid var(--sf-outline-variant);
}
```

La nota se adapta a ambos temas y a cualquier fondo sin reglas adicionales.

**Dale un nombre propio al rol del proyecto y toma su valor del framework:**

```css
:root {
  --project-card-radius: var(--sf-radius--surface);
  --project-card-gap: var(--sf-space-3);
}
```

El nombre indica la función en tu interfaz y el valor permanece sincronizado con el framework cuando cambia su configuración.

**Utiliza los niveles existentes.** Si necesitas un color, busca primero un rol por su significado. Si necesitas transparencia, elige un nivel de la [escala](/es/guide/colour/transparency/). Un valor elegido a ojo carece de nombre explicativo y no supera las pruebas de contrato.

**Dónde redefinirlos:**

- Los primitivos y los roles de tamaño, en `:root`.
- Los roles de color, en las clases del tema. Consulta [Tema propio del proyecto](/es/guide/colour/themes/#tema-propio-del-proyecto).

Escribe estas reglas en el CSS del proyecto, cargado después de `core.css`. Las [capas de cascada](/es/guide/colour/cascade-layers/) garantizan que prevalezcan. Consulta qué tokens seleccionar en [Cómo cambiar el diseño](/es/guide/colour/themes/#cómo-cambiar-el-diseño).

## Véase también

- [Capas de cascada](/es/guide/colour/cascade-layers/) explica en qué capa se declara cada token.
- [Todas las variables](/es/guide/colour/all-tokens/) enumera las variables del núcleo y sus valores por defecto.
- [Primitivos de color y paletas](/es/guide/colour/palettes/) y [Roles de color](/es/guide/colour/colour-roles/) describen los niveles del sistema de color.
- [Unidad base y escala de primitivos](/es/guide/size-and-type/scales/#unidad-base-y-escala-de-primitivas) y [Niveles proporcionales](/es/guide/size-and-type/scales/#niveles-proporcionales) explican la escala de tamaños.
- [Comprobaciones](/es/guide/colour/themes/#comprobaciones) describe los contratos que verifican los tokens.
- [Cómo cambiar el diseño](/es/guide/colour/themes/#cómo-cambiar-el-diseño) explica qué modificar en el proyecto.
