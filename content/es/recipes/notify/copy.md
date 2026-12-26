---
title: "Copiar un valor"
description: "Copia una clave, un comando, un número o un enlace completo. El nombre del botón identifica el dato y, si el navegador impide copiarlo, se selecciona el texto."
---

# Copiar un valor

Coloca el botón de copia junto a la clave, el comando, el número de pedido o el enlace que se quiere reutilizar. Su nombre indica qué se copia. El botón copia el valor completo, aunque solo se vea una parte. Si el navegador deniega el acceso al portapapeles, selecciona el texto y muestra el atajo de teclado.

## Ejemplo

### Campo con una clave

La clave es más larga que el campo. Pulsa el botón situado al final: debajo verás que el portapapeles contiene la clave completa.

:::example {id="recipes/copy/key" label="Clave de API" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Bloque de código

«Copiar» aparece encima del bloque y copia todo el código. Los números de línea, si están visibles, quedan fuera del portapapeles.

:::example {id="recipes/copy/code" label="Comandos" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Fila de tabla

Coloca botones independientes junto al número y al enlace. Incluye el número de pedido en el nombre de cada botón.

:::example {id="recipes/copy/rows" label="Pedidos" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Varios botones juntos

Debajo del ejemplo aparecen los nombres de los botones tal como los anuncia el lector de pantalla. Cada uno identifica un valor distinto.

:::example {id="recipes/copy/group" label="Webhook" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Botón convencional con atributo de copia

Si ya hay un botón en una fila de acciones o en una tabla, dale el mismo aspecto que a sus vecinos. Añade `data-sf-copy` con el texto o `data-sf-copy-target` con el elemento de origen para activar la copia. El botón ofrece la misma respuesta sin una clase adicional.

:::example {id="smart-components/copy-button/attribute" label="Botones con atributos de copia" preview=sandbox log_console=true log_open=false}
:::

### El navegador ha denegado el acceso al portapapeles

Un iframe o una política del sitio pueden impedir el acceso. El ejemplo simula esa situación. Pulsa el botón: se seleccionará la clave y aparecerá encima el atajo que permite copiarla.

:::example {id="recipes/copy/denied" label="Acceso denegado" preview=sandbox log="sf-button-copy-copy-failed" log_console=true log_open=false}
:::

## Cuándo usarlo

| Qué se copia | Cómo ofrecer la copia |
| :--- | :--- |
| Clave, token o identificador largo en un campo | Coloca `sf-button-copy` en el slot `end` de `sf-input readonly`. Pasa la clave completa a `value`. |
| Comando o fragmento de código | La cabecera del bloque de código ya incluye «Copiar código». En un bloque sin cabecera (`data-chrome="none"`), coloca encima un botón con `target`. |
| Número o enlace en una fila de tabla | Pon un botón pequeño junto al valor y pasa el valor a `value`. |
| Varios valores en una tarjeta | Un botón junto a cada valor, con su propio nombre accesible |
| Acción entre otros botones o icono en una fila | Botón personalizado (`sf-button`, `sf-button-icon` o `<button>`) con `data-sf-copy="Texto"` o `data-sf-copy-target="#id"` |
| Código integrado en un párrafo | Permite copiar al pulsar el código. Véase [Copiar código integrado](/es/guide/functions/actions/code-copy/). |

Un número, un nombre o una palabra en un párrafo se seleccionan fácilmente. Puedes omitir el botón de copia.

## Estados

Al copiar, el botón muestra «Copiado» en su sitio. Si el navegador deniega el acceso, selecciona el texto e indica el atajo encima del botón, como en el ejemplo de denegación. No hace falta añadir otra notificación. Si el valor se copia con frecuencia, muéstralo en un campo de solo lectura con la acción de copia al final.

:::example {id="recipes/copy/states" label="Estados" preview=sandbox}
:::

## En el móvil

En el móvil, los campos ocupan todo el ancho y el botón de copia permanece dentro del campo. Los puntos suspensivos abrevian los valores largos, pero el botón copia el valor completo. Abre el ejemplo a pantalla completa y prueba el ancho de un móvil.

:::example {id="recipes/copy/phone" label="Móvil" preview=sandbox}
:::

## Densidad

Usa densidad compacta en el panel de administración: `data-sf-density="compact"` reduce un nivel el campo y el botón.

:::example {id="recipes/copy/density" label="Densidad" preview=sandbox}
:::

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Botón junto al valor | [Botón de copia](/es/smart/actions/copy-button/) | `target="#id"` toma el valor del campo o el texto del elemento. `value` recibe el texto directamente. |
| Nombre del botón | [Botón de copia](/es/smart/actions/copy-button/) | `label` describe qué se copia, por ejemplo «Copiar clave de API» o «Copiar número de pedido ORD-2026-0042». |
| Icono | [Botón de copia](/es/smart/actions/copy-button/) | Usa `icon="link"` para un enlace y `icon="key"` para una clave. El icono predeterminado es `content_copy`. |
| Campo con una clave | [Campo de texto](/es/smart/forms/inputs/) | Usa `readonly` y `default-value`. El botón en el slot `end` con `value` se integra al final del campo sin fondo propio. |
| Bloque de código | [Resaltado de código](/es/components/content/highlight/) | `<pre><code data-lang="bash" data-lines>` incluye «Copiar código» en su cabecera. Con `data-chrome="none"`, coloca `sf-button-copy target` encima del bloque. |
| Tabla | [Tablas](/es/utilities/tables/tables-default-parameters/) | `table` con `text-1/2`. Coloca el botón `size="1/2"` junto al valor en la celda, al mismo nivel de tamaño que el texto de la fila. |
| Botón convencional | [Botones](/es/smart/actions/buttons/) y [botones con icono](/es/smart/actions/icon-buttons/) | `data-sf-copy="Texto"` o `data-sf-copy-target="#id"`. Los eventos `sf:copy-success` y `sf:copy-error` comunican el resultado. |
| Indicación si se deniega el acceso | [Botón de copia](/es/smart/actions/copy-button/) | El botón muestra «Seleccionado: pulsa Ctrl+C» (⌘C en Mac) mientras se indica el resultado. |

## Accesibilidad

- Nombra el dato que se copiará, por ejemplo «Copiar clave de API».
- El resultado se anuncia como «Copiado». En caso de fallo, se anuncia el error.
- El valor de un campo de solo lectura se puede seleccionar y copiar con el teclado de la forma habitual.
- Un botón llamado «Mostrar clave» permite revelar el valor oculto.

## Buenas prácticas

:::example {id="recipes/copy/do-dont" label="Buenas prácticas"}
:::

- **Nombra lo que se copia.** Un lector de pantalla anunciaría del mismo modo tres botones llamados «Copiar». En una tabla, incluye el valor de la fila, por ejemplo «Copiar número de pedido ORD-2026-0042».
- **Copia el valor completo.** Toma el texto del campo o del valor original. Una clave truncada como «sk_test_51Hq…TqA2» no funcionará en otro sistema.
- **Copia el código sin números de línea.** Tanto el botón del bloque como un botón de copia con `target` que apunta al bloque extraen únicamente el código.
- **Ofrece una alternativa si el navegador deniega el acceso.** El botón selecciona el texto y muestra encima el atajo. El lector de pantalla anuncia la misma indicación sin interrumpir.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Copiar un valor», versión ui-1ed6b6c9a040.
Reglas:
1. Botón de copia — sf-button-copy junto al valor; origen — target="#id" (el valor del campo o el texto del elemento) o value (el texto), usa solo uno de los dos.
2. Copia el valor completo: origen — el campo o el texto íntegro, evita copiar el texto truncado de la pantalla.
3. label indica qué se copia: «Copiar clave de API»; en una fila de tabla — incluye el valor de la fila: «Copiar número de pedido ORD-2026-0042». Evita varios botones llamados «Copiar» seguidos.
4. Clave en un campo: sf-input readonly con default-value; sf-button-copy slot="end" con value — la misma clave completa: el botón se integra como acción al final del campo, sin fondo propio.
5. Comandos y código — <pre><code data-lang="…" data-lines>: en la cabecera, el botón «Copiar código» lo proporciona el bloque, omite otro botón al lado; sin cabecera (data-chrome="none") — sf-button-copy target="#id del bloque" encima. Los números de línea quedan fuera del portapapeles.
6. En una tabla — sf-button-copy en la celda junto al valor, al mismo tamaño que el texto de la fila: table text-1/2 → size="1/2"; icon="link" para un enlace. Etiqueta, valor y botón en la misma fila — mismo nivel de tamaño: Texto 1/2 → size="1/2", Texto 1 → size="1".
7. Un botón personalizado activa la copia con el atributo: data-sf-copy="Texto" o data-sf-copy-target="#id" en <button>, sf-button o sf-button-icon; la respuesta es la misma, eventos sf:copy-success {text, method} y sf:copy-error {code}.
8. Si el navegador deniega el acceso (code "denied"): el botón selecciona el texto e indica encima el atajo «Seleccionado — pulsa Ctrl+C» (⌘C con Mac); evita añadir otra ayuda junto al botón. -->
<div data-sf-density="compact">
  <section class="sf-card max-w-g8" aria-labelledby="key-heading">
    <h2 id="key-heading" class="m-0 text-1 weight-medium">Clave de acceso a API</h2>
    <sf-input label="clave de API" name="api-key" readonly root-class="max-w-sm" default-value="demo-test-key-51Hq7Lr9Xc4Vb1Nm8Pz3TqA2xY6wE0rT8uI3oP5aS7dF">
      <sf-button-copy slot="end" value="demo-test-key-51Hq7Lr9Xc4Vb1Nm8Pz3TqA2xY6wE0rT8uI3oP5aS7dF" label="Copiar clave de API"></sf-button-copy>
    </sf-input>
    <div class="flex flex-wrap items-cross-center gap-1/2">
      <code id="webhook-secret">whsec_Zq41Lk0P</code>
      <sf-button-copy target="#webhook-secret" icon="key" label="Copiar secreto del webhook"></sf-button-copy>
    </div>
    <div class="flex flex-wrap items-cross-center gap-1/2">
      <code id="order-id">ORD-2026-0042</code>
      <sf-button-icon icon="content_copy" appearance="ghost" scheme="on-surface-variant" label="Copiar número de pedido ORD-2026-0042" data-sf-copy-target="#order-id"></sf-button-icon>
    </div>
  </section>
</div>
```

## Véase también

- [Botón de copia](/es/smart/actions/copy-button/): configuración completa
- [Copiar texto](/es/guide/functions/actions/copy-text/) desde tu propio código
- [Ficha de registro](/es/recipes/edit/record-card/) con ruta y clave que se pueden copiar
