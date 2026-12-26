---
title: "Función de temporización de la transición"
description: "Elige una curva de transición con velocidad constante, aceleración, desaceleración o ambas."
---

# Función de temporización de la transición

Las clases `ease-*` definen `transition-timing-function` — una curva según la cual la transición distribuye el cambio en el tiempo. Úsalas cuando el movimiento debe comenzar suavemente, detenerse suavemente o avanzar de forma uniforme.

## Ejemplo

Pase el indicador por encima de la vía o presione la tecla Tab para moverse a ella. Todas las etiquetas tienen 0,5 s (`duration-slow`); etiqueta — clase de curva.

:::example {id="utilities/animation/animation-transition-timing-function" label="Cuatro transiciones curvas"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `ease-enter` | `transition-timing-function: var(--sf-ease-enter)` | — |
| `ease-exit` | `transition-timing-function: var(--sf-ease-exit)` | — |
| `ease-move` | `transition-timing-function: var(--sf-ease-move)` | — |
| `ease-linear` | `transition-timing-function: linear` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` |
| `--sf-ease-exit` | `cubic-bezier(.65, 0, .4, 1)` |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` |

## Uso

### Elección de curva

| Clase | ¿Cuándo tomar? |
| :--- | :--- |
| `ease-linear` | Cambio uniforme: indicador de progreso, giro |
| `ease-in` | Elemento se va: aceleración sin frenado |
| `ease-out` | Elemento llega: inicio rápido, detención suave |
| `ease-in-out` | Desplazamiento en el lugar: suavemente al principio y al final |

```html
<div class="duration-normal ease-out hover:shadow-overlay">Tarjeta</div>
```

### Temas curvos

Las clases `transition-*` y la clase `animation` utilizan temas curvos, no estas clases: `--sf-ease-move` y `--sf-animation`. Para sus reglas, el tema proporciona además `--sf-ease-enter` (aparición) y `--sf-ease-exit` (desaparición); no existen clases para ellos, se conectan en el CSS del proyecto.

```css
.my-drawer {
  transition: transform var(--sf-duration-normal) var(--sf-ease-enter);
}
```

## Limitaciones

- `ease-*` y las clases `transition-*` definen una propiedad con la misma especificidad; el resultado depende del orden de las tablas de estilo. No únanlos en un mismo elemento.
- La curva se aplica solo a los cambios de estado. No influye en la animación CSS de la clase `animation`.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Duración de la transición](/es/utilities/animation/animation-transition-duration/)
- [Retardo de la transición](/es/utilities/animation/animation-transition-delay/)
- [Propiedad abreviada de transición](/es/utilities/animation/animation-transition-property/)
