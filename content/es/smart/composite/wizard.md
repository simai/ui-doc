---
title: "Asistente por pasos"
description: "Guía por un proceso que se completa una sola vez. Indica el paso actual, admite formularios o acciones en cada paso y reúne los botones en una fila."
---

# Asistente por pasos

:badge[sf-wizard]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2} :badge[sf-wizard-step]{variant=outline scheme=on-surface size=1/2} :badge[1.0.8]{variant=outline scheme=on-surface size=1/2}

El asistente de ○ es un proceso de varios pasos, que el hombre pasa una vez, y el producto entre pasos hace el trabajo: la primera configuración del servidor, el instalador, la importación de CSV, la instalación de un paquete, la creación de un sitio. El marco del asistente `sf-wizard` dibuja el paso, el título y la explicación del paso, el cuerpo del paso y una cadena de botones. Cada paso es de las hijas de `sf-wizard-step`, sus hijos son el cuerpo del paso: la forma de los campos del marco, la imagen, el estado, el plan de cambio.

El asistente no guarda nada de la aplicación: estado de los pasos ○ atributos de los pasos, respuestas ○ su valor `value`, cada movimiento y pulsación de evento. El proceso que se lleva a cabo por sí mismo, sin la participación de un humano, muestra [Seguimiento de tareas](/es/smart/feedback/progress-run/), y etapas sin cuerpo [Pasos](/es/smart/navigation/steps/).

## Ejemplo

:::example {id="smart-components/wizard/overview" label="Nuevo sitio: formulario, plantilla, validación y resultado" preview=sandbox log="sf-wizard-change sf-wizard-submit sf-wizard-completed" log_console=true log_open=false}
:::

## Marcado

```html
<sf-wizard heading="Nuevo sitio web">
  <sf-wizard-step name="name" label="Título" type="form"
    description="El sitio se llamará así en el panel y en el título de página.">
    <form>
      <sf-input name="title" label="Nombre del sitio" required></sf-input>
    </form>
  </sf-wizard-step>
  <sf-wizard-step name="template" label="Patrón" type="info">
    <p>Patrón «Tienda»: directorio, La cesta y el pago ya están listos..</p>
  </sf-wizard-step>
  <sf-wizard-step name="done" label="Hecho." type="result">
    <p>Sitio creado.</p>
  </sf-wizard-step>
</sf-wizard>
```

Atributos de paso:

| Atributo `sf-wizard-step` | Qué define |
| :--- | :--- |
| `name` | La clave del paso es que lo llaman `current` , lo llevan los eventos , debajo de él, las respuestas del paso en `value` . ¡Vaya `step-1` , `step-2` ... |
| `label` | Un nombre corto en los pasos. |
| `heading` | Título sobre el cuerpo del paso; vacío `label`. |
| `description` | ¿Por qué este paso, una o dos frases bajo el título? |
| `type` | `info`, `form`, `action`, `review`, `result` Véase infra. |
| `optional` | Puedes saltarte un paso: aparece el paso "Perder ." |
| `href` | Lugar `pages`: dirección del paso. |
| `action-text` | Firma el botón principal en este paso en lugar de una palabra como esta. |
| `message` | Una oración, antes de que el paso termine. |
| `state` | `done` , `skipped` , `running` , `error` ; no se ha iniciado en vacío. |

El título, la explicación, el indicador de ejecución, el resultado y los botones del asistente dibujan con los atributos: no se escriben en el cuerpo de un paso. La persona introduce datos y ejecuta la acción dentro del asistente; si se necesita otra sección, se abre con la ventana de arriba del asistente o con la referencia de retorno.

Tipos de pasos y botón principal:

| `type` | Función | Botón principal |
| :--- | :--- | :--- |
| `info` | muestra texto o imagen | *Más tarde* |
| `form` | campos Framework, verificación, errores de campo; | *Más tarde* |
| `action` | activado largo | # Empezar ♪ mientras espera ♪ ♪ ♪ ♪ Después del éxito ♪ Repetir ♪ después del error |
| `review` | Reelaborar cada párrafo | :: Aplicar |
| `result` | Lo que ha funcionado y mucho más lejos; botones de regreso | - ¿Qué es esto? |

