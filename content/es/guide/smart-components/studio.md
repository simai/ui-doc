---
title: "Studio"
description: "Cómo representa Studio las piezas, los datos y las reglas de una composición, y cómo editar su interfaz, cambiar nombres y guardar sin perder información."
---

# Studio

Studio es un editor visual de composiciones. Presenta mediante controles con nombre el modelo que se guarda en el manifiesto, de modo que no hace falta editar directamente el JSON. Esta referencia explica cómo se representa en Studio cada concepto del estándar.

## Tres conceptos

Studio presenta el modelo en tres partes:

| Concepto | Lo que representa |
|:---|:---|
| **Piezas** | Los roles ocupados por los componentes y la interfaz propia de la composición |
| **Datos** | Claves de composición. Studio utiliza claves empleadas por las variables de las reglas. |
| **Reglas** | Cuando / Solo si / Hacer |

## Pantallas y editor

- **Pantallas.** Abre una composición desde **Mis composiciones** para trabajar en el editor de composiciones.
- **Diseño del editor:**
  - A la izquierda, el árbol de piezas muestra la estructura de la composición.
  - En el centro, alternar entre las pestañas **Vista**, **Diagrama** y **Reglas**.
  - A la derecha, el inspeccionador muestra las configuraciones, valores, eventos y acciones del componente seleccionado.
  - Al fondo, el panel de pruebas incluye un registro y un botón **Reset**. Los tests se ejecutan contra una copia de los datos de demostración.

## Cuadros de diálogo

- **Dialogo de regla.** Bajo **Cuando / Solo si / Hacer**, elige el disparador, la condición y los pasos a partir de las listas que Studio crea a partir de las interfaces de los componentes.
- **Dialogo de interfaz de composición.** Edita las configuraciones, valores, eventos y acciones que expone la composición.

## Interfaz de la composición

- Para crear un evento de composición, agrega un paso **Emitir evento** o utiliza el atajo **Emitir evento…** en un evento de una pieza.
- Una acción de composición aparece dentro de la composición como un **Solicitud externa: …** que activa.
- El diagrama muestra la composición como un marco, con acciones y configuraciones en su borde izquierdo y valores y eventos en el derecho. Desde el exterior, el marco se reduce a una sola pieza.
- Una regla aparece como dos puntos de conexión unidos por una línea. La salida está en la parte que emite el evento de desencadenamiento. La entrada está en la parte que recibe la solicitud del primer paso.

## Slots en el árbol de piezas

| Elemento | Cómo aparece |
|:---|:---|
| Slot plano | Nodo trazado etiquetado “Espacio para el contenido de la página”, sin puntos de conexión |
| Slot con `accepts` | Un contenedor etiquetado con el nombre de la interfaz. Las partes dentro de él tienen los puntos de conexión habituales. |
| Contenido rechazado | Mostrado en rojo con la razón |
| Slot con `accepts` en el diagrama | Un punto de entrada único en el borde del marco |

## Etiquetas y correspondencias

- Studio lee las etiquetas para piezas, configuraciones, eventos y claves desde archivos de idioma.
- Studio rellena un parámetro de paso a partir de un campo del payload de un evento con el mismo término de glosario y lo marca como **Coincidencia**.
- Los nombres introducidos en Studio se guardan en el archivo de idioma de la composición.
- Los enlaces establecidos por conectores aparecen en gris y están marcados como **Auto**.

## Abrir, editar y guardar

Studio abre el manifiesto, el archivo de idioma y los diseños, luego los guarda en el formato definido por la norma. Consulta [Directorio de componente y manifiesto](/es/guide/smart-components/folder/#formato-del-archivo-de-manifiesto). El contenido no modificado permanece idéntico byte a byte. Esto incluye los campos `x-` (las posiciones del canvas están en `x-studio`), `$comment`, el orden de las reglas, `id`, `version`, `family`, los nombres de rol, y la marca **Auto** en los conectores. Studio escribe cadenas de composición en el archivo de idioma de la composición.

## Cambiar nombres

- Cambiar el nombre de un miembro de una interfaz modifica la interfaz. Esto incluye un ajuste (su clave `parent`-propia), un valor, un evento, una acción o un parámetro. Studio incrementa la versión principal del componente `version`.
- Otros cambios de nombre conservan la interfaz.
- Studio actualiza cada enlace, paso, lectura, `data.<key>` desencadenante, archivo de idioma y diseño afectado. La regla mantiene su `id`.

Las herramientas de IA también conservan contenido sin modificar aplicando un parche al manifiesto. Consulta [Herramientas de IA](/es/guide/smart-components/ai/#aplicar-un-parche-al-manifiesto).

## Opciones avanzadas

Usa **Avanzado** para acceder a estas características menos comunes:

- Añadir puntos de conexión manualmente
- Conectores
- Claves optimistas

## Véase también

- [Composiciones](/es/guide/smart-components/assemblies/) describen partes, datos y enlaces.
- [Reglas](/es/guide/smart-components/rules/) explican el modelo detrás del diálogo de reglas.
- [Idioma](/es/guide/smart-components/language/) describe los archivos que proporcionan las etiquetas del Studio.
