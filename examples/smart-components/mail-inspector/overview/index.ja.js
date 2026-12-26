const element = document.getElementById('mail-inspector-overview');
Object.assign(element, {
  "head-actions": [
    "duplicate",
    "delete"
  ],
  "levels": [
    {
      "text": "ボタン"
    }
  ],
  "sections": [
    {
      "key": "button:content",
      "title": "コンテンツ",
      "fields": [
        {
          "kind": "text",
          "path": "/text",
          "label": "テキスト",
          "value": "詳細",
          "required": true
        },
        {
          "kind": "link",
          "path": "/url",
          "label": "リンク",
          "value": "https://simai.example.jp",
          "placeholder": "https://"
        },
        {
          "kind": "number",
          "path": "/discount",
          "label": "割引",
          "value": "10"
        },
        {
          "kind": "multiline",
          "path": "/note",
          "label": "注記",
          "value": "",
          "hint": "ブランド:私たちと一緒にいることに感謝します。"
        }
      ]
    },
    {
      "key": "button:look",
      "title": "デザイン",
      "fields": [
        {
          "kind": "select",
          "path": "/tone",
          "label": "トン",
          "value": "accent",
          "options": [
            {
              "value": "",
              "text": "— ノー —"
            },
            {
              "value": "accent",
              "text": "強調"
            },
            {
              "value": "muted",
              "text": "安らぎ"
            }
          ]
        },
        {
          "kind": "switch",
          "path": "/wide",
          "label": "全幅で",
          "value": false
        }
      ]
    },
    {
      "key": "button:image",
      "title": "画像",
      "fields": [
        {
          "kind": "image",
          "path": "/image",
          "label": "画像",
          "value": {
            "value": "a1",
            "label": "cover-01-16x9.svg",
            "mime": "image/svg+xml",
            "size": 337,
            "href": "assets/cover-01-16x9.svg"
          },
          "accept": ".png,.jpg,.jpeg,image/png,image/jpeg",
          "choices": [
            {
              "value": "a2",
              "text": "logo.png"
            }
          ],
          "chooseLabel": "手紙の画像から選択"
        },
        {
          "kind": "image",
          "path": "/logo",
          "label": "ロゴ",
          "value": {
            "value": "a1",
            "label": "cover-01-16x9.svg",
            "mime": "image/svg+xml",
            "size": 337,
            "href": "assets/cover-01-16x9.svg"
          },
          "required": true,
          "accept": ".png,.jpg,.jpeg,image/png,image/jpeg"
        }
      ]
    },
    {
      "key": "button:price",
      "title": "価格",
      "fields": [
        {
          "kind": "group",
          "path": "/price",
          "label": "価格",
          "rows": [
            [
              {
                "kind": "number",
                "path": "/price/current",
                "label": "価格",
                "value": "990",
                "inputmode": "decimal"
              },
              {
                "kind": "number",
                "path": "/price/old",
                "label": "前の価格",
                "value": "",
                "inputmode": "decimal"
              }
            ],
            [
              {
                "kind": "text",
                "path": "/price/currency",
                "label": "通貨",
                "value": "円"
              },
              {
                "kind": "text",
                "path": "/price/unit",
                "label": "ユニット",
                "value": ""
              }
            ],
            [
              {
                "kind": "text",
                "path": "/price/note",
                "label": "価格の説明",
                "value": ""
              }
            ]
          ]
        }
      ]
    },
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
          "open": null,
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