En el último paso de cualquier tipo, el botón principal es " Goto." `action-text` Sustituye la palabra de tipo (edición de certificado, inmigrar) por la palabra &quot; Repetir &quot; y &quot; Volver &quot; después de la palabra &quot; publicar &quot; .

El cuerpo de paso a paso de la lista `ul.sf-wizard-plan` es la línea de cambio que está a la izquierda, y cambiarlo (`sf-button` con `data-wizard-step`) a la derecha, una línea fina entre líneas. Así es como se hace el paso de " Verificar..."

## Variantes

### Pasos a paso

`progress="auto"` (predeterminado) muestra una fila superior de hasta siete pasos mientras quepa en el asistente. Si hay más de siete pasos o la fila no cabe, muestra «Paso 4 de 12», una barra y «Todos los pasos», que abre la lista completa. El asistente vuelve a medir su fila al cambiar su propio ancho y la recupera cuando hay espacio. `progress="row"` y `progress="count"` permiten elegir la presentación explícitamente. Si se fuerza una fila que no cabe, se puede desplazar horizontalmente. `progress="column"` muestra los pasos en una columna dentro del marco, a la izquierda, cuando el asistente mide al menos 40rem. Por debajo de 40rem, la cabecera compacta muestra el paso actual y la barra.

:::example {id="smart-components/wizard/count" label="Doce pasos: «Paso 5 de 12», barra y lista" preview=sandbox}
:::

`navigation` ○ ¿Qué pasos abren la presión sobre los pasos? `linear` (predeterminado) ○ Cualquier paso hasta el primer paso no hecho y no perdido; `free` :: Cualquiera; `visited` *Ya ha pasado y está en curso. *Ya y atrás siempre se sigue el orden `data-wizard-step="<name>"` abre el mismo paso con las mismas reglas.

### Donde se muestra

