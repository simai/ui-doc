---
title: "Navegación por regiones de la página"
description: "`SF.RegionNavigation` reemplaza solo el contenido al seguir un enlace, conserva la estructura exterior y registra la dirección en el historial. Si la respuesta no coincide con lo esperado, carga toda la página."
---

# Navegación por regiones de la página

Una interfaz de trabajo tiene una **estructura exterior** que rodea al contenido: el menú, el perfil y la cabecera. Al seguir un enlace dentro de ella suele bastar con reemplazar una sola región, la de contenido. El núcleo del Framework ofrece `SF.RegionNavigation`, disponible desde que se ejecuta `core.js`. La página debe activarlo expresamente. El servidor del producto prepara la respuesta de la región y el Framework define el contrato.

## Activación

La página activa la navegación una vez e indica el nombre de la región, su ubicación, la cabecera de la petición y la etiqueta con la revisión de la estructura exterior:

```html
<meta name="shop-shell-revision" content="2026-10-16.3">

<header>…menú y perfil…</header>
<main id="shop-content">
  <h1>Pedidos</h1>
  …
</main>

<script>
  SF.RegionNavigation.enable({
    region: 'content',
    root: '#shop-content',
    header: 'X-Shop-Region',
    revisionMeta: 'shop-shell-revision',
    scope: '/admin'
  });
</script>
```

| Ajuste | Función | Predeterminado |
|:---|:---|:---|
| `region` | Nombre de la región solicitada que el servidor devuelve en la respuesta | `content` |
| `root` | Selector de la región o su elemento en la página | Obligatorio |
| `header` | Nombre de la cabecera de petición. Su valor es el nombre de la región | Obligatorio |
| `revisionMeta` | Nombre del `<meta>` cuyo `content` contiene la revisión de la estructura exterior | Obligatorio |
| `scope` | Prefijo de las rutas que se gestionan mediante esta navegación | `/` |
| `onFullLoad` | Función `(url, reason)` que toma el control en lugar de cargar toda la página | — |

Sin `root`, `header` o `revisionMeta`, la llamada lanza `TypeError`. Al repetir `enable()` se reemplazan los ajustes. El producto elige los nombres de la cabecera y la etiqueta de revisión. El Framework no presupone nombres específicos de un producto.

## Qué enlaces gestiona la navegación

Se intercepta el clic normal con el botón izquierdo en `a[href]`, sin `Ctrl`, `Cmd`, `Shift` ni `Alt`, siempre que la dirección:

- Tenga el mismo origen que la página.
- Esté dentro de `scope`.
- No apunte a un anclaje de la misma página.

Se deja el comportamiento habitual para enlaces con `download` o con `target` distinto de `_self`, enlaces dentro de un elemento con `data-full-load` y clics ya procesados por otro código mediante `preventDefault()`.

```html
<a href="/admin/orders">Pedidos</a>            <!-- se reemplaza la región -->
<a href="/admin/reports" data-full-load>Informes</a> <!-- se carga toda la página -->
```

## Petición y respuesta del servidor

La navegación envía una petición `GET` a la dirección del enlace con las cookies del sitio y dos cabeceras: la indicada en `header` con el valor de `region` y `Accept: application/json`. El servidor devuelve un estado 200 y JSON con el tipo `application/json`:

```json
{
  "region": "content",
  "html": "<h1>Pedidos</h1><shop-order-list></shop-order-list>",
  "title": "Pedidos — Tienda",
  "assets": [
    {"key": "shop.orders", "href": "/assets/orders.css", "kind": "css"},
    {"key": "shop.orders", "href": "/assets/orders.js", "kind": "javascript"}
  ],
  "shell_revision": "2026-10-16.3",
  "url": "/admin/orders?status=new"
}
```

| Campo | Significado |
|:---|:---|
| `region` | Nombre de la región, que debe coincidir con `region` en los ajustes |
| `html` | Marcado de la región como cadena |
| `title` | Título del documento tras la navegación. Opcional |
| `assets` | Recursos opcionales de la región. Cada uno tiene `href`, `kind` (`css` o `javascript`) y, opcionalmente, `key`, que se copia a `data-sf-asset` |
| `shell_revision` | Revisión de la estructura exterior como cadena. Debe coincidir con la del `<meta>` de la página |
| `url` | Dirección que se guarda en el historial. Si falta o pertenece a otro origen, se utiliza la dirección del enlace |

