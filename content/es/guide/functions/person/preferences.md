---
title: "Preferencias de vista"
description: "SF.Preferences guarda el orden y el ancho de las columnas, la ordenación y la densidad en el navegador y en la aplicación anfitriona."
---

# Preferencias de vista

Cuando el usuario cambia el orden o el ancho de las columnas, el criterio de ordenación o la densidad de una lista, espera recuperar su vista la próxima vez. Con `SF.Preferences`, todos los componentes pueden guardar esos ajustes por clave y consultarlos antes del primer renderizado. Se guardan en el navegador y también se envían a la aplicación anfitriona si esta gestiona las preferencias del usuario, como puede hacer Larena.

## Uso

```js
const key = 'sf-table/orders';
const view = SF.Preferences.read(key);              // Valor guardado o null
SF.Preferences.write(key, {density: 'compact'});
const stop = SF.Preferences.subscribe(key, (value) => apply(value));
SF.Preferences.remove(key);                         // Restablecer la vista
```

| Miembro | Función |
|:---|:---|
| `read(key)` | Lee la clave de forma síncrona. Da prioridad al valor proporcionado por la aplicación anfitriona. Si no lo ha proporcionado, devuelve la copia del navegador o `null` si tampoco existe. |
| `readMerged(...keys)` | Combina los campos de varias claves, de la más general a la más específica: `readMerged('sf-table/*', 'sf-table/orders')`. |
| `write(key, value)` | Guarda un valor JSON en el navegador. Si hay una aplicación anfitriona conectada, se lo envía 400 ms después de la última escritura. Evita las escrituras duplicadas y devuelve `false` si la clave no es válida. |
| `remove(key)` | Elimina el valor del navegador y de la aplicación anfitriona y envía `null` a los suscriptores. |
| `subscribe(key, listener)` | Llama a `listener(value, key)` cuando llega un valor de la aplicación anfitriona, se modifica en otra pestaña o se elimina. Devuelve una función para cancelar la suscripción. |
| `preload(values)` | Recibe las preferencias del usuario desde la aplicación anfitriona como pares de clave y valor. Si un valor difiere de la copia local, la sustituye y avisa a los suscriptores. |
| `useHost(adapter)` | Conecta la aplicación anfitriona con el adaptador `{save(key, value), remove(key), load?(keys)}`. |
| `load(keys)` | Solicita a la aplicación anfitriona las claves que aún no ha proporcionado. |
| `hosted` | Indica si hay una aplicación anfitriona conectada. |
| `flush()` | Envía de inmediato las escrituras pendientes. Esto también ocurre automáticamente al salir de la página. |

Las claves siguen el formato `<componente>/<instancia>`, por ejemplo, `sf-table/orders`. Admiten letras, números y los caracteres `_ . * : -`, hasta un máximo de 200 caracteres.

## Disponibilidad

Forma parte del núcleo y está disponible en cuanto se ejecuta `core.js`.

## Ejemplo

En este ejemplo, la aplicación anfitriona guarda los ajustes en memoria, los proporciona mediante `preload` y registra lo que recibe. Elige una densidad: el valor llegará a la aplicación 400 ms después de la última escritura. Pulsa «Restablecer» para borrarlo.

:::example {id="guide/functions/preferences" label="Preferencias de vista" preview=sandbox log_console=true}
:::

También puedes incluir los valores de la aplicación anfitriona en el HTML antes de la primera lectura:

```html
<script type="application/json" data-sf-preferences>{"sf-table/orders": {"density": "compact"}}</script>
```

## Casos especiales

- Si falta la clave o es incorrecta, no se guarda nada. `read` devuelve `null` y `write` devuelve `false`.
- Una escritura propia no activa los suscriptores.
- Si el almacenamiento del navegador está bloqueado, como puede ocurrir en un marco aislado, `read` solo devuelve los valores proporcionados por la aplicación anfitriona. Una llamada a `write` no permite leer después una clave que la aplicación aún no ha proporcionado.

## Véase también

- [Vista personalizada](/es/guide/smart-components/view-preferences/): ajustes que recuerda cada componente.
- [Reglas de interacción](/es/guide/standards/interaction-rules/): dónde se guarda la vista del usuario y cómo se restablece.
