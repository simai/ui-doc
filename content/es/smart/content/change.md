---
title: "Cambios en un campo"
description: "Muestra el valor anterior y el nuevo («Preparado → Enviado a reparto») dentro de una frase, en una lista de campos o, para valores largos, en dos bloques desplegables."
---

# Cambios en un campo

:badge[sf-change]{variant=outline scheme=on-surface size=1/2} :badge[1.2.5]{variant=outline scheme=on-surface size=1/2}

El componente muestra el valor de un campo antes y después de un cambio: «Preparado → Enviado a reparto». El valor anterior aparece en un color discreto. El nuevo utiliza el color de texto normal y se resalta en negrita. Dos insignias recargarían la línea y un tachado sugeriría un error o una eliminación. Si falta un valor, el componente escribe «vacío». Úsalo en una cronología, en la columna «Cambio» de un registro, en una notificación o en el historial de versiones.

## Ejemplo

:::example {id="smart-components/change/overview" label="En la oración y en la lista" preview=sandbox}
:::

## Marcado

Para un campo, pasa los valores en `before` y `after` y el nombre del campo en `label`:

```html
<p>Ana Costa cambió el estado
  <sf-change label="Estado" before="Preparado" after="Enviado a reparto"></sf-change></p>
```

Para varios campos de una misma actualización, pasa un array de `{label, before, after}` en `changes`: como JSON en el atributo o directamente en la propiedad desde JavaScript. Los números aparecen como texto. `null` y las cadenas vacías se muestran como «vacío».

```html
<sf-change layout="list"
  changes='[{"label":"Peso","before":"4,2 kg","after":"4,6 kg"},
            {"label":"Compilación","before":"Madrid-Norte","after":"Madrid-Suroeste"}]'></sf-change>
```

Si no hay cambios para mostrar, el elemento queda vacío y recibe el atributo `data-empty`.

## Variantes

### En una línea

`layout` • por defecto `inline` • [guía](#atributos)

`inline` inserta el par de valores en una frase. La flecha permanece junto a la primera palabra del valor nuevo para que nunca quede sola al final de una línea. Un valor breve (un número con unidad como «4,6 kg», un teléfono o un nombre) permanece unido. Un texto largo puede ocupar varias líneas sin desbordarse. Utiliza `show-label` para mostrar el nombre del campo («Responsable: …») en una celda o una notificación. Omítelo si la frase ya identifica el campo.

:::example {id="smart-components/change/inline" label="En la propuesta y con el nombre del campo" preview=sandbox}
:::

### En lista

`layout` • por defecto `inline` • [guía](#atributos)

`list` agrupa los cambios de una actualización. Los nombres forman una columna tan ancha como el más largo, y los pares de valores aparecen a su lado. Si hay menos de 24rem, cada nombre pasa a estar encima de su par.

:::example {id="smart-components/change/list" label="Cuatro campos de una misma compilación" preview=sandbox}
:::

### Texto largo

`reveal` • por defecto `auto` • [guía](#atributos)

Si un valor supera los 80 caracteres, el componente ofrece el botón «Mostrar cambios» en lugar de incluirlo entero en la frase. Al pulsarlo, aparecen dos bloques en el mismo sitio, «Antes» y «Después». «Ocultar cambios» los vuelve a plegar. Con `reveal="none"`, el par siempre aparece en línea.

:::example {id="smart-components/change/long" label="Despliegue y par de elementos en una fila" preview=sandbox}
:::

## Uso

### Confirmación de cambios

[Confirmación de cambios](/es/smart/actions/confirm-change/) utiliza este mismo componente para mostrar la lista de valores actuales y propuestos. Así, un cambio pendiente se presenta igual que uno ya realizado en la cronología.

:::example {id="smart-components/change-confirm/overview" label="Cambio pendiente de confirmación" preview=sandbox}
:::

## Accesibilidad

- La flecha es decorativa (`aria-hidden`). Una palabra visualmente oculta relaciona ambos valores para que el lector de pantalla anuncie «Preparado a Enviado a reparto».
- La lista utiliza una lista de descripciones (`dl`). El nombre del campo es el término y el par de valores, la descripción.
- El botón indica si los bloques están abiertos (`aria-expanded`) e identifica los bloques que controla (`aria-controls`). Cada uno tiene su etiqueta: «Antes» o «Después».
- El valor vacío se lee como la palabra «vacío».

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `before` | cadena | vacío | — | Valor anterior como texto. Si está vacío, se anuncia «vacío». Solo se puede definir mediante el atributo (C279): `element.before` es el método nativo del navegador `ChildNode`. Desde un script o desde una isla `data-sf-settings` del servidor, pasa la lista `changes` incluso si tiene un solo cambio. La isla omite `before` y escribe una advertencia en la consola. |
| `after` | cadena | vacío | — | Valor nuevo como texto. Si está vacío, se anuncia «vacío». Solo se puede definir mediante el atributo (C279): `element.after` es el método nativo del navegador `ChildNode`. Desde un script o desde una isla `data-sf-settings` del servidor, pasa la lista `changes` incluso si tiene un solo cambio. La isla omite `after` y escribe una advertencia en la consola. |
| `label` | cadena | vacío | — | Nombre del campo («Estado»). Solo aparece antes del par con `show-label`. En `layout="list"`, el nombre de cada cambio se utiliza como término. |
| `show-label` | sí/no | ninguno | — | Muestra «Estado: » antes del par en una celda o en una notificación. Omítelo si la frase ya identifica el campo. |
| `layout` | cadena | `inline` | `inline`, `list` | `inline`: muestra «Preparado → Enviado a reparto» dentro de la frase y mantiene la flecha junto al nuevo valor. `list`: lista de descripciones con una columna de nombres y los pares a la derecha. Por debajo de 24rem, cada nombre queda encima de los valores. |
| `reveal` | cadena | `auto` | `auto`, `none` | `auto`: en `layout="inline"`, un valor de más de 80 caracteres se sustituye por «Mostrar cambios». El botón despliega «Antes» y «Después» en el mismo sitio. `none`: muestra siempre los dos valores en línea. |
| `changes` | lista | `[]` | — | Cambios de una actualización para `layout="list"`. Cada entrada tiene la forma `{label, before, after}`. Pasa la lista como propiedad, como bloque JSON desde el servidor o como JSON en el atributo `changes`. Los números aparecen como texto. `null` y las cadenas vacías se muestran como «vacío». En `layout="inline"`, si omites `before` y `after`, el primer cambio proporciona el par. |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

A cada atributo le corresponde una propiedad del mismo nombre en camelCase: `icon-start` se convierte en `iconStart`. La propiedad de `template` se llama `templateName`. `before` y `after` solo se pueden definir como atributos. Desde un script, utiliza la propiedad `changes`.

### Métodos

No hay métodos públicos.

### Eventos

No tiene sus propios eventos. Los eventos generales del elemento básico están en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-change>`, contrato `smart.change` versión `1.2.5` |
| Distribución | Lanzamiento de Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | El componente no añade un rol propio para el lector de pantalla. Se recomienda una etiqueta o `aria-label`. Si un valor largo está plegado, `Tab` lleva el foco a «Mostrar cambios». `Enter` o `Barra espaciadora` muestran u ocultan los valores. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/change` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-change` |

## Véase también

- [Fecha y hora](/es/smart/content/time/): cuándo se realizó el cambio.
- [Cronología](/es/smart/content/list-timeline/): eventos con cambios en una línea temporal.
- [Confirmación de cambios](/es/smart/actions/confirm-change/): un cambio pendiente de aprobación.
