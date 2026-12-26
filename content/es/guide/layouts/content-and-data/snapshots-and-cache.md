---
title: "Instantáneas y caché"
description: "Cada construcción lee una instantánea coherente de entradas y devuelve la lista exacta de dependencias que necesita la caché."
---

# Instantáneas y caché

Este capítulo describe la instantánea de entradas que recibe la construcción y la lista de dependencias que utiliza el producto para gestionar la caché.

## Instantánea de entradas

Antes de la construcción, el producto comprueba los permisos y proporciona una **instantánea de entradas** (`simai.composition.inputs`). Cada entrada incluye su tipo, el valor, su huella y su procedencia: ámbito del sitio, propietario, nombre y revisión.

El Framework comprueba el tipo, el esquema, el ámbito y la procedencia, y calcula de nuevo la huella. La huella solo demuestra que el valor no ha cambiado. **Corresponde al producto verificar que la fuente es auténtica y que el acceso está permitido.**

Reglas de la instantánea:

- La instantánea se fija para toda la construcción. Así, una página no combina una plantilla antigua con contenido nuevo.
- Cada entrada se lee una sola vez. Las referencias posteriores reutilizan el mismo valor.
- **La denegación de acceso produce un error (`access_denied`).** Ni esa denegación ni una fuente dañada pueden ocultarse mediante un valor predeterminado.

El Framework obtiene el ámbito del sitio (`scope`) del contexto de confianza del producto, fuera del Recipe.

## Lista de dependencias y caché

Además del Document, la construcción devuelve una **lista de dependencias** (`simai.composition.dependencies`) para la caché. Solo se incluye lo que intervino en el resultado:

- Las plantillas y los fragmentos leídos, con su revisión y huella.
- Las entradas utilizadas y su procedencia: valor recibido o valor predeterminado.
- La huella del Document final.
- Las huellas de ejecución: contrato, registro de tipos y renderizador.

La cabecera compacta depende de la plantilla del artículo, el fragmento `header.compact`, el ajuste `headerMode` y el texto del artículo. El fragmento `header.expanded` queda fuera de la lista: modificarlo no afecta a la página. Si una entrada se consulta varias veces durante la construcción se reutiliza el valor ya leído.

Extracto de la lista para la cabecera compacta:

```json
{
  "references": [
    {"kind": "template", "ref": "article", "revision": "r1"},
    {"kind": "fragment", "ref": "header.compact", "revision": "r1"}
  ],
  "inputs": [
    {"name": "headerMode", "resolution": "provided"},
    {"name": "body", "resolution": "provided"}
  ]
}
```

La lista completa con sus huellas está en los resultados esperados del [JSON de validación](/es/demos/guide/composition-recipe/header-switch.json).

Aunque una entrada esté ausente y se utilice su valor predeterminado, la lista identifica la **fuente ausente**. De ese modo el producto puede detectar cuándo pasa a estar disponible.

La clave de caché del producto tiene en cuenta la huella del Document y las de ejecución. El Framework comunica las dependencias. El producto decide cómo almacenar la caché, cuánto tiempo conservarla y cuándo activarla.
