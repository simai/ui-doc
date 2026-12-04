// 이 페이지가 호스트가 되어 창에 데이터를 전달하고
// 의도에 응답합니다. 창은 다른 곳에 직접 요청하지 않습니다.
const data = {
  "me": {
    "id": 7,
    "name": "안나"
  },
  "interlocutors": [
    {
      "id": "personal",
      "kind": "personal",
      "title": "나의 도우미",
      "greeting": "회사 규칙에 대해 물어보거나 문서를 보내십시오..",
      "suggestions": [
        "휴가 몇일?",
        "여행을 어떻게 정리하는가?"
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
      "title": "프레임",
      "greeting": "휴가, 일정 및 문서에 관한 질문.",
      "suggestions": []
    }
  ],
  "conversations": [
    {
      "id": "thr_01",
      "title": "휴가 및 이동",
      "type": "assistant",
      "interlocutor": "personal",
      "updated_at": "2026-10-22T10:15:00+03:00",
      "archived": false
    },
    {
      "id": "thr_02",
      "title": "11월의 일정",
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
    "title": "휴가 및 이동",
    "interlocutor": "personal",
    "can_send": true
  },
  "messages": [
    {
      "id": "msg_01",
      "kind": "person",
      "author": {
        "id": 7,
        "name": "안나",
        "own": true
      },
      "body": "휴가 시간은 얼마나 되나요, 휴가 시간은 얼마나 되나요??"
    },
    {
      "id": "msg_02",
      "kind": "assistant",
      "author": {
        "id": "personal",
        "name": "나의 도우미"
      },
      "status": "completed",
      "verification": "verified",
      "body": "연간 휴가 — 28 일정일[1]. 전송 - 신청서[2].",
      "html": "<p>연간 휴가 — <strong>28 일정일</strong>[1]. 신청서에 따라 2주 이내에 전송[2].</p>",
      "sources": [
        {
          "n": 1,
          "kind": "base",
          "title": "휴가에 관한 규정"
        },
        {
          "n": 2,
          "kind": "web",
          "title": "노동법, 기사 124"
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
