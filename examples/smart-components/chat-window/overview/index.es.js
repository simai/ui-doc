// El host local entrega los datos de la ventana y responde a sus solicitudes. La ventana no hace peticiones externas.
const data = {
  "me": {
    "id": 7,
    "name": "Ana"
  },
  "interlocutors": [
    {
      "id": "personal",
      "kind": "personal",
      "title": "Mi asistente",
      "greeting": "¿En qué puedo ayudarte? Pregunta por las normas de la empresa o envía un documento.",
      "suggestions": [
        "¿Cuántos días de vacaciones me corresponden?",
        "¿Cómo solicito un viaje de trabajo?"
      ],
      "capabilities": {
        "attachments": true,
        "proposals": true,
        "memory": true
      }
    },
    {
      "id": "hr",
      "kind": "knowledge",
      "title": "Recursos humanos",
      "greeting": "Consultas sobre vacaciones, horarios y documentos.",
      "suggestions": []
    }
  ],
  "conversations": [
    {
      "id": "thr_01",
      "title": "Vacaciones y cambio de fechas",
      "type": "assistant",
      "interlocutor": "personal",
      "updated_at": "2026-10-22T10:15:00+03:00",
      "archived": false
    },
    {
      "id": "thr_02",
      "title": "Calendario de noviembre",
      "type": "assistant",
      "interlocutor": "hr",
      "updated_at": "2026-10-21T16:40:00+03:00",
      "archived": false
    }
  ],
  "history": {
    "has_older": false
  },
  "feed_state": "ready",
  "limits": {
    "body_chars": 4000,
    "files_per_message": 5
  },
  "conversation": {
    "id": "thr_01",
    "title": "Vacaciones y cambio de fechas",
    "interlocutor": "personal",
    "can_send": true
  },
  "messages": [
    {
      "id": "msg_01",
      "kind": "person",
      "author": {
        "id": 7,
        "name": "Ana",
        "own": true
      },
      "body": "¿Cuántos días de vacaciones me corresponden y puedo cambiar las fechas?"
    },
    {
      "id": "msg_02",
      "kind": "assistant",
      "author": {
        "id": "personal",
        "name": "Mi asistente"
      },
      "status": "completed",
      "verification": "verified",
      "body": "Vacaciones anuales — 28 días naturales[1]. Cambio de fechas — previa solicitud[2].",
      "html": "<p>Vacaciones anuales — <strong>28 días naturales</strong>[1]. Cambio de fechas — previa solicitud con al menos dos semanas de antelación[2].</p>",
      "sources": [
        {
          "n": 1,
          "kind": "base",
          "title": "Reglamento de vacaciones"
        },
        {
          "n": 2,
          "kind": "web",
          "title": "Código del Trabajo, artículo 124"
        }
      ]
    }
  ]
};

const initialize = async () => {
  await customElements.whenDefined('sf-chat-window');
  const chat = document.querySelector('#chat-window-overview');
  if (!chat || chat.dataset.exampleReady === 'true') return;
  chat.dataset.exampleReady = 'true';
  chat.connectPort({
    port: 'simai.chat-port',
    version: '1.0.0',
    capabilities: ['conversation-manage'],
    raise: () => ({answer: 'unavailable', reason: 'example'}),
  });
  chat.setData(data);
};

initialize();
