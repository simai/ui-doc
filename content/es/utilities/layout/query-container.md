---
title: "Consultas de contenedor"
description: "Declara un contenedor de consulta para que los elementos de su interior puedan adaptarse a su ancho."
---

# Consultas de contenedor

La clase `query-container` convierte al elemento en un contenedor de consulta: los prefijos `cq-sm:` … `cq-xl:` en los elementos anidados se activan según su anchura, no según la anchura de la ventana. Utilízala para tarjetas, widgets y paneles que se ubiquen en una columna amplia o en una estrecha.

## Ejemplo

### Contenedor estrecho y ancho

La misma estructura de marcado `grid grid-col-1 cq-sm:grid-col-2` en dos contenedores. En la tarjeta estrecha (`max-w-g4`), los elementos ocupan una sola columna. En la tarjeta ancha se distribuyen en dos columnas. En pantallas estrechas, ambos contenedores son estrechos.

:::example {id="utilities/layout/query-container" label="query-container: estrecho y ancho"}
:::

### Contenedor con nombre

Bloque externo — amplio `query-container/sidebar`, dentro — estrecho `query-container`. El prefijo `cq-sm:` dirige al contenedor más cercano, es decir, al estrecho, y los elementos permanecen en una sola columna. El prefijo `cq-sm/sidebar:` dirige al contenedor con nombre `sidebar` y organiza los elementos en una fila.

:::example {id="utilities/layout/query-container-named" label="query-container/sidebar y cq-sm/sidebar:"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `query-container` | `container-type: inline-size` | — |
| `query-container/sidebar` | `container-type: inline-size; container-name: sidebar` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Contenedor y prefijos

Coloque `query-container` en el envoltorio y las clases con prefijo `cq-*` en los elementos anidados. ¿Cuáles clases reciben el prefijo y a partir de qué anchura se activa cada uno, se describe en la página [Adaptación al tamaño del contenedor](/es/utilities/layout/query-layout/).

```html
<section class="query-container">
  <div class="grid grid-col-1 cq-sm:grid-col-2 gap-2">
    <article>…</article>
    <article>…</article>
  </div>
</section>
```

### Contenedor con nombre

`query-container/sidebar` asigna un nombre al contenedor `sidebar`. El prefijo `cq-sm/sidebar:` y sus variantes para `md`, `lg`, `xl` buscan el contenedor más cercano con este nombre y omite los contenedores anónimos entre ellos. El prefijo sin nombre `cq-sm:` examina el contenedor más cercano de cualquier tipo, incluyendo `sidebar`.

```html
<aside class="query-container/sidebar">
  <div class="query-container">
    <div class="flex flex-col cq-sm/sidebar:flex-row gap-2">…</div>
  </div>
</aside>
```

### Contenedor o ancho de la ventana

Los prefijos `sm:` … `xxl:` se activan según el ancho de la ventana, `cq-*` según el ancho del contenedor. Para la distribución de toda la página, usa prefijos de ancho de pantalla; para un bloque integrado en columnas diferentes, usa consultas de contenedor.

## Limitaciones

- El contenedor no puede depender de la anchura de su contenido: `query-container` establece `container-type: inline-size`. Un bloque en línea, flotante o elemento absolutamente posicionado sin anchura definida se comprime. Asigne una anchura al contenedor o aplique una clase al bloque que se extienda según el padre.
- El elemento no responde al pedido respecto a su ancho: la clase con prefijo `cq-*` en el propio contenedor se aplica según el ancho del contenedor externo.
- El nombre del contenedor es uno — `sidebar`. No hay otros nombres en la compilación.
- Las clases no tienen prefijos de ancho de pantalla ni de estado.

## Véase también

- [Diseño según el contenedor](/es/utilities/layout/query-layout/)
- [Contenedor](/es/utilities/layout/container/)
- [Condiciones](/es/guide/utilities/conditions/)
