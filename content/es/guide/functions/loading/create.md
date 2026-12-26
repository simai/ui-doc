---
title: "Crear un elemento"
description: "Crea el elemento de un componente por su nombre con SF.create o SF.createAsync e indica sus atributos, controladores de eventos y contenido."
---

# Crear un elemento

Usa `SF.create` si necesitas crear un elemento desde un script, por ejemplo un botón en una fila de tabla o un campo en un diálogo. En una sola llamada puedes indicar el nombre corto, los atributos, los controladores de eventos y los nodos hijos. `SF.createAsync` también carga el código del componente y espera a que se defina la etiqueta.

## Uso

```js
const button = SF.create('button', {
  text: 'Guardar',
  appearance: 'filled',
  disabled: true,
  onClick: () => save(),
});

const tag = await SF.createAsync('tag', {text: 'Nuevo'});
list.append(tag);
```

| Parámetro | Función |
|:---|:---|
| `name` | Nombre corto de SIMAI Framework (`button` para `sf-button`) o nombre completo de una etiqueta de paquete. Si usas el nombre antiguo de una etiqueta, el elemento se crea con el nombre actual. Un nombre vacío produce el error `SF.create(name, params): name is required`. |
| Claves de `params` | Cada clave define un atributo. `appearanceKind` se convierte en `appearance-kind` y `className` en `class`. El valor `true` establece un atributo vacío. Con `false`, `null` o `undefined` se omite el atributo. Los elementos de un array se unen con espacios y un objeto `style` se convierte en una cadena de estilos en línea. |
| `onNombre` con una función | Registra un controlador de eventos. Por ejemplo, `onClick` escucha `click` y `onSfTabsChange` escucha `sf-tabs-change`. |
| `attrs`, `attributes` | Permiten indicar los mismos atributos en un objeto aparte. |
| `dataset` | Define atributos `data-*`. Por ejemplo, `{rowId: 7}` establece `data-row-id="7"`. |
| `children` | Nodos y cadenas que se insertan dentro del elemento. Los arrays anidados se aplanan. |
| `html`, `textContent` | Contenido en forma de cadena. `html` lo interpreta como marcado y `textContent`, como texto. |

`SF.create` devuelve el elemento de inmediato. `SF.createAsync` devuelve una promesa que se resuelve con el elemento cuando se define la etiqueta. En ambos casos, debes insertar el elemento en la página desde tu script.

## Disponibilidad

`SF.create` y `SF.createAsync` están disponibles después del evento `sf-loader-init`. Espera a Loader con [`await SF.ready`](/es/guide/functions/loading/ready/).

## Ejemplo

El botón crea un campo de cantidad mediante `SF.createAsync` y lo añade a una fila. El registro muestra la etiqueta y si estaba definida en el momento de insertarla.

:::example {id="guide/functions/create" label="Crear un elemento" preview=sandbox log_console=true}
:::

## Casos especiales

- `SF.create` crea el elemento sin cargar su código. La etiqueta de un componente nuevo queda sin definir hasta que Loader la detecta. Usa `SF.createAsync` si necesitas un elemento definido desde el principio.
- Los atributos contienen cadenas. Para pasar un objeto o un array de datos, asígnalo a una propiedad del elemento después de crearlo.
- `html` inserta el marcado tal como lo recibe. Si procede de una fuente externa, límpialo primero con [`SF.sanitizeHtml`](/es/guide/functions/text/sanitize-html/).

## Véase también

- [Esperar a que se defina un elemento](/es/guide/functions/loading/when-defined/) permite esperar una etiqueta que ya está en el marcado.
- [Carga bajo demanda](/es/guide/functions/loading/loader/) permite cargar el código sin crear el elemento.
