---
title: "Efectos de fondo"
description: "Fondos animados para una región de la página: manifiesto `effect.json`, esquemas, modos de tema, módulo con `mount`, catálogo con verificación de integridad, uso desde el marcado o `SF.Effects` y pruebas."
---

# Efectos de fondo

Un **efecto de fondo** es un fondo animado que se dibuja en una región concreta: la mitad ilustrada de una pantalla de acceso, el fondo de un bloque grande o una escena que se ve a través de varias tarjetas. Consta de un manifiesto `effect.json` y un módulo JavaScript. El producto utiliza el manifiesto para incluir el efecto en una lista, describirlo y generar el formulario de ajustes sin ejecutar su código. El estándar [`simai.effect` 1.5.0](#requisitos-del-estándar) define las reglas. El Framework aporta el esquema del manifiesto, `SF.Effects` en el núcleo y las pruebas. Los efectos listos para usar están en el [catálogo](#catálogo-de-efectos). El producto los instala, los activa y guarda sus ajustes.

## Manifiesto

```json
{
  "schema": "simai.effect",
  "schema_version": 1,
  "id": "sample-dots",
  "version": "1.0.0",
  "label": {"es": "Puntos", "en": "Dots"},
  "entry": "sample-dots.js",
  "surfaces": ["sign-in", "hero"],
  "schemes": ["dark", "light"],
  "capabilities": ["windows"],
  "settings": [
    {"key": "count", "type": "integer", "label": {"es": "Número de puntos"}, "default": 24, "min": 4, "max": 200},
    {"key": "speed", "type": "number", "label": {"es": "Velocidad"}, "default": 1, "min": 0.25, "max": 4, "step": 0.25},
    {"key": "shape", "type": "choice", "label": {"es": "Forma"}, "default": "round",
      "options": [{"value": "round", "label": {"es": "Círculo"}}, {"value": "square", "label": {"es": "Cuadrado"}}]}
  ],
  "needs": {"network": false}
}
```

| Campo | Obligatorio | Descripción |
|:---|:---|:---|
| `schema` | Sí | Nombre del formato `simai.effect` junto con `"schema_version": 1`. También se admite `simai.effect.v1`, sin necesidad de `schema_version` |
| `schema_version` | Con `simai.effect` | `1` |
| `id` | Sí | Nombre del efecto. Una letra latina minúscula seguida de entre 1 y 40 letras minúsculas, dígitos o guiones |
| `version` | Sí | Versión del efecto en formato `<mayor>.<menor>.<parche>` |
| `label` | Sí | Etiqueta por idioma, por ejemplo `{"es": "…", "en": "…"}`, de hasta 200 caracteres |
| `author` | No | Nombre del autor, hasta 200 caracteres |
| `homepage` | No | Página en la que el autor presenta el efecto. URL `http` o `https` sin credenciales |
| `interactive` | No | Con `true`, los nodos del efecto reciben eventos de puntero, pulsaciones, rueda y toques en las zonas que no cubre el contenido. Si se omite o vale `false`, la región no recibe eventos de puntero |
| `entry` | Sí | Archivo `.js` o `.mjs` del módulo junto al manifiesto |
| `styles` | No | Hasta ocho archivos `.css` junto al manifiesto |
| `preview` | No | Imagen `.png`, `.jpg`, `.jpeg` o `.webp` del esquema predeterminado para mostrar en listas |
| `surfaces` | Sí | Regiones de la página en las que se puede elegir el efecto, por ejemplo `sign-in` |
| `schemes` | No | Esquemas para los que se ha diseñado el efecto: `dark`, `light` o ambos. El primero es el **esquema predeterminado**. Si se omite, admite ambos |
| `pair` | No | Efecto que cumple la misma función con el otro esquema. Consulta [Efectos emparejados](#efectos-emparejados) |
| `capabilities` | No | `["windows"]` permite dibujar el efecto en [modo de ventanas](#modo-de-ventanas) |
| `settings` | Sí | Hasta 40 ajustes. Se admite una lista vacía |
| `needs` | Sí | Exactamente `{"network": false}`: el efecto no accede a la red |

El esquema no admite otros campos. La versión 1.3.0 del esquema se distribuye en `ui` (`distr/core/contracts/effect.v1.schema.json`). También acepta manifiestos que omitan `schemes`, `pair` y `capabilities`.

### Efectos emparejados

`pair` identifica el efecto que cumple la misma función con el otro esquema. Solo se declara en efectos de un único esquema. Su pareja debe superar las mismas comprobaciones:

- Si se indica un identificador, se busca en el mismo catálogo y se comprueba la huella SHA-256 del índice antes de ejecutar el efecto.
- Una URL `https://…/effect.json` fuera del catálogo fijado identifica un efecto externo. Solo se ejecuta en un [marco aislado](#efectos-externos-en-un-marco-aislado). Si los efectos externos están desactivados (`foreign: 'refuse'`), se oculta el efecto que requiere esa pareja con el motivo `foreign-pair-needs-sandbox` y se emite `sf-effect-refused`.

Un efecto de confianza nunca carga una pareja no verificada directamente en la página.

## Ajustes

Cada ajuste tiene `key` (una letra latina seguida de hasta 40 letras o dígitos), `type`, `label` y `default`. El valor predeterminado también debe superar la validación del ajuste. `hint`, `unit` y `step` son opcionales.

| `type` | Valor | Requisitos |
|:---|:---|:---|
| `choice` | Un valor de `options` | `options`: lista de `{value, label}` |
| `integer` | Entero dentro de los límites | `min` y `max` |
| `number` | Número dentro de los límites | `min` y `max` |
| `boolean` | Sí o no | — |
| `string` | Cadena de una sola línea | `max`: longitud máxima |
| `text` | Texto de varias líneas | `max`: longitud máxima |
| `color` | Color `#rgb`, `#rrggbb` o `#rrggbbaa` | — |
| `file` | Archivo del sitio: URL o identificador que el producto ya ha validado, o vacío | Ninguno. `accept` permite indicar los tipos de archivo, como `image/webp` |

Un valor fuera de los límites se considera inválido y no se recorta. Un valor guardado solo se convierte cuando su significado es inequívoco: una cadena numérica para un número, o `"1"`, `"0"`, `"true"` y `"false"` para un booleano. El producto genera el formulario a partir de `settings` con su propia vista de registros, sin tener que diseñar uno para cada efecto.

### Ajustes condicionales

Desde `simai.effect` 1.3, un ajuste puede estar visible y leerse solo mientras otro ajuste del mismo efecto tenga uno de los valores declarados:

```json
{"key": "trail", "type": "boolean", "label": {"es": "Rastro"}, "default": false},
{"key": "trailLength", "type": "integer", "label": {"es": "Longitud del rastro"}, "default": 8, "min": 1, "max": 40,
  "when": {"key": "trail", "is": [true]}}
```

- `when.key` identifica otro ajuste. No puede apuntar a sí mismo. `when.is` especifica uno o más valores válidos para ese ajuste (en un `choice`, una de sus opciones). Se permiten cadenas de condiciones, pero no ciclos. `checkEffectManifest` y el paquete de pruebas rechazan las condiciones inválidas.
- Si la condición es falsa, `effectSettings` omite la clave, no consulta su valor guardado ni el predeterminado y no la incluye en `invalid`. El efecto no la recibe en `mount` ni en `update`.
- El formulario muestra solo las claves que devuelve `effectSettings` para los valores actuales y vuelve a consultar la lista cuando cambia alguno. El producto conserva el valor del ajuste oculto y vuelve a leerlo cuando se cumple la condición.

## Esquemas, color y contraste

Cada esquema está diseñado para su fondo: el oscuro para fondos oscuros y el claro para fondos claros. Evita invertir los colores del otro esquema. La región recibe la clase del esquema dibujado (`theme-dark` o `theme-light`) con independencia del tema de la página. El texto y los controles superpuestos toman así los roles de ese tema. La región también recibe `sf-effect-area`, cuyo color de texto es `color: var(--sf-on-surface)`. Por eso el texto sobre un efecto oscuro es claro incluso en una página clara. Si aplicas una utilidad de color a la propia región, esta tiene prioridad. Define tú el fondo visible mientras se carga el efecto o permanece oculto, por ejemplo con `bg-surface` (consulta [Usar otro tema en una región](/es/guide/colour/themes/)).

El efecto se dibuja con **tonos de las paletas**, en formato `--sf-<paleta>-<tono>`, como `--sf-primary-40` o `--sf-neutral-98`. Los tonos reflejan los colores del proyecto y son iguales en todos los temas. El efecto elige los que necesita para cada esquema. Evita dibujar con roles como `--sf-surface` o `--sf-on-surface`: cambian con el tema de la región y no existen si la página no carga las hojas del Framework. Lee los tonos mediante un elemento de prueba temporal para resolver las cadenas de `var()` y `light-dark()`. Define un color de reserva y vuelve a leer los tonos al cambiar el tema o los colores del proyecto (consulta [Primitivas de color y paletas](/es/guide/colour/palettes/)).

Contraste del texto sobre el fotograma más luminoso con los ajustes predeterminados:

| Texto | Rol | Contraste mínimo |
|:---|:---|:---|
| Principal | `--sf-on-surface` | 4.5:1 |
| Secundario | `--sf-on-surface-variant` | 3:1 |

Sobre el efecto, reserva el texto secundario para tamaños grandes: 24 px, o 18.66 px en negrita, como permite WCAG para un contraste de 3:1. El texto pequeño utiliza el rol principal. Quien aumente un ajuste por encima del valor predeterminado deberá comprobar de nuevo el contraste.

Con los ajustes predeterminados debe dibujarse siempre la misma escena. Cuando se necesite aleatoriedad, utiliza una semilla fija o configurada en los ajustes. Usar `Math.random` sin semilla haría que las pruebas de contraste y esquema arrojaran resultados distintos en cada ejecución.

## Módulo del efecto

El módulo exporta una función `mount(host, settings, context)` que devuelve los métodos `update(settings, context)`, `pause()`, `resume()` y `destroy()`. El objeto `context` contiene:

| Campo | Significado |
|:---|:---|
| `reducedMotion` | El usuario ha solicitado reducir el movimiento |
| `locale` | Idioma de la página |
| `scheme` | Esquema de dibujo actual: `dark` o `light` |

```js
export function mount(host, settings, context) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;inline-size:100%;block-size:100%';
  host.append(canvas);
  const ratio = Math.min(globalThis.devicePixelRatio || 1, 2);
  let values = settings;
  let scheme = context.scheme;
  let frame = 0;
  let running = false;
  const paint = () => { /* dibuja un fotograma según values, con los tonos de scheme y la densidad ratio */ };
  const tick = () => { paint(); frame = requestAnimationFrame(tick); };
  const start = () => { if (running || context.reducedMotion) return; running = true; frame = requestAnimationFrame(tick); };
  const stop = () => { running = false; cancelAnimationFrame(frame); };
  paint();
  start();
  return {
    update(next, nextContext) { values = next; scheme = nextContext.scheme; paint(); },
    pause: stop,
    resume: start,
    destroy() { stop(); canvas.remove(); }
  };
}
```

El efecto solo dibuja dentro de `host`, donde añade su `canvas` o `video`. Limita la densidad de píxeles a dos. Con `reducedMotion` dibuja un fotograma estático y deja de pedir más. `update(settings, context)` recibe los nuevos ajustes y cambios de esquema sin volver a montar el módulo. Tras `destroy` no deben quedar nodos, solicitudes de fotogramas, observadores ni escuchas.

## Catálogo de efectos

El catálogo oficial está en [effects.simai.io](https://effects.simai.io/), con una galería de efectos, esquemas y ajustes. Las fuentes y los archivos están en el repositorio `simai/ui-effects`. Usa una URL que fije un commit. Los ejemplos de esta documentación utilizan `e3a6c512f562e214bb33cab79cfac0c8ad1ead4e`, cuyos efectos no tienen parejas:

```text
https://cdn.jsdelivr.net/gh/simai/ui-effects@e3a6c512f562e214bb33cab79cfac0c8ad1ead4e/
```

| Esquemas | Efectos |
|:---|:---|
| Ambos | `constellation-net`, `hex-conduits` y `glyph-tide` (predeterminado oscuro); `contour-map` y `halftone-tide` (predeterminado claro) |
| Solo oscuro | `aurora-curtain`, `comet-flow`, `nebula-mesh`, `neon-horizon`, `abyss-caustics`, `rain-glass` y `liquid-chrome` |
| Solo claro | `mist-gradient`, `daylight-caustics`, `leaf-shadows`, `paper-facets` y `paper-hills` |

Los 17 declaran `capabilities: ["windows"]`. Configura el catálogo antes de `core.js`:

```html
<script>
  window.SF_BOOT_CONFIG = {
    effects: {
      catalogue: 'https://cdn.jsdelivr.net/gh/simai/ui-effects@e3a6c512f562e214bb33cab79cfac0c8ad1ead4e/',
      indexSha256: '41dc65f33c5dd5bc519b153bd289de91e4dcf9e1632b0403edfc2f0ad018e2e2',
    },
  };
</script>
<script src="…/core/js/core.js"></script>
```

| Clave de `SF_BOOT_CONFIG.effects` | Obligatoria | Descripción |
|:---|:---|:---|
| `catalogue` | Sí | URL del catálogo con el commit fijado en la dirección |
| `index` | No | Ruta del índice relativa a la URL del catálogo. Por defecto, `catalogue/index.json` |
| `indexSha256` | No | Huella SHA-256 del índice para verificar también el propio índice |
| `foreign` | No | Política para efectos externos: `sandbox` (predeterminada) los ejecuta en un [marco aislado](#efectos-externos-en-un-marco-aislado) y `refuse` los rechaza |

Cada archivo del efecto (el `effect.json`, el módulo y las hojas de `styles`) se descarga una sola vez y se comprueba su SHA-256 con `effects[].files[].sha256` en el índice antes de ejecutar nada. El módulo se ejecuta a partir de los bytes ya verificados, sin una segunda descarga. La comprobación requiere `crypto.subtle` y, por tanto, un contexto seguro (`https` o `localhost`). Un efecto con URL fuera del catálogo fijado se considera externo y el núcleo solo lo ejecuta en un [marco aislado](#efectos-externos-en-un-marco-aislado).

## Efectos externos en un marco aislado

Los efectos ajenos al catálogo fijado, tanto si provienen de la URL de otro `effect.json` como si son una pareja identificada por su URL, nunca se ejecutan directamente en la página. El núcleo los inicia en un marco independiente:

```js
window.SF_BOOT_CONFIG = {
  effects: {
    foreign: 'sandbox', // predeterminado; 'refuse' rechaza los efectos externos
  },
};

const effect = await SF.Effects.loadEffect('https://example.com/fx/aurora/effect.json');
effect.sandboxed; // true

const placement = await SF.Effects.placeEffect(section, {effect: 'https://example.com/fx/aurora/effect.json'});
placement.sandboxed; // true
```

- **Sin índice, el marco delimita la confianza.** La página descarga una vez el manifiesto y sus archivos sin enviar cookies ni la dirección de la página. No hay un índice con el que verificar los bytes. El manifiesto sí pasa por `checkEffectManifest` y el texto del módulo no se ejecuta en la página. El servidor del efecto debe admitir CORS y la directiva `connect-src` de la página debe permitir su origen. La URL debe usar `https` o compartir el origen de la página y acabar en `/effect.json`. De lo contrario, la carga se rechaza con `invalid-reference`.
- **Marco.** `<iframe sandbox="allow-scripts">` ocupa la región del efecto. Sin `allow-same-origin` tiene un origen opaco y no puede acceder a las cookies, al almacenamiento ni al documento anfitrión. Tampoco incluye `allow-top-navigation`, `allow-popups`, `allow-forms` ni `allow-modals`: la navegación de la ventana superior lanza un error, `window.open` devuelve `null`, y los formularios y cuadros de diálogo no funcionan. El marco queda fuera del árbol de accesibilidad y no recibe el puntero.
- **Política del marco.** El documento del marco solo permite el ejecutor del núcleo verificado por huella, el módulo del efecto de `blob:`, estilos en línea e imágenes, audio y fuentes de `data:` y `blob:`. Se prohíben peticiones de red, workers, marcos anidados, imágenes externas, scripts externos y hojas externas (`connect-src 'none'`, `default-src 'none'`).
- **Mensajes.** La página entrega un único `MessagePort`. Por él envía `mount` (texto del módulo, estilos, ajustes validados por `effectSettings`, contexto, dimensiones y tonos de paleta), `update`, `size`, `pause`, `resume` y `destroy`. El marco solo responde con `mounted` y `error`, que la página trata como datos.
- **Ciclo de vida.** Se dibuja una imagen fija al reducir el movimiento, se pausa al ocultar la pestaña o salir del área visible y se vacía la región tras `destroy`.
- **Tema.** El `<html>` del marco recibe `theme-dark` o `theme-light` y el `color-scheme` correspondiente. La región exterior adopta el tema como cualquier otra ubicación. El marco no carga las hojas del Framework. La página le pasa los tonos `--sf-<paleta>-<tono>` leídos de la región para reproducir el mismo aspecto.
- **Ventanas.** Un efecto externo solo se dibuja detrás de las tarjetas si declara `capabilities: ["windows"]`. El marco cubre todo el grupo y la capa se recorta por las ventanas igual que con un efecto del catálogo.
- **Parejas.** Si un efecto del catálogo declara una pareja por URL, esta se carga en el marco. Si un efecto externo indica una pareja por identificador, ese identificador no da acceso al catálogo fijado: la pareja no se carga y se emite `sf-effect-refused` con `pair-of-foreign-effect`.

Un marco creado mediante `srcdoc` hereda la política de seguridad de contenido de la página además de aplicar la suya. Si configuras `script-src` en la página, incluye la huella del ejecutor y `blob:` para que se ejecuten tanto el módulo como el ejecutor:

```text
script-src 'self' 'sha256-<SF.Effects.SANDBOX_RUNNER_SHA256>' blob:
```

Utiliza la cadena `SF.Effects.SANDBOX_RUNNER_SHA256` de tu distribución como huella. Verifícala de nuevo cuando actualices el Framework.

Límites del aislamiento:

- El marco siempre puede navegar por sí mismo a otra dirección. Si cambia de documento, el núcleo elimina el marco y emite `sf-effect-error` con `phase: 'sandbox'`. Una petición así solo puede transmitir lo que el marco recibió: ajustes, dimensiones, esquema y tonos.
- El marco puede enviar mensajes a la página mediante `parent.postMessage`. Si la página escucha `message`, debe comprobar `event.source` y `event.origin`.
- Si el navegador no ejecuta los marcos aislados en procesos distintos, el marco puede consumir tiempo de CPU del proceso de la página.

Con `foreign: 'refuse'` se rechaza el efecto externo con `foreign-effect-needs-sandbox` y se oculta cualquier ubicación que necesite una pareja externa con `foreign-pair-needs-sandbox`. No se solicitan direcciones externas. Cualquier valor distinto de `'sandbox'` implica rechazo, incluso si se debe a un error de escritura. `SF.Effects.foreignMode()` devuelve el modo actual.

## Uso desde el marcado

Al cargar la página, el núcleo coloca el efecto del catálogo en la región con `data-sf-effect` y lo elimina al retirarse la región. Solo decide durante esa primera lectura si observará regiones añadidas más tarde. Activa la observación cuando ya existe `SF_BOOT_CONFIG.effects.catalogue` o ya hay una región con efecto en la página. Configurar el catálogo después de la carga no activa la observación. Si añades regiones dinámicamente, configura el catálogo antes de `core.js` o utiliza `placeEffect`. Un identificador sin catálogo produce `no-catalogue`.

| Atributo | Dónde | Descripción |
|:---|:---|:---|
| `data-sf-effect` | Región | Identificador del catálogo o URL de `effect.json`. Una URL ajena al catálogo identifica un [efecto externo](#efectos-externos-en-un-marco-aislado) |
| `data-sf-effect-settings` | Región | Ajustes como objeto JSON. Si el JSON es inválido se emplean los valores predeterminados y se registra un aviso |
| `data-sf-effect-theme` | Región | [Modo de tema](#modo-de-tema): `auto` (predeterminado), `dark` o `light` |
| `data-sf-effect-windows` | Grupo | Efecto en [modo de ventanas](#modo-de-ventanas), en lugar de `data-sf-effect` |
| `data-sf-effect-window` | Tarjeta del grupo | Convierte la tarjeta en una ventana por la que se ve la escena |

El núcleo inserta la capa `[data-sf-effect-layer]` como primer hijo de la región. Para mantenerla bajo el contenido, establece `position: relative` en las regiones con posición estática e `isolation: isolate` en todas. Estos atributos de la región indican el estado:

| Atributo | Valores |
|:---|:---|
| `data-sf-effect-state` | `loading`, `running`, `hidden`, `refused`, `failed` |
| `data-sf-effect-reason` | Motivo por el que se ocultó o rechazó el efecto. Solo aparece con `hidden` o `refused` |

:::example {id="guide/background-effects/declarative" label="Efecto del catálogo desde el marcado"}
:::

### Modo de tema

Cada ubicación tiene un modo de tema: `auto` sigue la página, `dark` fija el tema oscuro y `light` el claro. La selección sigue este orden:

1. Se utiliza el propio efecto si admite el esquema solicitado.
2. Si su pareja admite el esquema, se utiliza la pareja.
3. En `auto`, un efecto de un único esquema lo conserva: uno oscuro sigue oscuro en una página clara y uno claro sigue claro en una oscura. La región recibe la clase de ese esquema.
4. Si se fijó un modo que ninguno de los dos admite, se oculta el efecto. La región recibe la clase del tema solicitado y muestra su superficie normal.

En `auto` se observan la clase de tema de `<html>`, el evento `sf-theme-change` y `prefers-color-scheme`. Un efecto con ambos esquemas cambia mediante `update` sin volver a montarse. El editor solo ofrece los modos fijos que puede dibujar el efecto o su pareja (`allowedModes`).

| Motivo de ocultación | Cuándo se produce |
|:---|:---|
| `mode-not-drawable` | Ni el efecto ni su pareja pueden dibujar el modo fijo |
| `foreign-pair-needs-sandbox` | Hace falta una pareja externa, pero los efectos externos están desactivados (`foreign: 'refuse'`) o su módulo no se proporcionó mediante `loadEffect` |
| `pair-refused` | Se rechazó la carga de la pareja |
| `pair-not-loaded` | Se necesita una pareja y no se proporcionó, su manifiesto es inválido o pertenece a otro efecto |
| `pair-without-windows` | El modo de ventanas requiere una pareja que no declara `windows` |
| `unknown-theme-mode` | El modo no es `auto`, `dark` ni `light` |

:::example {id="guide/background-effects/theme-modes" label="Modos dark y light y ocultación del efecto"}
:::

### Modo de ventanas

En este modo se dibuja el efecto una sola vez en una capa del tamaño del grupo. Solo se ve a través de las tarjetas marcadas como ventanas, de modo que la escena continúa de una a otra. El núcleo recalcula la máscara al cambiar las dimensiones, al desplazarse y al añadir, quitar o marcar tarjetas. Solo las ventanas adoptan el tema del efecto y dejan de pintar su propio fondo. Las demás tarjetas conservan el tema de la página. El modo requiere `capabilities: ["windows"]`. De lo contrario, el marcado recibe el estado `refused` con el motivo `windows-not-declared`.

:::example {id="guide/background-effects/windows" label="Una escena a través de dos tarjetas"}
:::

## Uso desde un script

`SF.Effects` está disponible en cuanto se ejecuta `core.js`:

| Miembro | Función |
|:---|:---|
| `checkEffectManifest(manifest)` | Valida el manifiesto y devuelve la lista de problemas. Una lista vacía indica que es válido |
| `checkSetting(setting, value)` | Comprueba un valor y devuelve `{ok, value}` |
| `effectSettings(manifest, stored)` | Resuelve los ajustes a partir de los valores guardados. Para cada clave legible utiliza el valor válido o el predeterminado, omitiendo los ajustes con condición falsa. Devuelve `{settings, invalid}`, donde `invalid` contiene las claves cuyos valores se descartaron |
| `effectSchemes(manifest)` | Esquemas del efecto. Sin `schemes` devuelve `['dark', 'light']` |
| `pairIsForeign(manifest)` | Devuelve `true` si la pareja se identifica por su URL en lugar de un identificador del catálogo |
| `pageScheme(document?)` | Devuelve `'dark'` o `'light'` según la clase de tema de `<html>` o, en su ausencia, la preferencia del sistema |
| `allowedModes(manifest, {pair?, foreign?})` | Modos que puede ofrecer el editor: siempre `'auto'` y solo los modos fijos que puede dibujar el efecto o su pareja. `pair` contiene el manifiesto de la pareja, si se conoce. La pareja externa cuenta cuando se permite el marco aislado y se excluye con `foreign: 'refuse'` |
| `resolveTheme(manifest, {pageScheme?, themeMode?, pair?, foreign?})` | Decide qué dibujar: `{effect: 'self' \| 'pair', scheme}` (con `pair` para una pareja y `sandboxed: true` si se indica por URL) o `{hidden: true, reason}` |
| `mountEffect(host, options)` | Monta un módulo ya cargado. Con `themeMode` también gestiona el modo de tema de la ubicación |
| `mountWindows(group, options)` | Monta un módulo ya cargado en modo de ventanas |
| `loadEffect(reference, {catalogue?, foreign?})` | Carga un efecto del catálogo verificando su integridad, o uno externo para el marco aislado |
| `placeEffect(element, options)` | Carga el efecto y lo coloca en una región o tras las ventanas de un grupo |
| `foreignMode(value?)` | Política para efectos externos: `'sandbox'` o `'refuse'`. Sin argumento lee `SF_BOOT_CONFIG.effects.foreign` |
| `SANDBOX_RUNNER_SHA256` | Huella SHA-256 en base64 del ejecutor del marco, para la directiva `script-src` de la página |
| `EFFECT_FORMAT` | `{schema: 'simai.effect', schema_version: 1}`: campos de formato que se incorporan al crear un `effect.json` |
| `EFFECT_SCHEMA` | Etiqueta anterior `simai.effect.v1`, admitida hasta el 2026-12-01. Usa `EFFECT_FORMAT` |

### `loadEffect` y `placeEffect`

`loadEffect(reference, {catalogue, foreign})` acepta un identificador o la URL de `effect.json`. Por defecto, `catalogue` y `foreign` se toman de `SF_BOOT_CONFIG.effects.catalogue` y `SF_BOOT_CONFIG.effects.foreign`. Devuelve una promesa con `{id, url, manifest, module, styles, sandboxed}`. Para los efectos del catálogo `sandboxed` es `false`. Para los externos es `true` y el módulo solo se ejecuta dentro del marco. Si se rechaza la carga, el error contiene `reason`:

| `reason` | Motivo |
|:---|:---|
| `integrity` | La huella del archivo no coincide con el índice. `detail.file` identifica el archivo |
| `foreign-effect-needs-sandbox` | La URL está fuera del catálogo fijado y se han desactivado los efectos externos (`foreign: 'refuse'`) |
| `invalid-reference` | La URL externa no usa `https` ni tiene el origen de la página, o no termina en `/effect.json` |
| `no-catalogue` | No se ha configurado un catálogo |
| `not-in-catalogue` | El índice no contiene el efecto |
| `file-not-in-index` | La entrada del efecto en el índice no contiene el archivo |
| `invalid-index` | El índice no se puede leer o tiene un formato incorrecto |
| `invalid-manifest` | El manifiesto no supera la validación |
| `manifest-mismatch` | El `id` del manifiesto no coincide con la entrada del índice |
| `fetch-failed` | No se ha podido descargar el archivo |
| `module-failed` | El módulo ha fallado al ejecutarse o no exporta `mount` |
| `no-integrity-check` | No está disponible `crypto.subtle` porque la página no tiene un contexto seguro |
| `no-effect` | La referencia al efecto está vacía |

`placeEffect(element, {effect, settings, themeMode, windows, catalogue, locale, foreign})` carga el efecto y su pareja y los dibuja en una capa bajo el contenido. Verifica la integridad de los identificadores del catálogo y carga las URL externas para un marco. Con `windows` (un selector o `true`), dibuja detrás de las ventanas del grupo. Devuelve un objeto con `sandboxed` o `null` si se rechaza. En este último caso la región recibe `data-sf-effect-state="refused"` y `data-sf-effect-reason` con el motivo de `loadEffect`. Un efecto sin `capabilities: ["windows"]` se rechaza en modo de ventanas con `windows-not-declared`.

Si la pareja no se puede cargar, se emite `sf-effect-refused` con el motivo de la carga, con `pair-of-foreign-effect` si un efecto externo indica una pareja por identificador, o con `pair-failed` si no se conoce el motivo. El efecto principal sí se coloca. Si luego el modo de tema requiere esa pareja, la ubicación se oculta con el motivo que corresponda según [Modo de tema](#modo-de-tema).

:::example {id="guide/background-effects/catalogue" label="loadEffect y placeEffect con verificación del índice"}
:::

### `mountEffect` y `mountWindows`

`mountEffect` y `mountWindows` montan un módulo que el producto ya ha cargado y verificado por su cuenta, como uno de sus efectos integrados.

```js
const manifest = await fetch('/effects/sample-dots/effect.json').then((response) => response.json());
const module = await import('/effects/sample-dots/sample-dots.js');
const host = document.querySelector('.sign-in-art');

const effect = SF.Effects.mountEffect(host, {manifest, module, stored: savedValues, scheme: 'dark'});
effect.update(newValues, {scheme: 'light'});

const placement = SF.Effects.mountEffect(host, {manifest, module, stored: savedValues, themeMode: 'auto', area: section});
placement.update(savedValues, {themeMode: 'dark'});
placement.destroy();
```

| Variante de `mountEffect` | Comportamiento |
|:---|:---|
| Sin `themeMode` | Dibuja con `scheme` o con el esquema predeterminado si no lo admite. `update(settings, {scheme})` modifica los ajustes y el esquema |
| Con `themeMode` | El modo de tema elige el esquema y el efecto. `pair` es la pareja del catálogo ya cargada como `{manifest, module}`. `area` es el elemento que recibe la clase de tema (por defecto `host`). `update(settings, {themeMode})` cambia los ajustes y el modo |

Además de `update`, `pause`, `resume` y `destroy`, el objeto presenta `effect` (`'self'`, `'pair'` o `null` si está oculto), `resolution` (resultado de `resolveTheme`), `scheme` (esquema dibujado o `null`) y `themeMode`. `sandboxed` es `true` mientras el efecto se ejecute en el marco. Tras `destroy` se restauran las clases de tema de la región. `mountEffect` ejecuta el módulo recibido en la página. El código externo debe pasar por `loadEffect` o `placeEffect` para llegar al marco. Una pareja por URL solo funciona en el marco con el resultado de `loadEffect(url)`. Si se proporciona de otra forma, su módulo no se ejecuta y la ubicación se oculta con `foreign-pair-needs-sandbox`.

`mountWindows(group, {manifest, module, stored, pair, locale, themeMode, windows})` dibuja el efecto detrás de las ventanas del grupo. El selector `windows` es `[data-sf-effect-window]` por defecto y `themeMode` es `auto`. Llama a `refresh()` para recalcular la máscara si las ventanas cambian mediante un selector propio, por ejemplo, al cambiar una clase. `mountWindows` lanza `TypeError` si el efecto no declara `capabilities: ["windows"]`.

`mountEffect` lanza `TypeError` cuando el manifiesto es inválido o el módulo no exporta `mount`. En cada montaje:

- Añade al elemento de dibujo (`host` o la capa de `placeEffect` y del marcado) `aria-hidden="true"`, `pointer-events: none` y `data-sf-effect` con el nombre. Así, el lector de pantalla omite el fondo y este no interfiere con el puntero.
- Entrega los ajustes mediante `effectSettings` y sustituye los valores inválidos o ausentes por los predeterminados.
- Llama a `pause()` cuando la pestaña está oculta o la región queda fuera de la vista, y a `resume()` cuando vuelve a ser visible.
- Vuelve a montar el efecto si el usuario activa o desactiva la reducción de movimiento para mostrar el fotograma fijo de inmediato.
- Tras `destroy()` vacía el elemento y retira sus escuchas. Los métodos pueden llamarse varias veces y en cualquier orden.

### Eventos

| Evento | Cuándo se emite | `detail` |
|:---|:---|:---|
| `sf-effect-refused` | Se ha rechazado la carga o se ha ocultado la ubicación por una pareja externa o rechazada. Se propaga desde la región y deja un aviso en la consola | `{effect, reason, …}` |
| `sf-effect-error` | Ha fallado `update`, `pause`, `resume` o `destroy`, o ha fallado el montaje desde el marcado (`phase: 'mount'`). Se propaga | `{effect, phase, message}` y, para un efecto en un marco, `sandboxed: true` |

En el marco, `phase` vale `module` si el módulo no se carga o no exporta `mount`, `mount` o el nombre del método que lanza el error, o `sandbox` si el marco cambia de dirección y el núcleo lo elimina.

El producto captura los errores de montaje y muestra su efecto predeterminado. El núcleo solo ejecuta en un [marco aislado](#efectos-externos-en-un-marco-aislado) los efectos que el producto no distribuye ni ha comprobado por su cuenta.

## Paquete de pruebas

Antes de incluir el efecto en su lista, el producto ejecuta `scripts/effect-kit.mjs` de la revisión correspondiente del Framework (`simai/ui-source`). El script requiere Node.js, Playwright y Chromium instalado. Recibe la carpeta del efecto (el `effect.json` y sus archivos) y la raíz del Framework construido con `sf-build framework --out` (consulta [Construir el paquete con `sf-build`](/es/guide/introduction/structure/#compilar-un-paquete-con-sf-build)). Lee de allí `core/core/js/core.js`. También sirve una carpeta donde `core/core` corresponda a `distr/core` del paquete `ui` de la misma versión.

```bash
node scripts/effect-kit.mjs ./effects/sample-dots ./framework-build
```

El script muestra cada comprobación con `ok` o `FAIL` y los detalles. Si alguna falla, termina con el código 1. Todos los efectos pasan por estas once comprobaciones:

| Prueba | Qué comprueba |
|:---|:---|
| `manifest` | El manifiesto supera `checkEffectManifest`. Si falla, se omiten las demás pruebas |
| `defaults` | Cada ajuste tiene un valor predeterminado válido |
| `mounts` | `mount()` devuelve `update`, `pause`, `resume` y `destroy`, y dibuja en la región |
| `no-network` | El efecto no solicita recursos ajenos a sus archivos |
| `still-motion` | Al reducir el movimiento dibuja una imagen y deja de pedir fotogramas |
| `hidden-tab` | No solicita fotogramas con la pestaña oculta |
| `pixel-ratio` | El `canvas` no supera el doble de las dimensiones de la región |
| `update` | `update()` con nuevos ajustes conserva los nodos sin volver a montar el efecto |
| `cleanup` | Tras `destroy()` la región queda vacía y no se solicitan fotogramas |
| `remount` | Se puede volver a montar el efecto después de `destroy()` |
| `accessibility` | La región queda fuera del árbol de accesibilidad y no recibe eventos de puntero |

Las demás pruebas dependen de las capacidades declaradas en el manifiesto:

| Prueba | Qué comprueba |
|:---|:---|
| `scheme-<esquema>` | En cada esquema, todos los fotogramas capturados en `.theme-<esquema>` tienen la luminosidad relativa media apropiada: inferior a 0.18 para el oscuro y al menos 0.18 para el claro |
| `contrast-<esquema>` | En el peor de cinco fotogramas con los ajustes predeterminados, `--sf-on-surface` alcanza al menos 4.5:1 y `--sf-on-surface-variant` al menos 3:1 frente al 95 % de los píxeles |
| `scheme-switch` | Los efectos con ambos esquemas cambian la luminosidad del fotograma mediante `update(settings, {scheme})` sin volver a montarse |
| `windows` | Un efecto con `windows` se dibuja una sola vez detrás de tres ventanas con máscara. Nada se ve fuera de ellas, la escena abarca el grupo y conserva ese comportamiento al estrecharlo |
| `pair` | Una pareja por URL se marca para uso exclusivo en un marco y nunca se ejecuta en la página. Si se usa un identificador, la pareja debe encontrarse en el catálogo y verificarse con el índice |

Con `--sandbox`, el paquete también prueba el efecto como si fuera externo:

```bash
node scripts/effect-kit.mjs ./effects/sample-dots ./framework-build --sandbox
```

| Prueba | Qué comprueba |
|:---|:---|
| `sandbox` | El efecto se carga desde la URL de su `effect.json`, se ejecuta en un marco aislado (`sandboxed`), se monta y dibuja sin errores y deja la región vacía tras `destroy()` |

Las fuentes incluyen ejemplos. `tests/fixtures/effect-sample` supera todas las comprobaciones y `tests/fixtures/effect-schemes` muestra ambos esquemas y el modo de ventanas. `tests/fixtures/effect-bad` incumple cuatro reglas: usa la red, anima con movimiento reducido o con la pestaña oculta y sigue solicitando fotogramas después de `destroy`. Falla en `no-network`, `still-motion`, `hidden-tab` y `cleanup`.

## Requisitos del estándar

El estándar `simai.effect` 1.5.0 establece veinte requisitos obligatorios.

| Requisito | Descripción |
|:---|:---|
| `manifest-describes-everything` | El manifiesto describe el nombre, versión, etiqueta, módulo, estilos, vista previa, regiones, esquemas, pareja, capacidades, ajustes y necesidades. El producto muestra y configura el efecto sin ejecutarlo, generando el formulario a partir del manifiesto con su propia vista de registros |
| `settings-are-typed-and-bounded` | Cada ajuste tiene clave, tipo, etiqueta y valor predeterminado válido. Los números declaran límites, las cadenas longitud, las selecciones sus opciones y los archivos sus tipos admitidos. `when` apunta a otro ajuste y a valores válidos para él, sin ciclos |
| `values-checked-before-use` | Se comprueban los valores antes de guardarlos y antes de entregarlos al efecto. Un valor inválido o ausente se sustituye por el predeterminado. No se lee un ajuste con condición falsa |
| `one-module-one-mount` | El módulo exporta `mount(host, settings, context)` y devuelve `update`, `pause`, `resume` y `destroy`. Recibe los nuevos ajustes y esquemas mediante `update(settings, context)` sin un nuevo montaje |
| `draws-in-its-host-only` | Dibuja solo dentro de su región con una densidad máxima de dos y deja intacto el resto de la página |
| `no-network` | No hace peticiones de red. Solo utiliza sus propios archivos y los archivos del sitio identificados por los ajustes |
| `reduced-motion-still` | La reducción de movimiento muestra inmediatamente un solo fotograma estático |
| `hidden-tab-idle` | Con la pestaña oculta, no dibuja ni solicita fotogramas |
| `not-in-the-way` | La región queda bajo los controles, fuera del árbol de accesibilidad y sin recibir el puntero. Con `interactive: true`, un efecto en la propia página recibe el puntero donde no hay contenido encima, sin tomar el foco ni entrar en el orden de Tab. Un efecto externo en un marco nunca recibe el puntero. Un clic secundario en el fondo puede mostrar un menú con nombre, versión, autor, enlace y pausa |
| `clean-destroy` | Tras `destroy` no quedan nodos, fotogramas, observadores ni escuchas. Puede montarse de nuevo |
| `schemes-and-pair-declared` | Declara los esquemas, con el predeterminado primero. Cada uno está dibujado para su fondo. Si se omiten, se admiten ambos. Un efecto de un esquema puede indicar una pareja para el otro |
| `theme-follows-the-placement` | Los modos son `auto`, `dark` y `light`. Se prueba primero el efecto y después su pareja; se puede mantener un efecto oscuro sobre una página clara y, de no ser posible, se muestra la superficie normal. El editor solo ofrece modos que se pueden dibujar |
| `area-takes-the-drawn-theme` | La región recibe la clase del esquema dibujado. Con los ajustes predeterminados, el texto principal alcanza 4.5:1 y el secundario, reservado a texto grande, 3:1 |
| `drawn-with-palette-tones` | Elige tonos de la paleta para cada esquema en lugar de dibujar con roles del tema |
| `windows-are-mask-safe` | Con `windows`, dibuja una escena continua tras varias tarjetas sin depender de las zonas ocultas por la máscara. Solo las ventanas reciben el tema del efecto |
| `failure-falls-back` | Si el montaje o la ejecución fallan, el producto muestra su efecto predeterminado y comunica el error mediante `sf-effect-error` |
| `foreign-effects-sandboxed` | Un efecto externo solo se ejecuta en un marco sin `allow-same-origin`, con una política de contenido restrictiva, y recibe los ajustes por mensaje |
| `pair-under-the-same-trust` | La pareja cumple los mismos requisitos de confianza: su identificador se contrasta con el índice y las URL externas se rechazan si no se pueden ejecutar en un marco aislado |
| `installed-effects-checked` | Solo se instala después de comprobar los archivos permitidos, el tamaño, el manifiesto y la huella de cada archivo. Permanece desactivado hasta que una persona lo active |
| `kit-before-listing` | Antes de incluir el efecto en una lista, el producto comprueba los esquemas, el contraste, el cambio de esquema, las ventanas y la confianza de la pareja |

En lo relativo al movimiento y al aislamiento de fallos, el estándar se basa en las [reglas de interacción de los componentes](/es/guide/standards/interaction-rules/). La revisión es manual y el paquete comprueba aquello que se puede medir en el navegador.

## Véase también

- [Mapa de estándares](/es/guide/standards/map/): relación con los demás estándares y copias legibles por máquina.
- [Reglas de interacción de los componentes](/es/guide/standards/interaction-rules/): reducción de movimiento y aislamiento de fallos.
- [Temas](/es/guide/colour/themes/): clases `theme-dark` y `theme-light` y regiones con un tema distinto.
- [Primitivas de color y paletas](/es/guide/colour/palettes/): tonos para dibujar un efecto.
- [Movimiento](/es/guide/size-and-type/motion/): preferencia del sistema para reducir el movimiento.
- [Construir el paquete con `sf-build`](/es/guide/introduction/structure/#compilar-un-paquete-con-sf-build): cómo obtener el Framework para las pruebas.
