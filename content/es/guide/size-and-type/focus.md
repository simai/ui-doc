---
title: "Foco"
description: "El anillo de foco muestra qué elemento está activo al navegar con el teclado."
---

# Foco

El anillo de foco indica en qué elemento se encuentra quien navega con el teclado. Framework define un único anillo para todo el sistema. Así mantiene una apariencia coherente en los componentes y se puede ajustar desde un solo lugar.

## Un anillo para todo el sistema

El indicador de foco permite a quien navega sin ratón saber dónde está. Para dibujarlo, los componentes utilizan cuatro variables compartidas:

| Variable | Valor | Motivo |
|:---|:---|:---|
| `--sf-focus--width` | 2 px | Grosor utilizado para alcanzar el área mínima del indicador de WCAG 2.2. Un contorno de 1 px no alcanza esa área |
| `--sf-focus--style` | `solid` | Un anillo semitransparente puede dar una relación de contraste de 1,4:1 frente a los 3:1 necesarios |
| `--sf-focus--offset` | 1 px | La separación deja ver la superficie que rodea al control, lo que ayuda a distinguir el anillo |
| `--sf-focus--color` | Rol `--sf-focus` (consulta [Roles de servicio](/es/guide/colour/colour-roles/#roles-auxiliares)) | Un solo cambio de este rol actualiza todos los indicadores |

El grosor y la separación se expresan en píxeles mediante `--sf-px`. El anillo conserva una línea continua de 2 px y una separación de 1 px aunque cambie el tamaño de letra raíz.

Este ejemplo muestra cómo se compone el anillo. La regla global del núcleo ya lo dibuja en los elementos que reciben el foco (consulta [Casos especiales](#casos-especiales)). Un control propio solo necesita una regla si requiere un indicador distinto:

```css
.project-control:focus-visible {
    outline: var(--sf-focus--width) var(--sf-focus--style) var(--sf-focus--color);
    outline-offset: var(--sf-focus--offset);
}
```

Los valores se eligieron a partir de mediciones. Por ejemplo, un anillo pegado a la pista azul de un interruptor da una relación de contraste de 1,0:1. Una separación de un píxel permite distinguirlo.

## Navegación con teclado

El anillo aparece mediante `:focus-visible` al usar el teclado. Al hacer clic con el ratón, el destino ya es visible y normalmente no se muestra el anillo.

- Conserva `:focus-visible`. Si lo sustituyes por `:focus`, el anillo aparecerá con cada clic.

## Contorno del indicador de foco

El indicador utiliza `outline`. Una sombra compartiría propiedad con la elevación del elemento, se dibujaría sobre los elementos contiguos y desaparecería en modo de alto contraste.

Las utilidades siguen la misma distinción: `focus-visible:outline-*` dibuja un contorno y `focus-visible:ring-*` dibuja una sombra (consulta [Anillo](/es/utilities/outline/ring/)). Para el foco, utiliza un contorno con el prefijo `focus-visible:`. El prefijo `focus:` también se activa después de un clic. En modo de alto contraste (`forced-colors`), el navegador sustituye el color del contorno por un color del sistema, como el del texto del elemento o `Highlight`. Los controles propios no necesitan reglas adicionales para este ajuste.

## Casos especiales

- **Elementos contiguos**, como un segmento de un grupo de botones, una pestaña, una celda de calendario o una fila. Un anillo exterior cubriría al vecino o podría quedar recortado por el contenedor de desplazamiento. Para dibujarlo hacia dentro, usa `outline-offset: calc(var(--sf-focus--width) * -1)`.
- **Elementos con relleno de color.** El fondo y el anillo pueden corresponder a tonos contiguos de la misma paleta. En el tema oscuro, por ejemplo, el contraste del anillo con el fondo del botón principal es de 1,31:1. Por eso el botón dibuja una segunda línea interior con el color de su texto, que contrasta con el fondo. Esta línea se combina con la sombra de elevación del botón.
- **Controles del proyecto.** La regla global `:focus-visible { outline: … var(--sf-focus--*) }` de la capa `sf.base` se aplica a cualquier elemento que reciba el foco del teclado, incluidos los del proyecto con `tabindex="0"` o `role="button"`. Añade una regla `:focus-visible` propia solo para modificar el anillo, por ejemplo si debe dibujarse hacia dentro. La clase `.focus-visible` dibuja el mismo anillo.
- **Elemento que dibuja el anillo.** La regla global actúa sobre el elemento que tiene el foco. Si el componente dibuja el indicador en un contenedor visible, como el borde de un campo, la caja de una casilla o la pista de un interruptor, debe retirarlo del elemento nativo interior para evitar que se dibuje dos veces:

  ```css
  .project-field:has(input:focus-visible) .project-field-box {
      outline: var(--sf-focus--width) var(--sf-focus--style) var(--sf-focus--color);
      outline-offset: var(--sf-focus--offset);
  }

  .project-field input:focus-visible {
      outline: none;
  }
  ```

Reglas:

- Si retiras el anillo, proporciona un indicador equivalente. Con `outline: none` por sí solo, quien navega con el teclado pierde la posición del foco.
- Utiliza un contorno para que el anillo no cubra a sus vecinos ni desaparezca en modo de alto contraste.
- Conserva el rol `--sf-focus` para que un solo cambio en el proyecto actualice todos los indicadores.

## Véase también

- [Roles de servicio](/es/guide/colour/colour-roles/#roles-auxiliares) describe el rol `--sf-focus`.
- [Elevación, superficies y sombras](/es/guide/colour/elevation/) explica la sombra de elevación.
- [Enlaces](/es/guide/size-and-type/typography/#enlaces) describe el foco en los enlaces.
