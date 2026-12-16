---
title: "Accesibilidad"
description: "Cómo declarar el rol, el nombre accesible y las teclas de un componente Smart, qué anuncia una composición al lector de pantalla y qué debe comprobarse en el navegador."
---

# Accesibilidad

El manifiesto describe la accesibilidad del componente de forma verificable: declara el rol, la fuente del nombre accesible, la función de cada tecla y lo que debe anunciar el lector de pantalla. Esta página explica la sección `accessibility` de las piezas y las composiciones, y las comprobaciones que se ejecutan en el navegador.

## Sección `accessibility`

```json
"accessibility": {
  "role": "spinbutton",
  "name": {"from": ["label", "slot:label", "aria-label"]},
  "keys": {"Tab": "reach", "ArrowUp": "step:+1", "ArrowDown": "step:-1",
           "PageUp": "step:+page", "PageDown": "step:-page",
           "Home": "to:min", "End": "to:max", "Enter": "commit"}
}
```

## Cómo obtener el nombre accesible de su fuente

- `name.from` lista fuentes de nombres en orden de prioridad, como una configuración, un slot y `aria-label`. Cada ejemplo debe proporcionar una fuente de nombre.
- **El nombre debe coincidir exactamente.** El nombre accesible calculado coincide con el primer elemento no vacío en `from`, sin agregar palabras adicionales.
- Coloca el texto de ayuda, descripciones y sugerencias en la descripción accesible a través de `aria-describedby`. Por ejemplo, colocar la descripción de un interruptor dentro de su `<label>` hace que un lector de pantalla anuncie la descripción como parte del nombre.

## Teclas y sus efectos

`accessibility.keys` asigna cada clave a uno de los efectos compatibles:

| Efecto | Qué hace la tecla |
|:---|:---|
| `reach` | Mueve el foco al elemento para que el usuario pueda alcanzarlo con el teclado. |
| `toggle:<state>` | Cambia un estado, por ejemplo `toggle:checked`. |
| `step:<±n or ±page>` | Cambia el valor en un paso o en una página. |
| `to:<min, max, first, or last>` | Se mueve al punto de destino especificado. |
| `focus:<next, prev, first, or last>` | Mueve el foco al elemento especificado. |
| `open`, `close` | Abre o cierra el componente. |
| `commit`, `revert` | Realiza comits o revertidos del input. |
| `select` | Selecciona un elemento. |
| `activate` | Activa un componente que funciona como un botón, como una fila, tarjeta, tile o paso. |
| `remove` | Elimina el último valor seleccionado en un campo multivalorado, por ejemplo cuando el usuario presiona Backspace en un campo de búsqueda vacío. |

Si una clave está activa solo con ciertas configuraciones, declara la condición con `when`:

```json
"Escape": {"effect": "close", "when": {"orientation": "horizontal"}}
```

El campo de nivel superior `keyboard` también puede declarar atajos para elementos específicos, incluyendo al anfitrión, `row`, `cell`, `header`, y `panel`:

```json
"keyboard": {"row": {"ArrowDown": "focus:next", "Enter": "open"}}
```

El nombre `keyboard` permite que ambas declaraciones coexistan en un manifiesto de composición, donde `keys` ya describe los datos de composición.

Al menos un ejemplo debe ejercer cada clave declarada. Documentar una clave que el componente no soporte es un error.

## Anuncios de la composición

- Un componente de composición declara su rol y nombre accesible de la misma manera que cualquier otro componente.
- `accessibility.announces` lista los valores que anuncia el componente, por ejemplo `{"total": "polite"}`. El componente renderiza una región en tiempo real y actualiza su texto cuando cambia un valor de la lista.

```json
"accessibility": {"role": "region", "name": {"from": ["runtime.title"]},
                  "announces": {"total": "polite"}}
```

- Utiliza mensajes localizados del archivo de idioma para estados de datos como `loading` y `ready`. Por ejemplo, anuncia “Cargando la lista” o “Encontrados 25 registros.”
- Una composición que renderiza un encabezado obtiene su nivel desde `heading-level`. Sin esa configuración, renderiza una etiqueta de grupo. En el ejemplo siguiente se utiliza `sf-record-list` como etiqueta ilustrativa. El distribución no incluye dicho elemento.

```html
<sf-record-list collection="orders" heading-level="2"></sf-record-list>
```

## Comprobaciones en el navegador

Para cada ejemplo, las verificaciones aseguran que:

- El árbol de accesibilidad expone el rol y el nombre esperados, y el nombre coincide exactamente con su fuente.
- Presionar cada tecla en `accessibility.keys` produce el efecto declarado.
- El elemento focal o una de sus partes muestra un anillo de enfoque visible.
- Cada cambio de valor aparece en el árbol de accesibilidad (`checked`, `expanded`, `valuenow`, o `selected`) o en el región en tiempo real.
- axe-core no reporta violaciones con calificación igual o mayor a `serious`. Las reglas de nivel de página, como `heading-order`, `region`, y `landmark-*`, se aplican a toda la página de ejemplo.

Las verificaciones también aseguran que el manifiesto declare efectos secundarios y especifique una versión.

## Véase también

- [Idioma](/es/guide/smart-components/language/) explica de dónde provienen los mensajes del lector de pantalla.
- [Ventanas y paneles](/es/guide/smart-components/layers/) cubre el foco en capas.
- [Checks](/es/guide/smart-components/quality/) describe el conjunto completo de comprobaciones de componente.
