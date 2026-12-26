---
title: "Comprobaciones"
description: "Qué comprueba la compilación de SIMAI Framework en cada componente Smart, cómo se verifican las versiones con 27a y cómo interpretar los perfiles de calidad y las pruebas previas a la publicación."
---

# Comprobaciones

La compilación de SIMAI Framework rechaza el componente si incumple cualquier comprobación del estándar, incluida la comprobación de versiones 27a. Las comprobaciones se agrupan aquí por finalidad; los números entre paréntesis corresponden al estándar. El perfil de calidad fija los límites numéricos. La referencia de cada componente indica por separado su grado de preparación y su ciclo de vida.

## Contrato y código

- El manifiesto pasa la validación esquemática. Los nombres utilizan kebab-case y evitan palabras reservadas. Los campos de nivel superior provienen de una lista cerrada. El validador revisa el texto fuente en busca de claves de objeto duplicadas (1).
- La compilación genera a partir del manifiesto el código del elemento, los métodos, la regla de Loader y la entrada del registro (2). En el formato de directorio 1.4, los cinco archivos que mantiene el autor generan siete: `rule.js`, `aliases.json`, `meta.mjs`, `studio.fixture.json`, `studio.scenario.json`, `probe.json` y `smart.manifest.json`. La comprobación falla si alguno difiere del resultado esperado.
- Cada plantilla se analiza y cada nombre que referencia existe (3).
- Cada ícono existe en la fuente de íconos (9).
- Cada puerto del anfitrión enviado lleva su esquema (10).
- Los nombres de eventos y los payloads siguen el vocabulario (11).
- Los nombres de miembros de trait no colisionan con los nombres de miembros de componente (18).
- El componente declara todos los efectos secundarios y especifica su versión (19). Esta comprobación también incluye la accesibilidad en el navegador, como se describe a continuación.

## Composiciones, vínculos y reglas

- Cada enlace y punto de conexión coincide con la interfaz y tipo del componente. Cada clave tiene un dueño. Los enlaces entre niveles no forman ciclos. Las claves derivadas utilizan solo las operaciones permitidas y no forman ciclos. Las configuraciones constantes de un rol son válidas para su componente. `each` nombra una clave de lista, y `if` y `hidden` nombran claves booleanas. Un diseño contiene un `<x-role>` para un rol con `each`. Si el placeholder está dentro de un panel de contenedor, el contenedor utiliza la lista del rol como sus elementos (4).
- Cada regla tiene un `id` único y referencia eventos, acciones, claves y campos de carga existentes. Los pasos, lecturas y condiciones provienen de listas cerradas. Las mutaciones no pueden usar `latest`. Cada disparador aparece solo una vez en la lista de disparadores, y `from` solo lee campos compartidos por todos los disparadores. Una lectura `{"outcome": …}` ocurre únicamente dentro de `otherwise`. El entorno de ejecución revisa los disparadores y los campos de carga nuevamente en el momento de carga (5).
- La interfaz de composición está completa. Cada valor nombrado es una clave, y al menos una regla emite cada evento declarado (6).
- Cada interfaz en una lista slot `accepts` resuelve. Ningún ejemplo tiene un slot rechazado. Cuando un slot repetido recibe una nueva lista, conserva las instancias existentes (31).
- Dos instancias de cada ejemplo de composición se ejecutan en la misma página, mantienen sus claves separadas y generan IDs únicos. Ninguna plantilla genera IDs a partir de un contador (32).
- La compilación registra la huella dactilar del contrato. Quitar o modificar un miembro desde la versión anterior requiere una nueva versión mayor. Añadir un miembro requiere una nueva versión menor. Cada rol fijado a `@<major>` se resuelve en esa versión mayor. Un ejemplo de composición rechaza una pieza que tenga un miembro de interfaz cambiado que utiliza y reporta el motivo (35).
- La pareja candidata de Framework ejecuta la prueba de alcance de instancia y de concurrencia (`tests/browser/instance-scope.browser.mjs`) en un navegador para cada ejemplo. Montar y quitar una instancia 100 veces deja sin manejadores, temporizadores, solicitudes, flujos o observadores. Una regla `drop` rechaza un segundo disparador cancelable con `busy`. Una regla `latest` aborta la solicitud anterior. Un paso que exceda `timeout` devuelve `unavailable` (36).

