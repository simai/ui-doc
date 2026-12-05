---
title: "Chat"
description: "El conjunto chat combina una ventana, mensajes, cuadro de entrada, selector de interlocutor y lista de conversaciones sobre SIMAI Framework y el conjunto view."
---

# Chat

El conjunto `chat` integra conversaciones en la página. La ventana `<sf-chat-window>` reúne la lista de conversaciones, la conversación abierta, el cuadro de entrada, el selector de interlocutor y «Mis archivos». Puedes utilizar estas piezas por separado para integrarlas en una interfaz propia. El historial utiliza el [flujo de SIMAI Framework](/es/smart/content/list-feed/).

## Conexión

El conjunto utiliza `view`. Declara ambos en la página:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view chat"></script>
```

## Páginas

- [Ventana de chat](/es/sets/chat/chat-window/): chat completo conectado al puerto del host, con conversaciones, cuadro de entrada, selector de interlocutor y «Mis archivos».
- [Lista de conversaciones](/es/sets/chat/chat-threads/): muestra las más recientes primero, agrupa por día e incluye selección, cambio de nombre, archivo y carga de más conversaciones.
- [Cuadro de entrada del chat](/es/sets/chat/chat-composer/): texto y archivos, envío con Intro, contador de caracteres y etiquetas con el progreso de carga o el error de cada archivo.
- [Mensaje de chat](/es/sets/chat/chat-message/): una respuesta del asistente con formato, fuentes y valoración, una pregunta con archivos o un mensaje entre personas.
- [Selector de interlocutor](/es/sets/chat/chat-interlocutor/): botón con el nombre del interlocutor actual y un menú para elegir otro.

## Versión del conjunto

Datos del catálogo de versiones `@simai-studio/sets` y del manifiesto del conjunto.

- Versión: **1.2.0**, entrega `chat-1b76c55e12c8` del 01/12/2026, compilada con SIMAI Framework `ui-4f5678e8c0ed` (núcleo `>=1.58.0`).
- Componentes: `sf-chat-window` 1.15.0, `sf-chat-message` 1.8.2, `sf-chat-composer` 1.3.1, `sf-chat-interlocutor` 1.0.9, `sf-chat-threads` 2.0.5.
- Paquete npm: `@simai-studio/chat`. Declaración en la página: `data-sf-sets="chat"`.
- Licencia Pro: gratuita para pequeñas empresas y para uso no comercial. Los demás usos requieren una licencia comercial de SIMAI.
- Conjunto necesario: `view` `>=1.3.0 <2.0.0`.
