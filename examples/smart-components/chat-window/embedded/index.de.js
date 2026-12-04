// Die Seite spielt den Host: Sie übergibt dem Fenster Daten und beantwortet
// seine Aktionsanfragen. Das Fenster lädt selbst keine Daten.
const data = {
  "me": {
    "id": 7,
    "name": "Anna"
  },
  "interlocutors": [
    {
      "id": "personal",
      "kind": "personal",
      "title": "Mein Assistent",
      "greeting": "Wie kann ich helfen? Fragen Sie nach den Unternehmensrichtlinien oder senden Sie ein Dokument.",
      "suggestions": [
        "Wie viele Urlaubstage habe ich?",
        "Wie beantrage ich eine Dienstreise?"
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
      "title": "Personal",
      "greeting": "Fragen zu Urlaub, Arbeitszeiten und Dokumenten.",
      "suggestions": []
    }
  ],
  "conversations": [
    {
      "id": "thr_01",
      "title": "Urlaub und Übertragung",
      "type": "assistant",
      "interlocutor": "personal",
      "updated_at": "2026-10-22T10:15:00+03:00",
      "archived": false
    },
    {
      "id": "thr_02",
      "title": "Zeitplan für November",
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
