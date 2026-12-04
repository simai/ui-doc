const element = document.getElementById('mail-inspector-overview');
Object.assign(element, {
  "head-actions": [
    "duplicate",
    "delete"
  ],
  "levels": [
    {
      "text": "زر"
    }
  ],
  "sections": [
    {
      "key": "button:content",
      "title": "المحتوى",
      "fields": [
        {
          "kind": "text",
          "path": "/text",
          "label": "النص",
          "value": "اقرأ المزيد",
          "required": true
        },
        {
          "kind": "link",
          "path": "/url",
          "label": "الرابط",
          "value": "https://simai.ru",
          "placeholder": "https://"
        },
        {
          "kind": "number",
          "path": "/discount",
          "label": "الخصم",
          "value": "10"
        },
        {
          "kind": "multiline",
          "path": "/note",
          "label": "ملاحظة",
          "value": "",
          "hint": "القيمة الموروثة من العلامة التجارية: شكرًا لبقائك معنا"
        }
      ]
    },
    {
      "key": "button:look",
      "title": "التنسيق",
      "fields": [
        {
          "kind": "select",
          "path": "/tone",
          "label": "النمط",
          "value": "accent",
          "options": [
            {
              "value": "",
              "text": "— بلا نمط —"
            },
            {
              "value": "accent",
              "text": "بارز"
            },
            {
              "value": "muted",
              "text": "هادئ"
            }
          ]
        },
        {
          "kind": "switch",
          "path": "/wide",
          "label": "العرض الكامل",
          "value": false
        }
      ]
    },
    {
      "key": "button:image",
      "title": "الصورة",
      "fields": [
        {
          "kind": "image",
          "path": "/image",
          "label": "الصورة",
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
          "chooseLabel": "الاختيار من صور الرسالة"
        },
        {
          "kind": "image",
          "path": "/logo",
          "label": "الشعار",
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
      "title": "السعر",
      "fields": [
        {
          "kind": "group",
          "path": "/price",
          "label": "السعر",
          "rows": [
            [
              {
                "kind": "number",
                "path": "/price/current",
                "label": "السعر",
                "value": "99.00",
                "inputmode": "decimal"
              },
              {
                "kind": "number",
                "path": "/price/old",
                "label": "السعر السابق",
                "value": "",
                "inputmode": "decimal"
              }
            ],
            [
              {
                "kind": "text",
                "path": "/price/currency",
                "label": "العملة",
                "value": "SAR"
              },
              {
                "kind": "text",
                "path": "/price/unit",
                "label": "الوحدة",
                "value": ""
              }
            ],
            [
              {
                "kind": "text",
                "path": "/price/note",
                "label": "ملاحظة حول السعر",
                "value": ""
              }
            ]
          ]
        }
      ]
    },
    {
      "key": "button:items",
      "title": "العناصر",
      "fields": [
        {
          "kind": "items",
          "path": "/items",
          "label": "العناصر",
          "min": 1,
          "max": 4,
          "open": null,
          "items": [
            {
              "label": "أساسي",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/0/title",
                  "label": "العنوان",
                  "value": "أساسي"
                }
              ]
            },
            {
              "label": "متقدّم",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/1/title",
                  "label": "العنوان",
                  "value": "متقدّم"
                }
              ]
            },
            {
              "label": "فريق",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/2/title",
                  "label": "العنوان",
                  "value": "فريق"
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
