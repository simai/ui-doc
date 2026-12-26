const element = document.getElementById('mail-inspector-item');
Object.assign(element, {
  "head-actions": [
    "duplicate",
    "delete"
  ],
  "levels": [
    {
      "text": "버튼"
    },
    {
      "text": "고급"
    }
  ],
  "notice": {
    "text": "수신 사유와 구독 취소 링크는 메일 설정에 있습니다..",
    "action": "메일 설정 열기"
  },
  "sections": [
    {
      "key": "button:items",
      "title": "요소",
      "fields": [
        {
          "kind": "items",
          "path": "/items",
          "label": "요소",
          "min": 1,
          "max": 4,
          "open": 1,
          "items": [
            {
              "label": "기본",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/0/title",
                  "label": "제목",
                  "value": "기본"
                }
              ]
            },
            {
              "label": "고급",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/1/title",
                  "label": "제목",
                  "value": "고급"
                }
              ]
            },
            {
              "label": "팀",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/2/title",
                  "label": "제목",
                  "value": "팀"
                }
              ],
              "problem": true
            }
          ]
        }
      ]
    }
  ]
});
