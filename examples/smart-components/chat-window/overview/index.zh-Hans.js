// 宿主应用提供聊天数据并处理用户操作，本例不向服务器发送请求。
const data = {
  "me": {
    "id": 7,
    "name": "安娜"
  },
  "interlocutors": [
    {
      "id": "personal",
      "kind": "personal",
      "title": "我的助手",
      "greeting": "有什么可以帮您？您可以询问公司规章，也可以发送文档。",
      "suggestions": [
        "年假有多少天？",
        "如何申请出差？"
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
      "title": "人事",
      "greeting": "可以在这里咨询休假、排班和文档相关问题。",
      "suggestions": []
    }
  ],
  "conversations": [
    {
      "id": "thr_01",
      "title": "年假与调休申请",
      "type": "assistant",
      "interlocutor": "personal",
      "updated_at": "2026-10-22T10:15:00+03:00",
      "archived": false
    },
    {
      "id": "thr_02",
      "title": "十一月排班表",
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
    "title": "年假与调休申请",
    "interlocutor": "personal",
    "can_send": true
  },
  "messages": [
    {
      "id": "msg_01",
      "kind": "person",
      "author": {
        "id": 7,
        "name": "安娜",
        "own": true
      },
      "body": "我有多少天年假？可以调整休假日期吗？"
    },
    {
      "id": "msg_02",
      "kind": "assistant",
      "author": {
        "id": "personal",
        "name": "我的助手"
      },
      "status": "completed",
      "verification": "verified",
      "body": "年假为 28 个日历日[1]。如需调整休假日期，请提交申请[2]。",
      "html": "<p>年假为 <strong>28 个日历日</strong>[1]。如需调整休假日期，请至少提前两周提交申请[2]。</p>",
      "sources": [
        {
          "n": 1,
          "kind": "base",
          "title": "休假规定"
        },
        {
          "n": 2,
          "kind": "web",
          "title": "《俄罗斯联邦劳动法典》第 124 条"
        }
      ]
    }
  ]
};

const initialize = async () => {
  if (!window.SF?.language) {
    await new Promise(resolve => window.addEventListener('sf-loader-init', resolve, {once: true}));
  }
  const template = document.querySelector('#chat-window-template');
  if (!template) return;
  await new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.onload = resolve;
    script.onerror = () => reject(new Error('无法加载聊天窗口的简体中文词条'));
    script.src = new URL('../overview/assets/chat-window.zh-Hans.js', document.baseURI).href;
    document.head.append(script);
  });
  const chat = template.content.firstElementChild.cloneNode(true);
  template.replaceWith(chat);
  await customElements.whenDefined('sf-chat-window');
  chat.connectPort({
    port: 'simai.chat-port',
    version: '1.0.0',
    capabilities: ['conversation-manage'],
    raise: () => ({answer: 'unavailable', reason: 'example'}),
  });
  chat.setData(data);
};

initialize();
