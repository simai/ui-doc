---
title: "Actualizar un bloque"
description: "SF.FragmentRefresh actualiza un bloque, como un gráfico, una tabla o un contador, mediante sus propios enlaces y formularios. El resto de la página permanece en su sitio. Los enlaces también funcionan sin JavaScript."
---

# Actualizar un bloque

Las páginas de trabajo suelen incluir bloques con controles propios: un gráfico con un selector de semana o mes, una tabla con filtro o un contador. Al pulsar un enlace del bloque basta con actualizar esa parte. `SF.FragmentRefresh`, del núcleo del Framework, lo hace según el estándar de [fragmentos de interfaz](/es/guide/layouts/building/interface-fragments/) (`simai.interface-fragment` 1.1.1, contrato 1).

El producto declara el bloque en el marcado sin escribir código específico. Sus enlaces y formularios siguen siendo elementos `<a href>` y `<form method="get">` normales. Sin JavaScript se carga la página con los parámetros correspondientes.

## Activación

La estructura principal de la página activa la actualización una sola vez:

```html
<script>
  SF.FragmentRefresh.enable({scope: '/admin'});
</script>
```

| Ajuste | Función | Predeterminado |
|:---|:---|:---|
| `scope` | Prefijo de las rutas que se pueden actualizar | `/` |
| `onFullLoad` | Función `(url, reason)` que sustituye a la carga completa | — |
| `timeoutMs` | Tiempo máximo de espera en milisegundos | `10000` |

| Miembro | Función |
|:---|:---|
| `enable(options)` | Activa la actualización de bloques. Si se llama de nuevo, reemplaza los ajustes. |
| `disable()` | La desactiva y cancela las peticiones pendientes. |
| `refresh(element, url, {history})` | Actualiza desde un script el bloque en la dirección indicada. `history` admite `push` (predeterminado), `replace` o `none`. |
| `contract` | `1`, versión del contrato que entiende el núcleo. |
| `enabled` | `true` mientras esté activa la actualización. |

El objeto está disponible al terminar de ejecutarse `core.js`, desde `core.runtime` 1.69.0. Permanece inactivo hasta llamar a `enable()`.

## Marcado del bloque

```html
<section data-sf-fragment="env.load-history"
         data-sf-fragment-keys="period scale"
         data-sf-fragment-mode="data"
         data-sf-fragment-contract="1">
  <nav aria-label="Período">
    <a href="?period=7d">Semana</a>
    <a href="?period=30d">Mes</a>
  </nav>
  <nav data-sf-fragment-history="replace" aria-label="Escala">
    <a href="?scale=linear">Lineal</a>
    <a href="?scale=log">Logarítmica</a>
  </nav>
  <sf-chart-line data-sf-fragment-part="network"></sf-chart-line>
  <script type="application/json" data-sf-fragment-data>{"parts": {"network": {"data": []}}}</script>
</section>
```

| Atributo | Función |
|:---|:---|
| `data-sf-fragment` | Nombre del bloque, único en la página y con un punto, por ejemplo `env.load-history`. |
| `data-sf-fragment-keys` | Parámetros de URL del bloque separados por espacios. Se admiten hasta 16. |
| `data-sf-fragment-mode` | `data`: el servidor devuelve los datos de cada parte del bloque. `html`: devuelve el marcado del bloque completo. |
| `data-sf-fragment-contract` | `1`, la versión del contrato. |
| `data-sf-fragment-reads` | Parámetros de otro bloque de los que depende este. Opcional. |
| `data-sf-fragment-port` | Puerto de datos con el formato `<estándar>@<versión mayor>`. Opcional. |
| `data-sf-fragment-part` | Parte del bloque que recibe los campos del servidor en modo `data`. |
| `<script type="application/json" data-sf-fragment-data>` | Datos iniciales del bloque en modo `data`. Tienen el mismo formato que la respuesta del servidor. |
| `data-sf-fragment-history="replace"` | Los enlaces del grupo reemplazan la entrada actual del historial. |
| `data-sf-fragment-sets` | Parámetros que establece el enlace o el grupo cuando no se pueden deducir de sus enlaces. |
| `data-full-load` | El enlace o formulario dentro del bloque carga toda la página. |

Cada parámetro de URL tiene un único propietario. Si dos bloques declaran el mismo parámetro o nombre, ambos recuperan el comportamiento normal: sus enlaces cargan toda la página, se registra un solo error en la consola y el documento recibe `sf-fragment-conflict`.

## Qué enlaces se actualizan

