// La pagina fa da applicazione ospitante: fornisce i dati alla finestra e risponde alle sue richieste. La finestra delega la navigazione.
const data = {
  "me": {
    "id": 7,
    "name": "Anna"
  },
  "interlocutors": [
    {
      "id": "personal",
      "kind": "personal",
      "title": "Il mio assistente",
      "greeting": "Come posso aiutarti? Fai una domanda sul regolamento interno o allega un documento.",
      "suggestions": [
        "Quanti giorni di ferie?",
        "Come registrare una trasferta?"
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
      "title": "Risorse umane",
      "greeting": "Domande su ferie, calendario e documenti.",
      "suggestions": []
    }
  ],
  "conversations": [
    {
      "id": "thr_01",
      "title": "Ferie e rinvii",
      "type": "assistant",
      "interlocutor": "personal",
      "updated_at": "2026-10-22T10:15:00+03:00",
      "archived": false
    },
    {
      "id": "thr_02",
      "title": "Calendario di novembre",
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
    "title": "Ferie e rinvii",
    "interlocutor": "personal",
    "can_send": true
  },
  "messages": [
    {
      "id": "msg_01",
      "kind": "person",
      "author": {
        "id": 7,
        "name": "Anna",
        "own": true
      },
      "body": "A quanti giorni di ferie ho diritto e posso rinviarli?"
    },
    {
      "id": "msg_02",
      "kind": "assistant",
      "author": {
        "id": "personal",
        "name": "Il mio assistente"
      },
      "status": "completed",
      "verification": "verified",
      "body": "Ferie annuali — 28 giorni di calendario[1]. Il rinvio richiede una domanda[2].",
      "html": "<p>Ferie annuali — <strong>28 giorni di calendario</strong>[1]. Chiedi il rinvio con almeno due settimane di anticipo[2].</p>",
      "sources": [
        {
          "n": 1,
          "kind": "base",
          "title": "Regolamento delle ferie"
        },
        {
          "n": 2,
          "kind": "web",
          "title": "Codice del lavoro russo, articolo 124"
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
