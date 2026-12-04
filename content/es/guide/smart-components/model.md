---
title: "Modelo del componente"
description: "La interfaz de cuatro partes: ajustes, valores, eventos y acciones. Tipos, valores predeterminados y controlados, resultados, cancelación, efectos secundarios y versión de la interfaz."
---

# Modelo del componente

La página, la composición que contiene el componente y Studio se comunican con él a través de su interfaz. Tanto las piezas como las composiciones exponen el mismo tipo de interfaz.

## Términos

| Término | Etiqueta en Studio | Significado |
|:---|:---|:---|
| Componente | Componente | Una etiqueta `sf-…` con su propia interfaz, marcado, comportamiento, apariencia, ejemplos y textos localizados. |
| Pieza | Pieza | Un componente que no contiene otras piezas. |
| Composición | Composición | Un componente compuesto de piezas. Cada instancia tiene su propio bus. |
| Pieza de una composición | Pieza | Un componente al que se asigna un rol dentro de la composición. |
| Rol | — | Posición con nombre que define qué debe poder hacer la pieza que la ocupa. |
| Interfaz | Interfaz | Los ajustes, valores, eventos y acciones del componente. |
| Ajuste | Ajuste | Una entrada que se proporciona mediante un atributo o una propiedad. |
| Valor | Valor | Un estado que el componente mantiene y expone, por ejemplo `checked` o `selected`. |
| Evento | Evento | Algo que el componente comunica, como `open` o `saved`. |
| Acción | Acción | Una operación que el componente realiza a petición, como `refresh` u `open {id}`. |
| Bus | Bus | Los datos y las reglas que pertenecen a una instancia de la composición. |
| Clave de datos | Datos | Un valor con nombre y tipo dentro del bus. Tiene un único responsable de escritura. |
| Vínculo | Vínculo | Una conexión entre un ajuste o valor de una pieza y una clave de datos. |
| Conector | Conector | Un vínculo que ofrece la propia pieza. |
| Regla | Regla | Pasos que se ejecutan cuando ocurre un evento y se cumple una condición. |
| Turno | Turno | Un evento y todas las reglas que desencadena. |
| Plantilla | Plantilla | Un archivo de marcado. Un componente puede tener varias plantillas. |
| Disposición | Disposición | Una plantilla de la composición que coloca sus piezas. |
| Manifiesto | Descripción | El contrato legible por máquinas que se declara en `component.json`. |
| Ejemplo | Ejemplo | Un conjunto de ajustes con nombre y un resultado esperado. |
| Clave derivada | — | Una clave calculada a partir de otras claves, sin escritura directa. |
| Ámbito de la instancia | — | Todo lo que inicia una instancia y cuya vida útil está limitada a la de esa instancia. |
| Huella del contrato | — | Un hash de la interfaz del componente que se compara durante la carga. |
| Paquete | — | Componentes que se publican juntos bajo un prefijo común. |

## Las cuatro partes de la interfaz

| Pieza | Dirección | Propósito | Sobre el elemento |
|:---|:---|:---|:---|
| `settings` | In | Valores proporcionados desde fuera | Atributos y propiedades |
| `values` | Salida | El componente mantiene y expone | Propiedades de solo lectura y el evento `change` |
| `events` | Salida | Occurrencias en que el componente reporta | Eventos DOM declarados como verbos en el manifiesto |
| `actions` | In | Operaciones realizadas al recibir una solicitud | Métodos generados que pueden ser llamados por las reglas de composición |

Por ejemplo, la interfaz `sf-switch` incluye:

| Pieza | Lo que proporciona el conmutador |
|:---|:---|
| Configuraciones | `size`, `label`, `description`, `help`, `disabled`, `name`, `value` |
| Valores | `checked` y `effective-checked`, el estado que ve el usuario después de que se resuelva la herencia |
| Eventos | `change` |
| Acciones | Sin acciones específicas de componente. El código externo puede escribir `checked` como una configuración. |
| Familia, nombre, teclado y variable CSS | `family: switch`. El nombre accesible proviene de `label` o `aria-label`. `Space` activa `checked`. La variable CSS es `--sf-switch-checked-background-color`. |

- Pasa los valores de `list` y `object` como propiedades solo. Los demás ajustes tienen un atributo y una propiedad en formato camelCase.
- Un valor editable por el usuario, como `checked` o `value`, también puede escribirse desde fuera como una configuración con el mismo nombre. Decláralo una vez en `values`.
- **Declara eventos como verbos**, por ejemplo `open`, `saved`, o `change`. La compilación deriva el nombre del DOM `<tag>-<verb>`. Véase [Nombres de eventos](/es/guide/smart-components/page/#nombres-de-eventos).
- Un componente (`"kind": "assembly"`) añade `keys`, `roles`, `layouts`, y `rules`. Consulta [Componentes](/es/guide/smart-components/assemblies/)].

## Interfaz base

Cada elemento comparte una interfaz base. El estándar la declara una sola vez, por lo que los manifiestos de componentes pueden omitirla:

| Pieza | Nombres |
|:---|:---|
| Configuraciones | `template` selecciona la plantilla de renderizado. Otras configuraciones son `root-class` y `root-style`. |
| Acciones | `focus`, `blur`, `connect-port {port}` (alias `setHostPort`) |
| Valores | `shown` indica que el elemento es visible en un contenedor abierto. `started` indica que la composición lo ha iniciado. |
| Eventos | `sf-props-change`, `sf-updated`, `sf-after-render`, `sf-component-error` |

La interfaz base posee eventos del ciclo de renderizado. Un componente no los duplica con nombres como `modal:ready` o `modal:update`. Los nombres de los componentes deben ser distintos de los nombres de la interfaz base para evitar colisiones con acciones generadas.

