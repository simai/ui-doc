---
title: "Máscara de entrada"
description: "Usa SF.Mask para aplicar un patrón a un teléfono, código o importe, o para dar formato a un valor sin crear un campo."
---

# Máscara de entrada

Una máscara introduce separadores mientras escribes, por ejemplo espacios en un número de teléfono o separadores de miles en un importe. Los campos de SIMAI Framework aceptan el atributo `data-mask-pattern`. Usa `SF.Mask` para aplicar la máscara desde un script a un campo propio o creado más tarde, o para dar formato a un valor sin usar un campo.

## Uso

```js
const phone = await SF.Mask.create(input, {mask: '+{34} 000 000 000', lazy: false});
phone.unmaskedValue;   // '34612345678' si se introduce 612345678
phone.destroy();

await SF.Mask.pipe('612345678', '+{34} 000 000 000'); // '+34 612 345 678'
await SF.Mask.pipe(1234.5, {mask: Number, thousandsSeparator: '.', scale: 2, padFractionalZeros: true}); // '1.234,50'
```

| Método | Descripción |
|:---|:---|
| `create(target, options)` | Aplica una máscara al elemento o selector indicado. Devuelve una promesa que se resuelve con la instancia o con `null` si faltan el campo o las opciones. |
| `pipe(value, mask)` | Devuelve una promesa con el valor formateado como cadena, sin crear un campo. Acepta un patrón de texto o un objeto de opciones. |
| `destroy(instance)` | Quita la máscara, igual que `instance.destroy()`. |
| `load()` | Devuelve una promesa con la función que crea la máscara. `create` la llama automáticamente. |

En el patrón, `0` representa un dígito, `a` una letra y `*` cualquier carácter. Un fragmento entre llaves, como `{34}`, forma parte del valor sin máscara. La barra inversa (`\`) convierte en literal el carácter siguiente. Los demás separadores se muestran en el campo y se omiten del valor sin máscara.

| Opción | Descripción |
|:---|:---|
| `mask` | Patrón de texto, `Number` para números, expresión regular o función. |
| `lazy` | Con `false`, se muestra todo el patrón desde el principio. Por defecto, las posiciones aparecen a medida que se escribe. |
| `placeholderChar` | Carácter de las posiciones vacías. Por defecto es `_`. |
| `radix`, `thousandsSeparator`, `scale`, `padFractionalZeros`, `min`, `max`, `signed` | Opciones numéricas para el separador decimal (coma por defecto), el separador de miles, el número de decimales (dos por defecto), el relleno con ceros, los límites y la admisión de valores negativos. |

La instancia permite leer y escribir `value` (el texto visible), `unmaskedValue` (lo introducido y las partes fijas entre llaves) y `typedValue` (un número en una máscara numérica). Usa `updateValue()` para volver a leer el campo y `destroy()` para quitar la máscara.

## Disponibilidad

La API forma parte del núcleo y está disponible en cuanto termina de ejecutarse `core.js`.

## Ejemplo

El script aplica una máscara de teléfono y otra de importe a dos campos. Con cada entrada, la consola muestra el valor sin máscara.

:::example {id="guide/functions/mask" label="Máscara de entrada" preview=sandbox log_console=true}
:::

## Casos especiales

- Los límites `min` y `max` y la precisión `scale` se aplican cuando el campo pierde el foco. Mientras se escribe, se admiten valores parciales como `12,` y `-`.
- Si un carácter no encaja en la posición actual del patrón, avanza hasta la siguiente posición que lo admita.

## Véase también

- [Campos de texto](/es/components/forms/inputs/) — cómo aplicar una máscara con `data-mask-pattern`.
- [Fechas, números y tamaños](/es/guide/functions/text/format/) — cómo mostrar números en el idioma de la página.
