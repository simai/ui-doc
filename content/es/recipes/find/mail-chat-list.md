---
title: "Lista de mensajes y conversaciones"
description: "Agrupa el correo y las conversaciones por día. Distingue el remitente, el asunto, los mensajes sin leer y los que esperan respuesta, y permite cargar más filas sin que cambie la disposición inicial."
---

# Lista de mensajes y conversaciones

La bandeja de entrada agrupa mensajes y conversaciones por día. Permite ver quién escribe, el asunto, qué mensajes quedan por leer y cuáles requieren respuesta. Al final aparece «Mostrar más». Durante la carga, cada fila tiene un marcador de posición de su mismo tamaño.

## Ejemplo

En el correo de SIMAI, pulsa una fila para abrir el mensaje a la derecha. El contador de mensajes sin leer desaparece de esa fila. «Mostrar más» carga la semana anterior. El menú «⋯» permite marcar el mensaje como leído, archivarlo o eliminarlo.

:::example {id="recipes/mail-chat-list/overview" label="Bandeja de entrada" preview=sandbox log="sf-list-open sf-list-load-more sf-list-apply" log_console=true log_open=false}
:::

## Cuándo usarlo

| Situación | Solución |
| :--- | :--- |
| Mensajes, conversaciones y notificaciones ordenados por hora y con remitente | Este patrón usa una [Lista](/es/smart/content/list/) agrupada por días |
| Mensajes de una conversación | [Conversación](/es/smart/content/list-feed/) con los mensajes más antiguos arriba y los propios a la derecha |
| Archivos y versiones sin remitentes | [Lista](/es/smart/content/list/) con iconos y grupos por clave |
| Correos con columnas, como envíos y estadísticas | Tabla con el patrón «Pie de lista» |

## Estados

:::example {id="recipes/mail-chat-list/states" label="Estados de la lista" preview=sandbox}
:::

## En el móvil

Abre el primer ejemplo con el ancho de un teléfono. Solo se muestra la lista y cada mensaje se abre en su propia página. El asunto se trunca en una línea y el contador de mensajes sin leer queda en el extremo.

## Densidad

El correo y el chat de Pro en escritorio usan densidad compacta, con filas más bajas, avatares más pequeños y texto de menor tamaño. El teléfono usa densidad normal.

:::example {id="recipes/mail-chat-list/density" label="Normal y compacta" preview=sandbox}
:::

## Redacción

- En la primera línea aparece el nombre de la persona o de la empresa que envía el mensaje.
- La segunda línea contiene el asunto y un extracto, como «Contrato de suministro para diciembre — te lo envío después de comer».
- Usa «Hoy», «Ayer» y, para los días anteriores, la fecha.
- Usa una etiqueta breve, como «Pendiente», cuando haga falta responder.
- Estado vacío: «La bandeja de entrada está vacía». Error: «No se han podido cargar los mensajes. El servidor de correo no responde. Tus mensajes siguen guardados».

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Lista | [Lista](/es/smart/content/list/) | `group-by="day"`, `sticky-headings`, `no-wrap`. `selected` identifica el mensaje abierto |
| Avatar | [Avatar](/es/smart/content/avatar/) | Campo `avatar` de la fila. `{text: "AB"}` muestra las iniciales con un fondo de color, `{icon: "smart_toy"}` indica un bot y `shape: "square"` una empresa o lista de correo |
| Remitente y asunto | [Lista](/es/smart/content/list/) | `text` contiene el remitente y `supporting` el asunto y el extracto |
| Sin leer | [Lista](/es/smart/content/list/) | `count` indica la cantidad al final de la fila. Usa `badge` «Pendiente» si hace falta responder y `pinned` si el mensaje está fijado |
| Acciones de la fila | [Lista](/es/smart/content/list/) | `actions`: «Marcar como leído», «Archivar» y «Eliminar» (`destructive`) |
| Mostrar más | [Lista](/es/smart/content/list/) | `has-more` y el evento `sf-list-load-more` |
| Primera vista | [Lista](/es/smart/content/list/) | `loading` muestra marcadores de posición para las filas |
| Conversación | [Conversación](/es/smart/content/list-feed/) | mensajes de la conversación abierta |

