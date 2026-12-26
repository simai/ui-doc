---
title: "Puntos de ruptura"
description: "SF.breakpoints permite usar la escala de anchos de SIMAI Framework en JavaScript: obtener una consulta de medios, su MediaQueryList y comprobar si se cumple."
---

# Puntos de ruptura

Los estilos de SIMAI Framework cambian en los puntos de ruptura `sm`, `md`, `lg`, `xl` y `xxl`. Con `SF.breakpoints`, un componente puede consultar esos mismos umbrales en JavaScript. Así, cuando el ancho de la página cruza un umbral, el script y los estilos cambian a la vez.

## Uso

```js
SF.breakpoints.ladder;                       // {xs: '0rem', sm: '32rem', md: '44rem', lg: '60rem', xl: '72rem', xxl: '80rem'}
SF.breakpoints.query('lg');                  // '(min-width: 60rem)'
SF.breakpoints.query('md', {below: true});   // '(max-width: 43.9375rem)'
SF.breakpoints.matches('lg');                // si la página alcanza ahora el ancho lg
SF.breakpoints.media('lg')?.addEventListener('change', redraw);
```

| Miembro | Función |
|:---|:---|
| `ladder` | Umbrales en rem, tal como aparecen en los estilos. |
| `query(name, {below})` | Devuelve la consulta de medios que se cumple a partir de ese ancho. Con `below: true`, se cumple por debajo del umbral, igual que `breakpoint-max` en los estilos. |
| `media(name, {below, view})` | Devuelve el `MediaQueryList` de la consulta. Escucha su evento de cambio para saber cuándo se cruza el umbral. `view` indica la ventana que se mide; por defecto, la actual. |
| `matches(name, {below})` | Devuelve `true` si el ancho actual de la página cumple la consulta. |

## Disponibilidad

Forma parte del núcleo. Se puede usar en cuanto termina de ejecutarse `core.js`.

## Ejemplo

El ejemplo muestra qué consultas se cumplen y actualiza el resultado cuando cambia el ancho. Ábrelo a pantalla completa y alterna entre los anchos de teléfono, tableta y escritorio. Verás cada cambio en el registro.

:::example {id="guide/functions/breakpoints" label="Puntos de ruptura" preview=sandbox log_console=true}
:::

## Casos especiales

- Si el nombre del umbral es desconocido, `query` y `media` devuelven `null`, y `matches` devuelve `false`. No se genera una consulta que se cumpla siempre.
- El ancho se mide en la ventana del documento. En el ejemplo corresponde al ancho de su marco.

## Véase también

- [Tamaños adaptables](/es/guide/size-and-type/adaptive-sizing/) — cómo cambian los estilos según el ancho.
- [Utilidades y composición](/es/guide/utilities/) — prefijos de los puntos de ruptura en los nombres de clase.
