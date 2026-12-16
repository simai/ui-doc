---
title: "Idioma de la interfaz"
description: "Cómo seleccionan los componentes de Framework el idioma de sus nombres accesibles, etiquetas predeterminadas y mensajes."
---

# Idioma de la interfaz

Los componentes de Framework proporcionan algunos textos, como los nombres accesibles de botones, las etiquetas predeterminadas y los mensajes. Esta página explica cómo eligen el idioma de esos textos a partir del marcado.

## Regla

Los componentes utilizan **el idioma de la página** si disponen de los términos necesarios y recurren **al inglés** en los demás casos. Este mecanismo se aplica a sus propios nombres accesibles, etiquetas predeterminadas, indicaciones de teclado y mensajes.

Todos los componentes resuelven el idioma siguiendo el mismo orden:

> `lang` más cercano por debajo de `<html>` → selección explícita con `SF.language.use()` → `lang` del documento → inglés.

El componente busca el atributo `lang` más cercano, incluso a través de los límites del shadow DOM, hasta llegar a los elementos que lo contienen. Una parte de la página con `lang` propio conserva su idioma. Si no hay una declaración local, se aplica la selección de `SF.language.use()`, después el `lang` del documento y, en último lugar, el inglés. Todos los componentes siguen la misma regla para evitar mezclas de idiomas en una página.

```html
<html lang="es">
  …
  <sf-tag closable text="Informe"></sf-tag>
  <!-- Con el paquete español cargado, el nombre accesible del botón es «Quitar». -->
</html>
```

Por defecto, `sf-tag` utiliza `kind="checkbox"`. Con `closable` se añade el botón para quitar la etiqueta.

También puedes definir el idioma de una parte de la página:

```html
<section lang="en">
  <sf-input-country></sf-input-country>
  <!-- El campo y los nombres de países aparecen en inglés. -->
</section>
```

## Cómo se elige el texto

Para cada texto se utiliza la primera coincidencia en este orden:

