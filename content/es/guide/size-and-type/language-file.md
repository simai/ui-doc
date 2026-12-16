---
title: "Estándar de los archivos de idioma"
description: "Cómo organizar los textos de los componentes en un archivo por idioma y distribución, detectar claves ausentes y registrar un idioma o un término con una sola llamada."
---

# Estándar de los archivos de idioma

Un archivo de idioma reúne los textos de los componentes. Puede crearlo el equipo de Framework, un producto o cualquier desarrollador, sin modificar los componentes. Aquí se explica el formato del archivo, cómo se resuelve un texto y cómo añadir un idioma o sustituir un solo término.

Para conocer la selección de idioma a partir del marcado, consulta [Idioma de la interfaz](/es/guide/size-and-type/language/).

## Resumen

- **Los componentes solo llevan inglés incorporado.** Está disponible en todas las compilaciones sin solicitudes de red y sirve como idioma de respaldo.
- **Hay un archivo por idioma y distribución:** uno para Framework, otro para el paquete `pro` y otro para tu producto. Cada componente define sus propios textos. El ruso se distribuye en un archivo de idioma de Framework, igual que los demás idiomas.
- **Puedes publicar traducciones parciales.** Para las claves ausentes se muestra el texto inglés. Las comprobaciones identifican las traducciones pendientes.
- **Puedes registrar un idioma o una sola cadena con una línea de código**, utilizando el mismo mecanismo que Framework.

## Ejemplo

Los componentes no traen alemán incorporado. Esta página registra el archivo alemán con una llamada. El archivo omite intencionadamente la expresión «de 12» de la paginación: se muestra en inglés, «of 12». La casilla sustituye un término del archivo: el nombre accesible del botón que avanza a la página siguiente.

:::example {id="guide/language-file" label="Añadir un idioma"}
:::

```js
SF.language.registerAll(pack.lang, pack.words); // Archivo completo
SF.language.register('sf-pagination', 'de', {'next-label': 'Weiter'}); // Un solo término
```

`registerAll(código, textos)` acepta el contenido de `words` tal como aparece en el archivo: primero por componente y después por clave. Los términos se añaden a los ya registrados, de modo que puedes sustituir uno sin repetir los demás.

## Archivo

Un archivo de idioma es un documento JSON en formato `simai.language-pack`:

```json
{
  "schema": "simai.language-pack",
  "schema_version": 1,
  "delivery": "my-shop",
  "lang": "de",
  "name": "Deutsch",
  "dir": "ltr",
  "status": "draft",
  "review": "Borrador pendiente de revisión por un hablante nativo.",
  "words": {
    "sf-pagination": {
      "next-label": "Nächste Seite",
      "page-label": "Seite",
      "title-page": "Seite {page}",
      "shown": "{shown} von {total} angezeigt"
    },
    "sf-empty-state": {
      "nothing-found-title": "Nichts gefunden"
    }
  }
}
```

| Campo | Obligatorio | Significado |
|:---|:---|:---|
| `schema` | Sí | Siempre `simai.language-pack`. |
| `schema_version` | Sí | `1`. El componente omite los formatos cuya versión desconoce. |
| `lang` | Sí | Código de idioma en minúsculas: `de`, `es`, `pt-br`. El archivo para la variante regional se consulta antes que el del idioma base. |
| `words` | Sí | Textos agrupados primero por componente y después por clave. |
| `delivery` | No | Distribución que aporta los textos: `framework` (predeterminada), `pro`, `chart` o el nombre del producto. Los textos de cualquier otra distribución tienen prioridad sobre los de Framework. |
| `name` | No | Nombre del idioma en ese mismo idioma, por ejemplo `Deutsch` o `Español`. |
| `dir` | No | Dirección de escritura: `ltr` (predeterminada) o `rtl`. |
| `status` | No | `draft` hasta que un hablante nativo revise el archivo completo. Después, `reviewed`. |
| `review` | No | Quién revisó el archivo o qué queda por revisar. |
| `coverage` | No | Número de términos de la distribución que traduce el archivo. Lo registra la compilación. |

