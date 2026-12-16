---
title: "Crear un componente Smart"
description: "Crea un componente del proyecto sobre la base compartida de los componentes Smart con SF.smart, SF.SfBaseElement, SF.html, SF.render y SF.nothing."
---

# Crear un componente Smart

Tu proyecto puede utilizar la misma base que los componentes de SIMAI Framework para leer opciones de los atributos, utilizar el idioma de la página y renderizar una plantilla. `SF.smart` proporciona la clase base y las funciones auxiliares. La clase y las funciones de plantilla también están disponibles directamente en `SF`.

## Uso

```js
await SF.loadSmartBase();
const {SfBaseElement, html} = SF.smart;

class ProjectGreeting extends SfBaseElement {
  static get props() { return {name: {type: String, default: 'visitante'}}; }
  template() { return html`<p>¡Hola, ${this.getProp('name')}!</p>`; }
}
ProjectGreeting.define('project-greeting');
```

| Miembro | Función |
|:---|:---|
| `SF.smart.SfBaseElement`, `SF.SfBaseElement` | Clase base de los elementos Smart. Una subclase declara sus opciones en `static get props()`, renderiza el contenido con `template()` y registra su etiqueta con `define(tag)`. |
| `SF.smart.html`, `SF.html` | Función de Lit que se usa como etiqueta de plantilla para renderizar elementos Smart. |
| `SF.smart.render`, `SF.render` | Renderiza una plantilla en un nodo mediante `render(plantilla, nodo)`. |
| `SF.smart.nothing`, `SF.nothing` | Deja una posición de la plantilla vacía, sin renderizar contenido. |
| `toBoolean`, `toNumber`, `normalizeEnum`, `parseJsonAttribute`, `toAttributeName` | Funciones auxiliares para interpretar booleanos, números, valores enumerados y JSON, y para convertir el nombre de una propiedad en nombre de atributo. |

## Disponibilidad

El primer elemento Smart de la página carga la base. Un script también puede cargarla con [`await SF.loadSmartBase()`](/es/guide/functions/loading/smart-base/). Si no hay elementos Smart ni se hace esa llamada, `SF.smart` no está disponible.

## Ejemplo

El componente `project-greeting` lee el nombre de un atributo y muestra un saludo. El botón cambia el atributo. El componente vuelve a renderizarse y el registro muestra el nuevo nombre.

:::example {id="guide/functions/smart" label="Crear un componente Smart" preview=sandbox log_console=true}
:::

## Casos especiales

- Usa un prefijo propio para las etiquetas del proyecto. El prefijo `sf-` está reservado para los componentes de SIMAI Framework.
- El proyecto debe incluir el script de su componente. Para que Loader lo cargue al encontrar la etiqueta, regístralo como [paquete de componentes](/es/guide/connection/loader/#paquetes-de-componentes).

## Véase también

- [Modelo de componentes](/es/guide/smart-components/model/) describe las partes de un componente Smart.
- [Integración en un proyecto](/es/guide/connection/project-setup/) explica dónde termina SIMAI Framework y dónde empiezan los componentes del proyecto.
