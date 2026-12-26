---
title: "Recetas"
description: "Ejemplos interactivos de pantallas habituales de un sitio o panel de administración, compuestas con piezas de SIMAI Framework. Cada receta explica cuándo usarla, cómo montarla y qué bloque copiar para un asistente de IA."
---

# Recetas

Cada receta reúne componentes del framework para resolver una pantalla habitual. Incluye un ejemplo interactivo, indicaciones sobre cuándo usarlo, enlaces a los componentes y ejemplos de errores frecuentes junto a su corrección. Al final encontrarás el marcado y las reglas en un solo bloque que puedes copiar en la tarea de un asistente de IA.

Las recetas permiten reproducir la misma pantalla de forma coherente, tanto si la monta una persona como si la genera un asistente. Consulta las piezas y sus ajustes en [Componentes](/es/components/) y [Componentes Smart](/es/smart/). Aquí verás cómo combinarlos.

## Recetas por tarea

Elige la receta según lo que tenga que hacer la persona en la pantalla: esperar, buscar, editar, eliminar, consultar novedades o navegar.

### Progreso y espera

| Receta | Cuándo usarlo | Componentes utilizados |
| :--- | :--- | :--- |
| [Estado vacío y primera acción](/es/recipes/progress/empty-state/) | La sección está vacía o la búsqueda no devuelve resultados | Estado vacío, botón y lista |
| [Carga de archivos con progreso](/es/recipes/progress/file-upload-progress/) | Añadir archivos y seguir la carga | Carga de archivos, barra y anillo de progreso y notificación |
| [Primera vista de la página](/es/recipes/progress/first-paint/) | Mostrar la estructura de la página mientras llegan los datos | Esqueleto de carga, lista, menú e indicador de actividad |
| [Estado de un pedido o una solicitud](/es/recipes/progress/order-status/) | Indicar en qué etapa está un pedido y qué sucederá después | Pasos y cronología |
| [Operaciones de larga duración](/es/recipes/progress/long-job/) | Una tarea de servidor dura minutos u horas y hay que mostrar el progreso, el tiempo restante y el resultado | Indicador de progreso y notificación |
| [Primeros pasos](/es/recipes/progress/onboarding-checklist/) | Completar varias tareas de inicio en cualquier orden, con un recuento como «3 de 5» | Lista, barra de progreso y estado vacío |
| [Consumo del plan](/es/recipes/progress/quota-usage/) | Mostrar cuánto espacio, cuántos sitios o cuántos usuarios se han consumido de la cuota del plan | Barra de progreso, elemento de lista y tabla |

### Buscar y seleccionar

| Receta | Cuándo usarlo | Componentes utilizados |
| :--- | :--- | :--- |
| [Lista de registros](/es/recipes/find/resource-list/) | Mostrar todos los registros de un tipo, como sitios, pedidos o usuarios | Título de página, búsqueda, control segmentado, lista y estado vacío |
| [Filtros en un panel lateral](/es/recipes/find/filter-drawer/) | Filtrar por tres o más criterios | Panel lateral, casillas, botones de opción, etiquetas y lista |
| [Barra de herramientas de una lista](/es/recipes/find/list-toolbar/) | Buscar, filtrar, configurar columnas y recuperar vistas sobre una tabla | Búsqueda, control segmentado, configuración y vista de datos |
| [Pie de una lista](/es/recipes/find/list-bottom/) | Mostrar el total de registros, la posición actual y cómo avanzar | Paginación, botón «Mostrar más» y lista desplegable |
| [Selección mediante tarjetas](/es/recipes/find/choice-cards/) | Elegir entre opciones con una descripción, un precio o un plazo | Tarjetas de selección, botones de opción y casillas |
| [Lista de mensajes y conversaciones](/es/recipes/find/mail-chat-list/) | Identificar remitentes, asuntos y mensajes sin leer en la bandeja de entrada o las conversaciones | Lista de actividad, avatar y esqueleto de carga |
| [Período de un informe](/es/recipes/find/report-period/) | Consultar los datos del informe para los días elegidos | Selector de fechas con intervalos predefinidos y control segmentado |

### Editar y guardar

| Receta | Cuándo usarlo | Componentes utilizados |
| :--- | :--- | :--- |
| [Ficha de registro](/es/recipes/edit/record-card/) | Consultar y, de vez en cuando, editar un registro | Título de página, menú contextual, tarjeta, lista de detalles y cronología |
| [Formulario de configuración](/es/recipes/edit/settings-form/) | Guardar varios ajustes al mismo tiempo | Tarjetas, campos, botones de opción, interruptores, botones y notificación |
| [Guardado y errores de formulario](/es/recipes/edit/save-and-errors/) | Informar del guardado en curso, los errores o los cambios de otra persona | Botón, aviso, campos y pestañas |
| [Finalización de la compra](/es/recipes/edit/checkout/) | Recorrer el carrito, la entrega, el pago y la confirmación | Pasos, selección mediante tarjetas, fecha, teléfono y campos de formulario |
| [Formulario en un diálogo](/es/recipes/edit/dialog-form/) | Abrir un formulario de dos o tres campos sobre la página | Diálogo, campos, casilla y botones |
| [Personalización del color y el tema](/es/recipes/edit/brand-theme/) | Elegir el color de marca y el tema del sitio | Selector de color, generador de temas y menú |

