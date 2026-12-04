---
title: "Reglas"
description: "Cómo definir reglas ordenadas para una composición: desencadenantes, condiciones, pasos, respuestas del host, ramas alternativas, ejecuciones simultáneas y prevención de ciclos."
---

# Reglas

Una composición describe su lógica mediante una **lista ordenada de reglas**. Cada regla escucha un evento, evalúa una condición opcional y ejecuta sus pasos en orden. Studio muestra esa secuencia como «Cuándo → Solo si → Hacer». Los vínculos mantienen sincronizado el estado y las reglas responden a eventos.

## Anatomía de una regla

```json
{"id": "r-delete", "on": "trash.press", "concurrency": "drop",
 "if": {"left": {"key": "chosen"}, "op": "filled"},
 "steps": [
   {"do": "source.delete", "with": {"ids": {"key": "chosen"}}},
   {"add": "removed", "by": {"value": 1}},
   {"reset": "chosen"}
 ],
 "otherwise": [{"do": "toast.show", "with": {"code": {"value": "delete-failed"}}}]}
```

| Campo | Etiqueta del Studio | Significado |
|:---|:---|:---|
| `id` | — | Identificador de regla obligatorio, único dentro del manifiesto. El registro, la detección de bucles y la operación de guardado del Studio lo utilizan. |
| `on` | Cuando | El evento que activa la regla. |
| `if` | Solo si | Una condición que debe mantenerse para que la regla se ejecute. |
| `steps` | Hacer | Pasos para ejecutar en orden. |
| `otherwise` | De lo contrario | Pasos para ejecutar si el anfitrión responde con `conflict`, `refused`, o `unavailable`. |
| `concurrency`, `timeout`, `retry` | — | Cómo manejar ejecuciones superpuestas, cuánto tiempo esperar y cuándo reintentar. |

## Desencadenantes

| `on` expresión | Cuando se activa |
|:---|:---|
| `<role>.<event>` | Un componente emite un evento, como `list.open` o `trash.press`. |
| `outside.<action>` | Un llamador solicita una acción de una composición. |
| `outside.<setting>` | Un cambio en la configuración de un componente de ensamblado. |
| `data.<key>` | Un cambio en la clave. Para una clave propiedad de `parent`, escucha `outside.<setting>` en su lugar. |

Ambos `outside.<setting>` y `data.<key>` llevan `{value, previous}`. Usa `{"from": "value"}` para leer el nuevo valor.

**Múltiples desencadenantes.** Utiliza una lista como `"on": ["list.apply", "pagination.apply"]` para ejecutar la misma regla para cualquiera de los eventos. El orden de la lista de reglas sigue determinando cuándo se ejecuta. Una lectura `from` puede acceder solamente a campos que todos los desencadenantes transporten con el mismo tipo. Una lectura `{"entry": …}` requiere que cada desencadenante provenga de un rol por registro. La comprobación 5 impone ambas condiciones. Incluye cada desencadenante una sola vez. Por ejemplo, si dos eventos requieren la misma confirmación, una sola regla te permite mantener ese comportamiento en un solo lugar.

## Pasos

| Paso | Comportamiento |
|:---|:---|
| `{"do": "<role>.<action>", "with": {…}}` | Pide una acción a un componente. |
| `{"set": "<key>", "to": read}` | Escribe una clave propiedad de una regla. |
| `{"add": "<key>", "by": read}` | Incrementa una clave numérica. |
| `{"reset": "<key>"}` | Restaura el valor inicial de una clave. |
| `{"emit": "<event>", "with": {…}}` | Emite un evento de composición al exterior. |
| `{"check": condition}` | Continúa si la condición se cumple. De lo contrario, finaliza la regla. |
| `{"refuse": {"reason": …}}` | Rechaza la solicitud cancelable que desencadenó la regla. Un paso con esta acción se ejecuta inmediatamente sin esperar. |
| `{"ask": "<role>.open", "with": {…}, "answer": "<key>"}` | Abre un diálogo, espera la respuesta del usuario y escribe `{accepted, reason, value}` en la clave. |
| `{"append": "<list-key>", "item": read}` | Añade un registro con un `id` a una lista propiedad de una regla. |
| `{"remove": "<list-key>", "id": read}` | Elimina el registro con este ID de una lista propiedad de una regla. |

