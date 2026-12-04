---
title: "Enlaces"
description: "Consulta cómo se colorean los enlaces, cómo hacer que hereden el color del texto y cómo personalizar el subrayado."
---

# Enlaces

El núcleo colorea los enlaces en el texto con el rol de enlace y cambia de color al pasar el cursor, al hacer clic y después de haber sido visitado. Las clases `link-*` toman el color del texto circundante y definen el estilo de subrayado.

## Ejemplo

### Color predeterminado

Enlace sin clase y enlace con clase `link-…` se pintan con el rol de enlace. Pase el puntero y haga clic para ver los estados.

:::example {id="utilities/links/links-formatting" label="Enlace sin clase y con la clase link-…"}
:::

### Color del texto circundante

Por cada ejemplo — un clase. Pasa el puntero: `link-inherit` toma el color del texto solo en estado inactivo, `link-inherit-link` — y al pasar el puntero.

:::example {id="utilities/links/links-inherit" label="link-inherit y link-inherit-link"}
:::

### Estilo del subrayado

El subrayado incluye la clase `underline` o `hover:underline`, tipo de línea — `link-dotted` y `link-dashed`.

:::example {id="utilities/links/links-underline" label="link-dotted y link-dashed"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `link-inherit` | `color: var(--sf-current); text-decoration-color: currentColor` | — |
| `link-inherit-link` | igual en reposo y al pasar el puntero | — |
| `link-dotted` | `text-decoration-style: dotted` | — |
| `link-dashed` | `text-decoration-style: dashed` | — |
| `link-underline-none` | `text-decoration-line: none` en reposo y al pasar el puntero | — |

Cada clase actúa sobre la propia enlace y sobre los enlaces dentro del elemento en el que está presente.

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

## Uso

### Color predeterminado

El núcleo aplica el rol de enlace para tres tipos de enlaces:

- un enlace sin el atributo `class`;
- El enlace cuyo nombre tenga una clase con `link-`, por ejemplo `link-dotted`;
- La referencia, precedida por un elemento con ese clase al mismo nivel.

| Estado | Color del texto y del subrayado |
| :--- | :--- |
| en reposo | `--sf-link` |
| al pasar el puntero | `--sf-link-hover` |
| al pulsar | `--sf-link-active` |
| visitado | `--sf-link-visited` |

Los valores de roles en el tema claro y oscuro — en la página [«Link»](/es/guide/colour/colour-roles/#roles-auxiliares). El subrayado de estos enlaces se separa del texto en `--sf-a3`.

Los colores de estado de pasada, presión y visita se aplican a cualquier enlace, salvo a un botón `sf-button`. El color en estado de reposo del enlace, junto con otros clases, se obtiene de su componente; el núcleo no lo establece.

La utilidad de color en el propio enlace (`color-on-surface` y otros `color-*`) sobrescribe también estos estados: el capa de utilidades se aplica después de la capa básica del núcleo (véase [capas en cascada](/es/guide/colour/cascade-layers/)). Este enlace no cambia de color al pasar el ratón, por lo que debes darle otro indicador de pasada, por ejemplo, subrayado.

La tercera regla establece que los enlaces consecutivos tengan el mismo color: en la línea `<a class="link-dotted" href="/a">Primera</a> · <a class="font-bold" href="/b">Segunda</a>`, el segundo enlace adquiere el color del enlace, aunque su clase no proporcione dicho color, porque antes de él está un enlace con clase `link-`.

El enlace dentro del elemento con la clase `disabled` toma el color del texto circundante y el cursor normal.

### Color del texto circundante

Enlace en un bloque de color — en el aviso, en la etiqueta sobre fondo de color — debe tener el mismo color que el texto circundante.

- `link-inherit` toma el color del texto en estado normal. Al pasar el cursor o hacer clic, el enlace se aplica con los roles `--sf-link-hover` y `--sf-link-active`, lo que indica que es interactiva.
- `link-inherit-link` toma el color del texto y en reposo, al pasar el ratón y al hacer clic. Deje al enlace otro rasgo — subrayado.

```html
<p class="color-error">No se pudo guardar. <a href="/help" class="link-inherit">Más información</a></p>
<div class="color-on-surface-variant link-inherit-link">
  <a href="/terms" class="underline link-dotted">Condiciones</a>
</div>
```

### Subrayado

El enlace predeterminado no está subrayado. El subrayado incluye las clases de [formato de texto](/es/utilities/text-formatting/text-decoration/): `underline` — siempre, `hover:underline` — al pasar el cursor. La línea toma el color del enlace y lo cambia junto con el estado.

`link-dotted` e `link-dashed` modifican solo el aspecto de la línea, por lo que no se observan sin `underline` ni `hover:underline`.

```html
<a href="/docs" class="underline link-dotted">Documentación</a>
<a href="/faq" class="hover:underline link-dashed">Preguntas</a>
```

`link-underline-none` quita el subrayado del enlace y de los enlaces dentro del bloque — en estado inactivo y al pasar el cursor.

## Limitaciones

- Las clases `underline` y `hover:underline` hacen que el enlace sea de clase. El color del enlace se mantiene, siempre que esté junto a la clase `link-…`, por ejemplo `link-dotted`. No existe un subrayado continuo entre las clases `link-*`: para subrayar el enlace con una línea continua en el texto del artículo, establezca esta propiedad en el CSS del proyecto para enlaces sin clases.
- El enlace visitado con `link-inherit` o `link-inherit-link` en estado inactivo se colorea `--sf-link-visited`, y no el color del texto.
- Las clases `link-*` se encuentran en el nivel básico del núcleo. El subrayado definido por la utilidad, el componente o por CSS del proyecto no se sobrescribe: `link-underline-none` no eliminará `underline` en el mismo enlace.
- No hay prefijos de ancho de pantalla ni de estado en las clases.
- Subrayado — característica habitual de un enlace en texto. Si no está presente, el enlace debe diferenciarse del texto en color.

## Véase también

- [Formato de texto](/es/utilities/text-formatting/text-decoration/)
- [Estilo de las líneas de decoración](/es/utilities/text-formatting/text-decoration-style/)
- [Link](/es/guide/colour/colour-roles/#roles-auxiliares)
- [Enlace](/es/components/navigation/link/)
