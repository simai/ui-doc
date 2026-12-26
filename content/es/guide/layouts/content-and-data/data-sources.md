---
title: "Entradas y fuentes de datos"
description: "Un Recipe declara entradas y vinculaciones a fuentes de datos. Los accesos a la base de datos o a la API corresponden al proyecto."
---

# Entradas y fuentes de datos

Este capítulo explica cómo declara sus entradas un Recipe y cómo guarda un nodo de Document la relación con su fuente de datos.

## Entradas de Recipe

Un Recipe **declara** las entradas que necesita. El acceso a una base de datos o API queda fuera del Recipe. Hay tres tipos de entrada:

- `parameter`: un valor sencillo sin fuente externa.
- `setting`: un ajuste del sitio, de una sección o de una página.
- `content`: contenido.

Cada entrada tiene un esquema de valores. Los ajustes y el contenido también especifican en `expectedOrigin` el propietario, el nombre y, cuando procede, la revisión del origen esperado.

```json
"body": {
  "kind": "content",
  "schema": {"type": "array"},
  "expectedOrigin": {"owner": "example/content", "ref": "article.demo", "revision": "108"}
}
```

El valor predeterminado de una entrada debe ser un literal ya resuelto.

Utiliza entradas cuando los textos, las tarjetas o los ajustes procedan de una base de datos, de la API del proyecto o de un gestor de contenidos. El proyecto comprueba los permisos y proporciona al Framework una [instantánea de entradas](/es/guide/layouts/content-and-data/snapshots-and-cache/#instantánea-de-entradas) de confianza. Mantén fuera del Recipe los tokens, el SQL, las direcciones privadas y las consultas preparadas.

## Vinculaciones a una fuente

Cuando el contenido de un nodo procede de una fuente externa, el nodo conserva una **vinculación** (`bindings`). En el Recipe se escribe de forma abreviada como `{input, target}`. En el Document final se convierte en un registro completo de procedencia:

```json
"bindings": [{"owner": "project/catalog", "ref": "products", "target": "items", "revision": "42"}]
```

La vinculación identifica el conjunto de datos que respalda al nodo: propietario (`owner`), nombre del conjunto (`ref`), campo de destino (`target`) y revisión. La vinculación no carga datos ni concede acceso. `normalize()` reúne las vinculaciones del documento en una lista de dependencias.

El proyecto solo transmite el valor después de comprobar el acceso. El Framework verifica el ámbito, la procedencia, la revisión y la huella. Una denegación de acceso produce un error, no equivale a un valor ausente. En tal caso no se genera un Document parcial.
