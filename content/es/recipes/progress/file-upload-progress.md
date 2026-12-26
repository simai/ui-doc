---
title: "Carga de archivos con progreso"
description: "Muestra el progreso de cada archivo, permite reintentar los que fallen y agrupa las cargas grandes en un panel discreto sin interrumpir el trabajo."
---

# Carga de archivos con progreso

Adjunta documentos y fotos a una noticia, a la sección «Archivos», a un mensaje de chat o a un correo. Muestra el progreso individual, identifica qué archivo se ha rechazado y por qué, y permite reintentar una carga fallida. Si hay más de diez archivos o la carga tardará más de 30 segundos, recoge las filas en un panel en una esquina para que el usuario pueda seguir trabajando.

## Ejemplo

Selecciona un escenario o añade tus propios archivos para simular la carga. Un lote de más de diez archivos o de más de 30 segundos pasa al panel de la esquina.

:::example {id="recipes/file-upload-progress/overview" label="Documentos de la noticia" preview=sandbox log="sf-file-upload-rejected sf-file-upload-retry sf-file-upload-detach sf-progress-run-cancel sf-progress-run-minimize sf-progress-run-retry" log_console=true log_open=false}
:::

## Cuándo usarlo

| Situación | Solución |
| :--- | :--- |
| Archivos adjuntos a un registro, correo o mensaje | Esta receta |
| Hasta diez archivos y menos de 30 segundos de carga | Filas dentro del campo, cada una con su progreso |
| Más de diez archivos o más de 30 segundos de carga | Las filas se agrupan en un panel en la esquina de la pantalla |
| Una sola imagen para el registro | Campo de imagen individual |
| Importación con procesamiento en el servidor, como una tabla o el archivo de un sitio | Patrón [Operación prolongada](/es/recipes/progress/long-job/) |
| Carga en segundo plano, por ejemplo, durante una sincronización | Barra o centro de notificaciones |

## Estados

:::example {id="recipes/file-upload-progress/states" label="Estados" preview=sandbox}
:::

## En el móvil

En el teléfono se usa «Seleccionar archivos» en lugar de arrastrarlos. El lote aparece en un panel inferior de casi todo el ancho. Abre el ejemplo a pantalla completa y elige el ancho de un teléfono.

:::example {id="recipes/file-upload-progress/phone" label="Móvil" preview=sandbox}
:::

## Densidad

En administración, aplica `data-sf-density="compact"` al elemento raíz para reducir un nivel el tamaño de la zona de carga, las filas y las barras de progreso.

:::example {id="recipes/file-upload-progress/density" label="Densidad" preview=sandbox}
:::

## Redacción

| Situación | Solución | Evita |
| :--- | :--- | :--- |
| Tipo no admitido | «presupuesto.zip: formato no admitido. Elige un archivo PDF, DOCX, XLSX, JPG o PNG» | «Tipo de archivo incorrecto» |
| Archivo demasiado grande | «video.mov: el archivo ocupa 340 MB y el máximo es 20 MB» | «El archivo es demasiado grande» |
| Fallo durante la carga | «Se ha interrumpido la conexión al 62 %» · «Reintentar» | «Error de carga (ERR_NETWORK)» |
| Resultado del lote | «Se han cargado 46 de 48 archivos. Dos archivos no se han podido cargar». · «Reintentar» | «Completado con errores» |

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Zona con borde discontinuo y formatos admitidos | [Carga de archivos](/es/smart/forms/file-upload/) | `formats`, `accept`, `max-size`, `multiple` |
| Fila de archivo con icono de tipo, nombre, tamaño y progreso | [Carga de archivos](/es/smart/forms/file-upload/) | `items[]`: `state: 'process'`, `progress` |
| Si se rechaza el archivo, muestra el motivo bajo el campo. Si falla la carga, indica la causa y «Reintentar» en su fila | [Carga de archivos](/es/smart/forms/file-upload/) | Evento `sf-file-upload-rejected` con `state: 'error'`, `errorMessage` y `retryText` |
| Lote en la esquina con «N de M», tiempo restante, cancelación y opción de contraer | [Operaciones de larga duración](/es/smart/feedback/progress-run/) | `look="notice"`, `total`, `value`, `remaining`, `cancelable` y `minimizable`. La página decide la ubicación del panel |
| Cuándo pasar al panel | Página | Más de diez archivos o una duración estimada superior a 30 segundos |
| Adjunto de un mensaje con anillo de progreso junto al nombre | [Anillo de progreso](/es/smart/feedback/progress-ring/) | `size="1/3"`, `value`, `label` |
| Fin de la carga con el mensaje breve «Archivos cargados» | [`SF.notify`](/es/guide/functions/actions/notify/) | `status: 'success'`. Si hubo errores, el resultado permanece en el panel hasta que el usuario lo cierre |