## Accesibilidad

Recorrido con el teclado:

1. La lista tiene una parada de tabulación. Las flechas arriba y abajo recorren las filas y Entrar abre el mensaje.
2. Mayús+F10 o la tecla de menú abre las acciones de la fila. Con el ratón o la pantalla táctil, usa «⋯».
3. El comando de navegación por encabezados permite saltar entre «Hoy» y «Ayer».
4. Al pulsar «Mostrar más», el foco se mantiene y se anuncia la carga de las filas nuevas.

| Elemento | Qué anuncia el lector de pantalla | Origen |
| :--- | :--- | :--- |
| Fila | «Ana Beltrán, Contrato de suministro para diciembre — te lo envío después de comer, 3 sin leer» | `text`, `supporting`, `count` |
| Mensaje abierto | «actual» | `selected` |
| Carga de más resultados | «Se han cargado 4 mensajes más» | lista |

## Buenas prácticas

:::example {id="recipes/mail-chat-list/do-dont" label="Buenas prácticas" preview=sandbox}
:::

- **Muestra en negrita el remitente de los mensajes sin leer.** Añade un contador solo a las conversaciones que tengan más de un mensaje nuevo. Así se distingue su estado también sin percibir el color.
- **Agrupa los mensajes por día.** Los encabezados «Hoy» y «Ayer» evitan repetir la fecha en cada fila.
- **Reserva el espacio de las filas durante la carga.** Los marcadores de posición del mismo tamaño evitan que la lista salte al llegar los mensajes.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Lista de mensajes y conversaciones», versión ui-1ed6b6c9a040.
Reglas:
1. Lista de mensajes y conversaciones — sf-list group-by="day" sticky-headings no-wrap; mensajes de una conversación — sf-list-feed, en una vista aparte.
2. Fila: text — remitente, supporting — asunto y extracto, date — hora (se agrupa por días), avatar — {text: iniciales} o {icon, shape: "square"} para empresas y bots.
3. Sin leer: nombre del remitente en negrita; count — solo en conversaciones, con más de un mensaje nuevo. Pendiente de respuesta — badge {text: "Pendiente", tone: "warning"}; fijado — pinned.
4. Acciones de la fila — actions: Leído, Archivar, Eliminar (destructive: true).
5. Carga de más resultados — has-more y sf-list-load-more; primera vista — loading; vacío — empty-text; error — sf-empty-state kind="error".
6. Correo y chat en escritorio — data-sf-density="compact"; en el móvil solo se muestra la lista, el mensaje — en su propia página. -->
<div data-sf-density="compact">
  <sf-list id="inbox" label="Bandeja de entrada" group-by="day" sticky-headings no-wrap has-more></sf-list>
</div>
<script>
  const inbox = document.getElementById('inbox');
  inbox.items = [
    {id: 'm2', text: 'Ana Beltrán', supporting: 'Contrato de suministro para diciembre — te lo envío después de comer', avatar: {text: 'AB'}, count: 3, date: '2026-11-15T11:20:00'},
    {id: 'm3', text: 'Asistente Pro', supporting: 'La solicitud requiere una respuesta n.º 4417', avatar: {icon: 'smart_toy'}, badge: {text: 'Pendiente', tone: 'warning'}, date: '2026-11-15T09:05:00'}];
  inbox.actions = [{id: 'read', text: 'Leído', icon: 'drafts'}, {id: 'archive', text: 'Archivar', icon: 'archive'}, {id: 'delete', text: 'Eliminar', icon: 'delete', destructive: true}];
  inbox.addEventListener('sf-list-load-more', () => { /* cargar mensajes anteriores */ });
</script>
```

## Dónde se utiliza

| Producto | Pantalla |
| :--- | :--- |
| Correo de SIMAI | bandeja de entrada y carpetas |
| Chat de SIMAI Pro | lista de conversaciones |
| Portal simai.io | notificaciones |

## Véase también

- [Lista](/es/smart/content/list/): configuración de la lista
- [Conversación](/es/smart/content/list-feed/): mensajes de un hilo
- [Avatar](/es/smart/content/avatar/): iniciales y colores
