---
title: "Espacio"
description: "Cómo elegir la separación entre elementos y el relleno dentro de un contenedor."
---

# Espacio

El espacio cumple dos funciones en una interfaz. La **separación** muestra hasta qué punto están relacionados dos elementos contiguos. El **relleno** separa el contenido del borde de su contenedor. Esta página describe la escala y las reglas de ambos.

## Escala de espaciado

Todas las separaciones proceden de la escala adaptable `--sf-space-*`. Sus niveles `0`, `1/4`, `1/3`, `1/2` y `1`…`8` utilizan la [notación proporcional](/es/guide/size-and-type/scales/#niveles-proporcionales). El nivel `1` representa una separación normal, cercana al tamaño del texto principal.

| Nivel | Móvil | Escritorio |
|:---|---:|---:|
| `--sf-space-1/4` | 4 px | 4 px |
| `--sf-space-1/2` | 8 px | 12 px |
| `--sf-space-1` | 12 px | 16 px |
| `--sf-space-2` | 16 px | 20 px |
| `--sf-space-3` | 16 px | 24 px |
| `--sf-space-4` | 24 px | 32 px |
| `--sf-space-8` | 48 px | 80 px |

Consulta la tabla completa en [Valores de espaciado](/es/guide/size-and-type/spacing-scale/). Las utilidades `p-*`, `m-*`, `gap-*` y `space-y-*` leen esta escala. Por ejemplo, `gap-2` equivale a `gap: var(--sf-space-2)`. Para la sintaxis, consulta [Anatomía del nombre de una utilidad](/es/guide/utilities/naming/) y [Valores](/es/guide/utilities/values/).

- Utiliza la escala `--sf-space-*`. Una segunda escala numérica obligaría a sincronizar manualmente ambas series de valores.

## El padre determina la separación

Por defecto, un componente **no define un margen exterior propio**. La separación depende de la relación entre vecinos. La misma tarjeta puede necesitar distancias distintas en un flujo de noticias y en un panel lateral. El contenedor conoce ese contexto.

El flujo selecciona la separación según la relación entre los elementos:

| Token | Rol | Relación | Antes de `lg` | Desde `lg` |
|:---|:---|:---|---:|---:|
| `--sf-content--space-text` | `text` | Ritmo normal del texto | 12px | 16px |
| `--sf-content--space-related` | `related` | Elementos estrechamente relacionados dentro de un bloque | 16px | 20px |
| `--sf-content--space-block` | `block` | Bloques independientes dentro de una sección | 16px | 24px |
| `--sf-content--space-section` | `section` | Comienzo de otra sección | 24px | 32px |

Elige la separación según el contexto:

- Entre textos consecutivos, `--sf-content--space-text`.
- Para una etiqueta, un control o una explicación dentro del mismo bloque, `--sf-content--space-related`.
- Entre dos bloques independientes, como tablas, avisos, ejemplos o tarjetas, `--sf-content--space-block`.
- Para comenzar una nueva sección temática, `--sf-content--space-section`.

Cada rol corresponde a un nivel de `--sf-space-*`. Puedes obtener la misma separación con la utilidad de ese nivel:

| Rol | Nivel de la escala | Utilidad de separación |
|:---|:---|:---|
| `text` | `--sf-space-1` | `gap-1` |
| `related` | `--sf-space-2` | `gap-2` |
| `block` | `--sf-space-3` | `gap-3` |
| `section` | `--sf-space-4` | `gap-4` |

Por ejemplo, `flex flex-col gap-3` distribuye bloques independientes dentro de una sección. Si el proyecto redefine el rol, la utilidad seguirá usando el nivel original. En ese caso, aplica el rol directamente en CSS, como en el ejemplo siguiente.

Define la separación **una sola vez entre dos vecinos**. Evita sumar el margen inferior del primer bloque y el superior del segundo.

En este flujo de artículo, solo se aplica el margen superior del siguiente elemento:

```css
.article-flow > :where(p, ul, ol) + :where(p, ul, ol) {
    margin-top: var(--sf-content--space-text);
}

.article-flow > [data-content-block] + [data-content-block] {
    margin-top: var(--sf-content--space-block);
}

.article-flow > :where(p, ul, ol, [data-content-block]) + :where(h2, h3, h4, h5, h6) {
    margin-top: var(--sf-content--space-section);
}
```

Los selectores pertenecen al ejemplo. Framework no requiere un contenedor con una clase especial.

## Flujo del texto

Framework establece este ritmo en el marcado convencional:

- Los párrafos, listas, tablas y citas utilizan el margen inferior `--sf-text--space-bottom` (separación de texto).
- Los títulos `h2`–`h6` utilizan el margen superior `--sf-heading--space-top` (separación de sección) y el inferior `--sf-heading--space-bottom` (separación de texto).
- `h1` no tiene margen superior porque suele abrir la página.

El título y el texto que lo sigue forman un grupo: antes del título hay espacio de sección y después, espacio de texto.

Estas variables se refieren a los roles de [El padre determina la separación](#el-padre-determina-la-separación). Cambiar un rol ajusta también el flujo del texto:

- `--sf-text--space-bottom` remite a `--sf-content--space-text`.
- `--sf-heading--space-top` remite a `--sf-content--space-section`.
- `--sf-heading--space-bottom` remite a `--sf-content--space-text`.
- `--sf-heading--margin` es un alias de compatibilidad de `--sf-heading--space-top`.

Para separar bloques independientes, utiliza `--sf-content--space-*`. Para los estilos del texto sin clases, consulta [Texto predeterminado](/es/guide/size-and-type/default-text/).

## Qué evitar

- Asignar el mismo `margin-bottom` a todos los componentes.
- Utilizar el espacio de los títulos para cualquier par de bloques.
- Modificar el relleno interno de un componente hijo para ajustar la separación con un vecino.

## Relleno de un bloque

El relleno de un bloque (tarjeta o panel) corresponde al mismo nivel que el radio de sus esquinas. Cada nivel de anidamiento baja un nivel en la escala. Consulta [Anidamiento de rellenos y radios](/es/guide/size-and-type/borders-and-radii/#anidamiento-de-rellenos-y-radios): el relleno y el radio se eligen juntos.

## Relleno de controles y ejes compartidos

Dentro del control, la [escala de sus partes](/es/guide/size-and-type/size-ladder/#las-partes-del-componente-siguen-su-nivel) define el relleno horizontal (`--sf-ui-S--space-x`) y la separación entre imagen y etiqueta (`--sf-ui-S--text-space-x`). El relleno vertical depende de la densidad.

El relleno vertical **deja espacio para el borde**:

```text
relleno vertical = (H − L) / 2 − grosor del borde
```

Un control de 40 px se compone así: `1 + 7 + 24 + 7 + 1` (borde, relleno, línea, relleno, borde). Si redujeras el contenido a `L − 2`, las imágenes medirían 2 px menos que las mismas imágenes en otros lugares.

**Las partes relacionadas comparten ejes.** Alinea el campo y su lista abierta, la etiqueta y su control, y la fila y su encabezado. Si el contenedor de una lista añade relleno o borde, compensa esa medida en el contenido:

```text
relleno interior = relleno del vecino + borde del vecino − relleno del contenedor
```

Así, las imágenes de las opciones de una lista comienzan donde empieza la imagen del campo. La etiqueta comienza donde empieza el valor y la marca de selección se alinea con la flecha del campo. Mide la posición del glifo y no la del botón que lo contiene.

## Véase también

- [Las partes del componente siguen su nivel](/es/guide/size-and-type/size-ladder/#las-partes-del-componente-siguen-su-nivel) describe sus dimensiones.
- [Anidamiento de rellenos y radios](/es/guide/size-and-type/borders-and-radii/#anidamiento-de-rellenos-y-radios) explica la relación entre el relleno y las esquinas.
- [Anatomía del nombre de una utilidad](/es/guide/utilities/naming/) y [Valores](/es/guide/utilities/values/) describen las utilidades de espaciado.
- [Valores de espaciado](/es/guide/size-and-type/spacing-scale/) enumera los valores de `--sf-space-*` en pantallas estrechas y anchas.
- [Separación](/es/utilities/grid-and-flexbox-utilities/gap/) recoge las utilidades `gap-*` del catálogo.
