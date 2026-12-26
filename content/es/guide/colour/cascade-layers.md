---
title: "Capas de cascada"
description: "Las capas de cascada definen la prioridad de los estilos del framework y del proyecto."
---

# Capas de cascada

Las capas de cascada definen qué estilos prevalecen cuando dos reglas del proyecto y del framework se aplican al mismo elemento. El orden se conoce de antemano, independientemente de la longitud del selector.

## Cómo funcionan las capas

El framework declara sus estilos y tokens en **capas de cascada con nombre** (`@layer`). Solo `@font-face` y las unidades base de la escala de tamaños quedan fuera de las capas. Consulta [Dónde se declaran los tokens](/es/guide/colour/design-tokens/#dónde-se-declaran-los-tokens). La primera regla de `core.css` establece el orden una sola vez:

```css
@layer sf.reset, sf.tokens, sf.base, sf.paint, sf.utilities, sf.components, sf.overrides, sf.states;
```

Por regla general, **una capa declarada más tarde prevalece sobre una anterior, con independencia de la especificidad del selector**. La especificidad resuelve conflictos dentro de una misma capa.

Sin capas, el resultado entre una utilidad y un componente dependería de los selectores y del orden de los archivos. Las capas fijan explícitamente una prioridad común.

## Contenido de cada capa

| Capa | Contenido |
|:---|:---|
| `sf.reset` | Reservada para normalizar los estilos del navegador. Actualmente vacía |
| `sf.tokens` | Variables internas del área de visualización |
| `sf.base` | Primitivos y roles (color, tamaño, transparencia y sombras), estilos base de elementos (`body`, `input`, `mark`) e icono |
| `sf.paint` | Relleno, borde y color de los componentes |
| `sf.utilities` | Todas las clases de utilidades |
| `sf.components` | Geometría y estructura de los componentes: dimensiones, espaciado y disposición de las partes |
| `sf.overrides` | Un componente que configura otro componente anidado |
| `sf.states` | Valores de estado que prevalecen sobre los ajustes |

Los tokens de color se declaran en `sf.base`, a pesar del nombre de la capa `sf.tokens`.

En `sf.base`, el estilo base de `body` aplica `--sf-surface-page` al fondo y `--sf-on-surface` al texto. La página ya tiene esos colores. Una región con otro tema sí necesita definir su propio fondo y color de texto. Consulta [Región con otro tema](/es/guide/colour/themes/#región-con-otro-tema).

## Tres consecuencias del orden de las capas

**Las utilidades prevalecen sobre los colores del componente y respetan su geometría.** El relleno, el borde y el color se declaran en `sf.paint`, antes de `sf.utilities`. Así, `sf-card bg-success-container` cambia el color de la tarjeta y `sf-button border-primary` cambia el borde del botón. La geometría se declara en `sf.components`, después de `sf.utilities`, por lo que `p-4` no cambia el espaciado interior del botón. Para modificar el color o la geometría de todos los componentes, utiliza los tokens compartidos de roles de color, primitivos de paleta y radios. Consulta [Cómo cambiar el diseño](/es/guide/colour/themes/#cómo-cambiar-el-diseño).

Hay dos excepciones. La primera son los modificadores que el propio componente declara con el nombre de una utilidad. Por ejemplo, los estilos del botón definen `.sf-button.radius-square`, `.sf-button.radius-rounded` y `.sf-button.radius-default` en `sf.components`. Por eso funcionan. La página de cada componente enumera estas clases. Las demás utilidades no sustituyen la regla del componente. Consulta [Botones](/es/components/actions/buttons/).

La segunda son las declaraciones con `!important`, que invierten el orden de las capas. El framework lo utiliza en un pequeño grupo de utilidades que, de otro modo, no podrían recolorear una sombra en un estado. Puedes prescindir de `!important` en tus utilidades.

**Una regla CSS normal fuera de las capas prevalece sobre cualquier capa.** Una regla del proyecto sin `@layer` puede sobrescribir todo el framework, incluso `sf.states`. Por el mismo motivo, si una regla del framework se declarase fuera de las capas, otras capas no podrían sobrescribirla. Un contrato comprueba que el color de icono se declare dentro de `sf.base`.

**El orden se fija una sola vez.** Repetir `@layer sf.components { … }` más adelante en el archivo añade reglas a esa capa sin cambiar su posición.

## Cómo sobrescribir estilos

Define los valores de los tokens compartidos en una **capa propia del proyecto**, declarada en su CSS después de `core.css`. Al quedar detrás de las capas del framework, prevalece sobre `sf.base` con cualquier especificidad. Este ejemplo cambia el redondeo de todos los controles y regiones:

```css
@layer project {
  :root {
    --sf-radius--ui: var(--sf-radius-1\/3);
    --sf-radius--surface: var(--sf-radius-1\/2);
  }
}
```

Reglas:

- Modifica los tokens compartidos (roles, primitivos y niveles de escala). Para los ajustes de componentes concretos, consulta [Cómo cambiar el diseño](/es/guide/colour/themes/#cómo-cambiar-el-diseño).
- Declara la capa del proyecto en CSS cargado después de `core.css`. Si la declaras antes, quedará por delante de las capas del framework y estas prevalecerán.
- Un rol o primitivo definido fuera de las capas en el CSS del proyecto también prevalece sobre `sf.base`. Basta con declarar el valor sin aumentar la especificidad. Consulta [Tema propio del proyecto](/es/guide/colour/themes/#tema-propio-del-proyecto).
- Reserva las capas `sf.*` para el framework.

Los componentes de un paquete, como `pro`, reutilizan las capas del framework: `sf.components` y, cuando hace falta, `sf.overrides` y `sf.states`. Por tanto, la capa del proyecto prevalece tanto sobre los componentes de un paquete como sobre los del framework.

## Cómo identificar la regla aplicada

El CSS publicado contiene `@supports`, `@layer` y `:where()` anidados. Para saber qué regla se aplicó en un elemento concreto, inspecciona sus estilos calculados en las herramientas de desarrollo del navegador. Para la disposición, consulta la [comprobación en la página](/es/guide/utilities/layout/#quién-controla-la-disposición-del-componente).

## Véase también

- [Dónde se declaran los tokens](/es/guide/colour/design-tokens/#dónde-se-declaran-los-tokens) indica la capa de cada token.
- [Tema propio del proyecto](/es/guide/colour/themes/#tema-propio-del-proyecto) describe los roles y primitivos en el CSS del proyecto.
- [Cómo cambiar el diseño](/es/guide/colour/themes/#cómo-cambiar-el-diseño) describe los ajustes de apariencia de los componentes.
- [Colores](/es/guide/utilities/values/#colores) describe las utilidades de color.
- [Comprobaciones](/es/guide/colour/themes/#comprobaciones) describe el contrato `core-layer-order`.
