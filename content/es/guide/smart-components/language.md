---
title: "Idioma"
description: "Cómo se resuelven los textos de interfaz, los mensajes de las reglas y las opciones de listas fijas, y qué ocurre al cambiar de idioma o faltar una traducción."
---

# Idioma

Los textos destinados al usuario se distribuyen con el componente en archivos `lang/<idioma>.json`. El manifiesto conserva los nombres técnicos. Aquí se explica cómo definir mensajes por código y etiquetas para listas fijas, cómo se elige el idioma y qué ocurre con las traducciones ausentes y las formas del plural.

## Archivo de idioma

```json
{
  "title": "Lista de registros",
  "settings": {"collection": "Sección"},
  "values": {"selected": "Seleccionado", "total": "Registros"},
  "events": {"open": {"label": "Registro abierto", "carries": {"id": "ID del registro"}}},
  "actions": {"refresh": {"label": "Actualizar"}, "delete": {"label": "Eliminar registro", "with": {"ids": "IDs de los registros"}}},
  "keys": {"chosen": "Registro seleccionado"},
  "roles": {
    "search": {"title": "Búsqueda", "settings": {"label": "Buscar un registro"}},
    "confirm": {"title": "Confirmación", "words": {
      "delete": {"one": "¿Eliminar {n} registro?", "few": "¿Eliminar {n} registros?", "many": "¿Eliminar {n} registros?", "other": "¿Eliminar {n} registros?"}}},
    "toast": {"words": {"delete-failed": "No se pudo eliminar"}}
  },
  "rules": {"r-open": "Abrir registro"},
  "runtime": {
    "decrement": "Reducir el valor",
    "inherited": "heredado",
    "close": "Cerrar",
    "total": {"one": "{n} registro", "few": "{n} registros", "many": "{n} registros", "other": "{n} registros"}
  }
}
```

| Sección | Lo que identifica |
|:---|:---|
| `title` | El componente en sí |
| `settings`, `values`, `events`, `actions` | Miembros de la interfaz mostrados en Studio, en la documentación y en el registro |
| `keys` | Claves de composición propiedad de `logic` |
| `roles` | Títulos de roles, etiquetas de configuración fija en `roles.<role>.settings.<setting>`, mensajes de regla en `roles.<role>.words.<code>`, y etiquetas de listas fijas en `roles.<role>.items.<value>` y `roles.<role>.columns.<key>` |
| `rules` | Cada regla, por su `id` |
| `runtime` | Texto que muestra el componente en la página |

- Etiqueta los campos del payload de evento y los parámetros de acción con términos del glossario compartido. Studio asocia un parámetro con un campo del payload cuando ambos tienen el mismo término y los marca como coincidentes.
- Los informes de validación faltan etiquetas.
- Los nombres introducidos en Studio se añaden al archivo de idioma de la composición. Los títulos de roles y las etiquetas de configuración fijas van bajo `roles`. Los nombres de reglas van bajo `rules`.
- Para un verbo específico de componente (`"own-verb": true`), almacena su etiqueta en `events.<name>.label` en el archivo de idiomas.

## Textos del componente en tiempo de ejecución

Almacena cadenas como “Disminuir valor”, “Heredado” y “Cerrar” bajo `runtime`.

- La compilación registra las cadenas con `SF.language`.
- Una configuración puede usar una cadena de tiempo de ejecución como su valor predeterminado, por ejemplo `"default-from": "runtime.decrement"`.
- Una configuración puede seguir el idioma de la página con `"from-page": "lang"`. Utiliza formato específico para el idioma para mostrar números. Los valores enviados del formulario siempre utilizan un formato independiente del idioma.

## Mensajes seleccionados por el código de una regla

