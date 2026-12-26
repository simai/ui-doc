---
title: "Campos de formulario"
description: "Los campos de formulario constituyen la familia de componentes más amplia con una estructura y unas reglas comunes."
---

# Campos de formulario

Los campos de formulario constituyen la familia de componentes más amplia con una estructura común. Esta página describe sus partes, las relaciones entre etiquetas, controles y mensajes, los errores, la apariencia, los tamaños y las agrupaciones.

## Partes de un campo

Además del `<input>`, un campo incluye varias partes con funciones diferentes:

| Parte | Clase | Función |
|:---|:---|:---|
| Contenedor | `label.sf-input` | Asocia la etiqueta con el control y muestra el estado del campo completo |
| Etiqueta | `sf-input-label` > `sf-input-text` | Nombre visible del campo |
| Marca de campo obligatorio | `sf-input-required` | Asterisco excluido del nombre accesible, que se obtiene de `sf-input-text`. `required` indica que el valor es obligatorio |
| Área de entrada | `sf-input-field` | Dibuja el borde, el fondo y el anillo de foco. Contiene el icono, el control y el texto de la derecha |
| Control | `<input>` nativo | Nombre, valor, tipo, foco, validación, envío y restablecimiento |
| Mensaje | `sf-input-hint-text-wrap` | Texto de ayuda o mensaje de error |

Los campos multilínea, listas desplegables, campos de teléfono y contadores tienen partes equivalentes. Una casilla, un interruptor o un botón de opción incluyen un indicador, una etiqueta y una descripción opcional. La casilla utiliza `sf-checkbox-box`, `sf-checkbox-label` y `sf-checkbox-description`. Los botones de opción e interruptores usan sus propias raíces, por ejemplo `sf-radio-button-box`, `sf-radio-button-description` y `sf-switch-description`.

**El control nativo mantiene el valor.** El navegador gestiona el valor, la validación, el envío y el restablecimiento del formulario. El componente se encarga de su presentación.

## Nombre, etiqueta y ayuda

Cada uno cumple una función distinta:

- `name` es el nombre que identifica el dato al enviarlo.
- La etiqueta nombra el campo para el usuario y las tecnologías de asistencia.
- La ayuda explica el formato o las consecuencias de introducir un valor.

El marcador de posición sirve para dar un ejemplo breve de formato. Desaparece al escribir y **no sustituye a la etiqueta**. En un panel compacto, puedes ocultar la etiqueta visualmente si la conservas en el árbol de accesibilidad.

El JavaScript asigna un identificador al control y asocia la etiqueta mediante `aria-labelledby`, salvo que ya hayas definido un nombre accesible. Asocia el mensaje mediante `aria-describedby` y, en caso de error, establece `aria-invalid` y `aria-errormessage`. Basta con mantener la estructura correcta.

## Error

Añade la clase `error` al contenedor y al control. Coloca el mensaje en la misma parte que la ayuda e indica que es un error. El script del campo establece `aria-invalid`, `aria-describedby` y `aria-errormessage`.

```html
<label class="sf-input sf-input--size-1 sf-input--bordered error flex flex-col">
  <span class="sf-input-label flex"><span class="sf-input-text">Código del proyecto</span></span>
  <span class="sf-input-field items-cross-center transition flex">
    <input class="error" type="text" value="demo space">
  </span>
  <span class="sf-input-hint-text-wrap" data-field-message="error">Utiliza letras latinas sin espacios</span>
</label>
```

Desde el código, utiliza `SF.Input.setState(elemento, {invalid: true, errorMessage: '…'})`. También puedes utilizar `error` en lugar de `invalid`. La función actualiza las clases y asociaciones. Para borrar el error, pasa `{invalid: false, errorMessage: 'texto de ayuda'}` o utiliza una cadena vacía como mensaje si no hay ayuda. Pasar solo `invalid: false` elimina las clases y `aria-invalid`, pero conserva el texto del mensaje.

## Apariencia y tamaño de los campos

Los campos ofrecen dos apariencias: `bordered` (con borde) y `filled` (con relleno tonal). Cuando el foco está dentro de un campo relleno, este adopta temporalmente la apariencia con borde para indicar que admite entrada. Los campos con error, deshabilitados o de solo lectura conservan su apariencia.