El núcleo solo intercepta un enlace o un formulario `GET` del bloque cuando la URL tiene el mismo origen y ruta que la página y solo difiere en los parámetros declarados por este u otros bloques. El fragmento de la URL no cuenta. Los parámetros sin propietario pertenecen a la página. Los cambios de esos parámetros, otras rutas, `POST`, `Ctrl`, `Cmd`, `Shift`, `Alt`, `target`, `download` y `data-full-load` quedan a cargo del navegador o de la [navegación por regiones](/es/guide/layouts/building/region-navigation/).

## Petición y respuesta del servidor

El núcleo envía una petición `GET` a la URL del enlace, conservando los parámetros actuales de los demás bloques. Incluye `X-SIMAI-Fragment: <nombre del bloque>`, `X-SIMAI-Fragment-Mode: data` o `html`, y `X-SIMAI-Fragment-Contract: 1`. El servidor devuelve el estado 200 sin redirección, repite `X-SIMAI-Fragment` y `X-SIMAI-Fragment-Contract`, incluye ambas cabeceras en `Vary` y establece `Cache-Control: private, no-store`.

En modo `data`, la respuesta es JSON de hasta 256 KB:

```json
{
  "fragment": "env.load-history",
  "contract": 1,
  "state": "populated",
  "url": "/admin/servers/12?period=30d&scale=linear",
  "keys": {"period": "30d"},
  "parts": {"network": {"data": []}}
}
```

- `state` admite `populated`, `empty` o `no-access`. El bloque recibe `data-sf-fragment-state` y las partes que no tienen estado propio reciben `data-state`.
- `url` y `keys` indican la dirección que aplicó el servidor. El núcleo actualiza la barra de direcciones con ella.
- `parts` solo contiene las partes del bloque y sus campos: propiedades del elemento o atributos `data-*`.

En modo `html` se devuelve el elemento exterior completo, con una sola raíz y el mismo nombre de bloque.

Primero se valida la respuesta completa y después se dibuja en un solo paso. A continuación se añade la dirección al historial o se sustituye la entrada actual si el grupo tiene `data-sf-fragment-history="replace"`. El desplazamiento y el foco del enlace pulsado se conservan. `aria-current` pasa a los enlaces correspondientes a los valores aplicados.

## Espera y errores

- Solo se admite una petición por bloque. Una nueva cancela la anterior y se descartan las respuestas tardías.
- Después de 150 ms aparece un esqueleto dentro del bloque que conserva su altura.
- Un fallo de red, una espera superior a 10 segundos o una respuesta 5xx muestran un estado de error con un botón de reintento (`sf-fragment-error`).
- Una respuesta 4xx, una redirección, una cabecera de confirmación ausente o incorrecta, un nombre, raíz, parte, puerto o contrato distinto, un tipo de contenido incorrecto o un JSON inválido provocan una carga completa de la URL. `sf-fragment-fallback` indica el motivo. Así el servidor puede mostrar el inicio de sesión, la denegación de acceso o la página no encontrada. Nunca se dibuja medio bloque.
- El contrato 1 no admite actualizaciones periódicas.

## Bloques relacionados, Atrás y Adelante

Al cambiar sus parámetros, un bloque emite `sf-fragment-parameters`. Cada bloque que los lea (`data-sf-fragment-reads`) se actualiza con su propia petición. Solo el propietario de los parámetros registra la dirección una vez.

Si dos entradas del historial difieren únicamente en parámetros de bloques, Atrás y Adelante actualizan esos bloques sin recargar la página. El núcleo marca sus propias entradas y deja intactas las creadas por el producto.

## Eventos

| Evento | Cuándo se emite | `detail` |
|:---|:---|:---|
| `sf-fragment-refresh` | Antes de la petición. Cancelable | `{fragment, url, mode}` |
| `sf-fragment-load` | El bloque se ha dibujado | `{fragment, url, mode, state}` |
| `sf-fragment-error` | Estado de error con opción de reintento | `{fragment, url, reason}` |
| `sf-fragment-fallback` | Se va a cargar la página completa en lugar de actualizar el bloque | `{fragment, url, reason}` |
| `sf-fragment-parameters` | Han cambiado los parámetros del bloque | `{type: 'parameters-changed', value, fragment}` |
| `sf-fragment-conflict` | Dos bloques declaran el mismo parámetro o nombre | `{kind, name, ids}` |

## Temas relacionados

- [Navegación por regiones de la página](/es/guide/layouts/building/region-navigation/): reemplazar toda la región de contenido.
- [Fragmentos de interfaz](/es/guide/layouts/building/interface-fragments/): estándar al que pertenece el bloque.
