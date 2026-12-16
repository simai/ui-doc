---
title: "Comparación con el modelo anterior"
description: "Correspondencia entre el modelo anterior de SIMAI Framework, basado en SfBaseElement y smart.manifiesto.json, y el estándar actual de componentes Smart."
---

# Comparación con el modelo anterior

Antes de este estándar, los componentes Smart de SIMAI Framework heredaban de `SfBaseElement` y sus autores escribían `smart.manifest.json` a mano. Las tablas relacionan esos conceptos con sus equivalentes actuales. Entre `ui-8e0b5505db8f` y `ui-363de49bdfa8` se migró una familia de componentes en cada publicación de la pareja del Framework. Desde `ui-e84590925e63`, todos los componentes Smart utilizan el formato de directorio 1.4. Los nombres anteriores de eventos y métodos siguen funcionando como alias. Consulta sus fechas de retirada en [Nombres y vocabulario común](/es/guide/smart-components/names/#alias-de-nombres-anteriores).

Nuevos componentes siguen el estándar desde su primera versión. Un adaptador proporciona la interfaz durante la migración para un componente que aún carece de un manifiesto. Este es el único propósito del adaptador.

## Estructura e interfaz

| Concepto anterior | Equivalente actual | Referencia |
|:---|:---|:---|
| Atributos y propiedades (`static props`, `inputs`) | **Configuraciones** (`settings`) y **valores** (`values`). Declarar un valor editable por el usuario una sola vez en `values`. | [Modelo de componente](/es/guide/smart-components/model/) |
| Estado del componente | Exponer valores a través de la interfaz y los estados visibles a través de atributos del anfitrión en `host-states`. | [Estado en marcado](/es/guide/smart-components/markup/#el-estado-se-refleja-en-el-marcado) |
| Métodos públicos (`methods`) | **Acciones** (`actions`) devuelven `applied` o `refused`. Los métodos se generan. Los valores se pueden leer directamente. | [Acciones y resultados ](/es/guide/smart-components/model/#acciones-y-resultados) |
| `SfBaseElement` clase, `index.js`, `rule.js`, `meta.mjs` | Un directorio tiene cinco entradas mantenidas por el autor: `component.json`, `examples.json`, `index.js` con `js/`, `lang/<language>.json`, y `docs.md`. La compilación genera la regla Loader, el registro y otros archivos. | [Directorio de componente y manifiesto](/es/guide/smart-components/folder/) |
| Métodos sobrescribibles (`onConnected`, `beforeRender`, etc.) | `behaviour.js` contiene valores calculados y implementaciones de acciones. Utiliza los eventos de renderizado base. | [Interfaz base](/es/guide/smart-components/model/#interfaz-base) |
| Plantilla Lit y `templateContext()` | Los estándares buscan **plantillas HTML** con `{{…}}`, `:attr`, `@event`, `if`, y `each … key`, compiladas a Lit en tiempo de compilación. La mayoría de los componentes actualmente renderizan marcado en JavaScript (`js/templates/`). | [Marcado y plantillas ](/es/guide/smart-components/markup/) |
| Plantilla externa (`template="compact"`) | Almacena `template.<name>.html` en el directorio del componente. Nombra las plantillas según el diseño. | [Apariencia](/es/guide/smart-components/look/) |
| Miembros de elementos base públicos `refresh(reason)`, `set()`, y `state` | Ahora `rerender`, `assign`, y privados `#state`, con alias para los nombres antiguos. Esto libera `refresh` para la acción de vocabulario. | [Interfaz base ](/es/guide/smart-components/model/#interfaz-base) |
| Slots populados a partir de los hijos del etiquete | Inserta el contenido original sin copiarlo. Los slots admiten `accepts` y `each`. | [Slots](/es/guide/smart-components/slots/) |
| Placeholders y esqueletos antes de que cargue el código | Cada ejemplo proporciona marcado estático que el componente asume en un marco. | [Marcado estático](/es/guide/smart-components/markup/#marcado-estático) |
| Versión del componente y compatibilidad con la pantalla | El registro y el archivo de lock almacenan un **printeo de contrato**. Un rol puede fijar `part@<major>`. Si cambia un componente de la composición, la carga rechaza la parte. | [Printeo de contrato](/es/guide/smart-components/folder/#huella-del-contrato) |
| Handlers y temporizadores eliminados por el componente | **Alcance de instancia** asocia el trabajo con un señal de aborto para que termine con la instancia. | [Alcance de instancia](/es/guide/smart-components/assemblies/#ámbito-de-la-instancia) |
| Guardar un manifiesto en una herramienta | Escribe nuevos archivos en forma canónica y conserve bytes sin cambios en archivos existentes. AI herramientas editar con JSON Parche. | [Formato del archivo de manifiesto](/es/guide/smart-components/folder/#formato-del-archivo-de-manifiesto), [Aplicar un parche al manifiesto](/es/guide/smart-components/ai/#aplicar-un-parche-al-manifiesto) |

## Eventos

| Concepto anterior | Equivalente actual | Referencia |
|:---|:---|:---|
| Eventos separados por comas (`sf-menu:navigate`, `modal:after-close`) | `<tag>-<verb>` y `<tag>-<verb>ed`. Los nombres antiguos tienen alias obsoletos. | [Nombres de eventos](/es/guide/smart-components/names/#nombres-de-eventos) |
| Nombre del evento DOM en el manifiesto (`events.sf-modal-closed`) | Declarar el verbo (`closed`). La compilación deriva el nombre DOM. | [Eventos en la página](/es/guide/smart-components/page/#nombres-de-eventos) |
| `-intent` sufijo (`sf-table-query-intent`) | Utiliza verbos de vocabulario, como en `sf-view-table-query` y `sf-view-table-apply`. | [Verbos específicos del componente ](/es/guide/smart-components/names/#verbos-específicos-de-un-componente) |
| `change` convención | `change` informa solo sobre ediciones del usuario. Observa actualizaciones externas a través de `data.<key>`. | [El evento de cambio](/es/guide/smart-components/page/#evento-change) |
| `modal:before-close` y eventos similares "antes" | Una solicitud cancelable, `<tag>-close {reason, unsaved}`. | [Causas de cierre](/es/guide/smart-components/layers/#motivos-de-cierre) |
| Fases del ciclo de vida `sf-connected`, `sf-before-render`, `sf-disconnected` | Utiliza los eventos básicos `sf-props-change`, `sf-updated`, `sf-after-render`, y `sf-component-error`. Los componentes no duplican los eventos de ciclo de vida. | [Interfaz básica ](/es/guide/smart-components/model/#interfaz-base) |
| `data-sf-modal-*`, `data-sf-drawer-*` | Un atributo de botón, `data-sf-action="<id>.<action>"`. | [Botones de acción](/es/guide/smart-components/page/#botones-con-data-sf-action) |

## Componentes compuestos y datos

| Concepto anterior | Equivalente actual | Referencia |
|:---|:---|:---|
| Componente compuesto (`kind: "composite"`) | Un **composición** (`kind: "assembly"`) tiene partes asignadas a roles, un propietario único para cada fragmento de datos y reglas. | [Ensamblajes ](/es/guide/smart-components/assemblies/) |
| Conectar componentes sin código de proyecto, `composition` | Utiliza `roles` y `bind` para las conexiones. Describa las reacciones con las reglas "Cuando → Solo si → Hacer" en `rules`. | [Reglas](/es/guide/smart-components/rules/) |
| Eventos que surgen de elementos anidados | Los eventos de parte se detienen en la frontera de la composición. Solo `emit` envía eventos al exterior. | [Frontera de la composición](/es/guide/smart-components/assemblies/#límites-de-la-composición) |
| Paquetes de componentes de producto con prefijos de propietario | SIMAI crea componentes en el marco y en sus conjuntos (vista, chat, correo, editor, efectos, gráfico, pro), todos bajo `sf-`. Las pantallas de producto son composiciones. Los socios y los proyectos publican bajo sus propios prefijos y se integran a través de una interfaz. | [Dónde desarrollar componentes](/es/guide/smart-components/folder/#dónde-se-crean-los-componentes), [Paquetes de socios y proyectos](/es/guide/smart-components/packages/) |
| Cálculos y banderas en el código del proyecto | **Claves derivadas** utiliza un conjunto cerrado de lecturas y condiciones. Las reglas tienen `append` y `remove` pasos. Otra lógica pertenece a la parte. | [Claves derivadas](/es/guide/smart-components/assemblies/#claves-derivadas), [Normas](/es/guide/smart-components/rules/) |
| Ocultar campos con estilos | `if` elimina el componente del DOM, del formulario y de la validación. `hidden` lo mantiene en el lugar y deshabilita los campos internos. | [Mostrar y ocultar piezas](/es/guide/smart-components/assemblies/#mostrar-y-ocultar-piezas) |
| Manejo de una denegación del anfitrión tras un cambio fallido | El ramal `otherwise` lee el resultado usando `{"outcome": "answer"}`, `"reason"` o `"message"`. Utiliza `from` para leer el evento. | [Lectura del resultado](/es/guide/smart-components/rules/#qué-lee-la-rama-otherwise) |
| Un manejador para varios eventos | Asigna `on` una lista de desencadenantes. `from` puede leer solo sus campos compartidos. | [Desencadenantes](/es/guide/smart-components/rules/#desencadenantes) |
| Crear notificación o mensaje de prompt en código | La regla pasa un código y un contador. El archivo de idiomas almacena cadenas y formas plurales en `roles.<role>.words`. | [Mensajes seleccionados por códigos de regla](/es/guide/smart-components/language/#mensajes-seleccionados-por-el-código-de-una-regla) |
| Opciones, pestañas y etiquetas de columna en ajustes | El manifiesto contiene solo `value` y `key`. Almacena las etiquetas en `roles.<role>.items` y `roles.<role>.columns` en el archivo de idioma. | [Etiquetas para listas fijas ](/es/guide/smart-components/language/#etiquetas-de-las-listas-fijas) |
| Configurar pestañas basadas en registros con un método | Un rol por registro dentro de un panel anfitrión repite el panel. El contenedor utiliza la misma lista. | [Dentro de un panel anfitrión](/es/guide/smart-components/assemblies/#dentro-de-un-panel-contenedor) |
| Reenviar mientras se espera una respuesta | Un ajuste `concurrency` (`parallel`, `queue`, `drop` o `latest`), con `timeout`, `retry`, y el resultado `cancelled`. | [Ejecuciones simultáneas](/es/guide/smart-components/rules/#ejecuciones-simultáneas) |
| Streaming respuestas de chat y subidas de archivos (`upsert`, `file-complete`) | Ambos utilizan el mismo ciclo de vida del flujo: `begun`, `chunk`, `completed`, `failed`, `cancelled`. La clave de entrada es `growing`. | [Flujos](/es/guide/smart-components/data/#flujos-de-datos) |
| Validar un formulario completo únicamente a través de un `<form>` nativo | Un componente puede actuar como un formulario. `form.aggregates` proporciona `valid`, `value`, `check-validity`, y `reset`. | [Un componente como formulario ](/es/guide/smart-components/forms/#una-composición-como-formulario) |
| Receta y documento como modelo de composición secundario | La composición es el único modelo de composición. Receta y documento se compilan a composiciones o permanecen en formato de almacenamiento. | [Un modelo de composición](/es/guide/smart-components/assemblies/#un-único-modelo-de-composición) |
| Puerto del anfitrión y intenciones | Declarar `port` en el manifiesto y utilizar el adaptador generado. El **origen**, `sf-source`, proporciona datos. El anfitrión tiene **cuatro tipos de respuesta**. | [Datos del servidor](/es/guide/smart-components/data/) |
| Pasar un puerto a cada componente manualmente | Llamar a `connect-port` una vez en la composición de nivel superior. El entorno de ejecución entrega el puerto a las piezas en cualquier profundidad. | [Puertos dentro de composiciones](/es/guide/smart-components/data/#puertos-dentro-de-una-composición) |
| Consulta de lista con vista, orden y página | Usa `saved-view`, `sort` como una lista de `[{key, direction}]`, y numéricos `page` y `page-size`. Las formas anteriores permanecen como alias hasta 2026-12-01. | [Claves de datos de pantalla](/es/guide/smart-components/names/#claves-de-datos-de-la-pantalla) |
| Lectura de datos detrás de una pestaña cerrada | Un componente en ejecución dentro de un contenedor cerrado retrasa las lecturas y realiza una lectura cuando el contenedor se abra. | [Primer renderizado y carga diferida](/es/guide/smart-components/first-paint/) |
| Estados de datos (`populated` y otros) | El vocabulario define siete estados. Usa `ready` para `populated`. | [Siete estados de datos ](/es/guide/smart-components/data/#siete-estados-de-los-datos) |
| Vista personal (`persistence.view_preference`) | El componente mantiene `persistence.view_preference` en su manifiesto. Una clave de composición utiliza `"persist": "local"` o `"host"`. | [Historia y persistencia ](/es/guide/smart-components/assemblies/#historial-y-persistencia) |
| Campos por tipo de propiedad y celdas de tabla | Muestra un valor de celda con marcado basado en clases. Utiliza un componente Smart únicamente para edición. Un escritor de celda espera a `settle`. | [Entradas, filas y nodos](/es/guide/smart-components/entries/) |

## Migración del manifiesto de `smart.manifest.json` a `component.json`

| Campo anterior | Equivalente actual |
|:---|:---|
| `inputs` (esquema JSON) | `settings` y `values` |
| `events` | `events` con nombres del vocabulario |
| `methods` | `actions`. Los métodos del lector se eliminan. |
| `state.machines` | Los componentes de datos utilizan el estado de datos `state`. Los campos exponen estados visibles como `at-min` y `inherited` como atributos del anfitrión. |
| `persistence` | `persist` en la clave |
| `composition` | `roles` y `bind`. La compilación deriva `uses`. Mover `declarative.slots` a `slots` y `declarative.host_port` a `port`. |
| `capabilities`, `tags`, `reuse_mode`, `lifecycle` | `catalogue.json` |
| `provenance`, `runtime_pair` | Bloqueo del archivo de construcción |
| Datos del Studio | `examples.json` |
| `readiness` | Cheques estándar |
| `contracts.*` (texto libre) | `docs.md` o un ejemplo |
| `accessibility.keyboard`, `accessible_name` | `accessibility.keys` con acciones y `accessibility.name.from` |
| `aria-label`, `role` como configuraciones de entrada | Atributos del anfitrión |
| Cadenas de configuración que contienen números (`min`, `max`, `step`, `heading-level`) | `number` con `integer`, `min`, `max` y `step` |
| `keys` para el comportamiento teclado de una pieza | `keyboard`. Las composiciones reservan `keys` para datos. |
| Efectos secundarios en forma libre | `side-effects` |
| Nivel superior `announces` | `accessibility.announces` |
| `security`, `ownership`, `presentation`, `ai_guidance` | Mantiene los campos existentes. |

Con el formato de directorio 1.4, la compilación genera `smart.manifest.json`, `rule.js`, `aliases.json`, `meta.mjs`, archivos Studio, y `probe.json` a partir de `component.json`, `examples.json`, y `lang/`.

Un script migra manifiestos antiguos. Lista elementos no mapeados por componente para revisión durante la validación del manifiesto migrado. Véase [Directorio de componentes y manifiesto](/es/guide/smart-components/folder/).

## Diferencias conocidas en la distribución actual

Las rutas estándar detectan desviaciones en los componentes enviados. Cada una se soluciona cuando su familia se migra.

Los siguientes ítems han sido resueltos y eliminados de la tabla:

- Core ya no oculta toda la página. La hidratación compartida de base evita que el elemento se renderice junto con sus hijos estáticos (simai/ui-source#39, #40, release `ui-133dc02b833d`).
- `sf-tree` renderiza una lista plana de filas basadas en claves y en clases. Al superar las 300 entradas visibles, solo renderiza las filas dentro del visor (simai/ui-source#43, `sf-tree` 2.0, versión `ui-363de49bdfa8`).
- `sf-view-properties` mantiene una versión por registro y lee secciones a través de `group.load` (artículos de migración 25 y 35, puerto 1.15.0 en la versión `ui-dde3ef154c34`, ui-pro `c6f3cfc`).
- Partes bajo un falso `if`, dentro de un contenedor cerrado, o con `start` establecido en `opened` o `visible`, retrasan la carga de su código. Los editores de campos en `sf-view-properties` también cargan de forma lenta (simai/ui-source#47, versión `ui-6d7ee4232223`, ui-pro `41956dc`).
- Cada componente Smart tiene la acción básica `connect-port`, y `SF.Assembly` entrega el puerto a las piezas (versión `ui-8ae9162049f4`).
- La comprobación 36 se ejecuta en el navegador sobre la versión candidata. Al eliminar un componente no quedan handlers, temporizadores ni solicitudes (elemento de migración 36, liberación `ui-5b5b8543358e`).
- Antes de que cargue su código, un elemento ocupa solo el espacio que la página le asigna. Se renderiza después de que carguen sus estilos. Loader mantiene el hilo principal durante máximo 50 ms (entorno de prueba 25, versión de lanzamiento `ui-f528fb4a3c0a`).
- Todos los elementos inteligentes en una página comparten un entorno de ejecución, eliminando la copia de la capa de elemento en cada compilación (versión `ui-1fe369009512`).
- Cuando un elemento declara un puerto, Core solicita las filas iniciales antes de que cargue el código del componente (`SF.EarlyPort`, versión `ui-9d72994c3163`).
- La compilación genera la entrada del registro `smart.manifest.json` a partir de `component.json`, manteniéndolos sincronizados (estándar 1.4, todos los componentes Smart del marco desde `ui-e84590925e63`).

Artículos destacados:

| Problema | Elemento de seguimiento |
|:---|:---|
| `sf-modal` copia el contenido del slot con `outerHTML`, perdiendo los manejadores de eventos de página. | simai/ui-source#42 |
| Los IDs generados por contadores colisionan entre campos basados en clases y campos inteligentes. | simai/ui-source#41 |
| Hay tres listas de capas y dos bases de índice z. | simai/ui-source#36, #37 |
| `sf-view-table` renderiza más de cien nodos por fila y carece de ventanado. | simai/ui-pro#2 |
| La descripción de `sf-switch` se convierte en parte del nombre accesible. `sf-menu` declara `Escape` para todos los diseños. | simai/ui-source#44 |
| `SF.language.use` tiene preferencia sobre `[lang]`. Faltan formas plurales y el framework pair no incluye archivos de idioma. | simai/ui-source#45 |
| Mover `sf-modal` a `body` pierde el lenguaje del anfitrión, el tema y las variables. El estado activado de `sf-switch` utiliza solo un token de rol para su color. | simai/ui-source#46 |
| Una marca de verificación `sf-switch` sin `value` envía una cadena vacía en lugar de `on`. | simai/ui-source#38 |
| Establecer un error en un campo a través de una acción cambia solo su color. El formulario sigue enviándose. | Escenario estándar A2 |
| Los ajustes utilizan nombres de prototipo: `aria-label`, `title`, `role`, `blur`, `prefix` y `spellcheck`. Elimina `aria-label` y `role` de los ajustes y renombra los demás con alias. | Elemento de migración 26 |
| El convertidor de manifiestos escribe los nombres DOM como claves de evento. Está pasando a verbos. | Elemento de migración 27 |
| Teclado `keys`, efectos secundarios y `announces` aún ocupan sus ubicaciones anteriores. Las formas antiguas se leen con advertencia hasta 1.4.0. | Elemento de migración 28 |
| Algunas configuraciones almacenan números como cadenas. Migrarlas a `number`. | Elemento de migración 29 |
| Algunos componentes tienen un texto de documentación adicional junto a `docs.md`, y la referencia se construye a partir de la versión liberada en lugar de la candidata. | Elemento de migración 30 |
| `sf-message-log` reemplaza al nodo de mensaje en cada chunk de respuesta, desplazando el enfoque a `body`. El feed solo puede establecerse a través de métodos. | Elemento de migración 31 |
| `sf-chat-composer` fue construido en el producto. Sus eventos `sf-chat-send` y `sf-chat-stop` se convierten en `sf-chat-composer-submit` y `sf-chat-composer-stop`. | Elemento de migración 32 |
| Studio no puede abrir un manifiesto. Al guardar una sola vez se pierden `id`, `version`, `family`, los nombres de rol, la bandera automática y el archivo de idioma. | Elemento de migración 33 |
| Todos los tags utilizan un registro compartido de elementos, por lo que no pueden coexistir dos versiones principales de un tag en la misma página. | Elemento de migración 34 |
| ui-admin pasa el puerto manualmente a cada componente (`setHostPort`) y responde `sf-host-port-request` por sí mismo. El tiempo de ejecución de la composición entrega el puerto, repite paneles, retrasa lecturas y resuelve cadenas por código. | Elemento de migración 37 |
| El puerto 1.12 rechaza `confirm` en la operación en masa `bulk.apply_selected`, aunque los anfitriones soliciten confirmación. En la versión 1.13.0 se agrega el campo. | simai/ui-source#48, elemento de migración 38 |
| `sf-view-properties` no emite `saved` y no tiene estado cerrado, por lo que la página crea y elimina el panel por sí misma. | simai/ui-pro#4, elemento de migración 39 |
| El playground de ui-admin actualiza la lista dos veces al iniciar. El anfitrión de referencia utiliza guiones en los códigos de razón, mientras que Larena utiliza guiones bajos. El anfitrión de referencia no responde `record.delete`. | simai/ui-admin#1, elemento de migración 40 |
| La clave `view` utiliza un nombre reservado, y el orden de clasificación se escribe como `{field, dir}`. | Elemento de migración 41 |
| `sf-tabs` recibe elementos a través de `setItems` y declara `items` como una cadena. `sf-modal` y `sf-toast` no aceptan `code` y `count`. | Elemento de migración 42 |
| En el catálogo de piezas, algunos eventos utilizan nombres de DOM, otros campos de evento contienen el elemento en sí, algunos ajustes son atributos del anfitrión, algunos miembros utilizan nombres de prototipo, y varios ajustes de cadena contienen listas. El evento de flujo `started` se renombra `begun`. | Elemento de migración 43 |
| Algunas configuraciones de cadena contienen texto visible para el usuario. Mueve sus valores predeterminados a `runtime` en el archivo de idiomas. El sustituto `sf-source` tomó a `page` como objeto. | Elemento de migración 44 |

## Cuestiones pendientes en el estándar

El estándar 1.3.12 deja las siguientes preguntas abiertas:

- La versión mayor de ui-pro debe relacionarse con SIMAI Framework pares de manera que cada aumento en la versión mayor indique una evolución significativa en el comportamiento o en la arquitectura del componente, posiblemente
- ¿Cómo se mapean los tipos de valor de composición a tipos de clave? La aproximación general es fija. La tabla de mapeo acompañará el primer documento Docara o Larena que se compile.
- ¿Qué componentes de comportamiento siguen `sf-source`? Candidatos incluyen `sf-form-state` (una lectura de una "clave cambiada" detectada por una capa de `unsaved`) y atajos de teclado.
- El panel de validación de Studio debe manejar los cambios optimistas en las claves de fila individuales y su deshacer mediante una lógica que permita detectar automáticamente las modificaciones en tiempo real, mostrando un indicador visual (por ejemplo
- ¿Cómo debe manejar una página el marcado estático para dos versiones principales del mismo elemento?
- ¿Qué operadores de enlace además de `debounce`, o lecturas fuera de la lista cerrada, son necesarios? Cada uno requiere un entorno de prueba que demuestre la necesidad.
- ¿Debería `do` tener un opcional `answer` como `ask`? Actualmente `do` no devuelve nada al regla. El resumen de confirmación del anfitrión y la huella digital llegan al regla a través de valores de origen. Un `answer` los eliminaría de la interfaz de origen.
- El anfitrión debe proporcionar un componente Smart para que `persist: "host"` almacene una configuración en el anfitrión en lugar en el navegador.
- Si una composición es a su vez una capa, debe declarar `layer` y unirse a la pila compartida de capas.
- ¿Cómo debe verificar la validación que los archivos nombrados por el manifiesto, como `docs.md`, arreglos y archivos de idioma, existan?
- ¿Debería una interfaz de trait listar sus propios strings? El trait `field-inherit@1` proporciona los ajustes de texto `inherited-text` y `reset-label` para seis campos.

## Véase también

- [Componentes Smart](/es/guide/smart-components/) introduce este capítulo.
- [Aliases para los nombres anteriores ](/es/guide/smart-components/names/#alias-de-nombres-anteriores) lista los nombres antiguos y sus fechas de expiración.
