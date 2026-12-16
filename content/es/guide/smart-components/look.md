---
title: "Apariencia"
description: "Cuándo usar un ajuste o una plantilla y cuándo crear otro componente. Variables CSS, clases públicas y personalización de estados y composiciones."
---

# Apariencia

La forma de personalizar un componente Smart depende de qué quieras cambiar. Esta página explica qué puede modificar la página, cómo se reflejan los estados en el elemento anfitrión y cómo llegan las variables a las piezas de una composición.

## Ajustes, plantillas y componentes nuevos

| Qué cambia | Qué utilizar |
|:---|:---|
| El color, el tamaño, la densidad, el radio de las esquinas o el icono | Un **ajuste** de la plantilla existente |
| La distribución de las mismas piezas o los componentes que las representan, sin cambiar la interfaz | Una **plantilla** |
| La interfaz o el puerto del anfitrión | Un **componente nuevo** con un nombre que describa su función |

Nombra las plantillas por su disposición, por ejemplo `rows`, `cards` o `rail`. Evita los nombres de productos. En el ejemplo, `sf-record-list` es una etiqueta ilustrativa que no se distribuye con Framework.

```html
<sf-record-list collection="orders" template="cards" size="1/2"></sf-record-list>
```

## Qué puede personalizar la página

El componente declara qué aspectos de su apariencia se pueden personalizar desde la página:

- `css-variables` es **obligatorio**. Declara de 5 a 10 variables públicas e indica el tipo de cada una y el estado al que se aplica.
- `parts` es opcional. Enumera las clases CSS que puede utilizar la página. Los componentes se renderizan en el DOM ligero, de modo que se accede a sus partes mediante selectores de clase en lugar de `::part`.

El componente integrado `sf-switch` declara estas variables:

```json
"css-variables": {
  "--sf-switch-color": {"type": "color", "state": "default"},
  "--sf-switch-background-color": {"type": "color", "state": "default"},
  "--sf-switch-border-color": {"type": "color", "state": "default"},
  "--sf-switch-border-width": {"type": "length", "state": "default"},
  "--sf-switch-radius": {"type": "length", "state": "default"},
  "--sf-switch-gap": {"type": "length", "state": "default"},
  "--sf-switch-checked-background-color": {"type": "color", "state": "checked"},
  "--sf-switch-checked-thumb-color": {"type": "color", "state": "checked"}
},
"host-states": {"data-inherited": "boolean"}
```

Las demás clases pertenecen a la implementación interna. Si la página las utiliza en sus selectores, sus estilos pueden dejar de funcionar al cambiar la plantilla.

## Una variable para cada estado

- Asigna una variable pública propia a cada estado visible cuyo color pueda cambiar la página, por ejemplo `--sf-switch-checked-background-color`.
- En la regla de estilo del estado, lee la variable pública y utiliza el token del rol como valor alternativo:

  ```css
  .sf-switch:has(input:checked):not(:has(input:disabled)) .sf-switch-toggler {
    --sf-switch-toggler--background-color: var(--sf-switch-checked-background-color, var(--sf-primary));
  }
  ```

- Refleja en el elemento anfitrión los estados que determinan la apariencia y decláralos en `host-states`. Consulta [Marcado y plantillas](/es/guide/smart-components/markup/).
- Cuando el código lee una variable `--sf-<etiqueta>-<nombre>` con un valor alternativo, debe declararla en `css-variables`. La validación rechaza los usos sin declarar.

## Prioridad de las variables

Puedes establecer el valor de una variable en cuatro niveles: el tema, la composición exterior, una composición anidada o una pieza concreta. Prevalece el valor más cercano. Cambiar una pieza no afecta a otra pieza hermana con la misma etiqueta.

```css
/* todo el tema */
:root { --sf-switch-checked-background-color: var(--sf-success); }
/* una composición */
#checkout { --sf-switch-checked-background-color: var(--sf-primary); }
/* una pieza de la composición seleccionada por su rol */
#checkout [data-sf-role=gift] { --sf-switch-checked-background-color: var(--sf-warning); }
```

## Exponer variables de una composición

La composición declara cuáles de las variables de sus piezas están disponibles para la página. Puedes asignarlas al elemento anfitrión de la composición o a una pieza seleccionada por su rol, por ejemplo `[data-sf-role=gift]`. Si una capa se renderiza a través de un portal, conserva los valores calculados de las variables declaradas por el anfitrión.

## Véase también

- [Marcado y plantillas](/es/guide/smart-components/markup/) explica cómo refleja el marcado los estados.
- [Nombres y vocabulario común](/es/guide/smart-components/names/) explica por qué la apariencia queda fuera del nombre de una etiqueta.
- [Ventanas y paneles](/es/guide/smart-components/layers/) describe las capas renderizadas a través de portales.
