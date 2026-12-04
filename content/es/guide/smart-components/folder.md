---
title: "Directorio del componente y manifiesto"
description: "Dónde se crean los componentes Smart, cuáles son los cinco archivos que mantiene el autor, qué genera la compilación y cómo se escribe, guarda y valida el manifiesto."
---

# Directorio del componente y manifiesto

Aquí se explica dónde desarrollar los componentes, cómo organizar su directorio, cuáles de sus archivos genera la compilación y qué nombres están reservados. Se muestra también un manifiesto `component.json` completo, su formato en disco y cómo detecta la compilación los cambios en la interfaz.

## Dónde se crean los componentes

Cada capa depende solo de las capas que están debajo de ella.

:::diagram {engine=mermaid title="Capas de componentes: los productos utilizan los conjuntos de componentes y SIMAI Framework, los conjuntos dependen de SIMAI Framework; las dependencias solo apuntan hacia abajo"}
flowchart TB
    products["Productos y aplicaciones de referencia"]
    partners["Paquetes de socios y proyectos"]
    sets["Conjuntos de componentes: view, chat, mail, editor, effects, chart, pro"]
    framework["SIMAI Framework — bloques básicos"]
    products -->|utilizan| sets
    products -->|utilizan| framework
    partners -->|dependen de| sets
    sets -->|dependen de| framework
:::

Los productos incluyen Larena, soluciones de Bitrix, correo y chat. Las aplicaciones de referencia son ui-admin y ui-chat. SIMAI Framework utiliza la licencia Apache-2.0.

- SIMAI desarrolla componentes en SIMAI Framework y sus conjuntos de componentes [](/es/sets/) (vista, chat, correo, editor, efectos, gráfico y pro). Solo estos componentes utilizan el prefijo `sf-`.
- Los productos y las aplicaciones de referencia utilizan los conjuntos existentes. Si falta un componente, agrégalo a un conjunto. Agrega componentes fundamentales a SIMAI Framework.
- Los productos describen pantallas como **composiciones** de componentes. Una pantalla que merece reutilización pasa a formar parte de un conjunto como un componente con su propia etiqueta.
- Los componentes dependen de SIMAI Framework. El marco no tiene dependencias con capas superiores.
- Los partners y los proyectos de clientes pueden publicar paquetes de componentes bajo sus propios prefijos. Esos paquetes pueden depender del marco o de sus conjuntos. Consulta [Paquetes de partners y proyectos](/es/guide/smart-components/packages/).

## Un directorio por componente

Cada componente ocupa un directorio cuyo nombre es el de su etiqueta sin el prefijo. Por ejemplo, `sf-button` se encuentra en `button/`. Bajo la versión estándar 1.4, los autores mantienen **cinco archivos** y el proceso de compilación genera el resto.

:::diagram {engine=mermaid title="Directorio del componente 1.4: el autor escribe cinco archivos, la compilación genera los demás"}
flowchart LR
    subgraph authored["Escribe el autor"]
        direction TB
        manifiesto["component.json — contrato"]
        examples["examples.json — ejemplos"]
        code["index.js y js — código"]
        words["lang — textos por idioma"]
        text["docs.md — texto"]
    end
    build(["Compilación"])
    subgraph generated["Genera la compilación"]
        direction TB
        rule["rule.js y aliases.json"]
        registry["smart.manifiesto.json y meta.mjs"]
        studio["studio.fixture.json y studio.scenario.json"]
        probe["probe.json"]
        snapshots["static — instantáneas de la vista inicial"]
    end
    manifiesto ~~~ examples ~~~ code ~~~ words ~~~ text
    rule ~~~ registry ~~~ studio ~~~ probe ~~~ snapshots
    authored --> build
    build --> generated
:::

**Archivos mantenidos por el autor**