## Ejemplos y prueba de conformidad

- Cada ejemplo se renderiza y cumple con sus `expect` afirmaciones. Un ejemplo de composición scriptado produce el log esperado (7).
- Al menos un ejercicio de ejemplo para cada tecla declarada en el teclado (16).
- La prueba de conformidad `probe.json` pasa por el elemento construido (20).
- La documentación del componente sigue la versión 2 del estándar de página de componente Smart (13).

## Primer renderizado

- La compilación captura en el navegador la vista inicial de cada ejemplo. Las instantáneas se guardan en el repositorio. La comprobación detecta si falta alguna o si ha quedado desactualizada (8).
- Dos capturas del mismo ejemplo producen archivos idénticos. Cada archivo ocupa como máximo 8 KB, salvo que el ejemplo justifique otro límite con `"first-paint": {"max-bytes", "why"}` (24).
- Cada ejemplo se renderiza de forma estática sin necesidad de un navegador ni nombres no resueltos (21).
- Las dimensiones del marcado estático y del componente activo coinciden dentro de un margen de ±0.5 px. Los colores, las propiedades de accesibilidad (rol, nombre y estado) y los valores de formulario son iguales. Si falta el marcado estático, falla la comprobación 21; esta comparación sigue siendo obligatoria (22).
- Al hidratar el marcado estático se obtiene una única instancia. El desplazamiento es de 0 px y el componente permanece visible en todos los fotogramas (23).
- En cada ejemplo, el esqueleto y el componente cargado ocupan el mismo espacio. A 1280 y 390 px de ancho, cada pieza de la composición conserva sus dimensiones finales con una tolerancia de ±0,5 px. Se mide el contenedor cerrado como si estuviera abierto. Las tres mediciones se realizan cuando llegan las hojas de estilo iniciales, cuando se hidrata el marcado y cuando llegan los datos. Para cada excepción conocida se documentan su causa y el desplazamiento medido (24).
- Antes de activarse, una pieza no carga código ni solicita datos. Al abrirla o desplazarla al área visible, el código y los datos se cargan una sola vez. El esqueleto permanece visible hasta que llegan los datos. Volver a abrir la pieza no provoca otra carga (33).

## Datos

- Un componente con un puerto supera el conjunto de pruebas del puerto y reproduce respuestas grabadas a través del adaptador generado (25).
- Cada respuesta del anfitrión lleva a un componente de datos a un estado en el vocabulario. Acepta `populated` solo como alias (26).
- Mientras `total-exact` sea falso, el contador mostrado indica “~N” (29).

## Campos, capas y registros

- Los controles de campo de formulario abarcan el valor enviado, el comportamiento de reinicio, deshabilitado y de solo lectura, así como la validación que impide el envío. Un componente excluido por `if` no contribuye ni con un valor ni con un error de validación. Los campos dentro de un contenedor oculto no envían valores ni bloquean el envío. Los campos internos de un componente permanecen fuera del formulario de la página. Las propiedades `valid` y `value` de una composición de formulario coinciden con las de un formulario nativo envuelto en él (14).
- Una capa mueve el enfoque hacia adentro, lo atrapa y lo restablece con un destino de respaldo. Solo la capa superior maneja Escape y los clics fuera (15).
- Con grandes conjuntos de registros, la selección y el estado por registro sobreviven a una nueva lista `items`. La representación de un registro conserva el enfoque y la selección dentro de él. El componente cumple con los límites del perfil de calidad bajo la regulación CPU (17). Consulta [Entradas, filas y nodos](/es/guide/smart-components/entries/).

## Accesibilidad e idioma

