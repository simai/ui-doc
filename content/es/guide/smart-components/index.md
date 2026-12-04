---
title: "Componentes Smart"
description: "El estándar simai.smart-component 1.3.15 y el directorio de cinco archivos de la versión 1.4: interfaz, vista inicial, puertos, entorno de ejecución, composiciones, datos y comprobaciones."
---

# Componentes Smart

El estándar de componentes Smart de SIMAI Framework abarca desde un interruptor hasta una pantalla de administración completa. En esta guía aprenderás a incorporar componentes a una página, componer pantallas, conectar datos y escribir tus propios componentes.

> **Estado.** Esta guía documenta el estándar `simai.smart-component` 1.3.15, el vocabulario `simai.smart-vocabulary` 1.1.5 y la estructura de directorios de la versión 1.4, con cinco archivos que mantiene el autor. Cada componente Smart de SIMAI Framework tiene un manifiesto conforme al estándar, una vista inicial y un directorio con la estructura 1.4. La [comparación con el modelo anterior](/es/guide/smart-components/comparison/) indica dónde encontrar cada concepto en el modelo actual.

## El modelo de un vistazo

Todos los componentes Smart exponen la misma interfaz de cuatro partes:

:::diagram {engine=mermaid title="Cuatro partes de la interfaz de un componente Smart: recibe ajustes y acciones, expone valores y eventos"}
flowchart LR
    settings["Ajustes"] --> box["Componente Smart — pieza o composición"]
    actions["Acciones"] --> box
    box --> values["Valores"]
    box --> events["Eventos"]
:::

- Los **ajustes** y las **acciones** son las entradas: la página o la composición que contiene el componente proporciona los ajustes y solicita las acciones.
- Los **valores** y los **eventos** son las salidas: expresan el estado del componente y lo que ha sucedido.
- Estas cuatro listas constituyen toda la interfaz que ven la página, Studio y las herramientas de IA.