**Dirigirse a un registro.** Si `do` o `ask` apunta a un rol repetido para cada registro, el paso se dirige al registro cuyo componente emitió el evento. Solo un evento proveniente de ese rol identifica al registro. Una regla que requiere un registro debe escuchar ese rol. Con cualquier otro disparador, la regla se detiene y el registro muestra un error manifestado.

**Fallas en los pasos.** Al solicitar una acción que no haya sido declarada por la pieza, se devuelve `refused` con el motivo `no-action` y se registra un error. En tres casos adicionales se devuelve `unavailable`: `part-refused` indica que la composición rechazó la pieza del rol, `not-present` indica que el rol no está presente, y `port-not-connected` indica que la pieza no tiene un puerto conectado.

**Iniciando un componente.** Si un paso tiene como destino un componente que aún no ha comenzado, inicia el componente antes de solicitar la acción. Un valor de componente sin defecto declarado inicialmente proporciona `null` a su clave.

**Pasos soportados.** Verifica 5 rechazos para cualquier paso fuera de la tabla. Para agregar un paso se requiere una nueva versión estándar y un caso de prueba que demuestre por qué un componente, clave derivada o lectura no puede expresar el comportamiento. Implementa otros tipos de lógica, como bucles, cálculos y llamadas a servicios, en el componente `behaviour.js` y expón dicha lógica a las reglas a través de una acción.

## Cuándo se ejecuta la rama otherwise

La rama `otherwise` se ejecuta solo cuando un paso en espera recibe `conflict`, `refused` o `unavailable`. Un `if` falso salta la regla, y un `check` fallido finaliza el proceso sin ejecutar pasos adicionales. Un paso `ask` devuelve `applied` independientemente de la opción elegida por el usuario. Lee `answer.accepted` para determinar qué opción seleccionó.

## Qué lee la rama otherwise

En `otherwise`, `from` sigue leyendo el evento que desencadena. Para leer el resultado del anfitrión que finaliza la regla, usa `{"outcome": …}`.

| Lectura | Resultado |
|:---|:---|
| `{"outcome": "answer"}` | Respuesta al paso de espera: `conflict`, `refused`, o `unavailable`. |
| `{"outcome": "reason"}` | El código de razón del anfitrión, `timeout` después de un tiempo de espera, o `busy` después de una ejecución perdida. Devuelve `""` si el anfitrión no proporcionó código. |
| `{"outcome": "message"}` | El mensaje del anfitrión, o `""` si no se proporcionó. |

```json
"otherwise": [
  {"do": "toast.show", "with": {"code": {"outcome": "reason"}, "text": {"outcome": "message"}, "tone": {"value": "error"}}},
  {"check": {"left": {"outcome": "answer"}, "op": "eq", "right": {"value": "conflict"}}},
  {"do": "source.refresh"}
]
```

- Fuera de `otherwise`, no hay resultado disponible. Verifica 5 rechaza un resultado leído allí.
- Una respuesta `cancelled` omite `otherwise`, por lo que la rama nunca lee ese resultado. Para responder a la cancelación, escucha el evento `cancelled` del componente.
- Antes de que estuviera disponible el resultado de la lectura, las herramientas de IA en el entorno de prueba intentaron leer el `reason` y `message` del anfitrión a través de `from` en `trash.press`, un evento sin carga.

## Lecturas y sus fuentes

| Lectura | Fuente |
|:---|:---|
| `{"from": "<field>"}` | Un campo en el payload del evento. |
| `{"key": "<key>"}` | Una clave de composición. Un camino con puntos, como `answer.accepted`, lee un campo de una clave que tiene valor de objeto. |
| `{"value": …}` | Una constante que mantiene su tipo. |
| `{"entry": "<field>"}` | Un campo del registro cuyo componente emitió el evento, para un rol por registro. |
| `{"new": "id"}` | Un nuevo ID único para una página, para un nuevo registro, generado sin un contador. Una vez escrito, permanece igual. |
| `{"object": {"<field>": read, …}}` | Un objeto construido a partir de lecturas, para un payload de solicitud, un evento emitido o una clave derivada. |
| `{"sum": [read, …]}`, `{"difference": [read, read]}`, `{"product": [read, …]}` | Suma, diferencia o producto. Un operando faltante o `null` produce `null`. |
| `{"count": read}` | Número de registros en una lista. |
| `{"choose": condition, "then": read, "else": read}` | Una de las dos lecturas seleccionadas por la condición. |
| `{"outcome": "<field>"}` | El paso de espera `answer`, `reason`, o `message` cuando finalizó la regla. Disponible únicamente en `otherwise`. |