`place` • por defecto `inline` • [guía](#atributos)

- `inline` integra el asistente en la página. «Siguiente» valida los campos y emite `sf-wizard-submit`. Si nadie cancela el evento, marca el paso como completado y muestra el siguiente.
- `modal` ○ La ventana del ancho del formulario (36rem, con columna de pasos 48rem, en el teléfono toda la pantalla) que abre el elemento de página llamado `for` o el método `open()`. El lugar para la mayoría de los Asistentes. Después del último paso, la ventana se cierra y aparece `sf-wizard-completed`.
- `drawer` ○ Barra lateral 30rem al borde final para un asistente corto de dos o cuatro pasos dentro del registro; abre la misma página.
- `pages` Página del servidor por paso; no hay nada almacenado en el navegador (véase el anexo). [Página por paso](#página-por-paso)).

:::example {id="smart-components/wizard/modal" label="Importar un CSV en una ventana" preview=sandbox log="sf-wizard-open sf-wizard-close sf-wizard-completed" log_console=true log_open=false}
:::

## Estados

### Medida adoptada

Sin iniciar, en curso, hecho (`done`), perdido (`skipped`), ejecutado (`running`), error (`error`). El actual es lo que se llama `current`, cualquiera que sea su estado. En los lugares `inline` y `modal`, el asistente mismo pone el paso `done` o `skipped` cuando el hombre sigue adelante; para la acción `state` y `message` escribe una aplicación.

Mientras el paso se realiza, el indicador y la cadena `message` o `running-text`, el cuerpo está marcado con `aria-busy`, el botón principal muestra su indicador y el segundo no envía la acción. El resultado es una notificación de éxito o error. El primer lanzamiento no se puede ejecutar, el segundo se va.

:::example {id="smart-components/wizard/action" label="Importación: error, reintento y resultado" preview=sandbox log_console=true log_open=false}
:::

```js
wizard.addEventListener('sf-wizard-submit', async (event) => {
  if (event.detail.action !== 'run' && event.detail.action !== 'retry') return;
  event.preventDefault();               // En aplicación del anexo
  const step = wizard.querySelector('sf-wizard-step[name="run"]');
  step.setAttribute('state', 'running');
  try {
    await importContacts(event.detail.value);
    step.setAttribute('message', 'Añadido 124 Contactos.');
    step.setAttribute('state', 'done');  // Total y «Siguiente»
  } catch (error) {
    step.setAttribute('message', error.message);
    step.setAttribute('state', 'error'); // Total y «Repetir»
  }
});
```

## Comportamiento

### Comprobación de campos

«Siguiente» usa la validación nativa del navegador: `required`, `type`, `pattern`, `min`, `max` y cualquier validación propia del campo. Los campos de Framework que no superan la validación reciben `invalid` y un mensaje en el idioma de la página: «Completa este campo» si falta un valor obligatorio y «Revisa el valor» en los demás casos. El primer campo incorrecto recibe el foco, se emite `sf-wizard-invalid` y el asistente permanece en el paso. Al editar un campo, el asistente retira los errores que añadió, pero mantiene los devueltos por el servidor. Pulsar `Enter` en un campo del paso tiene el mismo efecto que el botón principal.

### Botones

En la parte inferior hay una línea en orden constante:  'Atrás al principio (no hay uno en el primer paso ni en el paso del resultado), 'Olvidar el paso no obligatorio y un botón principal al final. Todos los botones '`sf-button`'; con un botón de gorro y de abajo fuerte, los pasos y líneas de la lista no deben ser inferiores a 44 px.

En la ventana y en el panel lateral, cuando el asistente mismo ya tiene 30rem (en el teléfono donde la ventana está llena de pantallas o en la ventana estrecha de la pantalla ancha), la línea inferior se pega a la parte inferior de la ventana mientras el paso se mueve, y " Atrás" y el botón principal comparten la línea: "Retroceder de la pantalla a la pantalla principal. Decide la anchura del maestro, no la pantalla: el asistente de 30rem no se reconfigura así.

### :: Continuar más tarde y cerrar

`later` (o `later-href`) dibuja " Continuar más tarde " . La pulsación envía `sf-wizard-close` con `reason: later`, paso actual, estados de todos los pasos y respuestas; luego la ventana se cierra o el navegador se dirige a `later-href`. La cruz de la ventana, `Escape` y el oscurece funciona de la misma manera: el asistente no pregunta nada, pero primero guarda el borrador.

En las ubicaciones `inline`, `modal` y `drawer`, el asistente guarda un borrador con el paso actual, el estado de los pasos y las respuestas después de cada transición y poco después de cada edición ([preferencias de vista](/es/guide/smart-components/view-preferences/), clave `sf-wizard/<clave>`). La clave se indica en `remember`; si se omite, se usa el `id` del elemento. Sin `id`, el borrador se mantiene solo mientras la página está abierta. Al volver, el asistente recupera el paso y muestra «Borrador guardado a las …» debajo de los botones. Al finalizar el proceso se elimina el borrador.

### Un valor

`value` Todas las respuestas a todos los pasos en el nombre del paso y del campo:

```json
{"address": {"host": "panel.example.ru"}, "backups": {"keep": "7", "daily": "1"}}
```

El asistente lo recoge de los campos de pasos de nombre; el nombre que se da dos veces, lista. `value` sólo lee; lleva `change`, `submit` , `close` y `completed`. En el lugar `modal`, los pasos de la ventana abierta se encuentran en la ventana: encuentra un paso de `id` y no a través de `wizard.querySelector`.

## Uso

### Página por paso

C `place="pages"` Cada paso es la página del servidor. El servidor imprime el asistente con todos los pasos (sírvase imprimir)`name`, `label`, `href`, `state`), y el cuerpo ° es el de hoy; `current` Se llama actual:

```html
<sf-wizard place="pages" heading="Configuración del servidor" current="protection" later-href="/" focus-title>
  <sf-wizard-step name="address" label="Dirección del panel" href="/setup/address" state="done"></sf-wizard-step>
  <sf-wizard-step name="notify" label="Avisos" href="/setup/notify" optional state="skipped"></sf-wizard-step>
  <sf-wizard-step name="protection" label="Protección" type="action" href="/setup/protection"
    action-text="Emitir certificado" state="error"
    message="Let’s Encrypt no respondió: El dominio todavía no indica este servidor..">
    <form method="post" action="/setup/protection">…</form>
  </sf-wizard-step>
  <sf-wizard-step name="backups" label="Copias" href="/setup/backups"></sf-wizard-step>
</sf-wizard>
```

- El botón principal del formulario de paso es `sf-button` con `native-type="submit"` , `form` forma de paso, `name="wizard-action"` y `value` `next` , `run` , `retry` , `apply` o `done` . Brouser envía el paso con la palabra de botón pulsado; los campos ocultos no agregan el asistente. El nombre cambia el `action-name` . El formulario sin `id` es el asistente.
- * Saltar el formulario con la palabra `skip` sin comprobar los campos.
- *Retrocedan y avancen los pasos * referencias a `href` pasos.
- Un paso sin forma va por `href` el siguiente paso, el último `done-href`.
- El servidor responde a la misma página del asistente: el mismo paso con errores en los campos (`invalid` , `error-message` ) o con el resultado (`state` , `message` ), o el siguiente paso. `focus-title` le da un foco al encabezado del paso.

Para que la página no sea minusvalía, el servidor imprime un marco, pasos y botones con un marcador estático`data-sf-static`), y los pasos de ○ una vez dentro del marco, en el contenedor `data-sf-live`. El asistente toma los pasos vivos de allí en el mismo cuadro que se dibuja a sí mismo: la forma del paso en la página uno, sus campos y los errores del servidor se guardan (véase el cuadro de la página). [Caja hasta el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código)).