El nivel superior admite únicamente esos campos. Las fechas, los nombres de los meses, los formatos numéricos y las reglas de pluralización se resuelven fuera del archivo (consulta [Números y fechas](#números-y-fechas)).

### Componentes y claves

`words` agrupa los textos según el nombre con el que se registra cada componente: la etiqueta del componente Smart (`sf-pagination`, `sf-input-date`) o el nombre documentado del componente basado en clases (`sf-modal`, `sf-toast`). Las claves coinciden con las de `runtime` en `lang/en.json` del componente y se escriben con guiones, como `next-label` o `nothing-found-title`.

- El archivo no puede añadir claves que falten en el archivo inglés. La validación las considera un error.
- Puedes omitir claves en la traducción. El componente mostrará el término inglés.
- Los textos para Studio y la documentación (`title`, `events`, `settings`) quedan fuera del archivo de idioma de la interfaz.

### Marcadores de posición y puntuación

Cada texto es una cadena. El componente sustituye los marcadores entre llaves:

- `{n}` es un número escrito con los dígitos y separadores del idioma de la página.
- `{name}`, `{count}`, `{page}`, `{total}` y otros representan texto que proporciona el componente.

Conserva exactamente los mismos marcadores que en la cadena rusa. Puedes moverlos para respetar el orden del idioma: «Cargando {name}» se expresa en alemán como «{name} wird geladen». Aplica las convenciones locales de comillas, separador decimal y espacio ante `%`.

### Plural

Un texto que depende de un número se representa mediante un objeto, con una forma por cada categoría del idioma en `Intl.PluralRules`. Siempre debe incluir `other`.

| Idioma | Categorías | Ejemplo |
|:---|:---|:---|
| Inglés `en`, alemán `de` | `one`, `other` | `{"one": "{n} Ergebnis", "other": "{n} Ergebnisse"}` |
| Español `es`, francés `fr`, italiano `it`, portugués `pt-BR` | `one`, `many`, `other` | `{"one": "{n} resultado", "many": "{n} de resultados", "other": "{n} resultados"}`. `many` corresponde a los múltiplos enteros de un millón |
| Polaco `pl` | `one`, `few`, `many`, `other` | `{"one": "{n} wynik", "few": "{n} wyniki", "many": "{n} wyników", "other": "{n} wyniku"}` |
| Árabe `ar` | `zero`, `one`, `two`, `few`, `many`, `other` | |
| Chino `zh-Hans`, japonés `ja`, coreano `ko` | `other` | `{"other": "{n} 个结果"}` |

Puedes consultar las categorías que admite el navegador para cualquier idioma: `new Intl.PluralRules('de').resolvedOptions().pluralCategories`.

### Números y fechas

Los componentes utilizan `Intl` y el idioma de la página para mostrar números, fechas, meses, días de la semana, expresiones relativas como «hace 5 minutos» y nombres de idiomas y países. Si una cadena incluye una fecha u hora, recibe el valor ya formateado mediante un marcador: `"saved": "Projekt um {time} gespeichert"`.

La cobertura varía según el navegador y el idioma. Si faltan datos, ciertos meses pueden aparecer como `M01`. Comprueba cómo se muestran las fechas en los navegadores que utilizan tus usuarios.

## Cómo se elige el texto

En una página en alemán (`de`), el componente utiliza el primer texto disponible en este orden:

1. El atributo del propio componente (`next-label="…"`) definido por el autor de la página.
2. El texto registrado por el producto mediante un archivo o una llamada para un término.
3. El texto del archivo de idioma de Framework.
4. El texto incorporado en el componente. Solo el inglés viene incorporado.
5. La misma búsqueda para el idioma sin región: por ejemplo, `de` para `de-AT`.
6. El texto inglés. En este caso, la comprobación marca la traducción como ausente.
7. La propia clave, para que se pueda ver qué falta.

## Cómo se carga el archivo de idioma

Si Framework dispone de un archivo para el idioma de la página, lo carga automáticamente. El núcleo solicita sus textos (`core/lang/<código>/core.json`) y los de las familias de componentes presentes (`core/lang/<código>/<familia>.json`). La lista está en `core/lang/index.json`. En una región con su propio `[lang]`, el idioma se carga la primera vez que un componente busca un texto. Una página en inglés no necesita archivos adicionales.

| Llamada | Función |
|:---|:---|
| `SF.language.load(código)` | Carga todas las partes del idioma de una vez. |
| `SF.language.addPack(código, dirección)` | Carga el archivo de idioma del producto como un único archivo. |
| `SF_BOOT_CONFIG.languages = {código: dirección}` | Declara el mismo archivo antes de iniciar el núcleo. |

### Sitios en ruso: una línea antes del núcleo

```html
<html lang="ru">
<head>
  <script src="/assets/simai/distr/core/lang/ru.js"></script>
  <script src="/assets/simai/distr/core/js/core.min.js"></script>
  <link rel="stylesheet" href="/assets/simai/distr/core/css/core.css">
</head>
```

`core/lang/ru.js` es un script convencional con todos los textos rusos. Si lo cargas antes del núcleo, registra los términos antes de que se rendericen los componentes. El núcleo no necesita pedir archivos en ruso y el primer renderizado ya aparece en ese idioma. El script funciona sin servidor, sin `fetch` y sin conexión, incluso al abrir una página desde disco. En una compilación de archivo único, incluye su contenido en el mismo `<script>`, antes del núcleo. También puedes cargarlo después del núcleo. En ese caso, la página vuelve a renderizarse una vez.

Sin esa línea, una página en ruso funciona igual que cualquier página con un archivo de idioma: el núcleo carga las partes necesarias.

### Esperar al idioma de la página

Mientras se cargan los textos, Loader precarga los scripts de componentes que va a insertar y retrasa su ejecución. Así evita retrasar la descarga respecto a una carga sin espera. El límite es de 800 ms. Si se supera, los componentes se muestran en inglés y se vuelven a renderizar cuando llegan los textos. Se aplica a los idiomas con archivo y al archivo de producto declarado en `SF_BOOT_CONFIG.languages`.

```html
<script>window.SF_BOOT_CONFIG = {languageWait: 400};</script> <!-- En ms. Con 0 no se espera. -->
```

Si cargas `ru.js` antes del núcleo, no hay que esperar.

## Registrar un idioma con una línea

Si el archivo ya está en memoria porque se compiló con el código del producto o lo entregó el servidor, puedes registrarlo con una llamada:

```js
import de from './lang/de.json';
SF.language.registerAll(de.lang, de.words);
```

Indica el nombre del producto en `"delivery"` para que sus textos tengan prioridad sobre los de Framework en el mismo idioma.

## Sustituir un término

```js
SF.language.register('sf-pagination', 'de', {'next-label': 'Weiter'});
SF.language.register('sf-pagination', 'de', null); // Retirar los textos propios de este componente
```

También puedes sustituir los textos incorporados. Si el cambio solo afecta a un elemento, utiliza su atributo: `<sf-pagination next-label="Weiter">`.

## Textos que faltan

Si falta una clave en el archivo, el componente muestra el texto inglés. La página sigue funcionando, por lo que puedes publicar traducciones parciales.

## Criterios de traducción

Escribe expresiones que resulten naturales a quienes utilizan el idioma a diario.

- **Tratamiento.** Usa la forma habitual de dirigirse a un usuario desconocido en las aplicaciones de ese idioma, como `Sie` en alemán (`Wählen Sie eine Datei`), `vous` en francés o el registro cortés en japonés.
- **Claridad.** En los botones, usa verbos breves con la forma propia del idioma (infinitivo en alemán: `Schließen`, `Speichern`). Los errores deben indicar qué puede hacer el usuario.
- **Terminología.** Sigue los términos habituales de los sistemas operativos y servicios de uso extendido en ese idioma.
- **Orden y números.** Coloca los marcadores donde corresponda y escribe los ordinales según las convenciones del idioma (`3. Schritt`, `Seite {page}`).
- **Frases completas.** Evita concatenar fragmentos. Si un componente concatena en el código un término con un número o nombre, corrige el componente para que use una cadena con un marcador.
- **Estado.** Una traducción automática o sin revisar lleva `"status": "draft"`. Solo un hablante nativo que haya revisado todos los términos puede marcarla como `reviewed` e identificarse en `review`.

## Véase también

- [Idioma de la interfaz](/es/guide/size-and-type/language/) explica cómo se elige el idioma y qué textos aportan los componentes.
- [Dirección del texto](/es/guide/size-and-type/directions/) describe la escritura de derecha a izquierda.
