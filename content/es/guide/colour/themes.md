---
title: "Temas"
description: "El tema determina los valores de los roles de color."
---

# Temas

El tema cambia los valores de los roles de color y conserva el marcado. Esta página explica los temas claro y oscuro, la selección del tema y su API, los temas de proyecto y las comprobaciones.

## Temas

El tema determina los valores de los roles de color. El framework incluye un tema claro y otro oscuro. El núcleo elige el tema y ambos comparten el mismo marcado.

### Cómo funciona un tema

Las clases `.theme-light` y `.theme-dark` definen los temas. La clase individual solo establece `color-scheme`:

```css
.theme-light { color-scheme: light; }
.theme-dark  { color-scheme: dark; }
```

Todos los roles se declaran **una sola vez**, con los valores de ambos temas juntos en `light-dark()`:

```css
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));
--sf-surface-page: light-dark(var(--sf-white), var(--sf-neutral-5));
```

El navegador utiliza el primer valor con `color-scheme: light` y el segundo con `dark`. Así, cada rol incluye ambos valores.

`color-scheme` también afecta a elementos del sistema como las barras de desplazamiento, los campos nativos y las casillas, que se ajustan al mismo tema.

### Selección del tema de la página

Antes de la primera representación, el núcleo elige el tema y aplica su clase a `<html>`:

1. Si se ha guardado una selección explícita en la cookie `sf-theme` (`light` o `dark`), la utiliza.
2. En los demás casos sigue la preferencia del dispositivo (`prefers-color-scheme`) y responde a sus cambios en tiempo real.

Loader gestiona la selección. El ejemplo muestra tres llamadas y una suscripción al evento de cambio:

```js
SF.Loader.setTheme('dark'); // Guarda la selección explícita.
SF.Loader.setTheme('system'); // Vuelve a seguir la preferencia del sistema.
SF.Loader.changeTheme(); // Alterna entre los temas claro y oscuro.

window.addEventListener('sf-theme-change', (event) => {
  console.log(event.detail.theme, event.detail.preference);
});
```

El objeto `detail` del evento `sf-theme-change` contiene estos valores:

| Campo | Valores | Significado |
|:---|:---|:---|
| `theme` | `light`, `dark` | Tema aplicado actualmente a la página |
| `preference` | `system`, `light`, `dark` | Preferencia del usuario. `system` indica que no hay selección explícita (sin cookie `sf-theme`) y el tema sigue al sistema |

El núcleo emite `sf-theme-change` al iniciarse con los valores iniciales y después siempre que cambia el tema o la preferencia. Tras el inicio, puedes consultar estas propiedades de solo lectura de Loader:

```js
SF.Loader.theme; // 'light' o 'dark'
SF.Loader.themePreference; // 'system', 'light' o 'dark'
```

Para obtener un selector listo para usar, aplica `.sf-theme-button` a un botón. Con `data-theme="system|light|dark"` selecciona un valor concreto. El framework gestiona `aria-pressed` y la clase `active`, que representa la apariencia pulsada:

- Un botón con `data-theme` aparece pulsado cuando su valor coincide con la preferencia actual (`preference`). El botón `system` está pulsado mientras no haya selección explícita.
- Un botón sin `data-theme` alterna entre claro y oscuro. Aparece pulsado cuando la página utiliza el tema oscuro.

Cada botón de un grupo de selección es un botón de alternancia independiente. Por eso también se usa `aria-pressed` en grupos de varios botones.

