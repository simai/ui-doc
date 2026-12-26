---
title: "Duración de la transición"
description: "Define cuánto tarda el elemento en pasar de un estado a otro."
---

# Duración de la transición

Las clases `duration-*` definen `transition-duration` según uno de tres tokens de tiempo. Úsalas cuando el elemento debe cambiar su apariencia de forma suave al pasar el ratón, al obtener enfoque o al cambiar de clase, y cuando la velocidad de este cambio es importante.

## Ejemplo

Pase el indicador por el camino o mueva el enlace con la tecla Tab: el punto sigue el mismo recorrido, solo cambia la duración. Etiqueta — clase en el punto.

:::example {id="utilities/animation/animation-transition-duration" label="Tres duraciones de transición"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `duration-fast` | `transition-duration: var(--sf-duration-fast); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `duration-normal` | `transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `duration-slow` | `transition-duration: var(--sf-duration-slow); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |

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
| `duration-fast` | `--sf-duration-fast` | 0,1 s |
| `duration-normal` | `--sf-duration-normal` | 0,3 s |
| `duration-slow` | `--sf-duration-slow` | 0,5 s |

Un cambio rápido es adecuado para responder al paso del puntero y al clic, normal para cambiar el color y la sombra, lento — para desplazamientos grandes.

### Combinación con la función de tiempo y retardo

Sin clase `transition-*` el paso cubre todas las propiedades (el valor `transition-property` por defecto es `all`). La curva y el retraso se añaden con las clases `ease-*` y `delay-*`:

```html
<a class="duration-fast ease-enter hover:color-primary" href="#">Enlace</a>
```

### Duración de las clases transition-*

Las clases [propiedades de transición](/es/utilities/animation/animation-transition-property/) definen por sí mismas la duración — el token `--sf-duration-normal`. Para modificarla en este elemento, redefina el token en él o en su padre:

```css
.my-panel {
  --sf-duration-normal: var(--sf-duration-slow);
}
```

## Limitaciones

- `duration-*` y las clases `transition-*` definen una propiedad con la misma especificidad. El cual de las clases prevalece está determinado por el orden de las tablas de estilo, por lo que no las coloque en un mismo elemento: usa un token, como se muestra arriba.
- Las clases no consideran la configuración del sistema para reducir el movimiento (`prefers-reduced-motion`).
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Propiedad abreviada de transición](/es/utilities/animation/animation-transition-property/)
- [Función de temporización de la transición](/es/utilities/animation/animation-transition-timing-function/)
- [Retardo de la transición](/es/utilities/animation/animation-transition-delay/)
- [Duración de la animación](/es/utilities/animation/animation-duration/)
