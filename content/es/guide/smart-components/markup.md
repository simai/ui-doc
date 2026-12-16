---
title: "Marcado y plantillas"
description: "Cómo se escribe la plantilla HTML predeterminada, se compila para Lit, se expone el estado y se reutiliza en el navegador el marcado estático del servidor."
---

# Marcado y plantillas

El estándar define plantillas HTML que usan clases de SIMAI Framework y se compilan al construir el proyecto. Los componentes de la distribución actual generan el marcado en JavaScript (`js/templates/`) e incluyen una instantánea de su apariencia inicial. Consulta [Primer renderizado y carga diferida](/es/guide/smart-components/first-paint/). Esta página explica la sintaxis de las plantillas, cómo expresa el marcado el estado visible y cómo genera el servidor el HTML inicial.

## La plantilla predeterminada es el marcado

El template `default` define la marcaje de un componente utilizando las clases SIMAI Framework de CSS. Estas clases proporcionan un vocabulario visual compartido, por lo que un nuevo componente smart puede utilizarlos directamente sin necesidad de crear previamente un componente basado en clases.

## Sintaxis de las plantillas

| Sintaxis | Comportamiento |
|:---|:---|
| `{{name}}` | Inserta texto o una parte del valor de un atributo. |
| `:attr="name"` | Establece un atributo a partir de un valor. Un valor de `false`, `null`, o una cadena vacía elimina el atributo. Para `checked`, `value` y `disabled`, también se establece la propiedad. |
| `@event="action"` | Ejecuta una acción desde `behaviour.js`. |
| `if="name"` | Incluye el elemento solo mientras el valor es verdadero. |
| `each="item in name" key="item.id"` | Repite un elemento para cada registro. Se requiere un `key`. |
| `<x-include name="…">` | Incluye un fragmento de plantilla proporcionado por un trait compartido. |

- Un nombre de plantilla se refiere a un ajuste, un valor o un valor computado desde `behaviour.js`. Las plantillas admiten `!name` y `a || b`. Coloca lógica más compleja en un valor computado.
- Un bloque `each` puede contener otro `each` sobre una lista diferente, por ejemplo `each="column in columns"`.
- Dentro de un elemento repetido, `{{row.x}}`, `:attr="row.x"`, y `@event="action(row)"` pueden acceder al registro. Usa `{{row.@current}}` para leer su estado por registro.
- Un campo de texto recibe actualizaciones a `:value` solo mientras no está enfoque. Esto mantiene el cursor en el lugar mientras el usuario escribe.
- Los componentes existentes pueden utilizar plantillas Lit en JavaScript durante la transición.

**Las plantillas se convierten en plantillas Lit durante la compilación.** El estándar define la sintaxis para escribir plantillas con independencia del motor de renderizado. La compilación convierte cada plantilla en una plantilla Lit. Lit maneja actualizaciones, repeticiones con clave, eventos, y escrituras en atributos y propiedades. Un futuro proceso de compilación podría dirigirse a otro motor sin modificaciones en los manifiestos ni en las plantillas. El estándar no dispone de un motor de renderizado propio.

El siguiente ejemplo ilustra la sintaxis de las plantillas. La instantánea que aparece más adelante en esta página muestra el marcado incluido en `sf-switch`.

```html
<label class="sf-switch flex items-cross-center gap-1/2">
  <input type="checkbox" class="sf-switch-input" role="switch"
         :name="name" :value="value" :checked="checked" :disabled="disabled">
  <span class="sf-switch-track"></span>
  <span class="sf-switch-label" if="label">{{label}}</span>
</label>

<ul class="sf-list">
  <li each="row in items" key="row.id" :aria-current="row.@current">
    <button type="button" @click="open(row)">{{row.title}}</button>
  </li>
</ul>
```

## El estado se refleja en el marcado

El propio marcado determina cómo se ve un estado. Los estilos pueden coincidir con `:checked`, `[disabled]`, `[aria-*]`, o atributos y clases escritos por la plantilla. Debe estar disponible la apariencia correcta antes de que se ejecute un script.

- Declara **estados visibles** fuera de los valores públicos del componente como atributos del anfitrión. Ejemplos incluyen alcanzar un límite de rango, mostrar un valor heredado y arrastrar un elemento sobre un componente:

  ```json
  "host-states": {"data-at-min": "boolean", "data-at-max": "boolean", "data-inherited": "boolean"}
  ```