Todos los campos comparten niveles (`1/2`, `1`, `2`) y geometría. Un campo de texto, un campo multilínea, una lista desplegable y un campo de teléfono del mismo tamaño alinean sus bordes en una columna. La lista abierta también se alinea con su campo. Consulta [Una escala de tamaños para todos los componentes](/es/guide/components/settings/#una-escala-de-tamaños-para-todos-los-componentes) y [Espaciado interior del control y ejes compartidos](/es/guide/size-and-type/spacing/#relleno-de-controles-y-ejes-compartidos). El indicador de una casilla, un botón de opción o un interruptor se centra respecto a la primera línea de su etiqueta.

## Grupos y evento de cambio

Agrupa casillas o botones de opción relacionados en un `<fieldset>` con `<legend>` para darles un nombre accesible común. Un control convencional comunica el cambio de valor mediante el evento nativo `change`, que se propaga desde el `<input>`. Los componentes inteligentes usan el mismo evento. En casillas, botones de opción, interruptores y campos de entrada, se propaga desde el control nativo interior. En una lista desplegable, un selector de fecha y un grupo de botones, se emite en la propia etiqueta. Asignar un valor desde el código no emite `change`.

## Formulario completo

El formulario de registro reúne tres campos, una casilla y un botón de envío de nivel `1`. Los campos y el botón tienen la misma altura y sus bordes se alinean. El indicador de la casilla comparte el borde inicial de los campos y el botón. Como en los demás formularios, hay `gap-1` (`--sf-space-1`) entre campos y `gap-3` (`--sf-space-3`) entre los campos y el botón. La clase `measure` limita el ancho de una sola columna a unos 65 caracteres para que los campos no ocupen toda una pantalla ancha. Consulta [Longitud de línea](/es/utilities/typography/text-max-width/).

El atributo `novalidate` desactiva los mensajes emergentes del navegador y conserva la validación. Los atributos `required`, `type`, `minlength` y `pattern` determinan si un valor es válido. El script consulta el resultado con `checkValidity()`. El campo muestra los mensajes en `sf-input-hint-text-wrap`, donde se encuentra la ayuda. Prueba a enviar el formulario vacío o a salir de un campo sin rellenarlo. Las pestañas del ejemplo muestran el marcado y el script. El ejemplo presenta el resultado en la página sin enviar los datos.

:::example {id="guide/form-fields/signup" label="Formulario de registro" preview=sandbox}
:::

El formulario funciona así:

1. El usuario puede empezar a escribir sin que aparezcan errores. La validación se ejecuta al salir del campo (`blur`) y al enviar el formulario.
2. Al enviar, se comprueban todos los campos. Si hay errores, se cancela el envío y el foco pasa al **primer campo con error**. El lector de pantalla anuncia la etiqueta y el mensaje, y la persona que utiliza el teclado puede corregir el valor allí mismo.
3. Cuando se corrige un campo, se restaura su ayuda. El script guarda el texto antes del primer error y lo pasa en `errorMessage`.
4. La aplicación realiza la validación del servidor y muestra la respuesta con `SF.Input.setState` en el campo correspondiente. Si el servidor entrega la página con un campo ya marcado, `sf-input-hint-text-wrap` contiene el error. Guarda la ayuda en `data-hint` del contenedor `sf-input`. El script del ejemplo la recupera cuando se corrige el valor. Al cargar, el script establece `aria-invalid` y `aria-errormessage`. Solo necesitas escribir `aria-invalid` en el marcado del servidor si la página debe funcionar sin JavaScript.
5. El asterisco de la etiqueta está oculto a los lectores de pantalla (`aria-hidden`). El atributo `required` les indica la obligatoriedad. Explica el símbolo antes del primer campo para quienes lo ven: `<p class="text-1/2 color-on-surface-variant">Los campos con * son obligatorios</p>`.
6. Añade `required` al `input` de la casilla de consentimiento. `SF.Input` y `SF.Checkbox.setState` no asignan su texto de error. El script del formulario añade `error` a `sf-checkbox`, `aria-invalid="true"` al `input` y el mensaje a `sf-checkbox-description`, referenciado por `aria-describedby`. Cuando se marca la casilla, retira estos indicadores. Consulta [Casilla de verificación: error](/es/components/forms/checkbox/#error).
7. En un formulario dentro de `sf-modal`, los campos son copias que pueden sustituirse al volver a renderizar. Consulta [Las ranuras muestran copias](/es/smart/overlays/modal/#las-ranuras-se-renderizan-como-copias). Guarda las ayudas por `name` y vuelve a buscar los elementos en cada validación.

**Consulta también:** [Una escala de tamaños para todos los componentes](/es/guide/components/settings/#una-escala-de-tamaños-para-todos-los-componentes), [Estados](/es/guide/components/states/), [Accesibilidad y responsabilidades del autor](/es/guide/components/surfaces-and-accessibility/#accesibilidad-y-responsabilidades-del-autor) y [Espaciado interior del control y ejes compartidos](/es/guide/size-and-type/spacing/#relleno-de-controles-y-ejes-compartidos).