## Accesibilidad

- La zona de carga funciona como un botón con nombre y formatos admitidos. Entrar y Espacio abren el selector.
- El nombre, el tamaño y el progreso se leen juntos en cada fila. La barra de progreso expone su valor.
- La fila explica el error en texto. Incluye el nombre del archivo en el nombre accesible de «Reintentar».
- El panel de la esquina conserva el foco actual. Al terminar se anuncia, por ejemplo, «Se han cargado 48 archivos».
- Orden del foco: zona de carga → filas (quitar, reintentar) → panel de la esquina (contraer, cancelar).

## Buenas prácticas

- **Indica el motivo en la fila del archivo.** Por ejemplo, junto a «banner.jpg: conexión interrumpida al 62 %» aparece «Reintentar».
- **Permite seguir trabajando con un lote grande.** Para más de diez archivos o más de 30 segundos, agrupa el progreso en un panel en la esquina.
- **El éxito se anuncia brevemente y los errores permanecen visibles.** «Archivos cargados» desaparece automáticamente. El resumen con errores espera a que se cierre.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Carga de archivos con progreso», versión ui-1ed6b6c9a040.
Reglas:
1. sf-file-upload multiple con formats, accept, max-size; filas — items[] {id, name, fileSize, state: process|done|error, progress, errorMessage, retryText: 'Reintentar'}.
2. La carga la gestiona uploader la página o el servidor; indica la causa del error en la fila («conexión interrumpida al 62 %»), sf-file-upload-retry reintenta.
3. Más de 10 archivos o una duración superior a 30 segundos — se omiten las filas, el lote pasa a sf-progress-run look="notice" en la esquina de la pantalla (total, value, remaining, cancelable, minimizable); resultado con errores — run-state="partial", result-text, errors, retryable.
4. Finalización sin errores — SF.notify({status: 'success', title: 'Archivos cargados'}).
5. Adjunto del mensaje — sf-progress-ring size="1/3" junto al nombre del archivo. -->
<sf-file-upload id="files" multiple max-size="20971520" link-text="Selecciona los archivos" text="o arrástralos aquí"
  formats="PDF, DOCX, XLSX, JPG o PNG, hasta 20 MB" accept=".pdf,.docx,.xlsx,.jpg,.jpeg,.png"></sf-file-upload>
<div class="upload-corner" hidden><sf-progress-run look="notice" label="Carga de la foto" unit="archivos" cancelable minimizable></sf-progress-run></div>
<script type="module">
  const files = document.querySelector('#files');
  const toCorner = (list) => list.length > 10 || list.reduce((sum, file) => sum + file.size, 0) / speed() > 30;
  files.uploader = async (file, {signal, onProgress}) => {
    const answer = await upload('/api/files', file, {signal, onProgress});
    return {value: answer.id, href: answer.url};
  };
  files.addEventListener('sf-file-upload-finished', () => SF.notify({status: 'success', title: 'Archivos cargados'}));
</script>
```

## Dónde se utiliza

- Registros y sección «Archivos» de Larena.
- Mensajes en el chat de SIMAI Pro con anillo junto al adjunto.
- Archivos adjuntos de correo.

## Detalles de implementación

La página decide cuándo agrupar el progreso en la esquina, como en el ejemplo.

## Véase también

- [Carga de archivos](/es/smart/forms/file-upload/): componente
- [Operación prolongada](/es/recipes/progress/long-job/): importación y procesamiento en el servidor
- [Primera vista de la página](/es/recipes/progress/first-paint/)