| Archivo | Contenido |
|:---|:---|
| `component.json` | El manifiesto es la fuente de verdad del contrato. También declara las dependencias del Loader (`relations`), alias para nombres antiguos (`aliases`), la regla del Loader (`x-rule`), y información actualmente específica para el registro (`x-registry`). |
| `examples.json` | Ejemplos en forma de `{"examples": […]}`, un ejemplo de Studio (`studio`) y la página de conformidad (`pages`). |
| `index.js` y `js/` | Comportamiento del elemento y plantillas. |
| `lang/<language>.json` | Cadenas visibles para el usuario, un archivo por idioma. |
| `docs.md` | Documentación en un solo idioma. |

Agrega un directorio `scss/` si el componente necesita estilos además de las clases y tokens del marco. Escribe `skeleton.html` solo cuando la instantánea produce un esqueleto incorrecto. Actualmente, solo `sf-profile-picker` requiere uno.

**Archivos generados**

| Archivo | Fuente | Consumidor o propósito |
|:---|:---|:---|
| `rule.js` | `relations` y `x-rule` | Cargador |
| `aliases.json` | `aliases` | Aliases con fechas para nombres antiguos |
| `smart.manifest.json` | `component.json`, `lang/`, `rule.js` | El registro utilizado por la referencia de este sitio, el catálogo del Studio y las sugerencias de ui-vscode |
| `meta.mjs` | Ajustes y sus cadenas localizadas | Descripciones de atributos en Studio |
| `studio.fixture.json`, `studio.scenario.json` | Ejemplo de `studio` | Studio |
| `probe.json` | La página de conformidad `pages` | Probing de conformidad del navegador |
| `static/<template>/<example>.html`, `static/sheets.json` | Ejemplos capturados en un navegador | Apariencia inicial. Véase [Primer renderizado](/es/guide/smart-components/first-paint/#instantáneas-durante-la-compilación). |

- Los archivos generados actualmente se encuentran en el directorio del componente y se incorporan junto con sus fuentes. Haz cambios en las fuentes. La comprobación de compilación compara cada archivo generado con el resultado esperado y rechaza diferencias.
- Ejecuta `scripts/generate-component-files.mjs` en simai/ui-source. Usa `--check` para comparar, `--write` para escribir, y `--package` para procesar los directorios en un paquete.
- Cuando la apariencia cambia, un comando regenera instantáneas del primer renderizado. Consulta [Directrices de autoría](/es/guide/smart-components/authors/).

Un componente también tiene `layout.<name>.html` archivos de diseño y una sección `rules` en su manifiesto.

La página de documentación de un componente comienza con `docs.md`, seguida por la referencia generada y los ejemplos. Todo texto escrito a mano se coloca en `docs.md`.

El directorio no contiene archivos cuyo único propósito es importar otros archivos como punto de entrada.

**¿Por qué cinco archivos?** Mantener contratos separados para la referencia, Studio y el probe permitió que estos se desplazaran de `component.json`. La versión 1.3 del registro omitió el evento `press` para `sf-button`, seis eventos de versión 2.0 para `sf-tree`, y trece configuraciones de lista para `sf-view-table`. Esas omisiones aparecieron en la referencia del sitio, en el catálogo de Studio y en las sugerencias del editor. La versión estándar 1.4 deriva los tres de una misma fuente. Para `sf-button`, los autores ahora mantienen cinco archivos de contrato, con un total de 1.189 líneas, en lugar de doce archivos y 1.728 líneas. Para `sf-tree`, el número descendió de once archivos a cinco.

**Formato actual del componente.** Todos los componentes Smart SIMAI Framework usan el formato 1.4 y reproducen sus archivos generados byte a byte. Mover el marcado a `template.html` sigue siendo un objetivo. La mayoría de los componentes aún renderizan el marcado en JavaScript (`js/templates/`). Una instantánea captura la salida del elemento en tiempo real, por lo que trasladar el mismo markup a una plantilla conserva la instantánea y no requiere una migración separada para el primer pintado.

## Nombres reservados

Los siguientes nombres están reservados para configuraciones, valores, eventos, acciones, claves de datos y roles:

- `props`, `api`, `view`, `scope`, `parts`, `receive`, `render`, `connected`, `disconnected`, `updated`, `outside`, y `data`.
- Miembros de la interfaz base como `template`, `focus`, y `blur`.
- Nombres que comiencen con `_` o `sf`.
- Nombres cuyo formato en camelCase coincide con una propiedad de `HTMLElement.prototype` o de sus ancestros, incluyendo `id`, `role`, `title`, `hidden`, `slot`, `children`, `part`, `lang`, `dir`, `style` y `dataset`.

La restricción del prototipo proviene de colisiones reales. Un `id` configurado tomó el identificador del DOM, asignar al `children` getter provocó un error, y `role` se convirtió en un atributo ARIA. La validación del manifiesto lee las propiedades directamente del prototipo del navegador.

**ARIA atributos pertenecen a la host.** La base dice `aria-*` y `role` para determinar el nombre accesible y los reenvía al elemento que lleva el papel. El manifiesto los deja fuera de su configuración. Otros nombres prototipo encontrados en los manifiestos enviados (`title`, `prefix`, `blur`, `spellcheck`) están siendo renombrados con alias fechados.

`state` está disponible como término del vocabulario para el estado de datos. El entorno de ejecución utiliza campos privados (`#fields`) internamente y expone solo la interfaz básica.

## Convenciones de nombres

| Contexto | Caso | Ejemplo |
|:---|:---|:---|
| Manifesto, atributos, claves de datos, reglas | kebab-case | `has-more`, `only-active` |
| Propiedades de JavaScript | camelCase | `hasMore` |
| Campos del evento `detail` | camelCase en el elemento, kebab-case en el manifiesto | `inheritedValue` / `inherited-value` |

El autor escribe una forma y el build deriva la otra.

## Manifiesto completo

Este manifiesto de conmutador proviene del estándar. El `sf-switch` incluido tiene la versión 1.3.4 y expone ocho variables CSS. El ejemplo especifica la familia, las fuentes de nombre accesible, la acción asociada a cada tecla y una variable CSS pública. Un componente real suele exponer entre cinco y diez.

```json
{
  "id": "smart.switch",
  "tag": "sf-switch",
  "version": "1.2.0",
  "kind": "leaf",
  "family": "switch",
  "traits": ["field-inherit@1"],
  "settings": {
    "size": {"type": "enum", "values": ["1/2", "1", "2"], "default": "1"},
    "label": {"type": "string", "slot": "label"},
    "help": {"type": "icon"},
    "name": {"type": "string"},
    "value": {"type": "string", "default": "on"}
  },
  "values": {
    "checked": {"type": "boolean", "optional": true, "default-from": "checked", "reflect": true},
    "effective-checked": {"type": "boolean", "summary": "Estado visible para el usuario, incluido el valor heredado"}
  },
  "events": {
    "change": {"carries": "native"}
  },
  "actions": {},
  "form": {"value": "checked", "submits": "value", "reset": "default"},
  "templates": {"default": {"file": "template.html"}},
  "styles": "styles.scss",
  "examples": "examples.json",
  "docs": "docs.md",
  "lang": "lang/",
  "accessibility": {"role": "switch", "name": {"from": ["label", "slot:label", "aria-label"]},
                    "keys": {"Tab": "reach", "Space": "toggle:checked"}},
  "host-states": {"data-inherited": "boolean"},
  "css-variables": {"--sf-switch-checked-background-color": {"type": "color", "state": "checked"}}
}
```

| Campos | Propósito | Detalles |
|:---|:---|:---|
| `id`, `tag`, `version`, `kind`, `family`, `package` | Identidad, familia, paquete y versión de interfaz | [Nombres y vocabulario compartido](/es/guide/smart-components/names/), [Paquetes de socio y proyecto](/es/guide/smart-components/packages/) |
| `traits`, `implements` | Características y interfaces compartidas que implementa el componente | [Campos de formulario](/es/guide/smart-components/forms/), [Slots](/es/guide/smart-components/slots/) |
| `settings`, `values`, `events`, `actions` | Interfaz del componente | [Modelo de componente](/es/guide/smart-components/model/) |
| `form`, `validity` | Cómo participa el componente en una forma | [Campos de formulario](/es/guide/smart-components/forms/) |
| `templates`, `presentation`, `styles` | Marcado, esqueleto y estilos | [Marcado y plantillas](/es/guide/smart-components/markup/) |
| `relations`, `aliases`, `x-rule`, `x-registry` | Dependencias del cargador, nombres antiguos, regla del cargador y información específica del registro. La compilación utiliza estas para generar `rule.js`, `aliases.json`, y `smart.manifest.json`. | Consulta los archivos anteriores y [Nombres y vocabulario compartido](/es/guide/smart-components/names/). |
| `examples`, `docs`, `lang` | Ejemplos, documentación y cadenas localizadas | Véase a continuación y [Idioma](/es/guide/smart-components/language/). |
| `accessibility`, `keyboard` | Rol, nombre, acciones clave, navegación por teclado dentro del componente y anuncios | [Accesibilidad](/es/guide/smart-components/accessibility/) |
| `host-states`, `css-variables`, `parts` | Estados visibles del anfitrión y hooks de estilo disponibles para la página | [Apariencia](/es/guide/smart-components/look/) |
| `side-effects`, `port`, `connects` | Efectos fuera del componente, su puerto del anfitrión y los puntos de conexión | [Modelo de componente](/es/guide/smart-components/model/#efectos-secundarios), [Datos del servidor](/es/guide/smart-components/data/) |

**Los campos de nivel superior siguen una lista cerrada.** El orden canónico es `id`, `tag`, `version`, `kind`, `family`, `package`, `traits`, `implements`, `settings`, `values`, `events`, `actions`, `keys`, `roles`, `rules`, `layouts`, `slots`, `form`, `validity`, `selection`, `entry-state`, `window`, `computed`, `layer`, `side-effects`, `keyboard`, `port`, `connects`, `templates`, `presentation`, `styles`, `examples`, `docs`, `lang`, `accessibility`, `host-states`, `css-variables`, `parts`.

- Solo los composiciones tienen `keys`, `roles`, `rules`, y `layouts`. El campo `keys` siempre describe datos de composición. El comportamiento del teclado va en `keyboard`.
- El formato de directorio 1.4 agrega `relations` y `aliases` al manifiesto. Versiones anteriores guardaban esta información en `rule.js` y `aliases.json`.
- Un campo no listado causa un error a menos que comience con `x-`. Las herramientas poseen estos campos. Por ejemplo, `x-studio` almacena coordenadas de lienzo, y la compilación lee `x-rule` y `x-registry`. Estos campos se conservan sin validación y se ignoran en tiempo de ejecución.
- Cualquier objeto puede contener `$comment`.

El conmutador no tiene acción `set-checked`. Escribir el valor `checked` tiene el mismo efecto.

## Formato del archivo de manifiesto

Las personas, el Studio y las herramientas de inteligencia artificial escriben manifiestos. El estándar define cómo guardan un archivo.

- Utiliza UTF-8 JSON con finales de línea LF, sin marca de orden de bytes y una nueva línea final.
- **Archivos nuevos** deben usar el formato canónico. Usa cuatro espacios de indentación y ordena los campos de nivel superior según la lista anterior. Preserva el orden del autor dentro de `settings`, `values`, `events`, `actions`, `keys`, y `roles`. Escribe `rules` en orden de lista. Dos herramientas deben producir bytes idénticos para el mismo manifiesto.
- **Archivos existentes** conservan cada byte inalterado, incluyendo espacios en blanco, formatos numéricos como `0.50`, y secuencias de escape. Escribe únicamente las partes modificadas, ajustando la indentación según el entorno. Abrir y guardar sin cambios deja los bytes intactos.
- **Mantén el orden de las reglas.** Inserta una nueva regla donde el autor la colocó, junto a las reglas correspondientes al mismo evento. Asocia las reglas según `id` independientemente de la posición en la lista.
- **Rechaza claves repetidas en objetos.** Verifica el texto original para duplicados porque `JSON.parse` conserva silenciosamente solo el último valor.

El análisis y la resecualse pueden reescribir cientos de líneas incluso cuando un usuario guarda sin realizar modificaciones. Un guardado que preserve bytes deja cada línea intacta.

## Huella del contrato

La compilación calcula un **huella de interfaz** tomando el hash SHA-256 de la representación canónica de `settings`, `values`, `events` y sus campos de carga, `actions` y sus parámetros, `slots`, `traits`, y `implements`. Los nombres y los tipos influyen en la huella. Los valores por defecto, los strings localizados y los ejemplos no. La compilación escribe la huella junto a `version` en el registro del componente.

- El **archivo de bloqueo de compilación** registra la versión y el huella de cada componente utilizado para construir una composición.
- **Al cargar y al actualizar**, el entorno de ejecución y Studio comparan la huella dactilar del componente instalado con la que se encuentra en el archivo de bloqueo.
  - Si coinciden, no es necesario realizar ninguna acción adicional.
  - Si difieren, compara miembro a miembro las interfaces y registra los cambios, incluyendo miembros agregados o eliminados y cambios en tipos, campos de carga o parámetros.
  - Si un cambio afecta a un miembro que utiliza la composición, rechaza la pieza y reporta ambas versiones y la razón (`missing-setting`, `missing-event`, `carries-mismatch`, o `major-mismatch`). Esto abarca enlaces, desencadenadores de reglas (`on`), campos de carga que lee una regla, y acciones que solicita una regla.
  - Registra cualquier otro cambio como una nota.
- En el momento de la carga, el entorno de ejecución también verifica los campos de desencadenante y carga de cada regla contra los eventos declarados por la pieza instalada, antes de que ocurra el primer evento.

Un rol puede especificar la versión principal de su parte, como en `"part": "sf-view-table@2"`. Si la versión principal difiere, la carga falla con `major-mismatch` y informa ambas versiones. Un rol sin versión utiliza la que está en el archivo de bloqueo. Véase [Roles y conexiones](/es/guide/smart-components/assemblies/#roles-y-conexiones).

## Ejemplos y archivos relacionados

`examples.json` contiene ejemplos nombrados con configuraciones y resultados esperados (`expect`). Studio, la documentación y los tests utilizan este archivo.

Un ejemplo de composición en `examples.json` incluye un script. Cada paso tiene una de estas formas:

| Paso | Operación |
|:---|:---|
| `{"fire": "<role>.<event>", "with": {…}}` | Un componente Smart emite un evento. |
| `{"set": "<setting>", "to": …}` | El padre escribe un ajuste. |
| `{"act": "<action>", "with": {…}}` | El padre solicita una acción. |

El objeto `expect` del ejemplo contiene `values`, los valores de la composición después de que se ejecute el script, y `events`, los verbos que emitió la composición, en orden.

```json
{"name": "open-a-record",
 "settings": {"collection": "orders"},
 "script": [{"fire": "list.open", "with": {"id": "42"}}],
 "expect": {"values": {"selected": "42"}, "events": ["open"]}}
```

El directorio de componentes contiene los siguientes archivos junto con `examples.json`:

| Archivo | Propósito |
|:---|:---|
| `probe.json` | Probe de conformidad del navegador que prueba al componente de la misma manera que lo hacen los entornos de prueba del estándar. La compilación lo genera a partir de `pages` en `examples.json`. |
| Respuestas del anfitrión registradas | Para un componente con un puerto, el test reproduce estas respuestas a través del adaptador generado. |
| `baseline.json` | Fallas conocidas, si las hay. |

Cada entrada en `baseline.json` identifica la verificación, ejemplo o caso de prueba y enlaza a un problema o a la sección del estándar que permite el fallo. Un fallo debe tener una referencia para considerarse conocido.

## Véase también

- [Checks](/es/guide/smart-components/quality/) describe lo que cubren las comprobaciones en este directorio.
- [Marcado y plantillas ](/es/guide/smart-components/markup/) cubren lo que escribir en `template.html`.
- [Composiciones](/es/guide/smart-components/assemblies/) describe las secciones del manifiesto específicas para composiciones.
- [Studio](/es/guide/smart-components/studio/) explica cómo Studio abre y guarda manifiestos.