1. El atributo del componente. Si la página proporciona una etiqueta explícita, se muestra tal como está, en cualquier idioma.
2. El término registrado por el proyecto para ese idioma (consulta [Registrar y seleccionar un idioma](#registrar-y-seleccionar-un-idioma)).
3. El término del archivo de idioma de Framework. En inglés se utiliza el texto incorporado en el componente. El ruso también procede de un archivo de idioma (consulta [Estándar de los archivos de idioma](/es/guide/size-and-type/language-file/)).
4. Los pasos 2 y 3 para el idioma sin región, por ejemplo `pt` para `pt-BR`.
5. Los pasos 2 y 3 para el inglés.
6. La propia clave, para que se pueda detectar la traducción ausente.

Así, si el proyecto omite una traducción, el componente muestra un texto inglés de respaldo.

## Registrar y seleccionar un idioma

Puedes añadir términos para un idioma que el componente todavía no incluye sin modificar Framework:

```js
SF.language.registerAll('de', {
  'sf-pagination': { 'show-more-text': 'Mehr anzeigen' },
});
SF.language.use('de'); // Seleccionar el idioma de toda la página
SF.language.use(null); // Restablecer el idioma definido mediante lang
```

- `SF.language.register(component, code, words)` añade textos para un componente y `registerAll(code, byComponent)` para varios a la vez. Los textos amplían los ya registrados. Con `words = null` se eliminan los de ese componente para el idioma indicado. Utiliza las claves con guiones de los archivos de idioma, como `show-more-text` y `pages-label` (consulta [Componentes y claves](/es/guide/size-and-type/language-file/#componentes-y-claves)).
- `SF.language.use(code)` cambia el idioma inmediatamente y los componentes Smart se vuelven a renderizar sin recargar la página. El nuevo `lang` de `<html>` permite que el navegador, las tecnologías de asistencia y los estilos `:lang()` coincidan con los componentes. El primer renderizado utiliza el `lang` del marcado. La selección explícita también determina el formato: un calendario `sf-input-date` utiliza el idioma y la región (`use('ar-EG')`) al obtener meses y días de la semana con `Intl`. La región también determina los dígitos. Según los datos de `Intl` del navegador, `ar` escribe el año con dígitos latinos y `ar-EG` con dígitos arábigo-índicos. Para un código sin región, `Intl` aplica su propia regla: `use('ru')` o `lang="ru"` da el formato `ru-RU`, y `en`, el de `en-US`. El atributo `locale` del componente tiene prioridad.
- `SF.language.use(null)` elimina la selección explícita, restaura en `<html>` el atributo `lang` original y vuelve a renderizar los componentes con su `lang` más cercano.
- `SF.language.current(node)` devuelve el idioma efectivo del nodo con su región (`ru-ru`), o el del documento si omites el argumento. `known(component)` enumera los idiomas para los que el proyecto registró textos de ese componente y `components()` enumera los componentes con textos registrados. `onChange(listener)` escucha los cambios de idioma o de textos y devuelve una función para cancelar la suscripción.
- `SF.language.forget()` borra los textos registrados y elimina la selección explícita de idioma.

Para sus propios elementos, el proyecto puede utilizar la misma regla. `SF.pageLanguage(node)` devuelve el idioma del nodo sin región (`ru`). `SF.pageText(dictionary, key, node, component?)` busca el término en un diccionario como `{ en: { key: '…' }, ru: { key: '…' } }`. Si falta el término, prueba el idioma sin región, después `en` y, por último, devuelve la clave. Para encontrar términos registrados mediante `SF.language`, `pageText` utiliza el nombre de la etiqueta del nodo o el nombre explícito indicado en el cuarto argumento, `component`.

El selector de la página llama a `SF.language.use()`, que también asigna `lang` al documento. El selector debe establecer `dir` por separado, ya que el idioma no determina la dirección de escritura.

```js
function switchLanguage(code, direction = 'ltr') {
SF.language.use(code); // Textos, formatos y lang del documento
document.documentElement.dir = direction; // Dirección de escritura
}

switchLanguage('ar', 'rtl');
```

Framework no guarda la selección de idioma en una cookie ni en el navegador, a diferencia del tema (`sf-theme`). Si necesitas conservarla, guárdala en el proyecto y restáurala antes de `core.js` con un script integrado que asigne `lang` y `dir` a `<html>`. Así, el primer renderizado utilizará el idioma elegido.

```html
<script>
  try {
    const saved = JSON.parse(localStorage.getItem('project-language') || 'null');
    if (saved) {
      document.documentElement.lang = saved.code;
      document.documentElement.dir = saved.dir;
    }
  } catch {}
</script>
```

Para guardar la selección, utiliza `localStorage.setItem('project-language', JSON.stringify({code, dir: direction}))`. Después de restaurarla solo es necesario llamar a `SF.language.use()` si el calendario y los números deben utilizar una variante regional concreta. `SF.language` está disponible en cuanto se ejecuta `core.js`.

Los atributos explícitos tienen prioridad sobre los diccionarios (paso 1 de [Cómo se elige el texto](#cómo-se-elige-el-texto)). Al cambiar de idioma, la página debe actualizar por su cuenta esos atributos, incluidos los `aria-label`.

### Ejemplo de selector

El componente Smart [Selector de idioma](/es/smart/navigation/language/) (`sf-language`) incluye un botón con el código de idioma, un menú con los nombres en sus respectivos idiomas, una URL por idioma, indicación de páginas sin traducir y persistencia de la selección. Llama a `SF.language.use()` y establece `dir` para los idiomas que se escriben de derecha a izquierda. El siguiente ejemplo implementa el selector a mano para mostrar su funcionamiento.

El selector empieza en español y permite cambiar a inglés o árabe. Los componentes no incorporan árabe. El ejemplo registra sus textos para la paginación y la etiqueta, y activa `dir="rtl"` al elegir ese idioma. Los textos sin traducir siguen en inglés. La última línea muestra el idioma efectivo y el nombre del botón de eliminación que reciben las tecnologías de asistencia.

:::example {id="guide/language-switch" label="Selector de idioma"}
:::

Ten en cuenta lo siguiente:

- **`SF.language`, `SF.pageLanguage` y `SF.pageText` se incluyen en `core.js`.** Están disponibles en cuanto se ejecuta, incluso sin elementos Smart en la página (consulta [Disponibilidad de las API `SF.*`](/es/guide/connection/loader/#eventos-de-loader)). También puedes registrar términos después del primer renderizado. Los componentes se actualizarán automáticamente.
- **Todos los elementos Smart se actualizan al cambiar el idioma**, incluidos los componentes propios basados en `SF.smart.SfBaseElement`. La clase base los suscribe a `SF.language.onChange`.
- **Los componentes observan el atributo `lang`.** `use()` establece `lang` en `<html>`. Si después de la carga cambias `lang` en la página o en una región, los componentes de esa región se actualizan sin recarga. Un `lang` local tiene prioridad sobre la selección explícita. `SF.pageLanguage()` y `SF.pageText()` también tienen en cuenta la selección explícita.
- **Establece la dirección de escritura por separado** con `dir` (consulta [Inicio y fin de línea](/es/guide/size-and-type/directions/#inicio-y-fin-de-línea)).
- **La clave de un término puede diferir del nombre del atributo.** En `sf-tag`, el atributo `close-label` define el nombre del botón de eliminación, pero la clave del diccionario es `remove`. Si registras una clave que el componente no utiliza, seguirá buscando el texto según el orden de [Cómo se elige el texto](#cómo-se-elige-el-texto).

**Claves de los diccionarios de componentes.** Los términos se registran con el nombre de la etiqueta. El [cuadro de diálogo basado en clases](/es/components/overlays-media/modal/) utiliza el mismo diccionario `sf-modal` que `<sf-modal>`. Una sola llamada registra los textos para ambos.

| Componente | Clave | Texto en inglés (`en`) | Texto del paquete español (`es`) |
|:---|:---|:---|:---|
| `sf-alert` | `close-label` | Close alert | Cerrar aviso |
| `sf-breadcrumbs` | `aria-label` | Breadcrumb | Ruta de navegación |
| `sf-breadcrumbs` | `expand-label` | Show hidden breadcrumbs | Mostrar niveles ocultos |
| `sf-drawer` | `close-label` | Close drawer | Cerrar panel |
| `sf-drawer` | `handle-label` | Resize the panel | Cambiar el tamaño del panel |
| `sf-drawer` | `back-label` | Back | Atrás |
| `sf-file-preview` | `aria-label` | File | Archivo |
| `sf-file-preview` | `error-text` | Not uploaded | No se subió |
| `sf-file-preview` | `retry-text` | Retry | Reintentar |
| `sf-file-preview` | `delete-text` | Delete | Eliminar |
| `sf-file-preview` | `viewer-previous` | Previous file | Archivo anterior |
| `sf-file-preview` | `viewer-next` | Next file | Archivo siguiente |
| `sf-modal` | `close` | Close | Cerrar |
| `sf-modal` | `loading` | Loading… | Cargando… |
| `sf-modal` | `minimize` | Minimize | Minimizar |
| `sf-modal` | `title` | Dialog | Diálogo |
| `sf-pagination` | `aria-label` | Result pages | Páginas de resultados |
| `sf-pagination` | `next-label` | Next page | Página siguiente |
| `sf-pagination` | `pages-label` | Pages: | Páginas: |
| `sf-pagination` | `previous-label` | Previous page | Página anterior |
| `sf-pagination` | `show-more-text` | Show more | Mostrar más |
| `sf-pagination` | `total-label` | Total: | Total: |
| `sf-spinner` | `label` | Loading… | Cargando… |
| `sf-tag` | `remove` | Remove | Quitar |
| `sf-toast` | `close-label` | Close message | Cerrar mensaje |

La tabla muestra una selección. Para consultar todas las claves de un componente, abre la sección `runtime` de su archivo inglés `lang/en.json` (consulta [Componentes y claves](/es/guide/size-and-type/language-file/#componentes-y-claves)).

Este ejemplo añade textos en árabe para la etiqueta y la paginación:

```js
SF.language.registerAll('ar', {
  'sf-tag': { remove: 'إزالة' },
  'sf-pagination': { 'previous-label': 'الصفحة السابقة', 'next-label': 'الصفحة التالية' },
});
```

## Responsabilidades del proyecto

Framework traduce los textos propios de sus componentes. El proyecto se encarga de:

- Los datos, como nombres de registros, secciones y opciones.
- Los números y las fechas que la aplicación entrega ya formateados. Los componentes que muestran sus propios valores pueden encargarse del formato: el calendario `sf-input-date` escribe la fecha según la máscara `format` con dígitos latinos, por ejemplo `DD.MM.YYYY`, y obtiene los nombres de los meses y días de la semana con `Intl` en el idioma de la página.
- Las formas de plural de los textos del propio proyecto.

## Reglas para componentes nuevos

- Obtén los textos propios del componente mediante `pageText`. Guarda el término inglés bajo `en` en el diccionario.
- Un atributo explícito con una etiqueta siempre tiene prioridad sobre el diccionario. Utiliza `this.getAttribute('close-label') || SF.pageText(TEXT, 'remove', this)`. Si asignas `'Remove'` como valor predeterminado de la propiedad, el componente no podrá distinguir entre un atributo ausente y un término inglés explícito, y mostrará el término inglés incluso en una página en español. Usa una cadena vacía como valor predeterminado de esa propiedad.
- El componente toma el idioma de la página. Si la página no indica ninguno, utiliza inglés, independientemente del idioma del navegador.
- Para formatear fechas y números dentro del componente, utiliza la misma regla, conserva la región (`ru-RU`) y respeta una selección explícita con `SF.language.use()`.

## Véase también

- [Dirección del texto](/es/guide/size-and-type/directions/) describe la dirección de escritura.
- [Estándar de los archivos de idioma](/es/guide/size-and-type/language-file/) explica el formato de un archivo de traducción.
- Las fichas de [componentes Smart](/es/smart/) describen el comportamiento de cada componente según el idioma.
