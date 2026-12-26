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
  "conversation": null,
  "messages": []
};

const initialize = async () => {
  await customElements.whenDefined('sf-chat-window');
  const chat = document.querySelector('#chat-window-embedded');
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
