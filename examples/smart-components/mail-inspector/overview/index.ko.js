const element = document.getElementById('mail-inspector-overview');
Object.assign(element, {
  "head-actions": [
    "duplicate",
    "delete"
  ],
  "levels": [
    {
      "text": "버튼"
    }
  ],
  "sections": [
    {
      "key": "button:content",
      "title": "콘텐츠",
      "fields": [
        {
          "kind": "text",
          "path": "/text",
          "label": "텍스트",
          "value": "자세히",
          "required": true
        },
        {
          "kind": "link",
          "path": "/url",
          "label": "링크",
          "value": "https://simai.ru",
          "placeholder": "https://"
        },
        {
          "kind": "number",
          "path": "/discount",
          "label": "할인",
          "value": "10"
        },
        {
          "kind": "multiline",
          "path": "/note",
          "label": "메모",
          "value": "",
          "hint": "브랜드 기본값: 함께해 주셔서 감사합니다"
        }
      ]
    },
    {
      "key": "button:look",
      "title": "스타일",
      "fields": [
        {
          "kind": "select",
          "path": "/tone",
          "label": "톤",
          "value": "accent",
          "options": [
            {
              "value": "",
              "text": "— 아니요. —"
            },
            {
              "value": "accent",
              "text": "강조"
            },
            {
              "value": "muted",
              "text": "차분한 톤"
            }
          ]
        },
        {
          "kind": "switch",
          "path": "/wide",
          "label": "전체 너비",
          "value": false
        }
      ]
    },
    {
      "key": "button:image",
      "title": "이미지",
      "fields": [
        {
          "kind": "image",
          "path": "/image",
          "label": "이미지",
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
          "chooseLabel": "메일 이미지에서 선택"
        },
        {
          "kind": "image",
          "path": "/logo",
          "label": "로고",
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
      "title": "가격",
      "fields": [
        {
          "kind": "group",
          "path": "/price",
          "label": "가격",
          "rows": [
            [
              {
                "kind": "number",
                "path": "/price/current",
                "label": "가격",
                "value": "990",
                "inputmode": "decimal"
              },
              {
                "kind": "number",
                "path": "/price/old",
                "label": "이전 가격",
                "value": "",
                "inputmode": "decimal"
              }
            ],
            [
              {
                "kind": "text",
                "path": "/price/currency",
                "label": "통화",
                "value": "원"
              },
              {
                "kind": "text",
                "path": "/price/unit",
                "label": "단위",
                "value": ""
              }
            ],
            [
              {
                "kind": "text",
                "path": "/price/note",
                "label": "가격 설명",
                "value": ""
              }
            ]
          ]
        }
      ]
    },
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
          "open": null,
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
