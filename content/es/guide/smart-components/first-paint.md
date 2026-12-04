---
title: "Primer renderizado y carga diferida"
description: "Cómo se captura en la compilación la vista inicial de un componente Smart, se genera su esqueleto y se hidrata el marcado sin desplazar el contenido."
---

# Primer renderizado y carga diferida

En el primer fotograma ya debe distinguirse la estructura de la pantalla, aunque la página solo cargue lo que el usuario necesita en ese momento. Cada componente aporta su vista inicial. La composición combina esas vistas en el primer renderizado y determina cuándo se inicia cada pieza. Tanto el código como los datos siguen la misma política de inicio.

## Todos los componentes tienen una vista inicial

La vista inicial es lo que el usuario ve antes de que llegue el código. **Cada componente Smart** necesita una vista inicial, desde un botón hasta una tabla. De lo contrario, quedaría un hueco en el primer fotograma de la composición. Los datos disponibles determinan lo que se muestra.

| Componente | Vista inicial |
|:---|:---|
| Apariencia conocida a partir de las configuraciones, como un botón, un campo, un conjunto de pestañas o un interruptor | Marcado estático que muestra la apariencia final antes de que esté disponible la interacción. |
| Los datos llegan más tarde, como en un árbol, un menú o un selector de perfil | Un esqueleto con barras en lugar de texto, ocupando el mismo espacio que la vista cargada. |
| Capa cerrada, como un diálogo, panel, popover o menú | La capa comienza cerrada. Solo aparece su desencadenante, si este existe. |

Todos los componentes Smart de SIMAI Framework, incluidos los recién incorporados, ofrecen una vista inicial.

## Instantáneas durante la compilación

La compilación captura la vista inicial. Abre cada ejemplo de componente en un navegador utilizando la versión de distribución y el Loader real, y guarda el marcado que produce el componente.

| Archivo | Contenido |
|:---|:---|
| `static/<template>/<example>.html` | El anfitrión con sus atributos, una isla JSON para listas y objetos, y el marcado renderizado, identificado con `data-sf-static`. |
| `static/<template>/<example>.skeleton.html` | El esqueleto para el mismo ejemplo, para componentes cuyos datos llegan más tarde. |
| `static/sheets.json` | Los archivos de estilo que necesita el marcado: Core, estilos del componente, íconos, familias de utilidades y el archivo de utilidades Loader que se carga durante el tiempo de inactividad. También registra si `<html>` necesita una clase de tema. |

- La compilación lee ejemplos desde `examples.json`. Para un componente sin ejemplos, captura la vista predeterminada.
- Una instantánea es estable cuando tres lecturas consecutivas coinciden.
- **Las capas cerradas permanecen cerradas.** Las instantáneas de diálogos, paneles, ventanas emergentes, menús y desplegables incluyen únicamente el control que los abre, si lo hay. Se omite el contenido de la capa cerrada.
- **El límite es de 8 KB por instantánea.** Si una instantánea ocupa más, el ejemplo debe declarar `"first-paint": {"max-bytes": N, "why": "…"}`. De lo contrario, la comprobación falla. Aplicar este límite redujo la instantánea de `sf-input-country` de 107 KB a 1,7 KB.
- **Dos ejecuciones de captura deben producir bytes idénticos.** Para ello, la compilación toma estas medidas:
  - Captura la página usando la fuente del cuerpo, Inter, y espera a que la fuente cargue. Las páginas del sitio conservan `font-display: optional`.
  - Fija la hora en `2026-10-27T12:00:00+03:00` a menos que el ejemplo especifique `"first-paint": {"now": "…"}`.
  - Excluye las medidas calculadas por el código: dimensiones y desplazamientos en píxeles, recortes, traslaciones y variables CSS que el componente fija en píxeles.
  - Omite los indicadores de carga como `loaded` y `sf-icon-loaded` en `sf-icon`.
  - Serializa cada ajuste de tipo lista u objeto una sola vez, en una isla JSON.
- Las instantáneas se guardan en el repositorio junto con las fuentes para que las compilaciones de paquetes y la documentación en entornos de CI puedan utilizarlas sin un navegador.
- En modo de verificación, la herramienta detecta si falta una instantánea o si ya no coincide con el renderizado actual. La pareja candidata de Framework ejecuta esta prueba: **una instantánea desactualizada impide publicar la versión**.

