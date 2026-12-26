---
title: "Campos de formulario"
description: "Qué declara un componente asociado a un formulario: formato del valor, restablecimiento, restauración, validación, eventos input y change y valores heredados."
---

# Campos de formulario

Un campo Smart participa en un formulario HTML como cualquier control nativo. El formulario puede leer su valor, enviarlo, restablecerlo y validarlo. Esta página describe la sección `form` del manifiesto, el comportamiento y la validación de los campos, las composiciones que agrupan varios campos y los rasgos comunes, como los valores heredados.

## Sección `form`

```json
"form": {"value": "value", "name": "name", "default": "value", "required": "required",
         "disabled": "disabled", "readonly": "readonly", "submits": "value", "reset": "default"}
```

Esta sección identifica el valor del componente que sirve como valor del campo. Especifica dónde obtener el nombre del campo, el valor predeterminado, y las configuraciones de requerido, deshabilitado y de solo lectura. También especifica el valor a enviar y el valor a restablecer al reiniciar.

## Garantías del campo

1. **Asociación de formulario.** El campo es un elemento personalizado asociado a un formulario (`static formAssociated`, `ElementInternals`). Las APIs y los selectores de formulario trabajan con el elemento en sí: `form.elements`, `FormData`, `fieldset[disabled]`, `form.reset()`, y `:invalid`.
2. **Formato de entrega.** El valor enviado es independiente del idioma de la página. Por ejemplo, un campo que muestre `2,567.50` envía `2567.50`, con un punto decimal y sin separadores de grupos. Un interruptor que esté encendido y que no tenga `value` envía `on`, como un checkbox nativo.
3. **Cuándo enviar.** Los campos desactivados y los campos sin nombre no envían nada. Los campos de solo lectura envían sus valores.
4. **Reset y restauración.** En `form.reset()`, el campo restaura su valor predeterminado sin disparar eventos. Se restaura el estado guardado a través de `formStateRestoreCallback`.
5. **Validación.** El campo expone `validity`, `validationMessage`, `willValidate`, `checkValidity()`, `reportValidity()`, `setCustomValidity()`, `form` y `labels`.
6. **Controles internos.** Los componentes se renderizan en el DOM de luz, por lo que un elemento interno `<input>`, `<select>`, o un conmutador con un atributo `name` participaría en el formulario de la página. Deja `name` desactivado en controles internos para que el componente contribuya únicamente con su propio valor.

Las llamadas estándar exigen enviar valores a través de `ElementInternals`. Algunos campos aún envían su valor a través de un `input` oculto.

## Validación del valor

- Cada campo declara los errores de validación que puede informar. Las categorías corresponden al `ValidityState` del navegador:

  ```json
  "validity": ["value-missing", "type-mismatch", "pattern-mismatch",
               "too-short", "too-long", "range-underflow", "range-overflow",
               "step-mismatch", "bad-input", "custom-error"]
  ```

- `invalid` es el estado de error **visible**. Se activa cuando la validación falla después de que el usuario haya interactuado con el campo.
- La acción `set-error {message}` establece `custom-error` y evita el envío del formulario. El estándar exige que el error bloquee el envío así como cambie el aspecto del campo. Actualmente `sf-input-quantity` y `sf-input-image` proporcionan esta acción.
- Utiliza `error-message` para proporcionar texto de error personalizado.

```js
// #amount — campo de cantidad <sf-input-quantity id="amount">
const amount = document.querySelector('#amount');
await amount.setError({ message: 'La cantidad supera las existencias' });
amount.form.reportValidity(); // false: el formulario no se enviará
```

## Una composición como formulario

Un conjunto cuyas partes son campos de formulario puede declarar `"form": {"aggregates": true}`. La compilación agrega los siguientes miembros de interfaz:

| Miembro | Nombre | Comportamiento |
|:---|:---|:---|
| Valor | `valid` | Verdadero cuando todos los campos actualmente presentes pasan la validación. |
| Valor | `value` | Un objeto que contiene valores de campo indexados por rol, por ejemplo `{"inn": "7701234567", "contact[c1]": {"name": "…", "phone": "…"}}`. |
| Acción | `check-validity` | Devuelve `applied` si todos los campos son válidos. De lo contrario, devuelve `refused {reason: invalid}` y muestra el error en cada campo inválido. |
| Acción | `reset` | Restaura cada campo a su valor predeterminado. |

