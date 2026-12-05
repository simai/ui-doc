---
title: "Grupo de avatares"
description: "Ofrece combinaciones de avatares para mostrar una persona con un enlace al origen, un grupo, una leyenda o un perfil."
---

# Grupo de avatares

:badge[sf-avatar-group]{variant=outline scheme=on-surface size=1/2} :badge[1.5.3]{variant=outline scheme=on-surface size=1/2}

Este componente ofrece varias composiciones: una persona con la indicación de su procedencia, un grupo con un contador de miembros ocultos, un avatar con dos líneas de texto y un avatar de perfil. Para un avatar individual, un avatar con etiqueta o una tarjeta, utiliza [Avatar](/es/smart/content/avatar/), que admite un nombre para lectores de pantalla y toda la escala de tamaños.

En [Avatares con clases CSS](/es/components/content/avatars/) encontrarás el marcado estático del avatar, el grupo, la etiqueta y la tarjeta sin JavaScript.

## Ejemplo

:::example {id="smart-components/avatars/overview" label="Hombre y fuente"}
:::

## Marcado

`template` elige la composición. Los demás atributos dependen de la plantilla:

```html
<sf-avatar-group template="user" name="Ana Beltrán" source="simai.ru"></sf-avatar-group>
```

- `user`: imagen de `image-url`, nombre de `name` y procedencia de `source` con un icono de enlace.
- `group`: una fila de avatares de `avatars` y un contador de miembros adicionales de `avatars-more`.
- `label`: avatar de `avatar-url` con dos líneas de texto, `label-text` y `label-second-text`.
- `profile`: imagen del perfil con una marca de verificación.
- `default`: un avatar de `image-url`. `active` añade un punto de presencia y `check`, una marca de verificación.

Estas plantillas utilizan los mismos estilos y tamaños que `<sf-avatar>`. Para un solo avatar puedes usar `<sf-avatar>` directamente.

## Comportamiento

### Datos en un solo atributo

Puedes pasar los valores en atributos individuales o agruparlos. `fields` admite un objeto JSON con los mismos campos en camelCase o snake_case (`imageUrl`, `label_text`, `avatars`). `property` recibe los tamaños en JSON (`roundSize`, `labelSize`, `profileSize`). Cada atributo individual tiene prioridad sobre su campo en el JSON. Los tamaños admiten los niveles `1/4`, `1/3`, `1/2`, `2` y `3`.

```html
<sf-avatar-group template="group"
  avatars='[{"imageUrl": "/team/anna.jpg", "name": "Ana Beltrán"}, {"imageUrl": "/team/ivan.jpg", "name": "Iván Ortega"}]'
  avatars-more="5"></sf-avatar-group>
```

## Accesibilidad

- En todas las plantillas, las imágenes son decorativas (`alt=""`). El texto visible identifica a la persona: `name` en la plantilla `user` y `label-text` en `label`.
- Cada miembro se representa con una imagen cuyo nombre accesible procede de su nombre o sus iniciales. Para abrir su perfil, añade un enlace que identifique a la persona.
- El nombre accesible del grupo incluye el total de participantes. Si `avatars` contiene más de cuatro entradas, el botón «+N» abre la lista de participantes recibida en un `sf-popover`. Si solo se indica el número adicional con `avatars-more`, «+N» se muestra como texto.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `fields` | cadena | vacío | — | Objeto JSON con los campos admitidos por los atributos siguientes (imageUrl, avatarUrl, avatarSize, active, check, name, source, labelText, labelSecondText, avatars, avatarsMore). Un atributo explícito tiene prioridad sobre el campo correspondiente. |
| `property` | cadena | vacío | — | Texto JSON con los mismos tamaños que admiten los atributos `round-size`, `label-size` y `profile-size`. |
| `image-url` | cadena | vacío | — | Imagen de las plantillas default, user y profile. |
| `avatar-url` | cadena | vacío | — | Imagen de la plantilla label. |
| `avatar-size` | cadena | vacío | — | Tamaño del avatar en las plantillas default y user (1/4…3). Los valores anteriores tiny, small, big y extra_big siguen admitiéndose. |
| `check` | sí/no | ninguno | — | Muestra la marca de perfil verificado en el avatar de la plantilla predeterminada. |
| `name` | cadena | vacío | — | Nombre de la persona en la plantilla user. |
| `source` | cadena | vacío | — | Procedencia de la persona. Aparece bajo el nombre, con un icono de enlace, en la plantilla user. |
| `label-text` | cadena | vacío | — | Título de la plantilla label. |
| `label-second-text` | cadena | vacío | — | Texto bajo el título en la plantilla label. |
| `avatars-more` | cadena | vacío | — | Participantes adicionales que representa el grupo. Su número se suma al contador «+N» y al nombre del grupo («Participantes: N»). Si no hay una lista que abrir, «+N» se muestra como texto. Puedes pasar un texto breve en lugar de un número para mostrarlo tal cual. |
| `round-size` | cadena | vacío | — | Tamaño de los avatares en la plantilla `group`. Si se define, también se aplica a la plantilla predeterminada. Los avatares se superponen 4 px hasta el tamaño `1` y 8 px en `2` y `3`. Un anillo separa los avatares como en el indicador de presencia, de 2 px en `1/2` (C132). |
| `label-size` | cadena | vacío | — | Tamaño del avatar en la plantilla label. |
| `profile-size` | cadena | vacío | — | Tamaño del avatar de perfil: 2 o 3. Se siguen admitiendo los valores anteriores small y big. |
| `active` | sí/no | ninguno | — | Muestra que la persona está en línea en la plantilla predeterminada. Si se activan también las marcas de verificación, tiene prioridad check (perfil verificado). |
| `avatars` | lista | `[]` | — | Miembros del grupo (C152 (6)). Cada uno puede incluir una imagen que sustituye las iniciales, iniciales explícitas (`text`), un nombre, un estado de presencia (`online`, `away`) y un tono con nombre. El nombre identifica el avatar, proporciona las iniciales y el tono predeterminados y aparece en la ayuda. Se muestran hasta cuatro avatares. Si hay más miembros, el quinto puesto contiene el botón «+N», que abre la lista completa. El atributo también acepta la lista como texto JSON. |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

No hay métodos públicos.

### Eventos

No tiene sus propios eventos. Los eventos generales del elemento básico están en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-avatar-group>`, contrato `smart.avatar-group` versión `1.5.3` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se anuncia como un grupo. El componente proporciona su nombre accesible. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/avatar-group` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-avatar-group` |

## Véase también

- [Avatar](/es/smart/content/avatar/): un avatar individual con nombre, estado y etiqueta.
- [Avatares](/es/components/content/avatars/): avatares mediante clases CSS.
