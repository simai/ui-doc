---
title: "Guía para agentes de IA"
description: "Cómo consultar las reglas, los manifiestos de ejemplo y el catálogo de piezas de simai.smart-component.ai.json, y cómo aplicar parches al manifiesto desde un agente de IA."
---

# Guía para agentes de IA

Las herramientas de IA pueden consultar `simai.smart-component.ai.json` (esquema `simai.smart-component.ai.v2`) para incorporar componentes Smart a una página, crear composiciones y escribir reglas. Este resumen debe coincidir con el estándar completo. Si difieren, prevalece el estándar.

## Cómo se genera el resumen

Cada versión se ejecuta `build-ai-summary.mjs` para generar el resumen a partir de cuatro fuentes:

- El estándar versionado y su modelo de reglas.
- Los verbos, mutaciones y eventos de flujo del vocabulario.
- Ejemplos válidos de manifiestos para una pieza, una vista de registro, eliminación con confirmación, secciones lentas, una composición anidada, un formulario dependiente y una lista cuyo camino de respaldo lee el resultado. Los ejemplos incluyen un diseño con pestañas arriba `<x-role>` y dos archivos de idioma que abarcan etiquetas de rol, mensajes por código con formas plurales y etiquetas para opciones fijas y columnas.
- El catálogo de piezas, `parts-catalogue.json`, generado por `build-parts-catalogue.mjs`. Este es la única fuente de interfaces de piezas en el resumen.

El **catálogo de piezas** lista las interfaces de los componentes incluidos en SIMAI Framework y sus conjuntos, usando los nombres del estándar. Cada pieza incluida tiene `real: true` y una referencia de origen. Cuando ningún componente distribuido cubre una función, el catálogo incluye piezas de prueba y llevan `real: false`. El catálogo lista las configuraciones de texto que son visibles para el usuario bajo `words`, separadamente de la interfaz. Estas incluyen `label`, `text`, `title`, `placeholder`, `hint`, y nombres que terminan con esos términos. El texto fijo para estas configuraciones debe estar en un archivo de idioma. El validador resuelve los componentes contra este mismo catálogo.

La comprobación 37 verifica que cada muestra incorporada, junto con su diseño y archivo de idioma, pase por las comprobaciones de manifiesto, composición e idioma. También verifica que el catálogo incorporado coincida con `parts-catalogue.json`.

## Contenido del resumen

| Sección | Contenidos |
|:---|:---|
| `model` | Cuatro grupos de miembros de interfaz, los tipos `leaf` y `assembly`, tipos, y la lista de campos de nivel superior permitidos |
| `assembly` | Claves y sus propietarios, claves derivadas, estructura de roles, desencadenadores de reglas, pasos, lecturas, condiciones, concurrencia, orden de ejecución, el marco de composición, IDs de instancia y alcance |
| `host_answers`, `data_states` | Respuestas del anfitrión, incluyendo el resultado `cancelled`, y los siete estados de datos |
| `events`, `verbs` | Verbos de evento, patrones de nomenclatura DOM, eventos de flujo, formas prohibidas y cada verbo del vocabulario con su carga útil y etiqueta en ruso |
| `page` | El botón `data-sf-action` y tres tipos de slot |
| `look`, `language`, `naming` | Apariencia, jerarquía lingüística, reglas de nomenclatura, prefijos de paquete y nombres reservados |
| `first_paint`, `saving` | Esqueletos y el primer fotograma de una composición, el formato de manifiesto guardado, parcheo y versionado |
| `quality_profile` | Límites para la ventana (300 registros), nodos DOM por registro (30), tiempo de renderizado y profundidad de la cadena de causas (32) |
| `recipes` | Patrones para tareas comunes |
| `do_not` | Prácticas prohibidas |
| `manifest_examples` | Manifestes completos y válidos con un diseño y archivos de idioma. Reutiliza su estructura y proporciona nombres para tu composición. |
| `parts_catalogue` | Partes disponibles, sus interfaces, la bandera `real`, y los ajustes de cadena indicados bajo `words` |
| `source_files` | Ubicaciones del estándar, vocabulario, ejemplos, registro y script de compilación |

## Fragmento de ejemplo

```json
{
  "schema": "simai.smart-component.ai.v2",
  "standard": "simai.smart-component 1.3.14",
  "vocabulary": "simai.smart-vocabulary 1.1.5",
  "events": {
    "declared_as": "the verb (open, saved, change)",
    "request": "<tag>-<verb> (sf-table-open)",
    "fact": "<tag>-<verb>ed (sf-property-view-saved)",
    "no": ["colons", "-intent suffix", "role names in DOM event names", "sf- in a manifest event name"]
  },
  "recipes": [
    {"task": "open a modal from a page button",
     "do": "<button data-sf-action=\"<modal-id>.open\">"}
  ],
  "parts_catalogue": {
    "parts": {
      "sf-search-field": {"real": false, "family": "field",
        "words": ["label", "placeholder"],
        "values": {"query": {"type": "string", "default": ""}},
        "events": {"change": {"carries": {"query": "string"}}},
        "actions": {"reset": {}}}
    }
  },
  "quality_profile": {"window_from_entries": 300, "nodes_per_entry": 30, "cause_chain_depth": 32}
}
```

