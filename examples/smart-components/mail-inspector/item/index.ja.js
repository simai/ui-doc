const element = document.getElementById('mail-inspector-item');
Object.assign(element, {
  "head-actions": [
    "duplicate",
    "delete"
  ],
  "levels": [
    {
      "text": "ボタン"
    },
    {
      "text": "拡張"
    }
  ],
  "notice": {
    "text": "配信理由と配信停止リンクはメール設定で指定します.",
    "action": "手紙のパラメーターを開く"
  },
  "sections": [
    {
      "key": "button:items",
      "title": "要素",
      "fields": [
        {
          "kind": "items",
          "path": "/items",
          "label": "要素",
          "min": 1,
          "max": 4,
          "open": 1,
          "items": [
            {
              "label": "ベース",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/0/title",
                  "label": "見出し",
                  "value": "ベース"
                }
              ]
            },
            {
              "label": "拡張",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/1/title",
                  "label": "見出し",
                  "value": "拡張"
                }
              ]
            },
            {
              "label": "チーム",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/2/title",
                  "label": "見出し",
                  "value": "チーム"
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