```sh
# Volver a capturar las instantáneas a partir de los archivos compilados
node scripts/snapshot-first-paint.mjs <directorio-de-compilación>
# Comprobar, sin escribir archivos
node scripts/snapshot-first-paint.mjs <directorio-de-compilación> --check
```

Un conmutador, por ejemplo, necesita diez hojas de estilo adicionales junto con `core.css` y la clase `theme-light` o `theme-dark` en `<html>`. Una página que incluya una instantánea debe cargar las hojas de estilo enumeradas en `sheets.json`.

## Esqueleto

Un componente declara datos que llegan tarde en su manifiesto y mantiene su esqueleto visible hasta que lleguen esos datos:

```json
"presentation": {"skeleton": {"late": ["items"]}}
```

- **La compilación deriva el esqueleto de la instantánea.** Reemplaza cada bloque de texto con una barra de tamaño de fuente igual, respetando los puntos suspensivos en una línea o el recorte en varias. Elimina los valores y reemplaza las imágenes por rellenos sólidos. El anfitrión del esqueleto lleva `data-sf-first-paint="skeleton"` y `aria-busy="true"`.
- **Escribe `skeleton.html` solo cuando el esqueleto generado sea incorrecto.** Esto sucede normalmente cuando una configuración determina la cantidad de filas repetidas. Una plantilla personalizada reemplaza al generado y lee su cantidad de filas desde la configuración:

  ```json
  "presentation": {"skeleton": {"file": "skeleton.html", "repeat": {"rows": "page-size"}}}
  ```

- Un esqueleto solo lee configuraciones. No requiere datos.
- El esqueleto y la vista final deben tener los mismos límites independientemente de los datos. Reserva un número fijo de líneas para texto de longitud variable: una con puntos de suspensión, o varias con recorte y una altura mínima correspondiente.
- Los esqueletos funcionan antes de que se ejecute cualquier script.
- Para un componente sin puerto ni datos que lleguen tarde, el marcado estático proporciona la vista inicial.
- **Usa un pulso por grupo.** Aplica `.sf-skeleton--animation-pulse` al contenedor para que todo el esqueleto pulse a la vez. Permanece inmóvil con `prefers-reduced-motion`. Agrupar la animación acelera notablemente el renderizado de filas en un procesador lento.

**Un componente con un puerto** utiliza su marcado real de fila o tarjeta como esqueleto, con barras dentro. La cantidad de repeticiones proviene de una configuración que limita los datos, como el tamaño de página, un límite de filas o un número esperado. Por ejemplo, `sf-view` y `sf-admin-menu` usan `expected-columns`. El esqueleto y los datos cargados comparten los mismos estilos, incluyendo consultas de medias y de contenedor, y ocupan los mismos espacios en todos los anchos.

- Si ninguna configuración predice el tamaño, como en el caso de un diseño de registro o el número de elementos de menú, el componente mantiene sus **límites externos**. Rellena el área asignada o la declaración `min-block-size` y permite que el contenido crezca dentro de su propio área de desplazamiento.
- **Las páginas de lista son una excepción.** Una página de lista tiene una sola área de desplazamiento, y la lista nunca se convierte en una entidad separada (decisión del dueño, 15 de octubre de 2026). Su esqueleto obtiene la forma de los datos a partir de las configuraciones.

**Los componentes publican sus dimensiones.** Para permitir que una página reserve espacio de antemano, un componente expone variables CSS derivadas de tokens de tamaño y documenta la fórmula. Por ejemplo, `sf-view-table` expone `--sf-table-row-block-size-<size>`, `--sf-table-head-block-size-<size>` y `--sf-table-toolbar-block-size-<size>`.

Los componentes con datos que llegan tarde envían esqueletos derivados de las instantáneas: `sf-tree`, `sf-menu`, `sf-list`, `sf-list-feed`, y `sf-profile-picker`. Solo `sf-profile-picker` utiliza un esqueleto escrito a mano: un botón comprimido con una barra en lugar del nombre de perfil (`{"file": "skeleton.html", "late": ["profiles"]}`).

## Hidratación en el navegador

Cuando el elemento en vivo toma el marcado prerenderizado, se:

1. **Adopta o reemplaza** los elementos hijos marcados `data-sf-static` en el primer renderizado. Lo hace en un único fotograma, sin duplicarlos.
2. **Produce el mismo DOM** para las mismas configuraciones.
3. **Lee los valores iniciales de los atributos del elemento anfitrión** y la isla `<script type="application/json" data-sf-settings>`. Un desajuste en los elementos hijos prerenderizados no puede revertir el estado del componente.
4. **Envía el mismo valor de formulario** que el marcado prerenderizado.