Si el proyecto gestiona el tema, desactiva la selección automática con `window.SF_BOOT_CONFIG = { theme: false }`. En ese caso añade la clase del tema a `<html>` en el marcado para que se declaren los roles. Consulta [Dónde se declaran los tokens](/es/guide/colour/design-tokens/#dónde-se-declaran-los-tokens).

### Región con otro tema

El núcleo ya colorea la página. En `core.css`, el estilo base de `body` utiliza el fondo `--sf-surface-page` y el texto `--sf-on-surface`. Consulta [Contenido de cada capa](/es/guide/colour/cascade-layers/#contenido-de-cada-capa). Si `<html>` lleva la clase del tema, la página no necesita un fondo adicional.

También puedes aplicar una clase de tema a una región, por ejemplo para un bloque oscuro en una página clara. La clase cambia los roles y fija el color del texto del tema (`--sf-on-surface`), sin necesidad de `color-on-surface`. **Debes asignar el fondo** de ese tema a la región:

```html
<section class="theme-dark bg-surface-page">
  Bloque oscuro en una página clara
</section>
```

Sin un fondo propio, el fondo de la página se ve a través de los roles translúcidos de la región, como los de campos rellenos, bloques de código o botones tonales. El texto claro del tema oscuro quedaría sobre la página clara.

Para un único elemento que necesite verse oscuro en ambos temas, considera el par inverso `--sf-surface-inverse` / `--sf-on-surface-inverse` o los roles fijos `-fixed` antes de cambiar de tema.

### Tema propio del proyecto

El [campo de color de marca](/es/smart/forms/color/#color-de-la-marca) genera un tema a partir de un solo color. Devuelve los primitivos de paleta, tonos y niveles translúcidos como regla CSS para la capa del proyecto. Define los nuevos valores de los primitivos o roles en esa capa y carga su CSS después de `core.css`. Conserva intacto el núcleo compilado. Consulta [Cómo sobrescribir estilos](/es/guide/colour/cascade-layers/#cómo-sobrescribir-estilos). Estos son tres ejemplos:

```css
@layer project {
  /* Paleta propia: los roles la utilizan al hacer referencia a los primitivos. */
  :root {
    --sf-primary-40: #123456;
    --sf-primary-80: #9ab0c8;
  }

  /* Un rol propio para los dos temas. */
  .theme-light,
  .theme-dark {
    --sf-link: light-dark(#0057b8, #7fb3ff);
  }

  /* O solo para uno de los temas. */
  .theme-dark {
    --sf-link: #7fb3ff;
  }
}
```

Reglas:

- **Define los primitivos en `:root`.** `light-dark()` selecciona el valor de cada tema después de resolver `var()`, por lo que el tono nuevo funciona en ambos.
- **Define los roles en las clases de tema.** Una región con otro tema vuelve a declararlos en su propio elemento. Un rol definido solo en `:root` no llegará a esa región.
- Para configurar superficies, sombras y bordes, cambia los roles correspondientes (`--sf-surface-popup`, `--sf-shadow-key-color`, `--sf-shadow-overlay`, `--sf-outline`), sin modificar los componentes.

### Temas adicionales

El framework distribuye dos temas, claro y oscuro. Para añadir uno atenuado, de alto contraste o de color, crea una clase propia que establezca `color-scheme` y redefina los primitivos o roles en su ámbito.

### Véase también

- [Dónde se declaran los tokens](/es/guide/colour/design-tokens/#dónde-se-declaran-los-tokens) describe la declaración de los roles.
- [Cómo sobrescribir estilos](/es/guide/colour/cascade-layers/#cómo-sobrescribir-estilos) explica la prioridad del CSS del proyecto.
- [Sustitución de la paleta](/es/guide/colour/palettes/#sustitución-de-la-paleta) explica cómo cambiar los tonos de marca.
- [Comprobaciones](#comprobaciones) describe el contrato `theme-owner`.
- [Cómo cambiar el diseño](#cómo-cambiar-el-diseño) explica qué cambios afectan al aspecto de los componentes.
- [Selector de tema](/es/components/tools/theme/) documenta el botón `.sf-theme-button`.

## Relación con los componentes y las utilidades

Los tokens, colores y temas forman un lenguaje común a todos los niveles del framework. Las utilidades y los componentes convencionales e inteligentes utilizan los mismos roles. Por eso cambiar de tema no requiere modificarlos.

### Niveles del framework y roles

Las **utilidades** exponen los roles mediante clases. `color-primary` aplica `color: var(--sf-primary)`, `bg-surface-container` asigna un fondo de contenedor, `border-outline` aplica el borde de control y `hover:bg-primary` representa un estado. La clase obtiene el valor del tema actual. Consulta [Colores](/es/guide/utilities/values/#colores) y la referencia de utilidades para ver la lista completa.

Los **componentes** utilizan roles mediante sus propios tokens. `scheme` selecciona una familia de roles, `status` una familia de estado y `appearance` una parte de la familia (relleno intenso, contenedor o contorno). Cada apariencia está disponible en todos los esquemas y cambia con el tema automáticamente. Consulta [Cómo se construye un componente](/es/guide/components/what-is/#cómo-se-construye-un-componente) y [Opciones compartidas de los componentes](/es/guide/components/settings/#opciones-compartidas-de-los-componentes).

Los **[componentes inteligentes](/es/guide/smart-components/)** generan las mismas clases y utilizan los mismos tokens de los componentes convencionales, sin definir un estilo independiente.

Las **[capas de cascada](/es/guide/colour/cascade-layers/)** fijan las prioridades: la geometría del componente prevalece sobre las utilidades, el estado sobre las personalizaciones y el CSS normal del proyecto sin capa sobre todas las capas.

### Estructura general

```text
Paleta (primitivos, :root)
   └─ Roles (clases de tema, light-dark)
        ├─ Tokens de componentes → componentes convencionales e inteligentes
        └─ Utilidades de color, fondo, borde y elevación
```

Selecciona el nivel según lo que quieras cambiar:

- Para la marca, modifica la paleta.
- Para una regla de diseño, modifica el rol.
- Para un cambio profundo en un componente inteligente, modifica su plantilla. Consulta [Marcado y plantillas](/es/guide/smart-components/markup/).

Estas opciones permiten conservar el componente y sus variables internas. Consulta [Cómo cambiar el diseño](#cómo-cambiar-el-diseño).

### Véase también

- [Colores](/es/guide/utilities/values/#colores) describe las utilidades de color.
- [Cómo se construye un componente](/es/guide/components/what-is/#cómo-se-construye-un-componente) y [Opciones compartidas de los componentes](/es/guide/components/settings/#opciones-compartidas-de-los-componentes) describen los componentes y su configuración.
- [Componentes inteligentes](/es/guide/smart-components/) describe sus plantillas.

## Comprobaciones

El código fuente del framework incluye pruebas de contrato para el sistema de color. Cada requisito que comprueban se aplica también al proyecto.

| Contrato | Qué comprueba |
|:---|:---|
| `token-derivation` | Solo los primitivos de color y la escala de tamaños contienen números |
| `declared-tokens` | Todos los tokens utilizados por los estilos compilados están declarados |
| `core-layer-order` | El orden de las capas de cascada se declara al principio y una sola vez |
| `alpha-scale` | La transparencia utiliza niveles de la escala. Cada primitivo se usa y su nombre corresponde a su opacidad |
| `control-boundary`, `border-roles` | El borde del control utiliza `--sf-outline` con contraste de 3 : 1. El borde deshabilitado es más tenue |
| `disable-role` | Valores de los roles del estado deshabilitado |
| `muted-role` | Los roles de bajo contraste se reservan a contenido que no requiere lectura |
| `icon-colour-roles` | Los iconos usan uno de tres roles y la regla de color pertenece a una capa |
| `elevation-shadow`, `elevation-text` | Cada elevación asocia superficie y sombra. El texto secundario supera el umbral en todos los niveles |
| `theme-owner` | Selección del tema, persistencia y evento `sf-theme-change` |

### Véase también

- [Principios de calidad del framework](/es/guide/standards/quality-principles/) y [Cómo se comprueba el framework](/es/guide/standards/framework-checks/) describen las pruebas y los estándares.
- [Contraste](/es/guide/colour/contrast/) indica los umbrales.
- [Una escala común](/es/guide/colour/transparency/#una-escala-común) describe los niveles de transparencia.

## Cómo cambiar el diseño

Puedes cambiar el aspecto del framework sin modificar los componentes. Elige el nivel de personalización según el alcance del cambio.

### Tres niveles

| Nivel | Qué cambia | Cómo se modifica | Referencia |
|:---|:---|:---|:---|
| Tokens compartidos | Aspecto de todos los componentes | Conjunto reducido de tokens compartidos: radios, roles de color, primitivos de paleta, escala de tamaños y tipografía | [Primitivos de color y paletas](/es/guide/colour/palettes/), [Roles de color](/es/guide/colour/colour-roles/), [Tema propio del proyecto](#tema-propio-del-proyecto), [Una escala de tamaños](/es/guide/size-and-type/size-ladder/), [Tipografía](/es/guide/size-and-type/typography/) y [Redondeo](/es/guide/size-and-type/borders-and-radii/#esquinas-redondeadas) |
| Variables públicas del componente | Aspecto de un componente: colores, borde, redondeo y espaciado | Variables con un guion después del bloque (`--sf-button-radius`). Sus nombres son estables | [Variables del componente](/es/guide/components/what-is/#variables-del-componente) y la sección «Variables → Configuración» de la página del componente |
| Plantilla del componente inteligente | Cambios profundos en el aspecto de un componente inteligente | Plantilla externa del proyecto que conserva el comportamiento del componente | [Marcado y plantillas](/es/guide/smart-components/markup/) |
| Variables internas del componente | El proyecto no las modifica | Implementación interna del componente (`--sf-button--…`), sin interfaz de configuración | [Variables del componente](/es/guide/components/what-is/#variables-del-componente) |

### Tokens compartidos

Todos los componentes leen los mismos tokens compartidos. Cambiar uno actualiza la interfaz de forma coherente. Este ejemplo reduce el redondeo y cambia la fuente de toda la interfaz. Declara los valores en la capa del proyecto. Consulta [Cómo sobrescribir estilos](/es/guide/colour/cascade-layers/#cómo-sobrescribir-estilos).

```css
@layer project {
  :root {
    --sf-radius--ui: var(--sf-radius-1\/3);
    --sf-radius--surface: var(--sf-radius-1\/2);
    --sf-text--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--family: "Golos Text", system-ui, sans-serif;
    --sf-display--family: "Golos Text", system-ui, sans-serif;
  }
}
```

El radio procede de un nivel de la escala. Para cambiar el color de marca puedes modificar los [tonos de la paleta](/es/guide/colour/palettes/#sustitución-de-la-paleta) o los [roles en las clases del tema](#tema-propio-del-proyecto).

### Plantilla de un componente inteligente

Si los tokens compartidos no bastan porque necesitas cambiar la estructura de un componente inteligente, carga una plantilla externa. El componente conserva el comportamiento, los eventos y el estado. La plantilla modifica el marcado y los estilos:

```html
<script>window.SF_SMART_TEMPLATE_PATH = '/assets/project/smart-templates';</script>
<sf-button template="compact"></sf-button>
```

Guarda la plantilla en `/assets/project/smart-templates/button/compact/index.js` y los estilos junto a ella en `index.css`. Consulta el contrato del módulo en [Marcado y plantillas](/es/guide/smart-components/markup/#la-plantilla-predeterminada-es-el-marcado).

### Reglas

- Para personalizar el diseño global, utiliza tokens compartidos con valores de las escalas y la paleta.
- Para cambiar en profundidad un componente inteligente, utiliza una [plantilla externa](/es/guide/smart-components/markup/) y conserva el componente.
- Para cambiar un solo componente, utiliza variables públicas como `--sf-button-radius` o `--sf-badge-color` si las ofrece.
- Evita asignar variables internas como `--sf-button--…` o `--sf-input-field--…`, que llevan dos guiones después del bloque. Sus nombres y estructura quedan fuera del contrato y pueden cambiar. Los tokens de tema enumerados en [Todas las variables](/es/guide/colour/all-tokens/) sí se pueden configurar, incluso si contienen dos guiones, como `--sf-focus--width` y `--sf-radius--ui`.
- Evita modificar los archivos de distribución compilados o aumentar la especificidad para sobrescribir las reglas de los componentes.
- Si falta una variante de utilidad general, propón incorporarla al framework. Consulta [Componente de proyecto o utilidades](/es/guide/components/examples-and-project/#componente-de-proyecto-o-utilidades).

### Véase también

- [Cómo sobrescribir estilos](/es/guide/colour/cascade-layers/#cómo-sobrescribir-estilos) describe la capa del proyecto.
- [Sustitución de la paleta](/es/guide/colour/palettes/#sustitución-de-la-paleta) y [Tema propio del proyecto](#tema-propio-del-proyecto) describen la paleta y el tema.
- [Una escala de tamaños](/es/guide/size-and-type/size-ladder/), [Tipografía](/es/guide/size-and-type/typography/) y [Redondeo](/es/guide/size-and-type/borders-and-radii/#esquinas-redondeadas) describen los respectivos tokens.
- [Marcado y plantillas](/es/guide/smart-components/markup/) documenta las plantillas de los componentes inteligentes.