## Cómo utilizar el resumen

1. **Lee el modelo.** La interfaz pública está compuesta por cuatro listas: configuraciones, valores, eventos y acciones. Utiliza esas listas para determinar qué expone el componente.
2. **Elige piezas del catálogo.** Asocia configuraciones y valores declarados, escucha eventos declarados mediante un verbo, y ejecuta acciones declaradas. Una pieza de pareja ingresa a una composición a través de un `accepts`.
3. **Empieza con un ejemplo.** Elige la composición más parecida de `manifest_examples`, preséntalo con su estructura y adapta sus nombres.
4. **Sigue las recetas.** La sección `recipes` abarca la visualización de registros del servidor, mostrar u ocultar un componente, derivar un total a partir de claves, agregar o eliminar filas, evitar envíos duplicados, mostrar y detener una respuesta en flujo, agregar un componente asociado, navegar entre registros, etiquetar las columnas de una tabla, mostrar un mensaje de error del anfitrión y pasar un puerto a un componente dentro de una composición.
5. **Verifica el resultado contra `do_not`.** Mantén expresiones, bucles y concatenación de cadenas fuera de los manifiestos. Evita `latest` para mutaciones. Declara eventos mediante verbos. Coloca el texto visible para usuarios, opciones fijas y etiquetas de columnas en archivos de idioma. Conecta partes a través de datos de composición y reglas. Desarrolla componentes compartidos en el repositorio de Framework o del paquete responsable.
6. **Revisa el vocabulario.** Elige un verbo de evento desde `verbs`. Introduce un verbo específico de componente solo cuando el vocabulario no tenga una coincidencia adecuada.

## Aplicar un parche al manifiesto

Actualiza un manifiesto con JSON Patch (RFC 6902). La herramienta conserva los bytes del contenido no modificado, por lo que el resultado del diff muestra solo las modificaciones. Antes de cambiar una regla, prueba el ID de la regla en la ruta objetivo:

```json
[
  {"op": "test", "path": "/rules/2/id", "value": "r-open"},
  {"op": "replace", "path": "/rules/2/steps/0/to", "value": {"from": "id"}}
]
```

Si ahora otra regla ocupa esa posición, el parche falla. Ejecuta las comprobaciones habituales del manifiesto después de aplicar un parche.

## Ubicación del resumen

El resumen, la versión estándar completa, el vocabulario y la edición abreviada en ruso se están trasladando a `src/core/contracts/standards/simai.smart-component/<version>/` en `simai/ui-source`.

## Reglas de trabajo

[Trabajando con AI](/es/guide/standards/ai/) cubre la prioridad de origen, las prácticas prohibidas y la presentación de informes para SIMAI Framework. El [Mapa de estándares](/es/guide/standards/map/) describe los requisitos de `simai.ai-development`. Para componentes Smart, también siga estas reglas:

- **Empieza con el contrato.** Lee `component.json` y el resumen en formato máquina antes de llegar a conclusiones a partir del código de implementación o una captura de pantalla.
- **Utiliza la interfaz declarada.** El código de página y proyecto puede usar configuraciones, valores, eventos y acciones del manifiesto, variables CSS públicas y nombres públicos `window.SF` desde la [API en JavaScript](/es/guide/connection/js-api/). Utiliza atributos documentados y los nombres actuales en la marcaje nuevo.
- **Edita los archivos fuente.** Cambia los cinco archivos escritos por el autor en el directorio del componente y vuelve a generar los demás. Consulta [Reglas para autores](/es/guide/smart-components/authors/).
- **Declara las claves de puerto que lee el componente.** Incluye todas las claves en uso y omite las claves especulativas.
- **Preserva los tipos de carga de eventos.** Evita copiar `detail` mediante JSON cuando el payload pueda contener archivos o fechas.
- **Verifica en el navegador.** Prueba el resultado con la versión del Framework fijada por el proyecto. Reporta lo que probaste y lo que aún no está verificado.

## Véase también

- [Nombres y vocabulario compartido ](/es/guide/smart-components/names/) explica los verbos y los términos de datos.
- [Reglas](/es/guide/smart-components/rules/) explican la estructura de reglas descrita en `assembly`.
- [Studio](/es/guide/smart-components/studio/) describe cómo se guardan los manifiestos y cómo se propagan los cambios de nombre.
- [Trabajando con AI](/es/guide/standards/ai/) cubre las reglas generales de desarrollo AI para SIMAI Framework.
