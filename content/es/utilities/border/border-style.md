---
title: "Estilo del borde"
description: "Aplica un borde continuo, discontinuo, punteado o doble a todo el elemento, un eje o un solo lado."
---

# Estilo del borde

Las clases `border-{estilo}` definen `border-style`: línea continua, punteada, punto, doble o enterrada del borde — para todos los lados, para un eje o para un solo lado. Utilízalas cuando el borde debe diferir de continuo: zona de arrastrar, borrador, área de inserción.

## Ejemplo

### Estilos

Para cada ejemplo — una clase de estilo; el grosor y el color los definen `border-4` y `border-outline`.

:::example {id="utilities/border/border-style" label="Estilos de línea"}
:::

### Lados y ejes

La clase de lado cambia el estilo solo de su lado; los demás permanecen sólidos.

:::example {id="utilities/border/border-style-sides" label="Estilo por lado y eje"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `border-{valor}` | `border-style: {valor}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-inline-start-{valor}` | `border-inline-start-style: {valor}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-inline-end-{valor}` | `border-inline-end-style: {valor}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-top-{valor}` | `border-top-style: {valor}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-bottom-{valor}` | `border-bottom-style: {valor}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-x-{valor}` | `border-inline-start-style: {valor}; border-inline-end-style: {valor}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-y-{valor}` | `border-top-style: {valor}; border-bottom-style: {valor}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

| Clase | Línea |
| :--- | :--- |
| `border-solid` | Sólida — estilo predeterminado para todos los elementos |
| `border-dashed` | guiones |
| `border-dotted` | puntos |
| `border-double` | línea doble, visible a partir del grosor `border-3` |
| `border-inset` | Marco hundido: parte superior e izquierda más oscura |
| `border-hidden`, `border-none` | sin borde |

El núcleo aplica al `border-style: solid` a todos los elementos, por lo que para un borde continuo basta con la clase de grosor. La clase de estilo se necesita para otra línea o para restaurar el borde continuo tras otro estilo.

```html
<div class="border-2 border-dashed border-outline radius-surface p-4">
  Arrastra los archivos aquí
</div>
```

### Lados

| Patrón | Qué modifica |
| :--- | :--- |
| `border-top-{estilo}`, `border-bottom-{estilo}` | el lado superior o inferior |
| `border-inline-start-{estilo}`, `border-inline-end-{estilo}` | lado al principio o al final de la cadena |
| `border-x-{estilo}` | ambos lados horizontales |
| `border-y-{estilo}` | los lados superior e inferior |

## Limitaciones

- Los lados horizontales se nombran lógicamente: al escribir de derecha a izquierda `inline-start` y `inline-end` se intercambian.
- En `border-hidden` y `border-none` hay una diferencia: en las tablas con fusión de bordes `hidden` elimina también el borde de la celda adyacente.
- No hay prefijos de ancho de pantalla ni de estado para este grupo.

## Véase también

- [Grosor del borde](/es/utilities/border/border-width/)
- [Color del borde](/es/utilities/border/border-color/)
- [Estilo del separador](/es/utilities/divider/divider-style/)
