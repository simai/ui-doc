---
title: "Duración de la animación"
description: "Define cuánto dura la animación de entrada mediante los tokens de duración del tema."
---

# Duración de la animación

Las clases `animation-duration-*` definen la duración de la animación CSS mediante uno de tres tokens de tiempo. Utilízalos junto con la clase [`animation`](/es/utilities/animation/animation-type/) cuando la aparición debe ser más rápido o más lento que el normal.

## Ejemplo

El mismo aspecto a la izquierda se repite con tres duraciones. Etiqueta — clase de duración; en los ejemplos también aparecen `animation`, `animation-from-left` y `infinite`.

:::example {id="utilities/animation/animation-duration" label="Tres duraciones de animación"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `animation-duration-fast` | `animation-duration: var(--sf-duration-fast); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |
| `animation-duration-normal` | `animation-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |
| `animation-duration-slow` | `animation-duration: var(--sf-duration-slow); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-duration-fast` | `0.1S` |
| `--sf-duration-normal` | `0.3S` |
| `--sf-duration-slow` | `0.5S` |

## Uso

### Elección de duración

| Clase | Token | Valor |
| :--- | :--- | :--- |
| `animation-duration-fast` | `--sf-duration-fast` | 0,1 s |
| `animation-duration-normal` | `--sf-duration-normal` | 0,3 s |
| `animation-duration-slow` | `--sf-duration-slow` | 0,5 s |

`animation` ya ha durado `--sf-duration-normal`, por lo tanto `animation-duration-normal` se necesita únicamente para restablecer la duración normal, si esta fue modificada anteriormente. Una duración corta es adecuada para elementos pequeños — sugerencias, iconos; una duración larga para bloques grandes que recorren una distancia notable.

```html
<div class="animation animation-from-bottom animation-duration-slow">
  Bloque grande
</div>
```

### Duración para todo el proyecto

Las clases leen tokens de tiempo. Para acelerar o ralentizar todas las animaciones y transiciones del proyecto al mismo tiempo, modifica los tokens en el tema, no en las clases de los elementos.

## Limitaciones

- Las clases modifican solo las animaciones CSS (`animation-duration`). La duración de las transiciones al pasar el ratón o al enfocar se define mediante clases [de duración de transición](/es/utilities/animation/animation-transition-duration/).
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Tipo de animación](/es/utilities/animation/animation-type/)
- [Duración de la transición](/es/utilities/animation/animation-transition-duration/)
