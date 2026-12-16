---
title: "Versiones y huellas"
description: "Un mismo documento produce el mismo JSON normalizado y la misma huella en Node.js, el navegador y PHP."
---

# Versiones y huellas

- El **formato** se identifica por el nombre en `schema` (`simai.composition.document`, `simai.composition.recipe`, etc.) y la versión principal. Una ampliación compatible no cambia esos valores. La versión principal cambia cuando las reglas del formato dejan de ser compatibles (consulta [Nombres y versiones](/es/guide/standards/map/)).
- La huella SHA-256 (`digest`) identifica el **contenido concreto**. Cualquier cambio de contenido modifica la huella.
- Las huellas de ejecución de la lista de dependencias permiten comprobar la **reproducibilidad**: identifican el contrato, el registro de tipos y el renderizador. El número de versión de un paquete no basta para verificarla.

La normalización de un documento produce el mismo JSON y la misma huella en Node.js, en el navegador y en PHP. El paquete normativo fija las reglas de la forma canónica, incluido el orden de las claves, los números y el escape.

En la lista de dependencias, las huellas de ejecución acompañan a la huella del documento:

```json
{
  "schema": "simai.composition.dependencies.v1",
  "documentDigest": "sha256:resultado-normalizado",
  "executionContract": {
    "contractDigest": "sha256:contrato",
    "registryDigest": "sha256:registro-de-tipos",
    "rendererDigest": "sha256:renderizador"
  }
}
```

Guarda el identificador de formato (`schema`) y la lista de dependencias junto con el resultado. La versión principal solo cambia al introducir reglas incompatibles. La huella cambia con cualquier modificación del contenido. Para comprobar estos valores se usan los contratos legibles por máquina.

Reglas para modificar el contrato:

- Añadir una función opcional puede ser compatible.
- Eliminar un tipo, un slot o un valor permitido requiere una nueva versión del contrato y un plan para transformar los datos existentes.
- El proyecto fija una distribución concreta del Framework (consulta [Cómo fijar una versión](/es/guide/connection/versions/)). Al actualizar, ejecuta primero los casos de referencia y activa el nuevo resultado cuando los supere.