- Cada ejemplo se ejecuta en un navegador. Las comprobaciones incluyen el rol, el nombre accesible exacto, el comportamiento con teclado, el anillo de enfoque, los cambios de valor y los resultados de axe-core (segunda parte de la comprobación 19). Véase [Accesibilidad](/es/guide/smart-components/accessibility/).
- Cada archivo de idioma incluido en el paquete etiqueta la interfaz completa, las claves de reglas y contiene todas las cadenas `runtime` del idioma original. Los mensajes seleccionados por código hacen referencia a los roles de composición y utilizan códigos en kebab-case. Las formas plurales siguen las reglas del idioma y incluyen `other` y `{n}`. Cada código literal de mensaje en una regla tiene un string correspondiente. Las entradas en lista fija no contienen texto de visualización. Cada una tiene una etiqueta en `roles.<role>.items` o `roles.<role>.columns` (12).

## Exactitud del manifiesto

- Cada variable de CSS visible públicamente leída por el código (`--sf-<tag>-<name>` con un valor por defecto) aparece en `css-variables`. El manifiesto declara los efectos secundarios presentes en el código. Ninguna sección del manifiesto se copia byte a byte de otro componente (28).
- Un manifiesto convertido desde el formato anterior no contiene ningún `unmapped`. El registro de cambios documenta cada `partial` elemento (27).
- Las versiones registran los cambios en los archivos bajo `simai.linkage` 1.0.0. Cada unidad tiene un descriptor con su identificador, versión, hash de todos sus archivos y sus dependencias. Un lanzamiento falla si el hash de una unidad cambia sin una actualización de versión. Un comando reconstruye los hashes y las dependencias. Las actualizaciones de versión son explícitas. Esta verificación se aplica a partir del primer par de marco que incluye el inventario de unidades (27a). Véase [guías de autoría](/es/guide/smart-components/authors/).
- Los nombres de Framework usan `sf-`. Los paquetes de socios usan su propio prefijo y no pueden usar `sf-`. Un nombre contiene como máximo tres palabras después del prefijo y excluye `--`, `__`, `.` y las palabras en `naming-words.json`. Debe ser único y registrarse en el registro o en la lista propia del paquete. El nombre del directorio corresponde a la etiqueta. El manifiesto declara `family`, y un componente del paquete también declara `package` (30).

## Guardar manifiestos y generar el resumen para IA

- Abrir y guardar un manifiesto sin modificaciones lo conserva tal como está en sus bytes. Después de una edición scriptada, al abrirlo y guardarlo nuevamente también conserva sus bytes. El editor conserva los campos `x-`, `$comment`, y el orden de las reglas, y rechaza claves duplicadas (34).
- El resumen de IA de la versión se construye a partir del estándar, el vocabulario, el catálogo de piezas, y los manifiestos de muestra válidos. Cada muestra incluida, junto con su diseño y el archivo de idioma, pasa las verificaciones 1, 4–6 y 12. El catálogo incorporado coincide con `parts-catalogue.json` que utiliza el validador para resolver piezas (37).

## Entorno de pruebas de administración

Antes de la publicación, el par de versiones del Framework pasa por el **entorno de pruebas de administración** (38), una aplicación de administración funcional construida con componentes liberados, datos preparados y un anfitrión simulado que introduce latencia. Los escenarios abarcan abrir una lista y un registro, cambiar de pestañas, buscar, filtrar, cambiar de página y tamaño de página, realizar una acción en masa con un conteo aproximado (“~N”), abrir una ventana y un menú, y cambiar del modo de escritorio al móvil. Las pruebas utilizan redes rápidas, rápidas 4G y lentas 3G, un procesador no restringido y retardos de 4× y 6×, cachés fríos y cálidos, y anchos de vista de 1440, 1024 y 390 px.

