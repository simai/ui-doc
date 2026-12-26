---
title: "Qué es un estándar"
description: "Qué es un estándar de Framework, en qué se diferencia del resto de la documentación y en qué formato se escribe."
---

# Qué es un estándar

Este capítulo explica qué es un estándar de Framework y el formato común que se usa para documentarlo.

## Qué es un estándar

Un **estándar** es un conjunto de requisitos que especifica las condiciones que deben cumplirse, con independencia de cómo se implementen. Permite que el componente, la aplicación y las pruebas utilicen los mismos requisitos y comprueben su cumplimiento sin ambigüedad.

### Qué abarca un estándar

Un estándar solo incluye requisitos independientes de la implementación: dos instancias en una página tienen identificadores distintos, cada cambio incluye una revisión o un nombre anterior se retira según un calendario.

Los nombres de eventos, las clases CSS, los anchos de columna y otros detalles específicos se documentan en la página del componente.

Un estándar de Framework contiene entre 15 y 20 requisitos. Framework comprueba este límite. Superarlo indica que el estándar incluye detalles de implementación.

### En qué se diferencia del resto de la documentación

1. **Un estándar publicado es inmutable.** Sus bytes no se modifican. Las correcciones se publican en una versión nueva y la anterior sigue disponible.
2. **Un estándar se fija por su hash.** Quien depende de él identifica la versión y el SHA-256 de sus bytes exactos. Una dirección por sí sola no basta.
3. **El estándar tiene dos representaciones.** La documentación ofrece una página para las personas y un archivo JSON en formato `standard-contract` para los programas. El sitio publica estos archivos en `/ai/standards/<id>/<version>/standard.json`. La fuente de referencia es el código fuente de Framework (`contracts/standards/`). Si hay discrepancias, prevalecen los bytes de ese directorio.

### Quién demuestra la conformidad

Cada componente o aplicación demuestra que cumple el estándar mediante pruebas o justificando expresamente cómo satisface cada requisito.

### Véase también

