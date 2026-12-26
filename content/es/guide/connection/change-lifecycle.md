---
title: "Ciclo de vida de los cambios"
description: "Cómo anuncia Framework la retirada de un nombre público, cuánto tiempo sigue funcionando y dónde encontrar su sustituto."
---

# Ciclo de vida de los cambios

Antes de retirar un nombre público (un atributo, valor, evento, clase, token, utilidad, opción, propiedad o componente), Framework anuncia el cambio en un registro. El nombre sigue funcionando durante un tiempo y se retira en una fecha conocida de antemano. Aquí se describe ese proceso. Para aplicar los cambios a tu proyecto, consulta [Actualizar un proyecto](/es/guide/connection/updating/#actualizar-un-proyecto).

Las reglas figuran en `contracts/lifecycle-policy.json` y en el estándar `simai.change-lifecycle` del repositorio `ui-source`.

## Retirada por fecha

La retirada de un nombre obsoleto sigue un **calendario** independiente del número de versión. Desde el día en que se declara obsoleto se conoce la fecha de retirada. Así sabes hasta cuándo puedes migrar al nombre canónico.

## Dos etapas

1. **Compatibilidad** (`compat`). El nombre obsoleto funciona como alias. El registro indica su sustituto y la fecha de retirada. La documentación usa el nombre canónico en los ejemplos y enumera los anteriores en la tabla «Nombres anteriores» de la referencia del componente. En una página en ejecución, si el componente lee el nombre mediante un alias, este sigue funcionando y aparece en `SF.deprecations`. Por defecto no se emiten avisos en la consola (consulta [Nombres obsoletos en una página en ejecución](#nombres-obsoletos-en-una-página-en-ejecución)).
2. **Retirado** (`removed`). La distribución ya no contiene el código que reconocía el nombre anterior. El componente deja de leerlo y de registrarlo en `SF.deprecations`. La entrada permanece en el registro indefinidamente para que puedas actualizar proyectos fijados en cualquier versión anterior.

## Calendario

La **limpieza** se realiza el día 1 de cada mes.
- El nombre se retira en la **primera limpieza que tenga lugar al menos 30 días después** de que se declare obsoleto.
- El plazo se puede **ampliar una sola vez, hasta 30 días**. Para solicitar una prórroga, indica antes del vencimiento qué producto sigue dependiendo del nombre y cuándo migrará.
- **Siete días antes** de la limpieza, las comprobaciones de Framework emiten advertencias sobre las entradas próximas a vencer. Esos avisos no hacen fallar las comprobaciones.

Por ejemplo, si un nombre se declara obsoleto el 9 de octubre, los 30 días se cumplen el 8 de noviembre. El siguiente día 1 es el **1 de diciembre**. Un nombre declarado obsoleto el 30 de septiembre se retira el 1 de noviembre.

La publicación queda bloqueada si el registro contiene una entrada en etapa de compatibilidad cuya fecha de retirada ya ha pasado. Así se evita incluir un nombre obsoleto después del plazo anunciado.

## Registro de cambios

El **registro de cambios** es el archivo legible por máquina `contracts/changes/journal.json` del repositorio público [`simai/ui-source`](https://github.com/simai/ui-source). Su formato es `simai.change-journal`. Tanto el registro como la herramienta `sf-upgrade` están en `ui-source`, fuera de la distribución `ui` (consulta [Herramienta `sf-upgrade`](/es/guide/connection/updating/#herramienta-sf-upgrade)). El registro reúne todos los cambios que requieren modificar el proyecto. Las entradas se añaden y se conservan indefinidamente.

El archivo contiene un único objeto JSON con tres campos: nombre del formato, referencia a las reglas del ciclo de vida y lista de entradas.

```json
{
  "schema": "simai.change-journal",
  "schema_version": 1,
  "policy": "contracts/lifecycle-policy.json",
  "records": [
    {"id": "attribute-type-to-appearance", "stage": "compat", "…": "…"}
  ]
}
```

Los scripts deben leer las entradas del campo `records`. Cada entrada contiene la siguiente información:

| Campo | Qué indica |
|:---|:---|
| `id`, `summary`, `recorded_on` | Qué cambió, por qué y cuándo se registró |
| `kind` | Elemento afectado: `attribute` (atributo), `value` (valor), `event` (evento), `class` (clase), `token` (token), `utility` (utilidad), `option` (opción), `property` (propiedad), `component` (componente), `behaviour` (comportamiento), `format` (nombre del formato de datos) o `global` (nombre en `window.SF`) |
| `items` | Cada nombre obsoleto (`from`), su sustituto (`to`) y el componente al que pertenece (`component`). Si se omite `component`, el cambio se aplica a todos los componentes |
| `deprecated_on`, `remove_after` | Fecha en la que se declaró obsoleto y fecha de retirada. La entrada se aplica a todas las versiones cuyo código fuente ya la incluye en su registro. Para identificar el código fuente, consulta `build_inputs.source.commit` en el registro de versión |
| `stage` | `compat` o `removed` |
| `rewrite` | Si el cambio se puede aplicar automáticamente (`rename-attribute`, `rename-value`, `rename-event`, `rename-class`…, `replace-component`), requiere intervención manual (`manual`) o no tiene sustituto (`none`) |
| `examples`, `manual` | Ejemplos antes y después del cambio e instrucciones para aplicarlo a mano |
| `extended_to`, `extension_reason` | Prórroga y motivo, si los hay |
| `removed_on`, `removed_in_pair` | Fecha y versión de la retirada |

Ejemplo abreviado con un único componente en `items`:

```json
{
  "id": "attribute-type-to-appearance",
  "stage": "compat",
  "kind": "attribute",
  "items": [{"component": "sf-button", "from": "type", "to": "appearance"}],
  "deprecated_on": "2026-10-09",
  "remove_after": "2026-12-01",
  "rewrite": "rename-attribute",
  "examples": {
    "before": "<sf-button type=\"outline\">",
    "after": "<sf-button appearance=\"outline\">"
  }
}
```

La propia entrada indica si el nombre puede sustituirse automáticamente (`rewrite`), hasta qué fecha funcionará (`remove_after`) y cómo debe quedar el código (`examples`). Consulta [Ejemplo de aplicación de una entrada del registro](/es/guide/connection/updating/#ejemplo-de-aplicación-de-una-entrada-del-registro) para ver cómo lo hace la herramienta.

El contenido cambia cada mes. Consulta el archivo del registro para ver la lista actual.

## Nombres obsoletos en una página en ejecución

Los componentes Smart registran los atributos obsoletos y los valores que leen mediante un alias. Puedes consultar la lista directamente en el navegador:

```js
SF.deprecations.list();
```

Cada fila indica el componente, el tipo de elemento (atributo o valor), el nombre obsoleto, el nombre canónico y el número de apariciones. Por defecto, la consola no muestra advertencias. Para verlas en cuanto se produzcan, añade este atributo al elemento raíz:

```html
<html data-sf-deprecations="warn">
```

O ejecuta `SF.deprecations.warn = true`.

Ten en cuenta el alcance de la lista:

- `SF.deprecations` está disponible en cuanto se ejecuta `core.js`, incluso en páginas sin elementos Smart. Se rellena cuando los componentes Smart leen nombres anteriores.
- Solo muestra los atributos y los valores que procesan los componentes Smart.
- Solo recoge los nombres que el componente lee mediante un alias. Algunos componentes procesan nombres anteriores con código propio y no los registran aunque se active `data-sf-deprecations="warn"`. Por ejemplo, `sf-badge` admite `scheme` con una palabra de estado. La columna «Estado» de la tabla «Nombres anteriores» de cada componente indica cuáles se registran. Una lista vacía puede omitir nombres anteriores. Para comprobarlos todos, utiliza `sf-upgrade`.
- Solo `sf-upgrade` detecta clases, utilidades, tokens y nombres de eventos obsoletos al analizar el código fuente del proyecto (consulta [Herramienta `sf-upgrade`](/es/guide/connection/updating/#herramienta-sf-upgrade)). Por ejemplo, la entrada `token-heading-font-unused` retira del núcleo `--sf-heading--font-family`, `--sf-heading--font-weight` y `--sf-heading--font-style` después del 1 de diciembre de 2026, ya que ninguna regla las lee. Para definir la familia y el peso de los títulos (`h1`–`h6`, `sf-h-1`…`sf-h-6`), usa `--sf-heading--family` y `--sf-heading--weight`. Para títulos grandes `sf-display-*`, usa `--sf-display--family` y `--sf-display--weight`. También puedes aplicar una clase propia al título. La entrada indica que debes trasladar los valores a esas variables y eliminar las anteriores del tema del proyecto (consulta [Todas las variables](/es/guide/colour/all-tokens/)).