## Accesibilidad

- Asistente para la zona `role="region"`, llamado `heading`; sin él, `label`, de otro modo, la configuración por etapas de la configuración.
- El paso actual en la fila y la lista indica `aria-current="step"`, el estado del paso está en su nombre.
- Después de la transición, el foco recibe el título de un paso, y la línea de estado oculta dice Shag 3 de 6: Notificaciones.
- Mientras el paso avanza, el cuerpo está marcado con `aria-busy`.
- Todos los botones de los botones y enlaces `sf-button`.

## Referencia

### `<sf-wizard>`

#### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `place` | cadena | `inline` | `inline`, `modal`, `drawer`, `pages` | Donde se muestra el asistente: inline ○ en la página; modal ○ ventana que abre el trigger (for o acción open), el ancho del formulario 36rem (48rem con columna de pasos, pantalla completa en el teléfono) ○ espacio para la mayoría de los maestros; drawer ○ panel lateral 30rem en el borde final (sf-drawer size 2) para un asistente corto de dos o cuatro pasos dentro de la grabación, también se abre; pages 4,7 páginas por paso para un determinador largo: el servidor imprime el asistente con el cuerpo del paso actual, el formulario de paso se envía y el servidor responde al mismo asistente con errores o paso siguiente; no hay nada almacenado en el navegador. |
| `navigation` | cadena | `linear` | `linear`, `free`, `visited` | ¿Qué pasos abren en los pasos: linear ○ cualquier paso hasta el primer paso no hecho y sin pasar por alto; libre ○ cualquiera; visitado ya hecho, perdido o con error y actual? |
| `progress` | cadena | `auto` | `auto`, `row`, `count`, `column` | Como se dibuja en los pasos: row x pasos cerca de arriba (sf-steps); count ÅShag 4 de 12.a, barra y lista de todos los pasos que se soliciten; column x columna de pasos a la izquierda dentro del marco de un gran maestro (de 40rem su propio ancho, o sea, un codo). Auto ° serie a 7 pasos mientras se coloca en el ancho de un maestro, o count: el maestro mide una fila en una línea y dibuja un codo cuando la fila es más amplia que su posición, y de nuevo el |
| `size` | cadena | `1` | `1/2`, `1` | Escalón de escaleras del tamaño: se le sigue un paso, botones, textos y sangrados. |
| `heading` | cadena | vacío | — | Lo que hace el asistente (Construyendo el servidor) ○ cadena sobre pasos; no hay línea vacía. |
| `label` | cadena | — | — | Nombre del área: heading, o " Modificaciones de paso " / itemstep-by-step setup. |
| `level` | entero | `2` | de 1; a 6 | Nivel del título del paso (role heading, aria-level). |
| `for` | cadena | vacío | — | Lugares de modal y drawer: id elemento de página (o varios a través de un espacio) sobre el que se abre la ventana. |
| `later` | sí/no | ninguno | — | Dibuja " Continuar más tarde: close {reason: later} con el lugar y las respuestas, y luego la ventana se cierra o el navegador va a later-href; el borrador se guarda (remember). También funciona en la ventana. |
| `later-href` | cadena | vacío | — | A donde va a ir "A" después de "A" y dibuja un botón. |
| `remember` | cadena | vacío | — | En inline, modal y drawer, esta clave identifica el borrador. El asistente guarda el paso actual, sus estados y las respuestas después de cada transición y poco después de una edición, mediante SF.Preferences (en este navegador, localStorage sf-pref:sf-wizard/&lt;clave&gt;). El producto también recibe esos datos si guarda las preferencias de la persona. En la siguiente sesión recupera el paso y muestra la hora de guardado debajo de los botones. Al finalizar elimina la entrada. Si la clave está vacía, usa el id del elemento; sin id, el borrador dura hasta que se cierra la página. En pages, el servidor lleva la posición y el asistente no guarda un borrador. |
| `done-href` | cadena | vacío | — | ¿Adónde va el último paso cuando el paso no tiene forma? |
| `action-name` | cadena | `wizard-action` | — | Lugar de página: Nombre bajo el cual los botones de envío en la línea inferior envían su palabra (next, run, retry, apply, done, skip) para que el servidor sepa qué pulsa. |
| `running-text` | cadena | — | — | La cadena del indicador, mientras el paso se realiza y no tiene su propio message; se ejecuta... |
| `focus-title` | sí/no | ninguno | — | Lugar de página: El título de un paso recibe el foco cuando el asistente está dibujado como después de pasar en una página. El servidor lo imprime en las páginas que responden a la forma del paso. |
| `current` | cadena | vacío | — | Nombre del paso que se muestra. El primer paso que no se ha hecho ni se ha perdido es el primero. |
| `open` | sí/no | ninguno | — | Lugar modal: ventana abierta. |
| `value` | objeto | `{}` | — | Todas las respuestas a todos los pasos en el nombre del paso y el nombre del campo: {address: {host: "panel.example.ru"}, notify: {email: "..."}. Sólo para lectura: el maestro lo recoge de los campos de pasos a medida que cambia; se transforma, submit, close y complete. |

##### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

#### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `open()` | objeto | Lugar modal: abre una ventana en el paso actual; falla si la página ha cancelado sf-wizard-open o si no es modal. |
| `close()` | objeto | Lugar modal: Cierra la ventana (reason api); falla si la ventana está cerrada o si la página ha cancelado sf-wizard-close. |
| `goToStep(args: object\|string)` | objeto | Muestra un paso con ese nombre, independientemente de la regla navigation: refused {reason: missing} para un nombre que el maestro no tiene, {reason: current} para el paso que se muestra. El cambio no envía: es una aplicación, no una persona. |
| `next()` | objeto | Presiona el botón principal como una persona: verificación, submit, transición. refused {reason: busy} mientras el paso se ejecuta, {reason: invalid}, cuando los campos no son correctos, {reason: prevented}, cuando se ha cancelado la submit. |

#### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-wizard-change` | `{ previous: string, current: string, value: object }` | El hombre ha pasado a otro paso (Regreso, Retrocede, Saltar, Paso en Pasos, Cambiar en Resumen); el paso actual que se muestra ahora. |
| `sf-wizard-submit` | `{ step: string, action: "next" \| "run" \| "retry" \| "apply" \| "done" \| "skip", values: object, value: object }` | El hombre ha pulsado el botón principal o " Saltar ," y los campos de paso son correctos: values Respuestas al paso value Petición: El trabajo cancelado está haciendo una aplicación (en la etapa de acción) state running, después done o error con el mío message); espacio no cancelado pages Enviando un paso, inline y modal marcan el paso hecho (perdido) y muestran el siguiente, y el último lo envía completed. |
| `sf-wizard-invalid` | `{ step: string, fields: array }` | Presiona el botón principal, y los campos de paso son incorrectos: cada campo equivocado tiene un mensaje de texto, el primero recibe un truco, los fields son sus nombres. No se ha enviado nada. |
| `sf-wizard-navigate` | `{ id: string, href: string }` | Lugar de página: El hombre va a la dirección de paso (Regreso, paso por paso, Daleigh o Gotovo sin forma); id ○ nombre de paso. Solicitud: página de paso cancelada pasa por sí misma; navegador no cancelado va hacia allí. |
| `sf-wizard-open` | objeto vacío | Lugar modal: La ventana está a punto de abrirse (un botón de trigger o un acto de apertura). La ventana desactivada se mantiene cerrada. |
| `sf-wizard-close` | `{ reason: "later" \| "close" \| "escape" \| "outside" \| "api", current: string, steps: array, value: object }` | La persona deja el maestro para continuar más tarde: .. continuar más tarde, .. las ventanas, Escape, el oscurio o el acto de close. No se pregunta si el borrador (remember) se mantiene primero; steps lleva {name, state} cada paso, vale las respuestas para que el producto guarde el movimiento donde sus borradores están. |
| `sf-wizard-completed` | `{ steps: array, value: object }` | Lugares en línea y modal: último paso enviado; la ventana se cierra después. |

#### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-wizard>`, contrato `smart.wizard` versión `1.5.5` |
| Distribución | Lanzamiento de Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | Mientras el código se carga, se ve el diseño de bloque en la posición del componente `data-sf-skeleton="block"`Más detalles [Caja hasta el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como un área de página; el nombre del componente lo pone él mismo; desde el teclado: "Tab" llega a "Avanzar más tarde ," los pasos disponibles, los campos de paso, y luego "Atrás," "Perder" y el botón principal; Enter en el campo de paso, envía un paso como el botón principal; Escape sale de la ventana (lugares `modal` y `drawer`) igual que su archivo: "Continuar más tarde" es un borrador, sin pregunta; `close` con `{reason: escape}`. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/wizard` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-wizard` |

### `<sf-wizard-step>`

#### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `name` | cadena | vacío | — | La clave del paso es que lo llaman current, lleva los acontecimientos, las respuestas al paso value Asistente. No hay nada que hacerstep-1, step-2 …). |
| `label` | cadena | vacío | — | Nombre corto de paso en el paso (Adres del panel) |
| `heading` | cadena | vacío | — | Título de paso sobre el cuerpo; label vacío. |
| `description` | cadena | vacío | — | ¿Por qué este paso de una o dos frases bajo el título? |
| `type` | cadena | `info` | `info`, `form`, `action`, `review`, `result` | Lo que da un paso y, por lo tanto, su botón principal: info muestra (&quot; Daleigh &quot;); form acepta y verifica los campos (&quot; Paso más adelante &quot;); action ejecuta una acción prolongada (&quot; Iniciar &quot; , &quot; Tiempo después de un error &quot;; &quot; Repetir &quot; , &quot; Review &quot; , muestra lo que se hará, con cada paso &quot; (&quot; Aplicar &quot;); y &quot; Resultado &quot; , dice lo que se ha logrado (&quot; Gotovo &quot;). |
| `optional` | sí/no | ninguno | — | Se puede saltar un paso: el maestro dibuja " Perder ," y el paso perdido se lee como un paso perdido. |
| `href` | cadena | vacío | — | Lugar de página: dirección del paso, dirección de regreso y pulsando paso por paso. |
| `action-text` | cadena | vacío | — | Firma el botón principal en este paso (editar certificado, inmigrar); la palabra vacia es como un paso. Repetirlo y pasar después de la acción guarda sus palabras. |
| `message` | cadena | vacío | — | Una oración, que figura en la notificación, es la siguiente: sf-alert El éxito hasta el momento done, errores, adiós error. Mientras tanto, el paso está en la línea del indicador. |
| `state` | cadena | vacío | vacío, `done`, `skipped`, `running`, `error` | Donde hay un paso vacío (sin iniciar), done, skipped, running (su acción está en marcha) o error. Escribe una aplicación; en los sitios en línea y modal, el maestro escribe el done y el skipped cuando el hombre sigue adelante. |

##### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

#### Métodos

No hay métodos públicos.

#### Eventos

No hay novedades. No hay novedades generales en el elemento de base en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

#### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-wizard-step>`, contrato `smart.wizard-step` versión `1.0.8` |
| Distribución | Lanzamiento de Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | Mientras el código se carga, se ve el diseño de bloque en la posición del componente `data-sf-skeleton="block"`Más detalles [Caja hasta el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | No hay función para el vector de pantalla; el nombre del componente se pone en el mismo; desde el teclado: `Tab`. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/wizard-step` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-wizard-step` |

## Véase también

- [Pasos](/es/smart/navigation/steps/)
- [Seguimiento de tareas](/es/smart/feedback/progress-run/)
- [Ventana modal](/es/smart/overlays/modal/)