## Tipos

| Tipo | Lo que almacena |
|:---|:---|
| `string` | Una cadena |
| `enum` | Uno de los declarados `values` |
| `boolean` | Verdadero o falso |
| `number` | Un número. Puede declarar `"integer": true`, `min`, `max`, y `step`. |
| `list` | Una lista. Puede describir campos de registro con `"of": {"<field>": "<type>"}`. |
| `object` | Un objeto |
| `state` | Uno de los [seven data states](/es/guide/smart-components/data/) |
| `id` | Una cadena o entero. Compara como cadena y lo devuelve en su tipo original. |
| `icon` | Un nombre de ícono verificado contra la fuente de íconos |
| `date` | Una cadena de fecha según ISO 8601 |

Dos banderas se aplican a cualquier tipo:

- `"optional": true` trata a **unset** como un estado distinto, diferente de una cadena vacía o `false`. Un atributo booleano tiene tres formas: ausente, presente o explícitamente establecido en `"false"`.
- `"nullable": true` permite `null`, por ejemplo para representar un número ausente o un límite ilimitado.

Un campo de carga de evento o un parámetro de acción puede también utilizar `enum` con una lista de `values`.

## Valores predeterminados, actuales y efectivos

Un valor editable por el usuario tiene dos estados:

- El **predeterminado** proviene de un atributo. Al restablecer el formulario se recupera.
- El **valor actual** es una propiedad.

El manifiesto declara `"default-from": "<attribute>"`. El atributo refleja el valor actual solo cuando `"reflect": true` está establecido.

Cuando un valor opcional no está establecido, el estado mostrado puede diferir del estado almacenado. El componente declara entonces un valor `effective-<name>` para el estado mostrado. Por ejemplo, `effective-checked` en un interruptor expone la posición heredada hasta que se establezca su propio valor.

## Valores controlados

Un valor puede declarar `"controlled": true`. Cuando el usuario intenta cambiarlo, el componente envía una solicitud `change` con el valor deseado. Solo muestra el nuevo valor después de que se escriba de nuevo la configuración. El ordenamiento de tablas funciona así: el usuario hace clic en el encabezado de una columna, y el anfitrión cambia el orden de clasificación.

## Acciones y resultados

- Pasa `with` parámetros en **un objeto**, en el orden en que fueron declarados. También pueden pasarse posicionalmente.
- Una acción devuelve un **resultado**: `applied` o `refused {reason}`. Una acción que espera por el anfitrión devuelve la respuesta del anfitrión: `applied`, `conflict`, `refused`, o `unavailable`. El método generado devuelve el resultado. La interfaz no soporta el enlazamiento de métodos.
- Una acción puede declarar `"emits": "<event>"`. Luego representa un equivalente programático de una solicitud del usuario y dispara el evento exactamente una vez.
- La página lee valores a través de propiedades. Métodos del lector como `getModalRoot`, `getSlotHtml`, y `getInputElement` están fuera de la interfaz.
- Para un valor escribible como una configuración, omite la acción `set-<name>`. El componente compilado lo genera si una regla lo requiere.
- **El resultado `cancelled`.** Una acción pendiente puede devolver `cancelled` si el usuario la cancela, si una ejecución más reciente la reemplaza, o si su instancia se elimina de la página. La cancelación omite el camino de respaldo porque el usuario o la página terminó la operación.
- Una acción puede declarar cómo se manejan las llamadas superpuestas con `concurrency`, `timeout`, y `retry`. Las reglas utilizan los mismos campos. Consulta [Ejecuciones concurrentes](/es/guide/smart-components/rules/#ejecuciones-simultáneas).

```json
"actions": {"refresh": {"concurrency": "latest", "timeout": 10000, "retry": {"times": 2, "delay": 500}}}
```

```js
const outcome = await document.querySelector('#orders').refresh();
if (outcome.answer !== 'applied') {
  console.warn(outcome.reason);
}
```

## Efectos secundarios

En `side-effects`, declara todos los efectos que tiene el componente fuera de su propio elemento, por ejemplo `"side-effects": ["locks-page", "portal"]`.

| Efecto | Significado |
|:---|:---|
| `locks-page` | Evita que la página se desplace |
| `portal` | Mueve el contenido renderizado al final de `body` |
| `network` | Hace sus propios requests de red |

La validación rechaza efectos no declarados. Un componente sin `network` recibe contenido a través de una parte de origen o del puerto del anfitrión.

## Versión de la interfaz

El campo requerido `version` utiliza la versión semántica para la interfaz del componente, independientemente de la versión SIMAI Framework. El nombre de la etiqueta permanece igual entre versiones.

| Cambio de interfaz | Impacto de versión |
|:---|:---|
| Eliminar, cambiar o renombrar un ajuste, valor, evento, campo de carga, acción o parámetro | Versión mayor |
| Añade un miembro | Versión menor |
| Cambia los strings localizados, ejemplos o valores predeterminados | Excluidos del huella de la interfaz |

La compilación calcula la huella dactilar de la interfaz y la compara con la versión anterior. Véase [Huella dactilar del contrato](/es/guide/smart-components/folder/#huella-del-contrato).

## Véase también

- [En la página](/es/guide/smart-components/page/) se muestra la interfaz en HTML y JavaScript.
- [Directorio de componente y manifiesto](/es/guide/smart-components/folder/) muestra dónde declarar la interfaz.
- [Comparación con el modelo anterior](/es/guide/smart-components/comparison/) mapea las propiedades y métodos de los componentes anteriores al interfaz actual.