La clase base de los elementos Smart implementa la hidratación una sola vez para todos los componentes. Un componente dentro de un padre prerenderizado adopta su propio marcado antes de su primer renderizado, evitando la creación de una instancia duplicada. Un componente con datos que llegan tarde mantiene su esqueleto prerenderizado hasta que llegan los datos, y luego los reemplaza por contenido en un solo fotograma.

Core mantiene la página visible. Antes de que se defina una etiqueta, oculta solo los elementos que no tienen marcado prerenderizado ni esqueleto.

## Reservar espacio antes de cargar el código

Hasta que llegue su código, un componente Smart ocupa el espacio asignado en la página:

- **Con una vista inicial prerenderizada** (`data-sf-static`), el elemento muestra el marcado y utiliza sus límites.
- **Sin una vista inicial**, el elemento reserva solo la altura declarada por la página a través de `block-size`, `min-block-size`, o `--sf-skeleton-block-size`.
- **Core no infiere una forma.** Un conteo de filas (`--sf-skeleton-rows`) por sí solo no reserva espacio. Core no dibuja barras dentro de los marcadores de posición `rows`, `record`, o `menu`. Los marcadores de posición `block` y `line` llenan el espacio declarado con una sola barra.

La página o vista prerenderizada determina los límites. Si la página no proporciona ni marcado ni un tamaño, el elemento crece al renderizarse.