- [Formato de un estándar: Standard Contract](#formato-de-un-estándar-standard-contract) describe el formato común.
- [Mapa de estándares](/es/guide/standards/map/) reúne los estándares de Framework.
- [Ciclo de vida de los cambios y compatibilidad](/es/guide/connection/change-lifecycle/) explica cómo se retiran los nombres anteriores.

## Formato de un estándar: Standard Contract

**Standard Contract** (`standard-contract`) es el formato común de todos los estándares de Framework. Una misma comprobación puede leer cualquier estándar y verificar sus campos, requisitos y dependencias sin ambigüedad.

El proyecto AI First define y mantiene el formato. Framework conserva una copia fijada del esquema (`contracts/standards/standard-contract-1.0.schema.json`) y registra la revisión de origen y el hash de la copia. Así puede comprobar los estándares sin depender del repositorio externo. El sitio publica [el mismo esquema](/ai/standards/standard-contract/1.0.0/standard.schema.json).

### Estructura del archivo

Cada estándar se distribuye en un archivo de contrato. Estos campos son obligatorios:

| Campo | Contenido |
| :--- | :--- |
| `format`, `formatVersion` | Nombre del formato, siempre `standard-contract`, y su versión |
| `id` | Identificador, por ejemplo `simai.composite-component` |
| `version` | Versión completa del estándar: `<mayor>.<menor>.<parche>` |
| `title` | Título |
| `appliesTo` | Ámbito de aplicación, por ejemplo `simai.framework.component` o `simai.framework.composite-component` |
| `requirements` | Lista de requisitos |

Campos opcionales:

- `extends`, `uses` y `references`: relaciones con otros contratos (véase [Relaciones entre estándares](#relaciones-entre-estándares)).
- `specification`: referencia al esquema del propio formato.
- `extensions`: información sobre el responsable y la edición.

La ruta del archivo debe coincidir con su identificador y versión: `contracts/standards/<id>/<version>/standard.json`.

### Requisitos y niveles

Cada requisito tiene un identificador, un nivel, un enunciado y un método de verificación. En este ejemplo, el contrato exige que cada operación de escritura incluya la última revisión que vio el cliente:

```json
{
  "id": "mutation-carries-revision",
  "level": "must",
  "text": "Every mutation carries the revision the client last saw…",
  "verification": "manual"
}
```

Niveles de los requisitos:

| Nivel | En español | Significado |
| :--- | :--- | :--- |
| `must` | obligatorio | Su incumplimiento implica que el componente no es conforme |
| `should` | recomendado | Se admite una excepción si se explica el motivo en la documentación del componente |
| `may` | opcional | Una posibilidad permitida, sin obligación de utilizarla |

Métodos de verificación:

- `manual`: el autor explica cómo cumple el requisito.
- `equals`: una comprobación automática verifica que la propiedad `property` tenga el valor `value`. Este método solo se usa para requisitos obligatorios.

El campo `guidance` indica dónde se garantiza el requisito en el código. Por ejemplo: «Framework: held by tests/change-lifecycle.contract.test.mjs».

### Relaciones entre estándares

| Relación | Significado | Obligaciones |
| :--- | :--- | :--- |
| `extends` | Herencia | El estándar derivado debe cumplir todos los requisitos del padre, sin anularlos ni repetirlos |
| `uses` | Dependencia de otro contrato, como un esquema, una política o una gramática | Se fijan los bytes del contrato, sin heredar sus requisitos |
| `references` | Material de referencia | Ninguna |

Reglas de las referencias:

- Toda referencia en `extends` debe incluir una ruta y un SHA-256.
- La ruta es opcional en `uses` y `references`. Si se incluye, debe acompañarse de su hash. No se acepta una referencia a un archivo local sin hash.

### Fijar un estándar por su hash

La regla principal del formato es que **el consumidor fija el estándar mediante una copia local con su ruta y SHA-256**. Conservar solo la dirección deja incompleto el contexto normativo: más adelante esa dirección podría devolver otros bytes.

Framework añade tres reglas:

1. **Un estándar vigente solo fija copias inmutables.** Las dependencias se guardan en `contracts/standards/pinned/`, separadas de los archivos de trabajo. De otro modo, el siguiente cambio en un esquema de trabajo invalidaría el estándar publicado.
2. **La versión fijada coincide con la que declara el archivo.** Los esquemas utilizan `x-simai-version` y los archivos de bloqueo, `version`. Se rechaza toda referencia que asigne el mismo número de versión a dos archivos distintos.
3. **El historial conserva los bytes publicados.** Una edición sustituida sigue en `contracts/standards/history/<id>/<version>/standard.json`, por lo que la referencia de quien la fijó sigue siendo válida.

Por eso, la versión de un estándar también cambia cuando solo se modifican los bytes fijados de una dependencia y se mantiene el texto de los requisitos.

### Cómo se verifica el formato

La prueba `tests/standards.contract.test.mjs` forma parte del [control del responsable](/es/guide/standards/framework-checks/#control-del-responsable). Lee cada archivo de contrato y comprueba:

- que cumpla la copia fijada del esquema y no incluya campos adicionales;
- que la ruta corresponda al identificador y a la versión;
- que cada requisito tenga un identificador único y un nivel válido;
- que haya entre 15 y 20 requisitos;
- que coincida el hash de cada archivo fijado, recalculado a partir de sus bytes;
- que el estándar derivado solo se aplique a los tipos cubiertos por el padre y no repita los requisitos heredados;
- que el estándar vigente solo fije archivos de `pinned/` y que el historial conserve las versiones publicadas;
- que esté documentado el origen de la copia del esquema.

### Véase también

- [Qué es un estándar](#qué-es-un-estándar) explica los principios básicos.
- [Mapa de estándares](/es/guide/standards/map/) muestra qué estándares utilizan este formato.
- [Control del responsable](/es/guide/standards/framework-checks/#control-del-responsable) describe el proceso que incluye la verificación del formato.