Una regla envía un código y un contador a una pieza. El archivo de lenguaje de la composición proporciona el mensaje correspondiente a ese código. Véase [Reglas](/es/guide/smart-components/rules/#las-reglas-transmiten-códigos).

- La entrada de un rol con `words.<code>` puede contener una cadena o formas plurales con `{n}` como marcador numérico. Las categorías provienen de `Intl.PluralRules`: `zero`, `one`, `two`, `few`, `many`, y `other`. Incluye `other`. Cada forma excepto `zero` debe contener `{n}`.
- Cuando una pieza recibe `code` y `count`, consulta `roles.<role>.words.<code>` en el archivo de idioma de su composición y selecciona la forma plural según el conteo en el idioma del elemento.
- Utiliza un identificador técnico en kebab-case para el código. Para un código desconocido, la pieza se queda con el `message` del anfitrión, luego con su propio texto, y registra una advertencia.
- Requiere que en cada archivo de idioma enviado se incluya una traducción para cada código proporcionado como constante en una regla, por ejemplo `{"value": "delete-failed"}`. El anfitrión posee los códigos leídos de su respuesta, como `{"from": "reason"}` en un evento de tipo `failed` o `{"outcome": "reason"}` en un camino de respaldo. Proporciona mensajes que indiquen las razones por las que el componente espera que se produzcan.

En la pantalla de administrador del entorno de prueba, las reglas enviaron tres códigos con formas plurales al diálogo de confirmación, cinco códigos a una notificación en la página y uno a un toast.

## Etiquetas de las listas fijas

Un rol puede proporcionar una lista fija de opciones, pestañas, elementos de grupo de botones o columnas de tabla. Mantén los valores que comparan las reglas y que el anfitrión almacena en el manifiesto. Coloca sus etiquetas de visualización en el archivo de idiomas.

```json
"roles": {
  "status": {"part": "sf-dropdown", "settings": {"options": [{"value": "open"}, {"value": "won"}, {"value": "lost"}]}, "bind": {"values.value": "status"}},
  "table":  {"part": "sf-view-table", "settings": {"columns": [{"key": "title"}, {"key": "amount"}]}, "bind": {"settings.items": "deals"}}
}
```

```json
"roles": {
  "status": {"title": "Estado", "items": {"open": "Abiertas", "won": "Ganadas", "lost": "Perdidas"}},
  "table":  {"title": "Operaciones", "columns": {"title": "Operación", "amount": "Importe"}}
}
```

- En el manifiesto, una entrada de lista contiene su valor identificador y campos técnicos. Las entradas en `items` y `options` utilizan `value`, o `id` si las entradas de la pieza no tienen `value`, como en `sf-tabs`. Las columnas usan `key`. Rechaza 12 entradas fijas que contienen texto de visualización en `label`, `text`, `title`, `hint`, `placeholder` o `description`. También rechaza cadenas de texto plano utilizadas como entradas.
- Almacena las etiquetas en `roles.<role>.items.<value>` y `roles.<role>.columns.<key>`. Cada etiqueta debe referirse a una entrada fija en ese rol, y cada entrada debe tener una etiqueta en todos los archivos de idioma enviados.
- La pieza recibe la lista con etiquetas en el idioma del elemento. Su formato de entrada determina si la etiqueta aparece en `label` o en `text`.
- Una lista vinculada a una clave de datos proviene del anfitrión, junto con sus etiquetas. Esas etiquetas están fuera del archivo del lenguaje del componente.

## Prioridad de los idiomas

La decisión del proyecto del 26 de octubre de 2026 establece que **el lenguaje de una región de página tiene precedencia sobre el lenguaje aplicado a toda la página**. El orden de búsqueda es:

1. Texto proporcionado directamente al elemento a través de un atributo o configuración.
2. El más cercano `[lang]` abajo `<html>`.
3. El lenguaje seleccionado con `SF.language.use(<language>)`, que también establece `<html lang>`.
4. `<html lang>`.
5. `en`.

Las variantes regionales se resuelven al lenguaje base, por ejemplo `ru-RU` a `ru`.

```html
<html lang="ru">
  <body>
    <sf-input-quantity name="count"></sf-input-quantity>       <!-- usa el ruso -->
    <section lang="en">
      <sf-input-quantity name="count-en"></sf-input-quantity>  <!-- usa el inglés,
                                                      incluso después de SF.language.use('ru') -->
    </section>
  </body>
</html>
```

## Cambiar el idioma en tiempo de ejecución

SIMAI Framework utiliza un observador para monitorear los atributos de `lang` a lo largo del documento. Cuando un atributo cambia, el marco vuelve a renderizar los elementos situados debajo de él. Los componentes siguen los cambios de `[lang]` sin necesidad de recargar la página ni de hacer una llamada a `SF.language.use`.

## Traducciones ausentes

Cuando una traducción está ausente en tiempo de ejecución, el componente intenta usar inglés, luego el idioma de origen, y finalmente muestra la clave. Los dos últimos mecanismos de respaldo registran una advertencia. Una clave no se considera texto expuesto al usuario.

## Formas del plural

Una entrada `runtime` que acepta un conteo es un objeto con formas plurales. `Intl.PluralRules` selecciona la categoría para el idioma del elemento. Para el archivo de idioma en inglés mostrado anteriormente, las cadenas resultantes son:

| Cantidad | Categoría | Texto de visualización |
|:---|:---|:---|
| 1 | `one` | 1 registro |
| 3 | `other` | 3 registros |
| 25 | `other` | 25 registros |
| 1.5 | `other` | 1.5 registros |

## Distribuir textos con el componente

- La compilación incluye los archivos `lang/<language>.json` de cada componente y los utiliza para registrar cadenas para el conjunto. Cada cadena pertenece a un componente.
- La compilación genera marcado estático para cada idioma incluido en `static/<template>/<example>.<language>.html`.
- En tiempo de compilación, se verifica cada archivo de idioma para etiquetas correspondientes a toda la interfaz y para cada clave perteneciente a `logic`, todas las cadenas de `runtime` del idioma original, un mensaje para cada código constante en una regla, y una etiqueta para cada entrada de lista fija.

## Véase también

- [Accesibilidad](/es/guide/smart-components/accessibility/) incluye las cadenas anunciadas por lectores de pantalla.
- [Windows y paneles](/es/guide/smart-components/layers/) explican el manejo del lenguaje para una capa renderizada a través de un portal.
- [Nombres y vocabulario compartido ](/es/guide/smart-components/names/) contiene el glosario de términos de datos.
