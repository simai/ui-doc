---
title: "Comportamiento al alcanzar el límite de desplazamiento"
description: "Controla si el desplazamiento continúa en el contenedor padre cuando una zona desplazable llega al borde."
---

# Comportamiento al alcanzar el límite de desplazamiento

Las clases `scroll-over-*` definen `overscroll-behavior`: qué ocurre cuando la zona desplazable llega a su borde y el usuario continúa desplazándose. Utilízalas en ventanas modales, paneles laterales, chats y listas desplegables para que el desplazamiento dentro de ellos no empuje la página fuera de ellos.

## Ejemplo

Rodea el bloque interno con el ratón o con el dedo hasta el final y continúa: desde `scroll-over-auto` el desplazamiento se transfiere a la zona padre, desde `contain` y `none` — se detiene. El botón coloca inmediatamente el bloque interno al final; los contadores muestran la posición de ambas zonas.

:::example {id="utilities/overscroll/overscroll-behavior" label="Encadenamiento del desplazamiento"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `scroll-over-auto` | `-ms-scroll-chaining: chained; overscroll-behavior: auto` | — |
| `scroll-over-x-auto` | `overscroll-behavior-x: auto` | — |
| `scroll-over-y-auto` | `overscroll-behavior-y: auto` | — |
| `scroll-over-contain` | `-ms-scroll-chaining: none; overscroll-behavior: contain` | — |
| `scroll-over-x-contain` | `overscroll-behavior-x: contain` | — |
| `scroll-over-y-contain` | `overscroll-behavior-y: contain` | — |
| `scroll-over-none` | `-ms-scroll-chaining: none; overscroll-behavior: none` | — |
| `scroll-over-x-none` | `overscroll-behavior-x: none` | — |
| `scroll-over-y-none` | `overscroll-behavior-y: none` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Elegir un valor

| Clase | Qué ocurre al llegar al borde |
| :--- | :--- |
| `scroll-over-auto` | El desplazamiento se transfiere al padre — el comportamiento predeterminado del navegador |
| `scroll-over-contain` | El desplazamiento permanece en el área; los efectos en el borde (rebote, brillantismo) se mantienen |
| `scroll-over-none` | El desplazamiento permanece en el área. No hay efectos en el borde. |

Normalmente basta con `scroll-over-contain`: la página dentro de la ventana no se mueve y el feedback al borde permanece habitual.

```html
<div class="max-h-f4 overflow-auto scroll-over-contain">
  <!-- contenido del panel -->
</div>
```

### Un eje

Las clases `scroll-over-x-*` y `scroll-over-y-*` definen el comportamiento solo en dirección horizontal o vertical. Por ejemplo, la barra horizontal no desplaza la página hacia el lado, pero el desplazamiento vertical a través de ella sí se produce:

```html
<div class="flex overflow-auto scroll-over-x-contain">
  <!-- tarjetas de la lista -->
</div>
```

`scroll-over-none` En el elemento raíz desactiva el gesto «tirar para actualizar» en navegadores móviles.

## Limitaciones

- La clase se aplica solo al elemento desplazable: sin `overflow-auto` o `overflow-scroll` no hay nada que limitar.
- La propiedad no impide el desplazamiento por script ni el salto por enlace.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Desplazamiento suave](/es/utilities/overscroll/overscroll-behavior-smooth/)
- [Desbordamiento](/es/utilities/layout/overflow/)