### Eliminar y deshacer

| Receta | Cuándo usarlo | Componentes utilizados |
| :--- | :--- | :--- |
| [Eliminar un elemento](/es/recipes/remove/delete/) | Eliminar un elemento personal o compartido, con o sin posibilidad de recuperarlo | Lista, notificación con «Deshacer», confirmación y diálogo |
| [Selección de filas y acciones masivas](/es/recipes/remove/bulk-actions/) | Aplicar la misma acción a varias filas | Vista de datos, casillas, confirmación y notificación |

### Informar al usuario

| Receta | Cuándo usarlo | Componentes utilizados |
| :--- | :--- | :--- |
| [Panel de indicadores](/es/recipes/notify/dashboard/) | Destacar los problemas y mostrar el estado general en la primera pantalla | Sección «Requiere atención», tarjetas de indicadores y cronología |
| [Lista de notificaciones](/es/recipes/notify/notifications/) | Consultar los eventos pendientes de atención | Botón con icono, panel emergente, control segmentado y lista por día |
| [Copiar un valor](/es/recipes/notify/copy/) | Copiar una clave, un comando, un número o un enlace para usarlo en otro lugar | Botón para copiar, bloque de código, campo y tabla |
| [Elegir el tipo de mensaje](/es/recipes/notify/which-message/) | Decidir dónde mostrar un mensaje | Barra de avisos, aviso en la página, notificación emergente y confirmación |
| [Barra de avisos del sistema](/es/recipes/notify/system-bar/) | Comunicar algo que afecta a todo el producto, como el mantenimiento programado o la facturación | Barra de avisos y botón |

### Navegación

| Receta | Cuándo usarlo | Componentes utilizados |
| :--- | :--- | :--- |
| [Estructura del panel de administración](/es/recipes/navigate/admin-frame/) | Organizar una aplicación en secciones con un menú lateral y una cabecera | Menú, título de página, ruta de navegación y panel lateral |
| [Cabecera del sitio](/es/recipes/navigate/site-header/) | Reunir el logotipo, las secciones, la búsqueda, el idioma y el tema en una sola fila | Cabecera, menú, búsqueda, selector de idioma y botones con icono |

### Diseño visual

| Receta | Cuándo usarlo | Componentes utilizados |
| :--- | :--- | :--- |
| [Portada y banner promocional](/es/recipes/decorate/hero-and-promo/) | Presentar el sitio y guiar al visitante hacia una acción | Título, texto y botones |

## Criterios de selección

Estas pantallas y acciones son habituales en los sitios y paneles de administración. También son las que más varían entre implementaciones:

- **Lista, ficha y formulario.** Son las tres pantallas que se recorren al buscar, consultar y modificar un registro.
- **Eliminación y estado vacío.** Un error sale caro cuando se elimina el registro equivocado o se deja a alguien ante una pantalla vacía sin forma de continuar.
- **Filtros, panel de indicadores y notificaciones.** Son pantallas que suelen reconstruirse cada vez con piezas distintas.
- **Copia de valores.** Casi todas las pantallas ofrecen una clave, un comando, un número o un enlace que se puede copiar.

Las recetas utilizan exclusivamente los componentes de la versión del framework que documenta este sitio.

## Qué incluye cada receta

- **Ejemplo.** Prueba los controles y consulta sus eventos en el registro situado debajo del ejemplo.
- **Cuándo usarlo.** Describe los casos adecuados y cuándo conviene elegir otra receta o componente.
- **Componentes utilizados.** Enumera las piezas, enlaza sus páginas y detalla la configuración.
- **Estados.** Muestra la pantalla durante la carga, sin datos, con errores o en modo de solo lectura.
- **En el móvil.** Indica qué acciones pasan al menú y qué contenido ocupa una segunda fila.
- **Densidad.** Compara las variantes normal y compacta.
- **Accesibilidad.** Describe el recorrido con el teclado y los anuncios del lector de pantalla.
- **Buenas prácticas.** Compara un ejemplo correcto con borde verde y un error frecuente con borde rojo.
- **Bloque para el asistente de IA.** Copia el bloque completo en la tarea. Incluye las reglas y el marcado. Las reglas iniciales tienen prioridad sobre el ejemplo que las sigue.
