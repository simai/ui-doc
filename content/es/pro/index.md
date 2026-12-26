---
title: "Pro"
description: "El paquete pro agrupaba los componentes de SIMAI Pro. Los proyectos con una versión fijada conservan el acceso hasta el 1 de marzo de 2027. Los proyectos nuevos cargan conjuntos de componentes."
---

# Pro

> El paquete `pro` permitía cargar todos los componentes de SIMAI Pro sobre SIMAI Framework. Los proyectos que ya tienen una versión fijada pueden seguir usándola hasta el 1 de marzo de 2027. Las páginas nuevas cargan [conjuntos de componentes](/es/sets/). Los ejemplos de este sitio utilizan esos conjuntos, por lo que aquí no hay demostraciones del paquete `pro`.

## Dónde encontrar los componentes de pro

| Componente del paquete `pro` | Ubicación actual |
|:---|:---|
| `sf-view`, `sf-view-table`, `sf-view-properties` | Conjunto [Vistas de datos](/es/sets/view/) (`view`) |
| `sf-chat-window`, `sf-chat-message`, `sf-chat-composer`, `sf-chat-interlocutor`, `sf-chat-threads` | Conjunto [Chat](/es/sets/chat/) (`chat`) |
| `sf-mail-letters`, `sf-mail-library`, `sf-mail-structure`, `sf-mail-canvas`, `sf-mail-inspector` | Conjunto [Correo](/es/sets/mail/) (`mail`) |
| `sf-editor-content` | El [editor de páginas](/es/sets/editor/editor/) `sf-editor`, del conjunto `editor`, también abre documentos del editor anterior. Consulta [Editor de contenido](/es/pro/editor/editor-content/). |
| `sf-message-log` | El componente [Secuencia de publicaciones](/es/smart/content/list-feed/) `sf-list-feed` de SIMAI Framework. Consulta [Secuencia de mensajes](/es/pro/chat/message-log/). |

Carga cada componente desde una sola fuente por página. Si el paquete `pro` y un conjunto registran la misma etiqueta, el cargador muestra un error en la consola. Para migrar, consulta [Cómo cargar un conjunto](/es/sets/connect/).

## Chat

Aquí se documenta el nombre anterior de la secuencia de mensajes. Los componentes de chat están en el conjunto [Chat](/es/sets/chat/).

- [Secuencia de mensajes](/es/pro/chat/message-log/)

## Editor de páginas

Aquí se documenta el antiguo editor de contenido. El editor de bloques unificado `<sf-editor>` pertenece al conjunto [Editor de páginas](/es/sets/editor/).

- [Editor de contenido](/es/pro/editor/editor-content/)

## Licencia

SIMAI Framework se distribuye con la licencia Apache-2.0. Los componentes Pro son gratuitos para pequeñas empresas (PolyForm Small Business 1.0.0) y para usos no comerciales (PolyForm Noncommercial 1.0.0). Para otros usos hay que solicitar una licencia comercial a SIMAI. Cuando se usan como parte de Larena, se aplica la licencia de Larena. Los conjuntos Pro se rigen por las mismas condiciones. Consulta [Licencia de los conjuntos](/es/sets/licence/).

## Carga en proyectos con una versión fijada

Cada versión del paquete `pro` se compila sobre una versión concreta de SIMAI Framework. El repositorio `simai/ui-pro` publica el paquete junto con su suma de comprobación. Si tu proyecto ya tiene una versión fijada, declara el paquete antes de cargar Core:

```html
<script>
  window.SF_BOOT_CONFIG = {packages: {pro: {base: '/assets/pro/<commit del paquete>/smart'}}};
</script>
```

Consulta [Añadir un componente a una página](/es/guide/smart-components/page/#añadir-un-componente-a-una-página).
