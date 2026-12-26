---
title: "Primera vista de la página"
description: "Muestra la estructura desde el primer instante: el servidor genera el menú, los esqueletos reservan el espacio de la lista y las tarjetas, y el botón indica su propio estado de carga."
---

# Primera vista de la página

Una página de administración, correo o chat puede tardar desde unas décimas hasta varios segundos en abrirse, según la red y la cantidad de datos. Muestra desde el principio dónde aparecerá cada elemento y conserva su posición durante la carga. El servidor entrega el menú en el primer fotograma. Los marcadores de posición de las listas y tarjetas ocupan el espacio de los datos y el botón de actualización indica su propia actividad.

## Ejemplo

Elige una velocidad de red para repetir la carga de «Noticias». El menú aparece de inmediato. Los datos sustituyen a los marcadores de la lista y las tarjetas sin mover el contenido. «Actualizar» indica la actividad en el propio botón.

:::example {id="recipes/first-paint/overview" label="Noticias" preview=sandbox log="sf-menu-navigate sf-empty-state-action" log_console=true log_open=false}
:::

## Cuándo usarlo

| Situación | Solución |
| :--- | :--- |
| Se conoce la forma que tendrán los datos, como filas, indicadores o tarjetas | Coloca un esqueleto en su lugar |
| La carga a veces supera los 0,3 segundos | Muestra el esqueleto desde el primer fotograma |
| Los datos llegan por partes | Cada parte sustituye a su propio esqueleto |
| El servidor genera el menú y la cabecera | Ya están en el primer fotograma, así que pueden mostrarse directamente |
| Un botón ha iniciado la acción | Indica la actividad en el botón con `loading` |
| Espacio pequeño sin forma prevista, como el icono de un archivo o el texto «Preparando archivo…» | Indicador giratorio con etiqueta |

Evita cubrir una página o sección entera con un indicador giratorio. Oculta la estructura, provoca saltos al llegar el contenido y deja al usuario sin una estimación.

## Estados

:::example {id="recipes/first-paint/states" label="Estados" preview=sandbox}
:::

Si la carga supera los 10 segundos, añade bajo el esqueleto un mensaje como «Cargando 12.400 registros. Tardará un minuto aproximadamente».

## En el móvil

El menú pasa a un botón y la lista ocupa todo el ancho. Se mantiene el mismo esqueleto. Abre el ejemplo a pantalla completa y selecciona el ancho de un teléfono.

:::example {id="recipes/first-paint/phone" label="Móvil" preview=sandbox}
:::

## Densidad

En la administración la lista usa densidad compacta. El esqueleto comparte la altura de las filas y se reduce junto con ellas.

:::example {id="recipes/first-paint/density" label="Densidad" preview=sandbox}
:::

## Redacción

- La forma del esqueleto indica que hay contenido en camino. Puedes omitir el texto «Cargando…».
- Acompaña un indicador giratorio independiente con una etiqueta pequeña en el color del texto de ayuda, por ejemplo, «Preparando archivo…».
- Después de 10 segundos, coloca bajo el esqueleto un mensaje como «Cargando 12.400 registros. Tardará un minuto aproximadamente».

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Menú | [Menú](/es/smart/navigation/menu/) | Lo genera el servidor en el primer fotograma y se muestra directamente |
| Esqueleto de la lista mediante el estado de carga del componente | [Lista](/es/smart/content/list/) | `loading`. Asigna los datos con `items` y después quita `loading` |
| Esqueleto de un indicador: una figura con sus mismas dimensiones | [Esqueleto](/es/smart/feedback/skeleton/) | `kind="rounded"`, `width="100%"` y `height` a la altura de la tarjeta (`var(--sf-e1)`) |
| Pulsación | [Esqueleto](/es/smart/feedback/skeleton/) | `animation="pulse"` (predeterminado) |
| Botón en curso | [Botón](/es/smart/actions/buttons/) | `loading` |
| Indicador giratorio en un espacio reducido | [Indicador giratorio](/es/smart/feedback/spinner/) | `size="1/2"`, `label` y una etiqueta al lado |
| Sin datos y error | [Estado vacío](/es/smart/feedback/empty-state/) | `kind="first-use"`, `kind="error"` |

## Accesibilidad

- La región que se está cargando se marca como ocupada. El esqueleto queda oculto al lector de pantalla.
- Al llegar los datos se conserva el foco y se evita un anuncio adicional.
- El botón anuncia que la acción está en curso. El indicador giratorio tiene una etiqueta y funciona como región de estado.
- Si el sistema tiene activada la reducción de movimiento, la pulsación se detiene.

## Buenas prácticas

:::example {id="recipes/first-paint/do-dont" label="Buenas prácticas" preview=sandbox}
:::

- **Reserva el espacio exacto de los datos.** Usa el número y la altura de las filas previstas.
- **Entrega el menú desde el servidor.** Usa un esqueleto de filas solo cuando el menú llegue mediante una petición aparte.
- **Indica la actividad en el propio botón.** Evita un aviso flotante o un indicador giratorio separado.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Primera vista de la página», versión ui-1ed6b6c9a040.
Reglas:
1. El servidor entrega el menú y la cabecera en el primer fotograma; omite el esqueleto del menú.
2. Lista — sf-list loading desde el primer fotograma; datos — items, y después quita loading.
3. Indicadores y tarjetas — sf-skeleton kind="rounded" width="100%" height="var(--sf-e1)" en el lugar de cada tarjeta; región con aria-busy="true", esqueleto aria-hidden.
4. Acción del botón — sf-button loading. sf-spinner con etiqueta — solo en un espacio pequeño sin forma prevista. Evita el indicador giratorio a página o sección completa.
5. Más de 10 segundos — línea bajo el esqueleto, qué ocurre y cuánto tardará. -->
<sf-menu label="Secciones del panel de administración" appearance="navigation" current="news"></sf-menu>
<div id="tiles" aria-busy="true">
  <div class="news-tile" aria-hidden="true">
    <sf-skeleton kind="text" size="2" width="40%"></sf-skeleton>
    <sf-skeleton kind="text" size="1/2" width="70%"></sf-skeleton>
  </div>
</div>
<sf-list id="news" loading label="Noticias"></sf-list>
<script type="module">
  const news = document.querySelector('#news');
  const answer = await fetch('/api/news').then((response) => response.json());
  news.items = answer.items;
  news.removeAttribute('loading');
</script>
```

## Dónde se utiliza

- Secciones, listas y resúmenes de la administración de Larena.
- Listas de mensajes y conversaciones de SIMAI Pro.

## Detalles de implementación

El esqueleto actual de la lista omite el espacio del icono y de la segunda línea. Por eso, durante la carga, la lista es algo más baja que con los datos reales.

## Véase también

- [Esqueleto](/es/smart/feedback/skeleton/), [Indicador giratorio](/es/smart/feedback/spinner/)
- [Estado vacío](/es/recipes/progress/empty-state/)
- [Carga de archivos con progreso](/es/recipes/progress/file-upload-progress/)
