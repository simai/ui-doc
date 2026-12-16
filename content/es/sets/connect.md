---
title: "Conectar un conjunto"
description: "Para conectar un conjunto, añade data-sf-sets al script del núcleo de SIMAI Framework. Puedes fijar la versión, indicar varios conjuntos o usar tu propia URL."
---

# Conectar un conjunto

Añade el atributo `data-sf-sets` con el nombre del conjunto al script del núcleo de SIMAI Framework. El Loader elige una versión compatible del conjunto y carga solo sus componentes presentes en la página.

El Loader admite `data-sf-sets` a partir de SIMAI Framework `5.20261103.2154` (`core.runtime` 1.25.0).

## Conexión en una línea

Este ejemplo conecta el conjunto de efectos a SIMAI Framework `5.20261213.2224` y añade un efecto a la página:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.min.css">
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.min.js" data-sf-sets="effects"></script>

<sf-effect effect="aurora-curtain" speed="200"></sf-effect>
```

En tu proyecto, sustituye `5.20261213.2224` por la versión de `@simai-studio/ui` fijada para el proyecto (consulta [Versiones](/es/guide/connection/versions/)): `5.20261103.2154` o posterior. El Loader consulta el catálogo de versiones y elige la más reciente del conjunto que sea compatible con tu SIMAI Framework. En este ejemplo encuentra `effects` 1.0.0 y lo carga desde jsDelivr.

## Fijar la versión del conjunto

Para cargar siempre la misma versión, escribe el número después del nombre, separado por `@`:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="effects@1.0.0"></script>
```

Cuando fijas la versión, el Loader obtiene el conjunto directamente del paquete npm `@simai-studio/effects@1.0.0` sin consultar el catálogo. Esta es la forma de conectarlo en producción: la versión solo cambia cuando la actualizas en el proyecto.

## Varios conjuntos

Separa los nombres con espacios. Puedes indicar una versión distinta para cada conjunto:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view chat@1.1.1"></script>
```

Si un conjunto depende de otro, declara ambos en la página. Por ejemplo, el chat utiliza componentes de `view` para mostrar las conversaciones. El Loader no añade por sí solo el segundo conjunto.

## Usar tu propia URL

También puedes servir el conjunto desde tu servidor o una copia local. Indica su URL en `SF_BOOT_CONFIG` antes de cargar el script del núcleo:

```html
<script>
  window.SF_BOOT_CONFIG = {packages: {effects: '/assets/sets/effects/dist/smart'}};
</script>
<script src=".../distr/core/js/core.min.js"></script>
```

En `SF_BOOT_CONFIG.packages` puedes declarar el conjunto de cualquiera de estas formas:

| Declaración | Significado |
| :--- | :--- |
| `effects: true` | Versión elegida en el catálogo, como con `data-sf-sets="effects"` |
| `effects: '1.0.0'` | Versión concreta del paquete npm, sin consultar el catálogo |
| `effects: '/assets/sets/effects/dist/smart'` | El conjunto se encuentra en esta URL |

Si declaras el conjunto tanto en `SF_BOOT_CONFIG` como en `data-sf-sets`, prevalece `SF_BOOT_CONFIG`.

## Resolución de problemas

Si falla la conexión de un conjunto, los demás componentes siguen funcionando. El Loader muestra una advertencia en la consola del navegador.

| Problema | Resultado |
| :--- | :--- |
| El conjunto no está declarado en la página | Sus etiquetas quedan sin definir. `SF.package('effects')` devuelve un error e indica la línea que debes añadir. |
| El catálogo no incluye el conjunto o ninguna versión es compatible con el SIMAI Framework de la página | El Loader explica el motivo y no carga sus componentes. Fija una versión compatible o indica tu propia URL. |
| El valor de `data-sf-sets` no es un nombre de conjunto | El Loader omite el valor y muestra una advertencia. |
| No se han podido cargar los archivos del conjunto | El Loader indica la URL y no carga los componentes. |
| Falta un conjunto del que depende el declarado | En modo de depuración (`?sf-debug`), el Loader indica qué conjunto falta. |
