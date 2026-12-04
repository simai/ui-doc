---
title: "Selector de perfil"
description: "Permite seleccionar, crear, renombrar, eliminar y restablecer perfiles en un panel. El sitio almacena los perfiles y sus permisos."
---

# Selector de perfil

:badge[sf-profile-picker]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

La selección del perfil le da un lugar a los perfiles: perfiles de menús, tipos de grabación y todos los que tienen perfiles. El botón que está cerrado es similar al campo: & Profile: Normal; y en el panel abierto todo se hace en el lugar. El menú del administrador y la presentación de las propiedades de Larena se usa en el menú.

## Ejemplo

:::example {id="smart-components/profile-picker/overview" label="Perfiles"}
:::

## Marcado

En el marcado se definen la etiqueta y el perfil actual, mientras que la lista de perfiles y los derechos los transmite el código del sitio:

```html
<sf-profile-picker label="Perfil" current="regular" resettable></sf-profile-picker>
```

`label` - Como se llama aquí el perfil (Profile, Vid; sin valor ○ Profile , en el idioma de página. `current` ○ ID del perfil actual. `resettable` muestra abajo "Deshacerse " a la versión estándar. `message` El texto de la última acción del sitio se muestra en el panel.

Propiedades que se definen desde el código:

- `profiles` es una lista de `{id, label, shared, builtin, editable}`. `editable: false` perfil puede seleccionar, pero no puede cambiar; `builtin` htm es un perfil estándar, no se puede cambiar de nombre ni borrar.
- `rights.create` — `{personal, shared}`: los perfiles que el hombre puede crear. El perfil personal es el único: si ya existe, el sitio web transmite `personal: false`.

## Variantes

### Tamaño

`size` — `1/2` (por defecto) o `1`.

:::example {id="smart-components/profile-picker/sizes" label="Tamaño"}
:::

## Estados

### Deshabilitado

`disabled` desactiva la selección del perfil.

:::example {id="smart-components/profile-picker/state-disabled" label="Deshabilitado"}
:::

## Comportamiento

### Contenido del panel

- Fila por cada perfil: Icono (persona personal, grupo general), nombre y firma: &quot; Personal &quot; o &quot; Personal &quot; , para todos los datos.
- Renombrar el archivo y eliminarlo en la línea; borrarlo se consulta directamente en la línea. El perfil sin derechos tiene un castillo, y no hay ninguna acción estándar.
- El nuevo perfil... abre el formulario en la lista: nombre y " Líquido " / Para todos. El nuevo perfil es una copia de la lista actual.
- «Restablecer al valor predeterminado» más abajo, si se especificó `resettable`.

Los métodos `open()`, `close()` y `toggle()` abren y cierran el panel desde el código.

### Los perfiles y los derechos pertenecen al sitio.

El componente no cambia su propia lista. Dice que ha pedido a una persona, y el sitio web responde a una nueva lista de `profiles` y el signo `current` o el texto de rechazo de `message`.

```js
const picker = document.querySelector('sf-profile-picker');
picker.profiles = [
  {id: 'regular', label: 'Normal', shared: true, builtin: true},
  {id: 'editors', label: 'Editores', shared: true},
  {id: 'mine', label: 'Mío', shared: false},
];
picker.rights = {create: {personal: false, shared: true}};
picker.setAttribute('current', 'regular');
picker.addEventListener('sf-profile-picker-select', (event) => openProfile(event.detail.id));
```

| Evento | `detail` | ¿Qué pide la persona? |
| :--- | :--- | :--- |
| `sf-profile-picker-select` | `{id}` | Seleccionar perfil |
| `sf-profile-picker-create` | `{label, shared, from}` | Crear perfil — copia `from` |
| `sf-profile-picker-rename` | `{id, label}` | renombrar |
| `sf-profile-picker-delete` | `{id}` | eliminar |
| `sf-profile-picker-reset` | `{id}` | Restablecer a valor predeterminado |

Nombres antiguos de los eventos — en la guía [Nombres antiguos](/es/guide/smart-components/names/).

## Accesibilidad

- Las flechas, `Home` y `End` avanza por las filas, `Enter` selecciona, `F2` renombra, `Delete` elimina.
- `Escape` cierra el formulario, a continuación el panel.
- Las etiquetas por defecto están en el idioma de la página.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `label` | cadena | — | — | ¿Cómo se llama aquí el perfil ("Perfil", "Vista"); sin valor — "Perfil" en el lenguaje de la página. |
| `size` | cadena | `1` | `1/2`, `1` | Escalón del elemento de apertura, líneas y panel: `1` predeterminado, por lo que la administración compacta obtiene un nivel inferior de `data-sf-density` y el teléfono ° de la escalera (C22: sin `1/2` manual por compactidad); `1/2` sigue dibujando si lo pones. |
| `resettable` | sí/no | ninguno | — | Muestra al fondo «Devolver como a todos». |
| `message` | cadena | vacío | — | Por qué la aplicación rechazó la última acción; se muestra en el panel. |
| `disabled` | sí/no | ninguno | — | — |
| `current` | cadena | vacío | — | Identificador del perfil actual. |
| `profiles` | lista | — | — | Los perfiles que propone la aplicación, `[{id, label, shared, builtin, editable}]`: `builtin` es estándar, no se denominan ni se eliminan; con `editable: false`, el perfil puede seleccionarse, pero no cambiar. La selección no cambia la lista. |
| `rights` | objeto | — | — | Lo que esta persona puede crear, `{create: {personal, shared}}`; si ninguna de las dos cosas, el nuevo perfil no está disponible. El desenlace determina la configuración de `resettable`. |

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
| `open()` | objeto | Acción open. |
| `close()` | objeto | Acción cerrar. |
| `toggle()` | objeto | Acción de interruptor. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-profile-picker-select` | `{ id: string, ids: array }` | — |
| `sf-profile-picker-create` | `{ label: string, shared: boolean, from: string, kind: "personal" \| "shared" }` | — |
| `sf-profile-picker-rename` | `{ id: string, label: string, title: string }` | — |
| `sf-profile-picker-delete` | `{ id: string, ids: array }` | — |
| `sf-profile-picker-reset` | `{ id: string }` | — |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-profile-picker>`, contrato `smart.profile-picker` versión `1.9.1` |
| Distribución | Lanzamiento de Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | De prueba: puede cambiar en las próximas versiones; funciona en la Estudio, no ha sido verificado en los productos. |
| Antes de cargar el código | Mientras el código se carga, se ve el diseño de bloque en la posición del componente `data-sf-skeleton="block"`Más detalles [Caja hasta el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como menú; se desea firmar o `aria-label`; con teclado: `↑` , `↓` , `Home` , `End` , `Enter` , `Barra espaciadora` , `F2` , `Delete` , `Esc`. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/profile-picker` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-profile-picker` |

## Véase también

- [Representación de propiedades](/es/sets/view/properties/)
- [Menú de administrador](/es/sets/admin/admin-menu/)
