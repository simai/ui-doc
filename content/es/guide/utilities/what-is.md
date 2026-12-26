---
title: "Qué es una utilidad"
description: "Las utilidades permiten dar estilo y distribuir los elementos de una página sin escribir CSS propio."
---

# Qué es una utilidad

Las utilidades son la forma habitual de dar estilo y distribuir elementos en la página sin escribir CSS propio.

## Definición

Una **utilidad** es una clase CSS que asigna un valor a una propiedad del elemento, como el relleno, el ancho, el color de fondo o la dirección de un contenedor flex. Cada clase expresa una decisión.

```html
<div class="p-2 bg-surface-container radius-2">…</div>
```

Aquí se utilizan tres utilidades: `p-2` para el relleno, `bg-surface-container` para el fondo y `radius-2` para las esquinas. Basta con el marcado.

### Ejemplo

La disposición se compone de la misma manera. En el siguiente ejemplo, las clases de un mismo elemento crean un contenedor flex con salto de línea y definen el espacio entre las partes, el relleno, el fondo y el radio de las esquinas.

:::example {id="guide/utility-panel" label="Espaciado y disposición"}
:::

Los **modificadores de componentes** tienen otra función. Por ejemplo, `sf-menu--horizontal` elige una variante del menú (consulta [Anatomía: raíz, partes, modificadores y estados](/es/guide/components/what-is/#anatomía-del-componente)).

## Ventajas de las utilidades

- **Composición en el marcado.** Combina clases existentes para dar forma a un elemento sin crear un nombre, abrir la hoja de estilos ni mantener una regla adicional.
- **Valores del sistema.** `p-2` utiliza `var(--sf-space-2)` y `bg-primary` utiliza `var(--sf-primary)`. Si cambias la escala o el tema, se actualizan todos los elementos que leen esos tokens.
- **Adaptación en contexto.** Una condición como `md:flex-row` describe el comportamiento en otro ancho de pantalla junto a la clase del estado inicial.
- **Carga bajo demanda.** Loader detecta las clases y carga solo los módulos necesarios (consulta [Cómo se cargan las utilidades](/es/guide/utilities/loading/)).

## Utilidades sin prefijo

Los componentes de Framework utilizan el prefijo `sf-`, como en `sf-button` o `sf-menu`. **Las utilidades no llevan prefijo:** `flex`, `p-2`, `hidden`, `container`. Así se mantiene breve el marcado incluso cuando hay decenas de utilidades en una página.

Los nombres genéricos como `hidden`, `container`, `table` o `content` pueden coincidir con clases del proyecto o de una biblioteca. Por ejemplo, una regla propia `.container` puede entrar en conflicto con la utilidad. Comprueba esos nombres al integrar Framework en un proyecto existente.

**Véase también:** [Anatomía: raíz, partes, modificadores y estados](/es/guide/components/what-is/#anatomía-del-componente) explica los modificadores. [Cómo se cargan las utilidades](/es/guide/utilities/loading/) describe la carga.
