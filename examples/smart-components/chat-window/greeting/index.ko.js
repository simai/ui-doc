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
  "conversation": null,
  "messages": []
};

const initialize = async () => {
  await customElements.whenDefined('sf-chat-window');
  const chat = document.querySelector('#chat-window-greeting');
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
