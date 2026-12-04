---
title: "Acordeón"
description: "Crea secciones desplegables a partir de datos o del marcado. Sirve para agrupar campos, organizar ajustes y presentar preguntas frecuentes."
---

# Acordeón

:badge[sf-accordion]{variant=outline scheme=on-surface size=1/2} :badge[1.2.6]{variant=outline scheme=on-surface size=1/2}

Un acordeón divide el contenido en secciones que se abren y cierran al pulsar su cabecera. Úsalo para agrupar campos de un registro, organizar ajustes o mostrar preguntas frecuentes. Puedes definir las secciones mediante datos o elementos `<details>`. El acordeón ofrece los mismos tamaños, variantes, etiquetas y modo de sección única que la versión con clases CSS. Para alternar entre distintas vistas de un mismo objeto, utiliza [Pestañas](/es/smart/navigation/tabs/).

Para marcado estático sin JavaScript, consulta [Acordeón con clases CSS](/es/components/content/accordion/).

## Ejemplo

:::example {id="smart-components/accordion/overview" label="Tres secciones, una abierta" preview=sandbox log="sf-accordion-toggle" log_console=true log_open=false}
:::

## Marcado

Define las secciones en `items` mediante un array de `{id, title, content, open, disabled, icon, badge}`. Si utilizas la propiedad, pasa el array directamente. Si utilizas el atributo, serialízalo como JSON.

```html
<sf-accordion items='[{"id":"main","title":"Principal","content":"Nombre y descripción."}]'></sf-accordion>
```

`id` identifica la sección en los métodos y en el evento. Si lo omites, la posición determina su identificador (`section-1`, `section-2`…).

- `content` solo admite texto. Para incluir marcado dentro de la sección, usa un slot: define `{"id": "help", "title": "Ayuda", "slot": "help"}` y añade un elemento hijo con `slot="help"`.
- Si omites `items`, el componente toma los elementos `<details>` con `<summary>` que contiene y les aplica la misma presentación que a las secciones definidas mediante datos. Utiliza este formato cuando una sección incluya enlaces, listas o campos:

```html
<sf-accordion>
  <details open>
    <summary>Sección de marcado</summary>
    <p>Contenido con <a href="#">Enlace</a>.</p>
  </details>
</sf-accordion>
```

:::example {id="smart-components/accordion/markup" label="Secciones con elementos details"}
:::

## Variantes

### Superficie