El componente se renderiza después de que lleguen sus estilos, para evitar un fotograma sin estilos. Véase [Orden de carga](/es/guide/smart-components/runtime/#orden-de-carga).

El marcado del servidor selecciona un marcador de posición a través de `data-sf-skeleton`. Cada componente declara su forma en `presentation.skeleton.shape` a través de su manifiesto de distribución generado (`smart.manifest.json`).

| Valor | Comportamiento antes de que cargue el código |
|:---|:---|
| `rows`, `record`, `menu` | Reserva la altura declarada y permanece vacío hasta que el componente dibuje su propio esqueleto. |
| `block` | Rellena los límites declarados con una sola barra. Sin altura, usa la altura de un control de tamaño 1. |
| `line` | Muestra una barra dentro de una línea de texto. |
| `none` | No reserva espacio. Se utiliza en elementos en línea y capas superpuestas porque un marcador desplazaría el contenido que los rodea. |

```html
<sf-view data-sf-skeleton="rows" style="--sf-skeleton-block-size: 640px"></sf-view>
<sf-view-properties data-sf-skeleton="record"></sf-view-properties>
```

Un placeholder aparece solo mientras el elemento no está definido (`:not(:defined)`) y no tiene una vista inicial prerenderizada. Su intensidad varía suavemente, salvo si el usuario ha activado la reducción de movimiento. Loader muestra su preloader (`SF_BOOT_CONFIG.preloader`) únicamente en páginas que no tienen una vista inicial prerenderizada ni marcadores de posición. La siguiente tabla lista la forma de cada componente. La referencia al componente también lo indica bajo el placeholder mostrado antes de que cargue el código.

### Formas de los componentes

Esta lista proviene de la versión `ui-da57c86bfa12` y los manifiestos de paquetes, y se actualiza con ellos. El campo `presentation.skeleton.shape` declara la forma. Un componente con su propio esqueleto para cargar datos declara `while_loading: template`.

| Forma | Componentes |
|:---|:---|
| `rows` | `<sf-chat-threads>` (esqueleto personalizado), `<sf-view>` (esqueleto personalizado), `<sf-view-table>` (esqueleto personalizado) |
| `record` | `<sf-view-properties>` (esqueleto personalizado) |
| `menu` | `<sf-admin-menu>`, `<sf-tree>` |
| `block` | `<sf-accordion>`, `<sf-alert>`, `<sf-alert-bar>`, `<sf-contents>`, `<sf-editor-inline>`, `<sf-empty-state>`, `<sf-file-preview>`, `<sf-file-upload>`, `<sf-gallery>`, `<sf-header-page>`, `<sf-header-site>`, `<sf-include>` (esqueleto personalizado), `<sf-input>`, `<sf-input-code>`, `<sf-input-color>`, `<sf-input-country>`, `<sf-input-date>`, `<sf-input-image>`, `<sf-input-lookup>`, `<sf-input-quantity>`, `<sf-input-rich>`, `<sf-input-textarea>`, `<sf-language>`, `<sf-list>` (esqueleto personalizado), `<sf-menu>`, `<sf-pager>`, `<sf-pagination>`, `<sf-profile-picker>`, `<sf-settings>`, `<sf-slider>`, `<sf-slider-range>`, `<sf-steps>`, `<sf-tabs>`, `<sf-theme-generator>`, `<sf-tile-metric>`, `<sf-view-board>`, `<sf-view-calendar>`, `<sf-view-cards>` (esqueleto personalizado), `<sf-wizard>`, `<sf-wizard-step>` |
| `line` | `<sf-breadcrumbs>`, `<sf-list-item>`, `<sf-tree-item>` |
| `none` | `<sf-admin-activity>`, `<sf-admin-notifications>`, `<sf-admin-shell>`, `<sf-avatar>`, `<sf-avatar-group>`, `<sf-badge>`, `<sf-bulk-actions>`, `<sf-button>`, `<sf-button-close>`, `<sf-button-copy>`, `<sf-button-icon>`, `<sf-change>`, `<sf-checkbox>`, `<sf-confirm>`, `<sf-confirm-change>`, `<sf-display-settings>`, `<sf-drawer>`, `<sf-dropdown>`, `<sf-editor-overlay>`, `<sf-file-download>`, `<sf-form>`, `<sf-help-mark>`, `<sf-icon>`, `<sf-input-choice>`, `<sf-list-attention>`, `<sf-list-description>`, `<sf-list-feed>`, `<sf-list-timeline>`, `<sf-menu-context>`, `<sf-modal>`, `<sf-popover>`, `<sf-progress-bar>`, `<sf-progress-ring>`, `<sf-progress-run>`, `<sf-progress-scale>`, `<sf-radio>`, `<sf-reference-link>`, `<sf-resizer>`, `<sf-search>`, `<sf-segmented>`, `<sf-skeleton>`, `<sf-sortable>`, `<sf-spinner>`, `<sf-switch>`, `<sf-tag>`, `<sf-tag-group>`, `<sf-time>`, `<sf-toast>`, `<sf-tooltip>`, `<sf-view-flow>` |

Estos componentes no declaran una forma: `<sf-chat-composer>`, `<sf-chat-interlocutor>`, `<sf-chat-message>`, `<sf-chat-window>`, `<sf-editor>`, `<sf-mail-canvas>`, `<sf-mail-inspector>`, `<sf-mail-letters>`, `<sf-mail-library>`, `<sf-mail-structure>`.

## Primer renderizado de una composición

La compilación de Framework genera el primer renderizado de la composición para cada diseño y ejemplo:

- Cada rol recibe el anfitrión de la pieza con marcado estático si sus datos se conocen en el momento de la compilación. De lo contrario, recibe el esqueleto, cuyo número de filas se obtiene de las configuraciones del rol.
- El resultado se entrega como `static/<layout>/<example>.html`. El archivo `static/sheets.json` lista los estilos para **cada** componente, incluyendo aquellos que aún no han comenzado. Para renderizar sus esqueletos se requieren sus estilos, aunque su código aún no se haya cargado.
- El elemento head de la página incluye `<link rel="modulepreload">` para Core y para los componentes que comienzan inmediatamente. En una red lenta, esto redujo el tiempo para obtener una pantalla usable de 2,5 a 1,5 segundos.

`SF.Assembly` mueve los hosts de piezas prerenderizadas al diseño en tiempo real en el mismo paso que se insertan las piezas. Cada pieza entonces hidrata su propio marcado.

## Tres fases sin desplazamientos de contenido

| Fase | Lo que ve el usuario |
|:---|:---|
| Llegan el HTML y los estilos | El primer fotograma muestra la vista inicial del conjunto completo. Ya ha comenzado la solicitud a un puerto declarado. |
| Llega el código | Cada componente se hidrata con su marcado dentro de los mismos límites. |
| Llegan los datos | El contenido sustituye al esqueleto en un único fotograma. |

:::diagram {engine=mermaid title="Tres fases de carga: vista inicial, hidratación del marcado, datos"}
flowchart LR
    html["HTML y estilos — vista inicial de toda la composición"] --> code["Código cargado — las piezas hidratan el marcado"]
    code --> data["Datos recibidos — el contenido sustituye al esqueleto"]
:::

Comprueba que nada se desplace entre fases:

- Renderiza cada instantánea con sus hojas de estilo, coloca Core en `<head>`, y retrasa el código del componente.
- A las anchuras de vista de 1280 y 390 px, mide los límites del componente, o los límites de cada parte en una composición, en tres momentos: cuando llegan los archivos de estilo, cuando el código hidrata el marcado, y cuando llega el dato tardío. Considera un contenedor cerrado como si estuviera abierto.
- Comienza a medir solo después de que lleguen los estilos del primer renderizado. Utiliza el último fotograma antes de que se ejecute el código, con todas las fuentes de la página cargados, para la primera fase.
- Permite ±0.5 px. Registra el motivo y el desplazamiento medido para cada excepción conocida.

Excepciones conocidas incluyen un subconjunto de fuentes de iconos que añade 1 px a una línea y una etiqueta proporcionada por la página como texto junto a marcado previamente renderizado.

## Cuándo se inicia una pieza

Un rol de composición puede especificar cuándo debe iniciarse su pieza:

```json
"roles": {
  "head":    {"part": "sf-record-head", "start": "now"},
  "history": {"part": "sf-record-history", "start": "visible"},
  "access":  {"part": "sf-field-group", "start": "opened"}
}
```

| `start` | Cuando comienza la pieza |
|:---|:---|
| `now` (predeterminado) | Cuando comienza la composición. |
| `visible` | Cuando el rectángulo del componente entra por primera vez en el área visible. |
| `opened` | Cuando el usuario abre su pestaña, sección, elemento de acordeón, diálogo o panel. |

## Una política de inicio para el código y los datos

:::diagram {engine=mermaid title="Pieza con inicio diferido: antes del inicio solo se ve el esqueleto, después — el código y los datos se cargan una sola vez"}
stateDiagram-v2
    state "Sin iniciar: esqueleto, sin código ni datos" as waiting
    state "Iniciando: se cargan el código y los datos" as starting
    state "Iniciada" as started
    [*] --> waiting
    waiting --> starting: se abrió o entró en pantalla
    starting --> started: llegaron los datos
    started --> started: se cerró y se volvió a abrir
:::

Antes de que comience una pieza:

- Su presencia sola no desencadena la descarga de código.
- No realiza solicitudes al anfitrión. Los datos utilizados únicamente por componentes que no han comenzado aún no se cargan.
- Sus reglas no se ejecutan y sus eventos no se ponen en cola.
- Su primer fotograma es visible con `aria-busy="true"`.

Un rol bloqueado por `if` se comporta de la misma manera. Mientras la condición sea falsa, la pieza no inicia ni carga código. Se inicia la primera vez que la condición se vuelve verdadera. El cargador también retrasa el código para elementos inteligentes dentro de un contenedor cerrado, incluyendo `[hidden]`, `[inert]`, o un contenedor cerrado `<details>` o `<dialog>`, hasta que el contenedor se abra.

Después de que comience una pieza:

- La pieza permanece activa. Cerrar y volver a abrir una pestaña no vuelve a cargar nada que haya permanecido igual.
- **Un componente que comienza dentro de un contenedor y que se cierra nuevamente retrasa las lecturas desencadenadas por enlaces hasta que se vuelve a abrir.** Mientras está cerrado, mantiene el contenido anterior con `aria-busy="true"`. Al volver a abrirse, realiza una lectura usando los valores más recientes, independientemente del número de cambios ocurridos. Las lecturas explícitamente solicitadas a través de una acción de regla siguen ejecutándose. Cambiar el panel de registro a otro registro no vuelve a leer las secciones que se encuentran detrás de pestañas cerradas.
- El código compartido por varios roles se carga con el primer rol. Los demás roles esperan a que se cumpla su propia condición de inicio.
- La composición determina cuándo se inicia cada pieza.
- Los controles que abren partes diferidas están disponibles inmediatamente para los usuarios con teclado y lectores de pantalla, incluyendo pestañas, encabezados de sección y botones de diálogo. Para pestañas situadas encima de paneles diferidos, los botones de flecha mueven el enfoque y la tecla Intro o la barra espaciadora abre el panel.

Cada elemento tiene los valores base `shown` (visible en un contenedor abierto) y `started` (iniciado por su composición). El elemento expone información de inicio a través de `data-sf-started` y `data-sf-start`.

Un contenedor puede aparecer cerrado mientras mantiene los límites del componente, por ejemplo cuando se colapsa mediante `block-size: 0`. Comunica su estado a través de `aria-expanded` o `hidden`, de modo que el entorno de ejecución pueda determinarlo sin medir el recuadro.

## Abrir una pieza desde una pestaña

Para que un componente `opened` empiece cuando se abra una pestaña, sección o diálogo, coloca el rol dentro del panel contenedor en el diseño. Esto puede ser un panel `sf-tabs`, una sección `sf-accordion`, contenido `sf-modal` o un elemento `<details>`.

```html
<sf-tabs>
  <div role="tabpanel"><x-role name="orders"></x-role></div>
  <div role="tabpanel" hidden><x-role name="clients"></x-role></div>
</sf-tabs>
```

- Un componente de contenedor debe eliminar `hidden` para mostrar su panel y establecer `hidden` para cerrarlo.
- El entorno de ejecución inicia un rol `opened` cuando no existe un elemento con `hidden`, cerrado `<details>`, o cerrado `<dialog>` entre el rol y el anfitrión de la composición.
- Esto no requiere reglas, claves ni enlaces. El contenedor se inicia inmediatamente, y sus pestañas abren las piezas.
- Para pestañas generadas a partir de una lista de registros, coloca un rol por registro dentro del panel de contenedor. Consulta [Dentro de un panel de contenedor](/es/guide/smart-components/assemblies/#dentro-de-un-panel-contenedor).

## Una sección por registro

Una tarjeta de registro muestra una sección. Si el puerto del anfitrión soporta `group.load {record_id, group, reason}` (la capacidad `group-load`), la primera respuesta proporciona el encabezado del registro, la revisión, la estructura de la sección y los campos de una sección. Cada sección subsiguiente solicita sus campos cuando se abre. Para anfitriones que no tengan esta capacidad, el adaptador solicita el registro completo una vez por revisión y sirve las secciones a partir de esa respuesta.

El puerto `simai.property-view-port` soporta `group.load`. El conjunto `view` utiliza `sf-view-properties` para leer secciones y recurre a `record.load` en caso de que el anfitrión no tenga `group-load`. Al abrir un registro se solicita su encabezado y la primera sección. Al abrir otra sección se solicita dicha sección. Al cerrar una pestaña no se realiza ninguna solicitud hasta que se abre nuevamente, y al volver a abrir una pestaña previamente abierta no se realiza ninguna solicitud adicional.

Todas las secciones comparten una revisión de registro. La respuesta `group.load` lleva la revisión completa del registro, y la respuesta `group.save` la envía de regreso al anfitrión para que sea comparada. Véase [Cambios y conflictos](/es/guide/smart-components/data/#cambios-y-conflictos)].

## Otro contenido con carga diferida

- Una pieza excluida por `if`, dentro de un contenedor cerrado, o esperando a `start: "opened"` o `start: "visible"` no carga su código.
- Los editores de campo en `sf-view-properties` se cargan de forma diferida. Su código no se descarga hasta que se abre el registro.
- Los componentes del conjunto `view` también incluyen una vista inicial. El esqueleto `sf-view-properties` muestra pestañas y tarjetas para grupos de campos.

## Cuándo conviene usar la carga diferida

- Secciones y pestañas en una tarjeta de registro.
- Acordiones y pestañas con contenido costoso.
- Diálogos y cuadros de diálogo cuyo contenido es necesario al abrirlos.
- Páginas largas y paneles de administración con varios widgets.
- Tablas que aparecen debajo de la vista inicial.
- Páginas de documentación con decenas de ejemplos.

## Véase también

- [Marcado y plantillas ](/es/guide/smart-components/markup/) abarca marcado estático y hidratación.
- [Carga y el tiempo de ejecución compartido](/es/guide/smart-components/runtime/) abarca el orden de carga, renderizado tras la llegada de los estilos y el soporte del navegador.]
- [Composiciones](/es/guide/smart-components/assemblies/) describen roles y arreglos.
- [Datos del servidor ](/es/guide/smart-components/data/) explica puertos y fuentes de datos.
- [Checks](/es/guide/smart-components/quality/) describe los checks 24 y 33.
- [Guías de autorización](/es/guide/smart-components/authors/) explican cuándo volver a generar instantáneas y cuándo incrementar una versión.
