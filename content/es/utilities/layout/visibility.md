---
title: "Visibilidad"
description: "Oculta el elemento, dejando espacio en la disposición, y lo muestra nuevamente."
---

# Visibilidad

Las clases `visible` y `invisible` controlan la propiedad `visibility`. Un elemento invisible conserva su espacio y deja de mostrarse y de responder a clics. Los elementos vecinos mantienen su posición. Usa estas clases para mostrar u ocultar contenido sin reorganizar el diseño.

## Ejemplo

En cada ejemplo, el segundo bloque lleva la clase de etiqueta. Para comparar, el tercer ejemplo — [`hidden`](/es/utilities/layout/display/), que elimina el elemento junto con su posición.

:::example {id="utilities/layout/visibility" label="visible, invisible y hidden"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `visible` | `visibility: visible` | — |
| `invisible` | `visibility: hidden` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:visible`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Ocultar sin desplazar los elementos contiguos

`invisible` deja el lugar del elemento vacío: adecuado para zonas donde el marcado no debe saltar, por ejemplo, para un botón que aparece después de una selección.

```html
<button type="button" class="invisible">Guardar</button>
```

### Mostrar según el ancho de la ventana

`visible` anula `invisible`. Con el prefijo de ancho, la clase actúa a partir del ancho indicado:

```html
<div class="invisible md:visible">Visible a partir del ancho md</div>
```

### Elección entre invisible, hidden y sr-only

- `invisible` — el elemento no es visible, el lugar se mantiene.
- [`hidden`](/es/utilities/layout/display/) — el elemento no se ve, el lugar no existe.
- [`sr-only`](/es/utilities/interactivity/sr-only/) — el elemento no es visible, pero los programas de accesibilidad visual lo detectan.

## Limitaciones

- `invisible` oculta el elemento y lo hace invisible para el acceso a la pantalla y para el teclado: no recibe enfoque.
- El descendiente con `visible` dentro del padre con `invisible` permanece visible.
- La familia no tiene prefijos de estado: `hover:visible` y clases similares no existen.

## Véase también

- [Modo de visualización](/es/utilities/layout/display/)
- [Contenido exclusivo para lectores de pantalla](/es/utilities/interactivity/sr-only/)
- [Opacidad](/es/utilities/filters/opacity/)