Los componentes están pensados para navegadores modernos. Utilizan funciones disponibles en los principales motores de navegador. Las funciones específicas de un motor aportan mejoras opcionales. La política de [compatibilidad con navegadores](/es/guide/smart-components/runtime/#navegadores) no establece versiones mínimas.

Por dentro, un componente puede ser una **pieza**, implementada directamente en código, o una **composición**, hecha de piezas. Tres conceptos describen una composición:

| Concepto | Significado |
|:---|:---|
| **Piezas** | Componentes a los que se asignan roles como búsqueda, lista u origen de datos. |
| **Datos** | Valores con nombre que pertenecen a la composición y tienen un único responsable de escritura. |
| **Reglas** | Cuándo → Solo si → Hacer. |

Las piezas leen y escriben datos. Las reglas reaccionan a los eventos, de modo que las piezas colaboran sin llamarse directamente. Una composición expone la misma interfaz que una pieza y puede formar parte de otra composición.

## Por dónde empezar

| Tarea | Páginas |
|:---|:---|
| Añadir un componente a una página | [Modelo del componente](/es/guide/smart-components/model/), [Uso en una página](/es/guide/smart-components/page/), [Slots](/es/guide/smart-components/slots/) |
| Construir una pantalla con componentes | [Composiciones](/es/guide/smart-components/assemblies/), [Reglas](/es/guide/smart-components/rules/), [Datos del servidor](/es/guide/smart-components/data/), [Preferencias de visualización](/es/guide/smart-components/view-preferences/) |
| Mostrar y editar propiedades de registros | [Campos por tipo de propiedad](/es/guide/smart-components/field-renderers/), [Galería de tipos de propiedades](/es/guide/smart-components/property-types/) |
| Escribir un componente | [Directorio del componente y manifiesto](/es/guide/smart-components/folder/), [Carga y entorno de ejecución compartido](/es/guide/smart-components/runtime/), [Marcado y plantillas](/es/guide/smart-components/markup/), [Comprobaciones](/es/guide/smart-components/quality/), [Reglas para autores](/es/guide/smart-components/authors/) |
| Trabajar con Studio o con IA | [Studio](/es/guide/smart-components/studio/), [Guía para agentes de IA](/es/guide/smart-components/ai/) |
| Publicar los componentes de un socio o de un proyecto | [Paquetes de socios y proyectos](/es/guide/smart-components/packages/), [Comprobaciones](/es/guide/smart-components/quality/) |

## Páginas de esta sección

- [Modelo del componente](/es/guide/smart-components/model/) — La interfaz de cuatro partes: ajustes, valores, eventos y acciones. Tipos, valores predeterminados y controlados, resultados, cancelación, efectos secundarios y versión de la interfaz.
- [Uso en una página](/es/guide/smart-components/page/) — Cómo usar un componente Smart desde HTML y JavaScript: atributos y propiedades, eventos change, solicitudes cancelables, notificaciones de acciones completadas y botones con `data-sf-action`.
- [Directorio del componente y manifiesto](/es/guide/smart-components/folder/) — Dónde se crean los componentes Smart, cuáles son los cinco archivos que mantiene el autor, qué genera la compilación y cómo se escribe, guarda y valida el manifiesto.
- [Marcado y plantillas](/es/guide/smart-components/markup/) — Cómo se escribe la plantilla HTML predeterminada, se compila para Lit, se expone el estado y se reutiliza en el navegador el marcado estático del servidor.
- [Composiciones](/es/guide/smart-components/assemblies/) — Cómo componer componentes mediante claves con un único responsable de escritura, valores derivados, roles, enlaces, listas fijas, visibilidad condicional y disposiciones.
- [Primer renderizado y carga diferida](/es/guide/smart-components/first-paint/) — Cómo se captura en la compilación la vista inicial de un componente Smart, se genera su esqueleto y se hidrata el marcado sin desplazar el contenido.
- [Carga y entorno de ejecución compartido](/es/guide/smart-components/runtime/) — Cómo cargar componentes Smart con un único entorno de ejecución por página: ABI, manifiesto, orden de carga de elementos con puerto y hojas de estilo.
- [Reglas](/es/guide/smart-components/rules/) — Cómo definir reglas ordenadas para una composición: desencadenantes, condiciones, pasos, respuestas del host, ramas alternativas, ejecuciones simultáneas y prevención de ciclos.
- [Datos del servidor](/es/guide/smart-components/data/) — Cómo consultar y modificar datos del host mediante puertos y adaptadores, gestionar la primera respuesta, revalidar datos, paginar y resolver conflictos.
- [Preferencias de visualización](/es/guide/smart-components/view-preferences/) — Cómo guardar el orden y ancho de las columnas, la ordenación y el tamaño de página en el navegador o, para cada usuario, en el servidor mediante `SF.Preferences`.
- [Slots](/es/guide/smart-components/slots/) — Cómo insertar contenido en un componente Smart mediante slots simples, slots que sustituyen un ajuste, slots con interfaz accepts y slots por registro.
- [Campos de formulario](/es/guide/smart-components/forms/) — Qué declara un componente asociado a un formulario: formato del valor, restablecimiento, restauración, validación, eventos input y change y valores heredados.
- [Campos por tipo de propiedad](/es/guide/smart-components/field-renderers/) — Cómo `SF.fieldRenderers` representa una propiedad según su tipo al mostrarla, editarla, usarla en una celda o filtrar por ella, y cómo recibe los cambios el host.
- [Galería de tipos de propiedades](/es/guide/smart-components/property-types/) — Compara todos los tipos de propiedad de SF.fieldRenderers y sus variantes en los modos de lectura y edición.
- [Registros: filas y nodos](/es/guide/smart-components/entries/) — Cómo las tablas, listas, árboles y secuencias representan registros: claves y estado por registro, selección, acciones, celdas y ventanas para listas largas.
- [Ventanas y paneles](/es/guide/smart-components/layers/) — Cómo comparten las ventanas modales, los paneles laterales y emergentes, los menús, las listas desplegables y las notificaciones la pila de capas, el foco y los motivos de cierre.
- [Apariencia](/es/guide/smart-components/look/) — Cuándo usar un ajuste o una plantilla y cuándo crear otro componente. Variables CSS, clases públicas y personalización de estados y composiciones.
- [Idioma](/es/guide/smart-components/language/) — Cómo se resuelven los textos de interfaz, los mensajes de las reglas y las opciones de listas fijas, y qué ocurre al cambiar de idioma o faltar una traducción.
- [Accesibilidad](/es/guide/smart-components/accessibility/) — Cómo declarar el rol, el nombre accesible y las teclas de un componente Smart, qué anuncia una composición al lector de pantalla y qué debe comprobarse en el navegador.
- [Nombres y vocabulario común](/es/guide/smart-components/names/) — Reglas para etiquetas y familias, registro de nombres y vocabulario simai.smart-vocabulary: roles, claves, verbos, términos de datos, nombres de eventos y alias con fecha de retirada.
- [Paquetes de socios y proyectos](/es/guide/smart-components/packages/) — Cómo publicar paquetes de componentes Smart con prefijo propio, declarar el paquete en el manifiesto e integrar sus componentes a través de una interfaz con versión.
- [Comprobaciones](/es/guide/smart-components/quality/) — Qué comprueba la compilación de SIMAI Framework en cada componente Smart, cómo se verifican las versiones con 27a y cómo interpretar los perfiles de calidad y las pruebas previas a la publicación.
- [Reglas para autores](/es/guide/smart-components/authors/) — Cuándo regenerar archivos, volver a capturar la vista inicial o incrementar la versión de un componente Smart. Incluye la ficha simai.linkage 1.0.0 y sus comprobaciones.
- [Studio](/es/guide/smart-components/studio/) — Cómo representa Studio las piezas, los datos y las reglas de una composición, y cómo editar su interfaz, cambiar nombres y guardar sin perder información.
- [Guía para agentes de IA](/es/guide/smart-components/ai/) — Cómo consultar las reglas, los manifiestos de ejemplo y el catálogo de piezas de simai.smart-component.ai.json, y cómo aplicar parches al manifiesto desde un agente de IA.
- [Comparación con el modelo anterior](/es/guide/smart-components/comparison/) — Correspondencia entre el modelo anterior de SIMAI Framework, basado en SfBaseElement y smart.manifiesto.json, y el estándar actual de componentes Smart.

## Fuentes

- Estándar de autoría: `simai.smart-component` 1.3.15. Para la estructura de cinco archivos de la versión 1.4, consulta `docs/developer/component-files-1.4-report.md` en `simai/ui-source`.
- Entorno de ejecución compartido y puertos declarados por el elemento: `docs/developer/shared-runtime.md` y `docs/developer/early-port.md` en `simai/ui-source`.
- Fichas de vinculación, inventarios y comprobaciones de versiones: `simai.linkage` 1.0.0.
- Vocabulario común: `simai.smart-vocabulary` 1.1.5.
- Resumen para agentes de IA: `build-ai-summary.mjs` genera `simai.smart-component.ai.json` a partir del estándar, el vocabulario, los manifiestos de ejemplo y `parts-catalogue.json`, el catálogo de interfaces de los componentes distribuidos.

Si hay diferencias de interpretación, prevalece la versión inglesa del estándar.