| Medición | Límite |
|:---|:---|
| Desplazamiento de diseño de página | Al máximo 0.02 para la página y 0 para las cajas propias de los componentes |
| Marcos iniciales | No hay fotogramas en blanco ni sin estilos, ni aparece el nombre de un icono en lugar del icono. El menú mantiene un estado coherente desde el primer fotograma |
| Solicitud de datos | Dentro de 100 ms después de que el código de lista esté listo. Un puerto declarado solicita datos antes. |
| Cargador después de cargar | Ninguna tarea supera los 50 ms |
| Tiempo hasta que la lista es interactiva | Dentro de 2,5 s con 4G rápido y la CPU ralentizada por un factor de 4 y la caché vacía |

Se considera que la lista es **interactiva** cuando se cumplen las dos condiciones siguientes:

- **Las filas son visibles.** El componente ha renderizado filas a partir de la respuesta del puerto, eliminando `data-sf-awaiting`, y ha mostrado su primera fila de datos en la pantalla. Las filas que se mostraron anteriormente en la página, como filas estáticas o una tabla renderizada por el servidor, son visibles antes de que el componente sea interactivo.
- **La lista responde a la primera interacción.** A partir de este momento, el hilo principal permanece 500 ms sin un fotograma de animación largo (más de 50 ms), permitiendo que la lista maneje el primer clic o tecla dentro de un marco.

En la configuración de prueba, aparecieron filas estáticas después de 0.7 s. Una medición que se basara únicamente en la primera fila visible habría pasado, aunque las filas propias del componente tardaran 5.3 s en aparecer.

## Perfil de calidad

El **perfil de calidad** para una versión estándar se encuentra en `quality.json`. Establece los límites numéricos para la comprobación 17, el umbral de ventanado para listas grandes (300 registros) y los límites de tiempo de CI. Las comprobaciones leen sus límites desde este archivo.

- Los números en esta guía reflejan el perfil actual.
- El perfil registra la versión estándar, implementación de referencia utilizada para las mediciones, y la fecha de las mediciones.
- Las mediciones en componentes de referencia pueden justificar un nuevo límite de perfil sin modificar la versión estándar. El registro de cambios documenta el ajuste.

## Grado de preparación del componente

La página de referencia de un componente muestra dos campos obtenidos del `smart.manifest.json` generado al compilar la versión. Los autores no introducen estos campos en el directorio del componente. El catálogo lee el ciclo de vida desde `catalogue.json`. Las verificaciones en esta página determinan la preparación.

**Preparación** indica cómo ha sido probado el componente.