- Las piezas que excluye `if` y las de un contenedor oculto (`hidden`) no participan en `valid` ni en `value`. Consulta [Mostrar y ocultar piezas](/es/guide/smart-components/assemblies/#mostrar-y-ocultar-piezas).
- Dentro de la composición, `valid` y `value` son claves derivadas añadidas por la compilación. Reglas y otras claves derivadas pueden leerlas. Ninguna de estas claves tiene un escritor. Un ensamblado padre puede vincularlas como cualquier otro valor.
- Un componente nativo `<form>` alrededor de la composición sigue funcionando porque cada campo tiene su propia asociación de forma.

Usa una clave derivada para deshabilitar el botón de envío mientras el formulario es inválido:

```json
"keys":  {"cannot-submit": {"type": "boolean", "writer": "derived",
                            "from": {"left": {"key": "valid"}, "op": "no"}}},
"roles": {"submit": {"part": "sf-button", "bind": {"settings.disabled": "cannot-submit"}}}
```

## Los eventos `input` y `change`

Ambos eventos informan sobre cambios del usuario. El campo dispara `change` una vez cuando el usuario introduce un valor, por ejemplo al presionar Enter, al salir del campo o al presionar un botón de paso. Mantener presionado un botón de paso genera un `change` para toda la secuencia. Un reseteo iniciado por el usuario hacia un valor heredado informa sobre el cambio con `source: reset`.

## Rasgos comunes

Un trait define una interfaz compartida por varios componentes. Declaralo una sola vez y úsalo en un manifiesto de componente:

```json
"traits": ["field-inherit@1"]
```

- Un directorio de características contiene `trait.json` para sus configuraciones, valores, eventos y acciones, un fragmento de plantilla incluido con `<x-include>`, y un directorio `lang/`.
- La compilación integra el trait en la interfaz del componente. Falla la validación si un miembro del trait y un miembro del componente tienen el mismo nombre.
- La documentación y el Studio describen la característica una vez y la vinculan.
- Un evento de trait utiliza el nombre `sf-<trait>-<verb>` y incluye `tag` en `detail`, por lo que la forma puede usar un listener para todos sus campos. Un componente puede agregar `<tag>-<verb>` como alias.

## Valores heredados con `field-inherit`

Un campo puede mostrar un valor heredado de su sección, plantilla o configuraciones globales. El trait `field-inherit` es utilizado por `sf-input`, `sf-input-textarea`, `sf-dropdown`, `sf-input-color`, `sf-switch` y `sf-input-quantity`. Proporciona estos miembros de interfaz:

| Miembro | Nombres |
|:---|:---|
| Configuraciones | `inherited-value` (opcional), `inherited-text` (texto de visualización), `reset-label` |
| Valor | `is-inherited` |
| Acción | `reset-to-inherited`, que devuelve `applied` o `refused` |
| Evento | `sf-field-reset {tag, value, inherited-value, name}`, un evento cancelable |

Mientras el campo no tiene un valor propio:

- Muestra el valor heredado como una pista. En modo de colores forzados, la pista utiliza el color del texto de la página para indicar un valor heredado, en lugar del color del sistema para marcadores de posición.
- El formulario recibe un valor vacío, y el anfitrión tiene el atributo `data-inherited`.
- Un valor heredado **no cumple `required`**. El usuario debe proporcionar un valor.

```html
<sf-input name="title" label="Título" inherited-value="Noticias de la empresa"
          inherited-text="De la configuración de la sección" required></sf-input>
```

## Véase también

- [Modelo de componentes](/es/guide/smart-components/model/) explica los valores predeterminados y actuales.
- [En la página](/es/guide/smart-components/page/) cubre el evento `change` y las solicitudes cancelables.
- [Checks](/es/guide/smart-components/quality/) cubre la validación de campos de formulario.
