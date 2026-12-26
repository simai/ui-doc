// Um aplicação que vive nesta página: ele entrega a janela seus dados e respostas
// A janela em si não vai a lugar nenhum.
const data = {
  "me": {
    "id": 7,
    "name": "Ana"
  },
  "interlocutors": [
    {
      "id": "personal",
      "kind": "personal",
      "title": "Meu assistente",
      "greeting": "Como posso ajudar? Pergunte sobre as normas da empresa ou envie um documento.",
      "suggestions": [
        "Quantos dias de férias tenho?",
        "Como solicitar uma viagem a trabalho?"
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
      "greeting": "Dúvidas sobre férias, cronogramas e documentos.",
      "suggestions": []
    }
  ],
  "conversations": [
    {
      "id": "thr_01",
      "title": "Férias e alteração de datas",
      "type": "assistant",
      "interlocutor": "personal",
      "updated_at": "2026-10-22T10:15:00+03:00",
      "archived": false
    },
    {
      "id": "thr_02",
      "title": "Cronograma de novembro",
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
    "title": "Férias e alteração de datas",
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
      "body": "A quantos dias de férias tenho direito e posso mudar as datas?"
    },
    {
      "id": "msg_02",
      "kind": "assistant",
      "author": {
        "id": "personal",
        "name": "Meu assistente"
      },
      "status": "completed",
      "verification": "verified",
      "body": "Férias anuais — 28 dias do calendário[1]. A alteração das datas deve ser solicitada[2].",
      "html": "<p>Férias anuais — <strong>28 dias do calendário</strong>[1]. Para mudar as datas, envie a solicitação com pelo menos duas semanas de antecedência[2].</p>",
      "sources": [
        {
          "n": 1,
          "kind": "base",
          "title": "Regulamento de férias"
        },
        {
          "n": 2,
          "kind": "web",
          "title": "Código do Trabalho da Rússia, artigo 124"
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
