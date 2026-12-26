---
title: "Utilidades y componentes"
description: "Las utilidades y los componentes se complementan."
---

# Utilidades y componentes

Esta página explica cuándo usar utilidades y cuándo crear un componente. Al final encontrarás una lista para revisar el marcado.

## Qué controla una utilidad y qué controla un componente

Las utilidades y los componentes se complementan. Conviene saber qué puede modificar una utilidad en un componente y cuándo hace falta escribir un componente o CSS propio.

### La geometría del componente tiene prioridad sobre las utilidades de tamaño

El orden de las capas de cascada del framework es `sf.reset, sf.tokens, sf.base, sf.paint, sf.utilities, sf.components, sf.overrides, sf.states`. La geometría se define en `sf.components`, después de `sf.utilities`, y prevalece independientemente de la especificidad del selector. El relleno de color, el borde y el color se definen en `sf.paint`, antes de las utilidades. Consulta [Capas de cascada](/es/guide/colour/cascade-layers/).

En la práctica, **una utilidad de color puede recolorear un componente. Una utilidad de tamaño no modifica su geometría**. Por ejemplo, `sf-card bg-success-container` crea una tarjeta verde. Si `sf-button` fija su propio espaciado interior, añadir `p-4` no lo cambia. Para modificar el aspecto, utiliza las opciones del componente (`size`, `appearance`, `scheme`) o los tokens compartidos. Añadir otra utilidad o aumentar la especificidad del selector no resuelve el problema. Consulta [Cómo cambiar el diseño](/es/guide/colour/themes/#cómo-cambiar-el-diseño).

Dentro de `sf-button`, la clase `sr-only` también oculta visualmente la etiqueta. Su declaración `position: absolute !important` tiene prioridad sobre `position: relative` en la regla `.sf-button > *`. El lector de pantalla sigue reconociendo el nombre del botón. Si el botón carece de etiqueta de texto, asígnale un nombre accesible con `aria-label`.

Las utilidades permiten configurar las propiedades que el componente deja libres, como el margen exterior, el ancho en la disposición, la posición en la cuadrícula o la visibilidad según la pantalla.

```html
<button type="submit" class="sf-button sf-button--default sf-button--primary sf-button--size-1 m-top-2 w-full md:w-fit">
  <span class="sf-button-text-container">Enviar</span>
</button>
```

### Cuándo usar utilidades y cuándo crear un componente

Utiliza **utilidades** cuando:

- Necesites distribuir elementos, definir el espacio entre ellos o alinearlos.
- Un estilo se use una o dos veces y carezca de una estructura estable.
- Necesites adaptar un bloque existente a su ubicación en la página.

Crea un **componente** cuando:

- La misma estructura con las mismas clases aparezca en varios lugares y un cambio obligue a modificar todas las copias.
- El elemento tenga variantes (`size`, `appearance`, `status`) que deban cambiar de forma coherente.
- Necesites estados que las utilidades no ofrezcan, como un efecto de puntero solo en pantallas anchas, una parte que dependa del estado de su padre o una animación de apertura.
- Necesites añadir comportamiento. En ese caso utiliza un [componente inteligente](/es/guide/smart-components/).

Si encuentras la misma cadena de diez utilidades en tres lugares, considera crear un componente.

### CSS propio del proyecto

Las utilidades cubren solo una parte del CSS del proyecto. Si una utilidad no admite el valor que necesitas, escribe una regla con los tokens de la misma escala. Busca primero un token semántico para ese uso, luego un primitivo de la escala (`--sf-c2`) y, por último, un token del proyecto que haga referencia a uno del sistema. Evita valores arbitrarios en píxeles. Consulta [Orden de selección](/es/guide/size-and-type/scales/#orden-de-elección).

Coloca la regla en la capa del proyecto. Consulta [Cómo sobrescribir estilos](/es/guide/colour/cascade-layers/#cómo-sobrescribir-estilos). Para modificar un componente del framework, cambia los tokens compartidos sin superponer reglas a sus clases. Consulta [Cómo cambiar el diseño](/es/guide/colour/themes/#cómo-cambiar-el-diseño).

**Consulta también:** [Capas de cascada](/es/guide/colour/cascade-layers/), [Opciones compartidas de los componentes](/es/guide/components/settings/#opciones-compartidas-de-los-componentes), [Componente de proyecto o utilidades](/es/guide/components/examples-and-project/#componente-de-proyecto-o-utilidades) y [Componentes inteligentes](/es/guide/smart-components/).

## Reglas para revisar el marcado

Al revisar el marcado, comprueba los siguientes puntos.

1. Cada utilidad controla una propiedad. Combina varias para obtener el aspecto deseado.
2. Las clases de componentes llevan el prefijo `sf-`. Las utilidades prescinden de él.
3. Lee el nombre de izquierda a derecha siguiendo este orden: condición, restricción, propiedad, parámetro y valor. El signo menos precede a toda la clase.
4. Para márgenes, rellenos y espacios, utiliza la escala `0`, `1/4`, `1/3`, `1/2`, `1`…`8`. Reserva los valores absolutos `a0`…`i9` para tamaños fijos.
5. Aplica colores mediante roles. Reserva la paleta para la decoración.
6. Usa lados lógicos: `inline-start` y `inline-end`, `start` y `end`.
7. Define primero la apariencia base sin condiciones. Después añade los cambios para pantallas más anchas. Utiliza las condiciones de ancho para modificar la estructura y evita ajustar tamaños con ellas.
8. Para el indicador de foco utiliza `focus-visible:` en lugar de `focus:`.
9. Si un mismo bloque se utiliza en ubicaciones distintas, adáptalo al contenedor con `cq-*` en lugar de utilizar el ancho de la ventana.
10. Declara en el marcado la disposición flex, la dirección de columna y la alineación que necesita el componente.
11. Las utilidades de color recolorean el componente. Su geometría se cambia mediante las opciones del componente y los tokens del tema.
12. Comprueba los nombres de las clases en la referencia antes de crear uno por analogía.

## Véase también

- Las utilidades exponen en el marcado los tokens y las escalas de [Tokens, color y temas](/es/guide/colour/) y [Tamaño, espacio, texto y forma](/es/guide/size-and-type/). Consulta [Tokens de diseño](/es/guide/colour/design-tokens/), [Niveles proporcionales](/es/guide/size-and-type/scales/#niveles-proporcionales) y [Escala de espaciado](/es/guide/size-and-type/spacing/#escala-de-espaciado). Las utilidades utilizan los valores existentes en el sistema.
- Para Loader, la distribución y el plan de recursos fijado, consulta [Cómo funciona Loader](/es/guide/connection/loader/).
- Para las clases, opciones y modificadores de componentes, consulta [Anatomía del componente](/es/guide/components/what-is/#anatomía-del-componente) y [Opciones compartidas de los componentes](/es/guide/components/settings/#opciones-compartidas-de-los-componentes).
- [Diseños y composición](/es/guide/layouts/) explica cómo utilizar las utilidades de disposición para construir páginas con regiones y bloques.
- Para las comprobaciones de disposición y las reglas de calidad, consulta [Principios de calidad del framework](/es/guide/standards/quality-principles/) y [Cómo se comprueba el framework](/es/guide/standards/framework-checks/).
