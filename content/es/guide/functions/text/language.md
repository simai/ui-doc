---
title: "Idioma de la página"
description: "Usa SF.language para cambiar el idioma de toda la página desde JavaScript y añadir o modificar traducciones de un componente."
---

# Idioma de la página

Los componentes de SIMAI Framework usan el idioma de la página. Puedes cambiarlo con `SF.language`, como hace el [selector de idioma](/es/smart/navigation/language/). También puedes añadir traducciones para un idioma nuevo o sustituir una sola etiqueta. Los componentes se actualizan automáticamente.

## Uso

```js
SF.language.use('es');                                      // Cambia el idioma de toda la página.
SF.language.register('sf-pager', 'es', {next: 'Siguiente'}); // Sustituye una etiqueta.
SF.language.registerAll('de', {'sf-pager': {next: 'Weiter'}});
const stop = SF.language.onChange(() => redraw());
```

| Método | Descripción |
|:---|:---|
| `current(node)` | Devuelve el idioma efectivo del nodo con su región, si la tiene. Por defecto consulta `<html>`. |
| `use(language)` | Selecciona el idioma de la página, lo escribe en `<html lang>` y devuelve el idioma seleccionado. Con `use(null)` se recupera el idioma del marcado. |
| `register(component, language, words)` | Añade o sustituye traducciones de un componente en un idioma. Conserva las demás entradas. Pasa `null` como diccionario para quitar las traducciones añadidas. |
| `registerAll(language, {component: words})` | Registra traducciones de varios componentes a la vez. |
| `known(component)` | Devuelve los idiomas para los que se han registrado traducciones del componente. |
| `components()` | Enumera los componentes para los que se han registrado traducciones. |
| `onChange(listener)` | Llama a `listener` cuando cambia el idioma o una traducción. Devuelve una función para cancelar la suscripción. |
| `forget()` | Borra las traducciones registradas y la selección de idioma. |

## Disponibilidad

La API forma parte del núcleo y está disponible en cuanto termina de ejecutarse `core.js`.

## Ejemplo

Los dos primeros botones cambian el idioma de la página. El tercero personaliza la etiqueta para avanzar en el paginador. El paginador se actualiza y la consola muestra el idioma después de cada cambio.

:::example {id="guide/functions/language" label="Idioma de la página" preview=sandbox log_console=true}
:::

## Casos especiales

- Un bloque con su propio atributo `lang` conserva ese idioma incluso después de llamar a `use()`.
- Una etiqueta definida en el propio elemento, como `next-label` en el paginador, tiene prioridad sobre el idioma y las traducciones de `register`.
- Si falta el componente o el idioma, `register` lanza un `TypeError`.

## Véase también

- [Idioma de la interfaz](/es/guide/size-and-type/language/) — cómo elige un componente su idioma y sus etiquetas.
- [Selector de idioma](/es/smart/navigation/language/) — un control para cambiar el idioma del sitio.
- [Textos de un componente](/es/guide/functions/text/page-text/) — cómo obtener una traducción en el idioma de un nodo.
