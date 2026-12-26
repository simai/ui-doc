---
title: "Selección de iconos"
description: "SF.icons.choices ofrece una lista común para elegir el icono de una sección, una opción de menú o un elemento de un panel."
---

# Selección de iconos

Al elegir el icono de una sección, de una opción de menú o de un elemento de un panel, resulta práctico contar con una selección de símbolos reconocibles. Todos los conjuntos comparten la lista `SF.icons.choices`. Los iconos se agrupan por significado, por ejemplo, para identificar un objeto, su propietario, una fecha, un precio o una composición. Puedes presentarlos en una lista desplegable con disposición de cuadrícula.

## Uso

```js
SF.icons.choices;          // ['folder', 'folder_open', 'topic', 'home', 'dashboard', …]
SF.icons.choices.length;   // Número de iconos disponibles
```

| Propiedad | Contenido |
|:---|:---|
| `choices` | Array inmutable con los nombres de los iconos de Material Symbols. |

## Disponibilidad

Forma parte del núcleo y está disponible en cuanto se ejecuta `core.js`.

## Ejemplo

El desplegable utiliza `SF.icons.choices` para crear una cuadrícula. Cada opción usa la vista `icon`. El registro muestra el icono seleccionado.

:::example {id="guide/functions/icons" label="Selección de iconos" preview=sandbox log_console=true}
:::

## Casos especiales

- El array está congelado. Para personalizarlo, crea una copia, por ejemplo, `[...SF.icons.choices, 'rocket']`.
- La lista contiene solo los nombres de los iconos. La página debe proporcionar una etiqueta para que el lector de pantalla anuncie cada opción.

## Véase también

- [Lista desplegable](/es/smart/navigation/dropdown/): vista en cuadrícula y opciones con icono.
- [Iconos](/es/components/content/icons/): la fuente de iconos y cómo la carga Loader.
