---
title: "Inicio rápido"
description: "Para crear tu primera página no necesitas instalar paquetes, configurar un compilador ni desarrollar un backend."
---

# Inicio rápido

Para crear tu primera página solo necesitas un navegador, un editor y cualquier servidor HTTP local. Los archivos de Framework se cargan desde una CDN, sin instalar paquetes ni configurar compiladores o un backend. La página debe estar codificada en UTF-8: SIMAI Framework solo admite esta codificación; otras (por ejemplo, windows-1251) no son compatibles.

## Una página con Core

Este ejemplo muestra una página mínima con estilos, tokens, utilidades y un componente basado en clases.

Crea una carpeta vacía y guarda en ella `index.html`. La página carga Framework desde una CDN utilizando el paquete npm `@simai-studio/ui`. El ejemplo fija la versión `ui-87018fb0417e`: las tres direcciones especifican la versión del paquete `5.20261213.2224`, correspondiente a esa distribución. Para elegir otra, cambia la versión en las tres direcciones. Consulta [Fijar una versión](/es/guide/connection/versions/).

```html
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Primera página con SIMAI Framework</title>
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.css">
</head>
<body>
  <main class="p-4">
    <article class="p-4 bg-surface-container radius-2">
    <h1 class="sf-h-2 m-bottom-2">SIMAI Framework está listo</h1>
      <p class="sf-body-medium color-on-surface">
      Los estilos, los tokens y las utilidades funcionan.
      </p>
      <button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
      <span class="sf-button-text-container">Botón basado en clases</span>
      </button>
    </article>
  </main>

  <script>window.SF_BOOT_CONFIG = {preloader: {enabled: false}};</script>
  <script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
  <script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.js"></script>
</body>
</html>
```

Inicia el servidor desde esta carpeta:

```bash
python3 -m http.server 8080
```

Abre `http://localhost:8080`. Debes ver una tarjeta con espaciado, fondo, esquinas redondeadas, tipografía de Framework y un botón.

Las clases del ejemplo pertenecen a distintos [niveles de Framework](/es/guide/introduction/levels/#niveles-de-framework): `p-4`, `radius-2` y `bg-surface-container` son utilidades; `sf-h-2` y `sf-body-medium`, tipografía de Core; y `sf-button`, un componente. Un botón basado en clases necesita cuatro clases: la raíz `sf-button`, la apariencia (`sf-button--default` u opciones como `tonal`, `outline` y `ghost`; consulta [Apariencia de los botones](/es/components/actions/buttons/#apariencia)), el **esquema** (`sf-button--primary`) y el tamaño (`sf-button--size-1`). La etiqueta va en `<span class="sf-button-text-container">`. Sin clase de esquema, el botón no recibe colores. La hoja de estilos de Core incluye la tipografía. El Loader detecta las clases de las utilidades y del componente en la página y carga los módulos necesarios.

La línea `window.sfPath` es opcional. Sin ella, el núcleo deduce la carpeta `distr/` de la dirección de su propio script, por lo que usará la misma versión del paquete. El ejemplo la declara para mostrar de dónde se cargarán los módulos. Consulta [Configuración global](/es/guide/connection/project-setup/#configuración-global).

La página carga los archivos legibles `core.css` y `core.js`. El Loader utiliza los archivos minificados de las utilidades y los componentes. El paquete npm solo contiene los módulos minificados, por lo que la página funciona con `?sf-debug` pero sigue utilizando esos módulos. Para disponer de las versiones legibles, utiliza una copia propia de la distribución. Consulta [Archivos minificados](/es/guide/connection/loader/#archivos-minimizados). La línea `<link rel="icon" href="data:,">` evita una respuesta `404` en la consola al solicitar el icono del sitio.

`window.SF_BOOT_CONFIG = {preloader: {enabled: false}}` desactiva el indicador de carga solo en este ejemplo. Así la tarjeta aparece de inmediato, sin indicador entre la apertura y `sf-loader-ready`. En un proyecto real puedes omitir la línea para conservar el comportamiento predeterminado: el indicador aparece cuando la carga tarda más de 300 ms. Consulta [Qué ocurre al abrir una página](/es/guide/connection/loader/#qué-ocurre-al-abrir-una-página).

## Comprobar la instalación

En las herramientas de desarrollo del navegador, comprueba lo siguiente:

- La pestaña Red no muestra errores `404`. Los archivos de Framework proceden de `cdn.jsdelivr.net/npm/@simai-studio/ui@<versión>`.
- La consola no muestra errores de carga ni advertencias sobre la rama `main` sin fijar.
- La expresión `window.SF?.Loader` devuelve el Loader en lugar de `undefined`.

## Primera visita con una CDN

Al abrir la página por primera vez, el navegador descarga muchos archivos pequeños de la CDN. Los componentes Smart pueden tardar unos segundos en aparecer. En las visitas posteriores se utiliza la caché del navegador y la demora es mínima. Para un proyecto en producción, aloja tú mismo los archivos de Framework. Consulta [CDN o copia propia](/es/guide/connection/project-setup/#cdn-o-copia-propia).

## Añadir componentes Smart

Los componentes Smart están en `distr/smart/` dentro de la misma distribución. El Loader los localiza mediante `window.sfPath`. Basta con añadir esta etiqueta al ejemplo [Una página con Core](#una-página-con-core):

```html
<sf-button text="Guardar" scheme="primary" size="1"></sf-button>
```

Al detectar `<sf-button>`, el Loader carga el botón Smart, el componente de botón del que depende su apariencia y la base compartida por todos los componentes Smart (un archivo por página). Consulta [Base compartida de los componentes Smart](/es/guide/connection/loader/#base-compartida-de-los-componentes-smart). Para usar una distribución propia, consulta el [orden de carga](/es/guide/connection/project-setup/#orden-de-carga). Para elegir entre npm, CDN o archivos locales, consulta [CDN o copia propia](/es/guide/connection/project-setup/#cdn-o-copia-propia). Para ampliar la instalación, consulta [Paquetes de componentes](/es/guide/connection/loader/#paquetes-de-componentes). Para fijar o actualizar la versión, consulta [Fijar una versión](/es/guide/connection/versions/) y [Actualizar un proyecto](/es/guide/connection/updating/#actualizar-un-proyecto).

## Probar sin crear un proyecto

En [SIMAI Playground](https://play.simai.io/) puedes abrir un ejemplo, modificar sus clases y ver el resultado de inmediato en el navegador. Este paso es opcional. La página anterior basta para incorporar Framework a un proyecto.