Estos estados no emiten `change`.
- Si un componente cambia su apariencia según un estado, reflejalo en el anfitrión y decláralo en `host-states`. La validación rechaza la clase de estado agregada por un script.
- Estilo el anillo de enfoque con `:focus-visible`.

## Marcado estático

**Lo que produce la compilación.** La compilación abre cada ejemplo de cada componente en un navegador y guarda el HTML renderizado como una captura. Agrega la captura junto con las fuentes y envíala con el componente. Consulta [Capturas en tiempo de compilación](/es/guide/smart-components/first-paint/#instantáneas-durante-la-compilación).

| Archivo | Contenido |
|:---|:---|
| `static/<template>/<example>.html` | Marcado renderizado del ejemplo |
| `static/<template>/<example>.skeleton.html` | Esqueleto para un ejemplo cuyo componente recibe sus datos más adelante |
| `static/sheets.json` | Estilos requeridos por el marcado (Core, componente, íconos, familias de utilidades) y si `<html>` requiere una clase de tema |

Por ejemplo, el conmutador requiere diez hojas de estilo adicionales a `core.css`, más `theme-light` o `theme-dark` en `<html>`.

**De dónde proviene el HTML.** El marcado estático proporciona la primer renderizado del componente. Los servidores Larena y Bitrix, las páginas Docara estáticas y la documentación basada en clases de componentes pueden emitir la instantánea o renderizar la plantilla usando configuraciones marcadas como seguras para renderizado en servidor.

**¿Qué plantillas admiten renderizado estático?** Cada nombre en la plantilla debe referirse a uno de los siguientes:

- Un ajuste.
- Un valor con un valor predeterminado.
- Un valor computado declarado como una función pura de los ajustes, por ejemplo `"computed": {"state-classes": {"from": ["checked", "disabled"]}}`. Expresa la computación una vez en sintaxis de plantilla, o implementa en JavaScript y código del servidor.

Listas de suministro y objetos como un bloque de datos JSON en el host usando `<script type="application/json" data-sf-settings>`. El elemento lo lee antes de su primer renderizado. Para obtener información disponible solo en el navegador, como dimensiones, enfoque o datos de puerto, use `skeleton.html` como reserva estática. Sus dimensiones externas deben coincidir con las del componente cargado. Véase [Primer renderizado y carga lenta](/es/guide/smart-components/first-paint/).

## Hidratación en el navegador

Cuando un elemento en tiempo real toma el control del marcado estático, se:

1. **Adopta o reemplaza** los hijos estáticos marcados con `data-sf-static` en su primer renderizado, dentro de un solo marco. Solo aparece una copia.
2. **Produce el mismo DOM** para las mismas configuraciones.
3. **Lee sus valores iniciales desde los atributos del anfitrión.** Las diferencias en los hijos estáticos no pueden revertir el estado del componente.
4. **Envía el mismo valor del formulario** que el marcado estático.

La base del elemento Smart compartido implementa la hidratación. Un componente renderizado dentro de un elemento prerenderizado en el servidor adopta su propio marcado, evitando una copia adicional. Core mantiene la página visible cuando contiene marcado estático o esqueletos. Solo se ocultan los elementos aún no definidos que carecen de ambos.

Aquí está la instantánea para el archivo entregado `sf-switch` (ejemplo `reference`, `static/default/reference.html`). El servidor emite este archivo directamente:

```html
<sf-switch style="display: contents;">
  <label class="sf-switch sf-switch--size-1 flex" data-sf-switch-bound="1" data-sf-static>
    <span class="sf-switch-toggler transition flex items-cross-center content-main-start">
      <input type="checkbox" role="switch" value="on">
      <span class="sf-switch-inner transition" aria-hidden="true"></span>
    </span>
  </label>
</sf-switch>
```

El renderizado estático depende de que el estado sea visible en el marcado. Si el estilo dependiera de un script, un interruptor que estuviera encendido podría aparecer inicialmente apagado.

## Renderizado para correo electrónico

SIMAI Framework usan `@layer`, `var()`, `:has()`, y `light-dark()`. Los clientes de correo eliminan estas características, así como los formularios. Para mostrar un componente de presentación en un correo, se requiere un paso adicional de compilación que produzca un template dedicado con estilos en línea.

## Véase también

- [Apariencia](/es/guide/smart-components/look/) explica cuándo usar un template diferente o cambiar un ajuste.
- [Entradas: Filas y nodos](/es/guide/smart-components/entries/) describen el estado por registro, como `row.@current`.
- [Checks](/es/guide/smart-components/quality/) cubren comprobaciones de marcado estático y verificación de hibridación.