| Etiqueta de visualización | Nivel | Significado |
|:---|:---|:---|
| Descrito | `described` | El componente puede cargarse, funciona según su manifiesto y tiene un escenario de prueba. La aceptación del producto está pendiente. Un proyecto puede utilizarlo, incluso en producción, tras probar su propio escenario en un navegador. |
| Ejecuta en un escenario de Studio | `runnable` | Cumple con el nivel descrito y ha superado un escenario de Studio. La aceptación del producto está pendiente. |
| Verificado mediante pruebas de aceptación | `verified` | La escena principal ha pasado las pruebas de aceptación. |
| Aceptado en un producto | `accepted` | El producto ha aceptado el componente y lo utiliza de forma exitosa. |
| `host-required` | `host-required` | Requiere una aplicación conectada a través de un puerto. Véase [Datos del servidor](/es/guide/smart-components/data/#puerto). |

**Vida útil** indica si la interfaz puede cambiar. Una interfaz *experimental* puede cambiar entre versiones, por lo que debes fijar la versión del framework en tu proyecto. Reemplaza un *componente desactualizado* antes de que sea eliminado. Un *componente interno* está destinado únicamente para uso del framework. Consulta [Actualiza un proyecto](/es/guide/connection/updating/#actualizar-un-proyecto).

## Comprobaciones de CI

| Tema | Comportamiento |
|:---|:---|
| Entorno | Las comprobaciones 7, 20–25, 33 y 36 se ejecutan sobre la **versión candidata** en un navegador sin interfaz gráfica, tanto en SIMAI Framework como en la integración continua de ui-pro. La aplicación de pruebas (38) se ejecuta antes de cerrar la pareja de versiones. |
| Solicitud de cambios | Se prueban los componentes modificados. Si cambia Core, una función auxiliar o un rasgo compartido, se prueban todos los componentes. |
| Publicación | Todos los componentes deben superar las pruebas para publicar la pareja de versiones. |
| Fallo conocido | Cada caso recogido en `baseline.json` figura como omitido, con una referencia. Si pasa de forma inesperada, la ejecución falla para que se retire la excepción. |
| Esperando | Los controles de espera esperan a que una condición se vuelva verdadera. |
| Tiempos máximos | La comprobación 20 admite 15 s por componente; la 22, 10 s por ejemplo; y la 23, 20 s por componente. Si se supera el límite, la prueba falla. |
| Informe | Archivo XML de JUnit con un caso de prueba por comprobación |
| Tiempo estimado | Aproximadamente 15 minutos para todos los componentes y hasta 3 minutos por solicitud de cambios |

En la configuración de prueba, dos ejecuciones consecutivas finalizaron dentro del presupuesto sin resultados intermitentes.

## Gestión de errores

Un error de componente deja la página usable. El componente informa con precisión sobre operaciones incompletas.

| Situación | Comportamiento del componente |
|:---|:---|
| Valor no válido del ajuste | Utiliza el valor predeterminado. |
| No se cargan los estilos | Continúa renderizando sin bloquear la página. |
| Falta el puerto | Informa sobre la capacidad que falta a través del estado de datos `unavailable`. Véase [Siete estados de los datos](/es/guide/smart-components/data/#siete-estados-de-los-datos). |
| Error de renderizado | Registra el error en la consola, establece `data-sf-error` en la fase (`render`) y emite el evento base, que se propaga por el DOM, `sf-component-error` con `detail: {phase, message, element}`. El [límite de fragmento](/es/guide/layouts/building/interface-fragments/#límite-del-fragmento) muestra un estado de error en el lugar del componente. |

El componente registra el uso de nombres anteriores que aún admite en `SF.deprecations`. Llama a `SF.deprecations.list()` para ver qué elementos de la página los siguen utilizando y a `SF.deprecations.clear()` para vaciar la lista. Consulta [Alias de nombres anteriores](/es/guide/smart-components/names/#alias-de-nombres-anteriores) y [Ciclo de vida de los cambios](/es/guide/connection/change-lifecycle/).

## Registro de depuración

En modo de desarrollo (habilitado por `?sf-debug` en la URL o `SF_BOOT_CONFIG.debug.scope`), cada bus mantiene un registro de:

- Cada cadena de causas del turno, las reglas que se saltaron o se interrumpieron, cada paso y sus lecturas, cada respuesta del anfitrión, y las escrituras aplicadas.
- Los ciclos iniciados mientras otro esperaba, cómo los gestionó `concurrency`, las respuestas `cancelled` a acciones del usuario, datos de puerto no solicitados y la intención correspondiente del puerto, así como diferencias de huellas detectadas en el momento de la carga.
- Todo lo que cruzó la frontera de la composición en cualquier dirección.
- Un mapa de claves con sus dueños y lectores, y su historia del viaje en el tiempo.

El registro muestra frases extraídas de los archivos de idioma y se puede exportar a JSON. En modo de producción no se registra nada. Este es el registro de un ciclo:

```text
Turno 14 · causa: list.open {id: "42"}
  regla r-open ejecutada
    set chosen ← id = "42"
    emit open {id: "42"}
  aplicado: chosen = "42"; salida: selected = "42"
```

## Véase también

- [Directorio de componente y manifiesto](/es/guide/smart-components/folder/) describe `examples.json`, `probe.json`, y `baseline.json`.
- [Reglas](/es/guide/smart-components/rules/) explican los giros registrados en el log.
- [Resumen de IA ](/es/guide/smart-components/ai/) describe las restricciones proporcionadas a las herramientas de IA.