Sin la cabecera de región, la misma URL devuelve una página HTML normal. El servidor incluye el nombre de la cabecera en `Vary` para que la caché distinga el HTML del JSON. Si se requiere iniciar sesión, se conserva la redirección: el navegador la detectará y cargará toda la página.

## Cuándo se carga toda la página

La navegación evita dejar una página a medio reemplazar. Se realiza una carga completa si:

- La revisión recibida no coincide con la de la página, lo que indica que ha cambiado la estructura exterior.
- El estado de respuesta no es 200, hay una redirección o el tipo no es `application/json`.
- La región recibida no coincide, `html` no es una cadena, falta `shell_revision` o `assets` no es una lista.
- Pasan 15 segundos sin respuesta o falla la petición.
- La página no contiene el elemento de la región o el `<meta>` de revisión.

Antes de la carga completa, `document` recibe `sf-region-fallback` con `detail: {url, reason}`. Si se ha definido `onFullLoad`, se llama a esa función y la página permanece en su sitio.

## Qué ocurre durante la navegación

1. `document` recibe el evento cancelable `sf-region-navigate` con `detail: {url, region}`. `preventDefault()` cancela la navegación.
2. Se cancela la petición anterior si sigue pendiente y solo se aplica la última.
3. Si pasan más de 150 ms, la región recibe `aria-busy` y aparece el esqueleto `data-sf-region-loading`. La estructura exterior se conserva.
4. Se cargan las hojas de estilo antes de reemplazar la región para evitar mostrar contenido sin formato.
5. Se guarda la dirección en el historial y se reemplaza el contenido, utilizando View Transitions si el navegador lo admite y el usuario no ha solicitado reducir el movimiento. Los elementos retirados se desconectan y liberan sus rutas, escuchas y temporizadores. `title` proporciona el título del documento.
6. Se cargan los scripts de la región y sus elementos se activan en su sitio.
7. La página se desplaza al principio y el primer `h1` de la región recibe el foco. Se le añade `tabindex="-1"` si no tiene `tabindex`.
8. `document` recibe `sf-region-load` con `detail: {url, region, title}`.

## Cada recurso se carga una sola vez

Los recursos de una región comprenden los `assets` de la respuesta y las etiquetas `<link rel="stylesheet">` y `<script src>` de `html`. La navegación las extrae del marcado y carga cada dirección una sola vez durante la vida de la página. Los recursos presentes no se vuelven a solicitar. Si dos regiones necesitan el mismo archivo, esperan la misma petición. Los `<script>` en línea sin `src` se eliminan sin ejecutarse. Distribuye el código de la región en archivos.

Si un archivo no se carga, la región se muestra igualmente. El componente que lo necesita comunica su propio estado.

## Atrás y Adelante

La navegación marca cada entrada del historial, incluida la inicial. Atrás y Adelante vuelven a solicitar la región con la URL guardada y la reemplazan mediante el mismo proceso. Atrás también recupera la posición de desplazamiento de esa entrada. La navegación gestiona el desplazamiento mediante `history.scrollRestoration = 'manual'`.

## Control desde el código

| Miembro | Función |
|:---|:---|
| `enable(options)` | Activa la navegación y devuelve `true` |
| `navigate(url)` | Navega como al seguir un enlace. La promesa se resuelve con `true` si se reemplaza la región y `false` si se cancela la navegación o se carga toda la página. Si la navegación no está activada, abre la URL normalmente |
| `disable()` | Retira las escuchas de clics e historial y cancela la petición pendiente |
| `enabled` | `true` mientras la navegación está activa |

| Evento | `detail` | Cuándo |
|:---|:---|:---|
| `sf-region-navigate` | `{url, region}` | Antes de la petición. Cancelable |
| `sf-region-load` | `{url, region, title}` | Tras reemplazar la región, cargar los scripts y enfocar el título |
| `sf-region-fallback` | `{url, reason}` | Antes de cargar toda la página |

Los tres eventos se emiten en `document`.

## Véase también

- [Fragmentos de interfaz](/es/guide/layouts/building/interface-fragments/): qué contiene una región y cómo se liberan sus recursos.
- [Tipos de valor de las rutas](/es/guide/layouts/reference/value-types/): `navigation` para navegar dentro de una región.
- [Cómo funciona Loader](/es/guide/connection/loader/): cuándo está disponible cada `SF.*`.
- [Fragmentos de interfaz (`simai.interface-fragment`)](/es/guide/standards/map/): requisitos `region-navigation` y `full-load-fallback`.
