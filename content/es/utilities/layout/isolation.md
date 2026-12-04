---
title: "Aislamiento"
description: "Crea un contexto independiente para el elemento para que la mezcla de colores dentro de él no afecte el fondo exterior."
---

# Aislamiento

La clase `isolate` define `isolation: isolate` para que el elemento cree su propio contexto de apilamiento. Sus descendientes solo se mezclan y se ordenan en el eje `z` dentro de ese contexto. Combínala con [`mix-blend-*`](/es/utilities/filters/mix-blend-mode/) cuando quieras limitar la mezcla a un grupo o evitar que el `z-index` de sus descendientes compita con las capas de la página.

## Ejemplo

En ambos ejemplos, el bloque con `mix-blend-multiply` se encuentra dentro de un grupo sobre un fondo coloreado. La etiqueta encima del ejemplo es la clase que se sitúa en el grupo: sin contexto aislado, el bloque se mezcla con el fondo exterior, con `isolate` — no.

:::example {id="utilities/layout/isolation" label="isolation-auto y isolate"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `isolate` | `isolation: isolate` | — |
| `isolation-auto` | `isolation: auto` | — |
| `auto` | `isolation: auto` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:isolate`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Limitar la fusión de colores

Coloque `isolate` en el padre común más cercano de los capas mezclables. Dentro del grupo, las capas se mezclan entre sí, mientras que el fondo detrás del grupo permanece inalterado.

```html
<div class="bg-primary color-on-primary p-3">
  <div class="isolate">
    <div class="mix-blend-multiply bg-tertiary p-2">La fusión solo se aplica dentro del grupo</div>
  </div>
</div>
```

### Limitar el alcance de z-index

Dentro del elemento con `isolate`, los valores [`z-index`](/es/utilities/layout/z-index/) de los descendientes se comparan entre sí: el capa dentro de la tarjeta con `isolate` no subirá por encima de la cabecera posicionada de la página, incluso si su `z-index` es mayor.

### Restablecer el comportamiento habitual

`isolation-auto` devuelve el valor predeterminado, por ejemplo en partes de la pantalla:

```html
<div class="isolate md:isolation-auto"></div>
```

## Limitaciones

- Los contextos de superposición generan otras propiedades: `opacity` menor que 1, `transform`, `filter`, `position` con `z-index`. En este elemento `isolation-auto` el contexto no se elimina.
- `auto` — segundo nombre `isolation-auto` con el mismo valor. Escriba `isolation-auto`: el nombre corto no indica cuál propiedad cambia.
- Esta familia no admite prefijos de estado.

## Véase también

- [Modos de fusión](/es/utilities/filters/mix-blend-mode/)
- [Orden de apilamiento](/es/utilities/layout/z-index/)
