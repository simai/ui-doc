// Cette page joue le rôle d’hôte. Elle fournit les données à la fenêtre et répond à ses intentions. La fenêtre ne gère pas la navigation.
const data = {
  "me": {
    "id": 7,
    "name": "Anne"
  },
  "interlocutors": [
    {
      "id": "personal",
      "kind": "personal",
      "title": "Mon assistant",
      "greeting": "Comment puis-je vous aider ? Posez une question sur le règlement interne ou joignez un document.",
      "suggestions": [
        "Combien de jours de congé?",
        "Comment déclarer un déplacement professionnel?"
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
      "title": "Ressources humaines",
      "greeting": "Questions sur les congés, le planning et les documents.",
      "suggestions": []
    }
  ],
  "conversations": [
    {
      "id": "thr_01",
      "title": "Congés et reports",
      "type": "assistant",
      "interlocutor": "personal",
      "updated_at": "2026-10-22T10:15:00+03:00",
      "archived": false
    },
    {
      "id": "thr_02",
      "title": "Planning de novembre",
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
    "title": "Congés et reports",
    "interlocutor": "personal",
    "can_send": true
  },
  "messages": [
    {
      "id": "msg_01",
      "kind": "person",
      "author": {
        "id": 7,
        "name": "Anne",
        "own": true
      },
      "body": "À combien de jours de congé ai-je droit et puis-je les reporter?"
    },
    {
      "id": "msg_02",
      "kind": "assistant",
      "author": {
        "id": "personal",
        "name": "Mon assistant"
      },
      "status": "completed",
      "verification": "verified",
      "body": "Congés annuels — 28 jours calendaires[1]. Le report se fait sur demande[2].",
      "html": "<p>Congés annuels — <strong>28 jours calendaires</strong>[1]. Demandez le report au moins deux semaines à l’avance[2].</p>",
      "sources": [
        {
          "n": 1,
          "kind": "base",
          "title": "Règlement sur les congés"
        },
        {
          "n": 2,
          "kind": "web",
          "title": "Code du travail russe, article 124"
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