`appearance` • por defecto `flush` • [guía](#atributos)

`appearance` controla la apariencia. `flush` (predeterminada) separa las secciones con líneas, sin fondo ni esquinas redondeadas. Se integra en una página, tarjeta o panel. `default` añade un fondo a las secciones. `outline` dibuja un borde fino sin fondo. Un acordeón anidado en una sección siempre dibuja líneas de separación.

:::example {id="smart-components/accordion/appearance" label="Apariencias flush, default y outline"}
:::

### Tamaño

`size` · [Referencia](#atributos)

Si omites `size`, la cabecera deja espacio para una página de lectura. Con `size` puedes elegir un tamaño de la escala de controles. La cabecera tendrá exactamente la misma altura que `sf-input` y `sf-button` de ese tamaño, lo que facilita alinearlos en un panel.

:::example {id="smart-components/accordion/sizes" label="Tamaños 1/2, 1 y 2"}
:::

### Icono

`marker` • por defecto `chevron` • [guía](#atributos)

`marker` elige el indicador de apertura: un chevrón por defecto o los signos más y menos (`plus-minus`).

:::example {id="smart-components/accordion/marker" label="Flecha y signos más y menos"}
:::

### Solo una sección abierta

`single` · [Referencia](#atributos)

Con `single` solo puede quedar abierta una sección. Al abrir otra, la anterior se cierra. Es útil para una lista de preguntas frecuentes.

:::example {id="smart-components/accordion/single" label="Preguntas frecuentes en modo single"}
:::

### Una sección

`single-section` • por defecto `static` • [guía](#atributos)

Si solo hay una sección, se presenta como un apartado normal: el contenido está visible y la cabecera no actúa como interruptor. Usa `single-section="toggle"` para conservar el comportamiento desplegable si vas a añadir más secciones.

:::example {id="smart-components/accordion/single-section" label="Una sección"}
:::

## Estados

### Abierto

`open: true` abre la sección inmediatamente; las demás secciones están cerradas hasta que se abran.

:::example {id="smart-components/accordion/state-open" label="Secciones abiertas y cerradas"}
:::

### Deshabilitado

`disabled: true` desactiva la cabecera. La sección no se puede abrir y la navegación por teclado la omite.

:::example {id="smart-components/accordion/state-disabled" label="Secciones normales y no accesibles"}
:::

## Comportamiento

### Control desde el código y evento

`open(id)`, `close(id)` y `toggle(id)` abren o cierran una sección y devuelven si el estado ha cambiado. `isOpen(id)` indica si está abierta. Cada apertura o cierre emite `sf-accordion-toggle` con `id`, `open` y `source`. El valor `user` indica una acción del usuario y `method` una llamada a un método. En el modo `single`, la sección que se cierra como consecuencia emite su propio evento a continuación.

```js
const faq = document.querySelector('sf-accordion');
faq.addEventListener('sf-accordion-toggle', (event) => {
  if (event.detail.open) history.replaceState(null, '', `#${event.detail.id}`);
});
faq.open(location.hash.slice(1));
```

Los botones del ejemplo llaman a `open()` y `toggle()`. La línea inferior muestra la dirección de la sección abierta porque el marco del ejemplo carece de dirección propia y el navegador no le permite utilizar `replaceState`. El registro indica si la apertura procede de `user` o de `method`.

:::example {id="smart-components/accordion/from-code" label="Secciones del código" preview=sandbox log="sf-accordion-toggle" log_open=true}
:::

## Accesibilidad

- La capa de cada sección es un botón dentro del encabezado del nivel `heading-level` (por defecto 3) con `aria-expanded` y `aria-controls`.
- `Enter` y `Space` abren y cierran la sección. `↓` y `↑` recorren las cabeceras de forma circular. `Home` y `End` llevan a la primera y a la última. Las cabeceras deshabilitadas se omiten.
- Mientras el número de secciones sea seis o menos, el contenido de cada una es una área nombrada su cabecera.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `single` | sí/no | ninguno | — | Solo una sección está abierta: el abrir otra cierra la anterior. |
| `size` | cadena | vacío | Vacio, `1/3`, `1/2`, `1`, `2`, `3` | Iguala la altura de la cabecera con la de un campo o un botón del mismo tamaño, por ejemplo `1`. Si se omite, la cabecera conserva el espaciado de una página de lectura. |
| `appearance` | cadena | `flush` | `default`, `outline`, `flush` | `flush`, por defecto (C154 (2)): sin fondo ni esquinas redondeadas, con una línea entre secciones. Se integra en páginas, tarjetas y paneles. `default` muestra bloques con fondo separados por una unidad de espaciado. `outline` añade un borde fino sin fondo. Los acordeones anidados siempre usan líneas de separación (C154 (8)). |
| `marker` | cadena | `chevron` | `chevron`, `plus-minus` | ¿Cómo se marca una sección abierta o cerrada: con un avión o con más y menos? |
| `single-section` | cadena | `static` | `static`, `toggle` | Si hay una sola sección, el contenido permanece visible y la cabecera no cambia su estado. toggle permite plegarla cuando está previsto añadir más secciones a la lista. |
| `heading-level` | entero | `3` | de 2; a 6 | Nivel del encabezado de cada sección (role heading, aria-level). |
| `link` | sí/no | ninguno | — | El id de la sección también define su dirección (C154 (5)). El elemento de la sección recibe ese id. Al cargar la página o al producirse `hashchange`, el fragmento `#id` abre la sección y desplaza la página hasta ella. Si se abre con un clic, el componente escribe `#id` en la URL mediante `history.replaceState` sin añadir una entrada al historial. |
| `expand-all` | sí/no | ninguno | — | «Expandir todo / Contraer todo» (C154 (7)): el botón `ghost` aparece sobre las secciones, al final de la fila, a partir de cinco secciones. Con `single` se oculta siempre. Abre todas las secciones habilitadas. Cuando ya están abiertas, pasa a llamarse «Contraer todo» y las cierra. Cada sección que cambia emite `sf-accordion-toggle` con `source` `user`. |
| `items` | lista: objeto | `[]` | por ejemplo `[{"id":"main","title":"Principal","content":"Nombre y descripción","open":true},{"id":"seo","title":"SEO","content":"Título de la página","badge":"3"}]` | Secciones, `[{id, title, content \| slot, open?, disabled?, icon?, badge?, summary?}]`. La propiedad recibe el array y el atributo, el mismo array como JSON. Si omites `items`, el elemento utiliza los `<details>` escritos en su interior (`data-id`, `data-icon`, `data-badge`, `data-summary`, `data-disabled`). |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `open(args: object\|string)` | sí/no | Abre la sección con ese id. En modo single se cierra la sección que estaba abierta. Cada sección cuyo estado cambia emite sf-accordion-toggle con source igual a method. Devuelve si hubo algún cambio. |
| `close(args: object\|string)` | sí/no | Cierra la sección con ese id. Devuelve si cambió el estado. |
| `toggle(args: object\|string)` | sí/no | Abre la sección si estaba cerrada y la cierra si estaba abierta. Devuelve si cambió el estado. |
| `isOpen(id: string)` | sí/no | ¿Está abierta la sección con este id? Siempre solo una sección está abierta. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-accordion-toggle` | `{ id: any, open: boolean, source: "user" \| "method", section: object }` | — |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-accordion>`, contrato `smart.accordion` versión `1.2.6` |
| Distribución | Lanzamiento de Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | De prueba: puede cambiar en las próximas versiones; funciona en la Estudio, no ha sido verificado en los productos. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente se muestra una plantilla «bloque» (el servidor escribe `data-sf-skeleton="block"`). Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | El nombre del componente lo establece él mismo; desde teclado: `Tab`, `Enter`, `Barra espaciadora`, `↓`, `↑`, `Home`, `End`. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/accordion` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-accordion` |

## Véase también

- [Acordeón en clases](/es/components/content/accordion/) — el mismo acordeón en marcado estático.
- [Pestañas](/es/smart/navigation/tabs/) — cambio entre tipos de un mismo objeto.