Una condición puede aparecer en cualquier lugar donde se permita una lectura booleana.

## Condiciones

Escribe una condición como `{"left": read, "op": operator, "right": read}`.

| Operador | Significado | Requiere `right` |
|:---|:---|:---|
| `eq`, `ne` | Igual, no igual | Sí |
| `gt`, `lt` | Mayor que, menor que | Sí |
| `has` | Contiene | Sí |
| `filled`, `empty` | Relleno, vacío | No |
| `yes`, `no` | Verdadero, falso | No |

`{"all": [condition, …]}` éxito si todas las condiciones se cumplen. `{"any": [condition, …]}` éxito si al menos una se cumple. Usa `if` para controlar toda la regla o `check` para detenerse a medias.

Como los pasos, lecturas y condiciones provienen de listas cerradas. No soportan expresiones arbitrarias, concatenación de cadenas ni funciones. Las cadenas visibles para el usuario provienen de archivos de lenguaje.

## Las reglas transmiten códigos

Cuando una pieza necesita describir una acción para confirmación, un conteo o un fallo, la regla envía un código y un número. Por ejemplo, `{"code": {"from": "reason"}, "count": {"key": "total"}}`. La pieza consulta el código en el archivo de idioma de la composición y utiliza el conteo para elegir un formato plural. Consulta [Mensajes seleccionados por códigos de regla](/es/guide/smart-components/language/#mensajes-seleccionados-por-el-código-de-una-regla). Utiliza un identificador en kebab-case, como `delete-failed` o `count-changed`. Los flags de validación incluyen texto visible para el usuario en las reglas. El texto localizado de la composición tiene preferencia. La pieza muestra el puerto del anfitrión `message` solo si el código no tiene una cadena correspondiente.

## Cómo se ejecutan las reglas

1. **Turno.** Un turno consiste en un evento y todas las reglas que lo escuchan, en orden de lista. Cada regla ejecuta sus pasos en orden.
2. **Escribir pendientes.** Las escrituras de clave se acumulan durante una iteración y se aplican juntas al final. Los enlaces entonces propagan los nuevos valores a las piezas y los exponen a través de `values`. Un paso lee sus escrituras pendientes del turno actual antes de los valores ya aplicados previamente.
   - Antes de que un paso espere, aplica todas las escrituras anteriores de su turno y los enlaces propagan inmediatamente dichas modificaciones. Las escrituras posteriores se aplican al final del turno. Esto permite que un chat muestre su botón de Parar mientras espera una respuesta.
   - `add` incrementa la clave cuando se aplica la escritura. Dos `parallel` ejecuciones mantienen ambos incrementos, y un `add` dentro de un turno se basa en las escrituras anteriores de ese turno.
3. **Espera.** Un paso que se conecta con el anfitrión, como una solicitud de origen o un guardado, espera a su respuesta.
   - La regla continúa solo después de `applied`.
   - Una respuesta `conflict`, `refused`, o `unavailable` finaliza los pasos regulares, ejecuta `otherwise`, y se registra con el anfitrión `message`.
   - Una respuesta `cancelled` finaliza los pasos sin ejecutar `otherwise`. El usuario puede haber detenido la ejecución, una ejecución más reciente puede haber reemplazado la anterior, o el alcance de la instancia puede haber finalizado. El registro registra una cancelación.
   - Una acción que inicia un flujo responde en cuanto comienza el flujo.
   - Un evento de origen que informe de una operación completada, como `saved` o `deleted`, inicia una nueva ronda.
4. **Actualizaciones pesimistas por defecto.** Los cambios de datos ocurren después de `applied`.
   - Si una regla finaliza sin aplicar una escritura, devuelve el resultado que la terminó.
5. **Prevención de bucles.** Una regla nunca se ejecuta dos veces por la misma causa. Cada turno lleva la cadena de reglas que la originaron. La cadena se detiene en una profundidad de 32 y registra un error. Cada `emit` que redirige un evento de parte fuera de una composición añade un enlace, por lo que un evento puede cruzar como máximo 32 fronteras. Si alcanza el límite, el registro identifica la instancia más profunda. Escribir nuevamente el mismo valor no tiene efecto. La compilación rechaza ciclos de enlace entre niveles.
6. **Las respuestas asincrónicas mantienen su causa.** Una respuesta de origen inicia su turno con la cadena del turno solicitado, preservando la protección contra bucles durante una espera. Los datos no solicitados desde un puerto inician un turno con una cadena vacía.

:::diagram {engine=mermaid title="Un paso, que consulta al anfitrión, espera una respuesta: con applied la regla continúa, si se rechaza se ejecuta otherwise, si se cancela — se detiene"}
sequenceDiagram
    participant trash as Botón «Eliminar»
    participant asm as Composición
    participant src as Origen
    participant host as Anfitrión
    trash->>asm: evento trash.press
    asm->>src: do source.delete
    src->>host: solicitud
    host-->>src: respuesta
    alt applied
        src-->>asm: applied
        asm->>asm: pasos siguientes
    else conflict, refused o unavailable
        src-->>asm: rechazo con motivo
        asm->>asm: rama otherwise y anotación en el registro
    else cancelled
        src-->>asm: cancelado
        asm->>asm: terminan los pasos, otherwise no se ejecuta
    end
:::

## Ejecuciones simultáneas

Mientras un turno espera, nuevos eventos inician nuevos turnos. Por ejemplo, un segundo mensaje podría enviarse mientras el primero aún está siendo enviado. Una regla o una acción de parte puede especificar cómo deben comportarse las ejecuciones superpuestas. Ambas usan las mismas configuraciones.

```json
{"id": "r-send", "on": "composer.submit", "concurrency": "drop", "timeout": 30000,
 "steps": [{"do": "source.submit", "with": {"values": {"key": "draft"}}}]}
```

| `concurrency` | ¿Qué sucede si una carrera anterior está esperando? |
|:---|:---|
| `parallel` (predeterminado) | La nueva ejecución comienza inmediatamente junto con la anterior. |
| `queue` | La nueva ejecución espera a que la anterior termine. Las ejecuciones mantienen su orden. |
| `drop` | La nueva ejecución se descarta. Una solicitud cancelable recibe un rechazo con razón `busy`. |
| `latest` | La nueva ejecución reemplaza a la anterior. El paso de espera de la ejecución anterior devuelve `cancelled` y su solicitud se aborta. |

- **Las mutaciones no pueden usar `latest`.** El anfitrión puede haber aplicado ya una mutación cuando se aborta su solicitud. Una acción de mutación, o una regla que espere a una mutación como `save`, `delete` o `submit`, debe usar `parallel`, `queue` o `drop`. Revisa el rechazo 5 de `latest` para estos verbos del vocabulario.
- **Identifica cada mutación** con el registro `revision` y un `client-key`. La fuente genera la clave. Volver a intentar con la misma clave identifica la misma mutación.
- **`timeout`** está en milisegundos. Un paso que lo exceda devuelve `unavailable` con la razón `timeout` y se aborta la solicitud.
- **`retry`** toma `{"times": n, "delay": ms}`. Realiza lecturas de reintentos en `unavailable`. Los mutantes se reintentan solo con un `client-key` y la revisión original. Ni `refused` ni `conflict` desencadena un reintentar.
- Cada solicitud, flujo y espera pertenece al ámbito de la instancia. Se utiliza el mismo mecanismo de cancelación cuando `latest` sustituye una ejecución, se agota el tiempo indicado por `timeout` o se elimina la instancia.
- El registro registra cada turno que comenzó mientras otro turno en el mismo bus esperaba, junto con la decisión del polígono de concurrencia.

La fuente utiliza `latest` para lecturas y aplica solo la respuesta más reciente.

## Eventos que esperan

Un evento con `"waits": true` utiliza el mismo contrato de espera desde el lado de la parte. La parte emite el evento, marca los campos nombrados del registro `write: pending`y espera el resultado a través de su `settle {id, answer, record}` Para cualquier otra respuesta que no sea `applied`, la parte muestra el hostLa versión del disco y lo marca `write: failed`. La edición de celdas de tabla utiliza este mecanismo. Consulta [Entradas, filas y nodos](/es/guide/smart-components/entries/)Esperando la respuesta del usuario a `ask` funciona de la misma manera y preserva la cadena de causas.

## Claves optimistas y cambios atómicos

- Una clave con `"optimistic": true` muestra el cambio inmediatamente y mantiene una instantánea. Si el anfitrión rechaza el cambio, el entorno de ejecución restaure la instantánea y marca el registro `write: failed`.
- Para hacer varios cambios de forma atómica, envíalos en **un** guardado del anfitrión. La interfaz no combina solicitudes separadas en una transacción.

## Ejemplos desarrollados

**Abre un registro y notifica al padre.**

```json
{"id": "r-open", "on": "list.open",
 "steps": [{"set": "chosen", "to": {"from": "id"}},
           {"emit": "open", "with": {"id": {"from": "id"}}}]}
```

Cuando la lista emite `open {id}`, la regla escribe el ID en `chosen` y emite el evento propio de la composición `open` con el mismo ID. El valor `selected` de la composición, vinculado a `chosen`, se actualiza al final del turno.

**Borrar después de confirmación.**

```json
{"id": "r-trash", "on": "trash.press", "concurrency": "drop",
 "if": {"left": {"key": "chosen"}, "op": "filled"},
 "steps": [
   {"ask": "confirm.open", "answer": "answer"},
   {"check": {"left": {"key": "answer.accepted"}, "op": "yes"}},
   {"do": "source.delete", "with": {"ids": {"key": "chosen"}}},
   {"reset": "chosen"}
 ],
 "otherwise": [{"do": "toast.show", "with": {"code": {"outcome": "reason"}}}]}
```

Si nada se selecciona, la regla se omite. De lo contrario, se abre un diálogo de confirmación. Si el usuario rechaza, `check` finaliza la regla sin ejecutar `otherwise`. Si el anfitrión devuelve `conflict`, `refused` o `unavailable`, la regla salta `reset` y ejecuta `otherwise`. El aviso muestra la cadena localizada correspondiente al código de razón del anfitrión. Una segunda presión durante la eliminación se ignora.

**Mantén abierto un panel con los cambios no guardados.**

```json
{"id": "r-keep-open", "on": "panel.close",
 "if": {"left": {"from": "unsaved"}, "op": "yes"},
 "steps": [{"refuse": {"reason": {"value": "unsaved"}}}]}
```

El panel envía una solicitud cancelable `close`. La regla con `refuse` se ejecuta inmediatamente, y la acción del panel devuelve `refused`.

**Agrega y elimina contactos en un formulario.**

```json
[{"id": "r-add-contact", "on": "add.press",
  "steps": [{"append": "contacts", "item": {"object": {"id": {"new": "id"}, "name": {"value": ""}}}}]},
 {"id": "r-drop-contact", "on": "contact.detach",
  "steps": [{"remove": "contacts", "id": {"entry": "id"}}]}]
```

La primera regla agrega un contacto vacío con un nuevo ID. El rol `contact` utiliza `each` para incluir su fila inmediatamente. La segunda regla escucha por `detach` desde cualquier fila y elimina el registro cuya fila lo envió.

**Actualiza en respuesta a una solicitud externa y cuenta las actualizaciones.**

```json
{"id": "r-refresh", "on": "outside.refresh",
 "steps": [{"do": "source.refresh"}, {"add": "refreshed", "by": {"value": 1}}]}
```

**Vuelve a la primera página cuando cambie la consulta.**

```json
{"id": "r-first-page", "on": "data.query", "steps": [{"do": "pagination.go-to-page", "with": {"page": {"value": 1}}}]}
```

Una nueva consulta no modifica la página por sí sola. La regla indica que la paginación debe volver a la página uno.

## Reglas en Studio

Studio muestra cada regla como dos puntos unidos por un hilo. El punto de salida pertenece a la pieza que emite el evento de desencadenamiento. El punto de entrada pertenece a la pieza objetivo del primer paso. Editar una regla deja intactas las demás reglas. Los puntos y los hilos visualizan la regla. Studio guarda la lista ordenada, y las reglas que escuchan el mismo evento se ejecutan en ese orden.

## Véase también

- [Assemblies](/es/guide/smart-components/assemblies/) explica las claves, claves derivadas, roles y enlaces que manejan las reglas.
- [Datos del servidor ](/es/guide/smart-components/data/) describen las respuestas del anfitrión y el ciclo de vida del flujo.
- [Ventanas y paneles](/es/guide/smart-components/layers/) cubre el paso `ask` y la respuesta del usuario.
- [Checks](/es/guide/smart-components/quality/) explica cómo leer turnos en el registro de depuración.
