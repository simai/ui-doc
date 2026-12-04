---
title: "Dirección del texto"
description: "Framework admite escritura de izquierda a derecha (LTR) y de derecha a izquierda (RTL)."
---

# Dirección del texto

Framework admite escritura de izquierda a derecha (LTR) y de derecha a izquierda (RTL). Esta página explica cómo definir los lados para que la interfaz se refleje sin tener que crear dos diseños.

## Inicio y fin de línea

En RTL se reflejan el texto, el espaciado, los iconos, los menús y la navegación. Para las posiciones que dependen de la dirección de escritura, Framework utiliza el **inicio (`start`)** y el **fin (`end`)** de la línea. En RTL el inicio queda a la derecha.

Define la dirección con el atributo `dir` en el documento o en un contenedor. Los componentes la detectan a través del CSS y el DOM. Los datos conservan su orden.

```html
<div dir="rtl" class="p-inline-start-4">La línea empieza a la derecha</div>
```

### Ejemplo

Estos dos paneles tienen el mismo relleno al inicio de la línea. Compara la posición del texto al cambiar la dirección:

:::example {id="guide/directions" label="El mismo relleno"}
:::

Ten en cuenta lo siguiente:

- **`lang` no determina `dir`.** El idioma y la dirección se establecen por separado. Una página en árabe o hebreo necesita ambos atributos, por ejemplo `<html lang="ar" dir="rtl">`. El núcleo solo añade `dir` a `<html>` si falta y lo obtiene de la dirección CSS calculada. La página siempre debe establecer `lang`.
- **Cada componente refleja sus propias flechas**, por ejemplo las de la paginación, los menús y las migas de pan. **Los iconos que aporta el proyecto** (`icon-start`, `icon-end` o iconos en el marcado) se muestran tal como se proporcionan. Para RTL, elige otro icono o refléjalo con una regla como `[dir="rtl"] .project-next .sf-icon { transform: scaleX(-1); }`. La fuente no refleja automáticamente ningún icono, incluidos `arrow_*`, `chevron_*` y `keyboard_arrow_*`.
- **Cambiar `dir` durante la ejecución.** Los estilos basados en `[dir="rtl"]` y `:dir()` se aplican inmediatamente. Los componentes que calculan su posición con JavaScript, como calendarios y paneles flotantes, leen la dirección al volver a abrirse.
- **Paneles renderizados fuera del componente.** La lista de `sf-dropdown`, el calendario de `sf-input-date`, el panel lateral y la ayuda emergente toman la dirección del componente o del control que los abre. Buscan el antepasado más cercano con `dir` y, en su defecto, `html`. Basta con establecer `dir` en el contenedor del componente, sin cambiar `body`.

## Reglas

- Para la separación y la posición en el eje de la línea, usa **propiedades lógicas** como `padding-inline-start`, `margin-inline-end` e `inset-inline-start`. Las utilidades horizontales también son lógicas: `p-inline-start-N`, `p-inline-end-N`, `p-x-N` y `m-inline-start-N`. No incluyen variantes físicas `left`/`right`.
- Los lados verticales (`top`, `bottom`) no dependen de la dirección de escritura.
- Las coordenadas de la ventana, la posición durante un arrastre, la geometría del deslizador y el código de bibliotecas externas siguen utilizando coordenadas físicas porque miden posiciones.
- Si una traslación `translateX` depende de la dirección, trátala explícitamente en RTL. Cambiar solo la propiedad de posición no basta.
- Para navegadores antiguos, la compilación inserta una declaración física de respaldo antes de la lógica. La declaración lógica conserva la prioridad.

## Nombres de las opciones de componentes

Los componentes Smart siguen la misma convención: `icon-start` e `icon-end` en botones e insignias, y `icon-start` y `text-end` en campos. En un panel lateral, usa `inline-start` o `inline-end` para indicar la posición. Consulta los detalles en la ficha de cada componente.

- Prueba también una página escrita de izquierda a derecha en modo reflejado. Así puedes detectar usos accidentales de lados físicos.

## Véase también

- [Tipos de valores](/es/guide/size-and-type/scales/#tipos-de-valores) describe los valores de dirección y alineación.
- [Anatomía del nombre de una utilidad](/es/guide/utilities/naming/) y [Valores](/es/guide/utilities/values/) describen la sintaxis de las utilidades lógicas.
- Consulta las opciones de posición en las fichas de [componentes](/es/components/) y [componentes Smart](/es/smart/).
- [Idioma de la interfaz](/es/guide/size-and-type/language/) explica cómo establecer el idioma independientemente de la dirección.
