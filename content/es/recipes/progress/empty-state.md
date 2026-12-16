---
title: "Estado vacío y primera acción"
description: "Distingue entre una sección nueva, una búsqueda sin resultados y un error de carga. En cada caso, explica el motivo y propone una acción concreta."
---

# Estado vacío y primera acción

Al abrir por primera vez una sección sin registros, el usuario ve un estado vacío. Explica por qué está vacío y ofrece una acción para empezar, por ejemplo, «Añadir producto», «Crear sitio» o «Invitar a un miembro». Si el motivo es otro, como datos en preparación, filtros sin resultados, falta de conexión, un error de carga o permisos insuficientes, adapta el mensaje y la acción al motivo.

## Ejemplo

Pulsa «Añadir producto». Aparecerá el primer producto y la cabecera mostrará el total y el botón «Añadir producto». «Volver a empezar» recupera el estado vacío.

:::example {id="recipes/empty-state/overview" label="Primer producto" preview=sandbox log_console=true log_open=false}
:::

## Cuándo usarlo

| Motivo del estado vacío | `kind` | Acción |
| :--- | :--- | :--- |
| Todavía no hay registros | `no-data` | Una acción principal para crear el primer registro |
| Primera visita a la sección | `first-use` | Una explicación y una acción, como «Crear el primer sitio» |
| Los datos se están preparando | `processing` | Indica qué ocurre y cuánto se tardará, sin pedir ninguna acción |
| El filtro o la búsqueda no encuentra coincidencias | `nothing-found` | «Restablecer filtros» o «Mostrar todos» |
| Sin conexión | `offline` | Explica qué comprobar y ofrece «Reintentar» |
| Fallo al cargar los datos | `error` | El componente añade «Reintentar» automáticamente |
| Sin permisos | `no-access` | Sin acción o con «Solicitar acceso» |

El estado vacío de una sección ocupa el espacio de la lista, con borde y tamaño `2`. En paneles y tablas usa `1/2`. En desplegables y búsquedas basta una línea (`layout="inline"`).

## Estados

Adapta el mensaje al motivo. En la primera visita, explica la sección y ofrece una acción. Si se preparan datos, indica qué ocurre y cuánto tardará. Para una búsqueda sin resultados, sugiere qué cambiar. Si falta conexión, indica qué comprobar. Si falla la carga, muestra un aviso con «Reintentar».

:::example {id="recipes/empty-state/states" label="Estados" preview=sandbox}
:::

## En el móvil

En el teléfono, el estado vacío aparece bajo el título y el botón ocupa todo el ancho. Abre el ejemplo a pantalla completa y elige el ancho de un teléfono.

:::example {id="recipes/empty-state/phone" label="Móvil" preview=sandbox}
:::

## Densidad

En administración, `data-sf-density="compact"` reduce un nivel el tamaño de la ilustración, el texto y el botón del estado vacío.

:::example {id="recipes/empty-state/density" label="Densidad" preview=sandbox}
:::

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Cabecera de la sección | [Encabezado de página](/es/smart/composite/page-header/) | Mientras no haya registros, omite `count` y el botón del slot `actions`. El estado vacío contiene la única acción |
| Estado vacío | [Estado vacío](/es/smart/feedback/empty-state/) | `kind="no-data"` `size="2"` `heading-level="2"`, con `heading` y `text` propios |
| Primera acción | [Botón](/es/smart/actions/buttons/) | En el slot `actions`, con el estilo predeterminado |
| Ubicación | borde | `radius-surface border border-outline-variant` en el espacio que ocupará la lista |
| Primer registro | [Lista](/es/smart/content/list/) | Sustituye al estado vacío. El botón «Añadir» pasa a la cabecera |

## Accesibilidad

- El título del estado vacío es un encabezado de sección (`heading-level`) que puede localizarse mediante la navegación por encabezados del lector de pantalla.
- La ilustración es decorativa y queda oculta al lector de pantalla. El título y el texto transmiten el significado.
- El nombre del botón indica qué se crea, por ejemplo, «Añadir producto».
- Al aparecer el primer registro, el foco pasa a él.

## Buenas prácticas

:::example {id="recipes/empty-state/do-dont" label="Buenas prácticas"}
:::

- **Ofrece una acción.** El estado vacío indica el primer paso. La importación y la ayuda pueden aparecer como enlaces de texto o después de crear el primer registro.
- **Explica el motivo real.** Si hay un filtro activo, indica que ninguna coincidencia cumple sus condiciones y ofrece restablecerlo. «Aún no hay productos» sugeriría que han desaparecido.
- **Muestra el botón una sola vez.** Mientras no haya registros, «Añadir» aparece en el estado vacío. Pasa a la cabecera al crear el primer registro.
- **Identifica los errores de carga.** Si falla la carga, muestra `kind="error"` con «Reintentar». Reserva «Sin resultados» para una búsqueda que haya terminado correctamente.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Estado vacío y primera acción», versión ui-1ed6b6c9a040.
Reglas:
1. kind según la causa: sin registros — no-data; primera visita a la sección — first-use (una acción «Crear…»); se están preparando los datos — processing (sin acción: qué ocurre y cuánto tardará); filtro o búsqueda — nothing-found; sin conexión — offline (Reintento manual y automático); la carga ha fallado — error (el componente añade Reintentar); sin permisos — no-access.
2. Sección vacía — sf-empty-state size="2" heading-level="2" con borde radius-surface border border-outline-variant en el espacio de la lista; en un panel — size="1/2"; en un desplegable — layout="inline".
3. Una acción en slot="actions": sf-button con el estilo predeterminado de no-data; appearance="outline" scheme="on-surface" — «Restablecer filtros» para nothing-found.
4. Mientras no haya registros, en sf-header-page ninguno count ni botones en actions; al crear el primer registro, el botón «Añadir» pasa a la cabecera. sf-header-page lee los slots al iniciarse: si la pantalla cambia sin recargar, incluye el botón de la cabecera desde el principio en el marcado — dentro de un contenedor <div slot="actions" hidden> — y muéstralo quitando hidden. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="Productos">
      <sf-breadcrumbs slot="path" aria-label="Ruta de la página" items='[{"label":"Tienda","href":"/shop/"},{"label":"Productos"}]'></sf-breadcrumbs>
    </sf-header-page>
    <div class="flex flex-col items-cross-center p-y-4 radius-surface border border-outline-variant">
      <sf-empty-state kind="no-data" size="2" heading-level="2" heading="Aún no hay productos" text="Añade el primer producto — para que la tienda empiece a recibir pedidos.">
        <sf-button slot="actions" icon-start="add" text="Añadir producto" href="/shop/products/new/"></sf-button>
      </sf-empty-state>
    </div>
  </div>
</div>
```

## Véase también

- [Lista de registros](/es/recipes/find/resource-list/): búsqueda sin resultados
- [Filtros en un panel lateral](/es/recipes/find/filter-drawer/): filtros sin coincidencias
