const element = document.getElementById('mail-inspector-overview');
Object.assign(element, {
  "head-actions": [
    "duplicate",
    "delete"
  ],
  "levels": [
    {
      "text": "Button"
    }
  ],
  "sections": [
    {
      "key": "button:content",
      "title": "Content",
      "fields": [
        {
          "kind": "text",
          "path": "/text",
          "label": "Text",
          "value": "Learn more",
          "required": true
        },
        {
          "kind": "link",
          "path": "/url",
          "label": "Link",
          "value": "https://simai.ru",
          "placeholder": "https://"
        },
        {
          "kind": "number",
          "path": "/discount",
          "label": "Discount",
          "value": "10"
        },
        {
          "kind": "multiline",
          "path": "/note",
          "label": "Note",
          "value": "",
          "hint": "Brand default: Thanks for being with us"
        }
      ]
    },
    {
      "key": "button:look",
      "title": "Appearance",
      "fields": [
        {
          "kind": "select",
          "path": "/tone",
          "label": "Tone",
          "value": "accent",
          "options": [
            {
              "value": "",
              "text": "— none —"
            },
            {
              "value": "accent",
              "text": "Accent"
            },
            {
              "value": "muted",
              "text": "Subtle"
            }
          ]
        },
        {
          "kind": "switch",
          "path": "/wide",
          "label": "Full width",
          "value": false
        }
      ]
    },
    {
      "key": "button:image",
      "title": "Image",
      "fields": [
        {
          "kind": "image",
          "path": "/image",
          "label": "Image",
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
          "chooseLabel": "Choose from email images"
        },
        {
          "kind": "image",
          "path": "/logo",
          "label": "Logo",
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
      "title": "Price",
      "fields": [
        {
          "kind": "group",
          "path": "/price",
          "label": "Price",
          "rows": [
            [
              {
                "kind": "number",
                "path": "/price/current",
                "label": "Price",
                "value": "990",
                "inputmode": "decimal"
              },
              {
                "kind": "number",
                "path": "/price/old",
                "label": "Previous price",
                "value": "",
                "inputmode": "decimal"
              }
            ],
            [
              {
                "kind": "text",
                "path": "/price/currency",
                "label": "Currency",
                "value": "₽"
              },
              {
                "kind": "text",
                "path": "/price/unit",
                "label": "Unit",
                "value": ""
              }
            ],
            [
              {
                "kind": "text",
                "path": "/price/note",
                "label": "Price note",
                "value": ""
              }
            ]
          ]
        }
      ]
    },
    {
      "key": "button:items",
      "title": "Elements",
      "fields": [
        {
          "kind": "items",
          "path": "/items",
          "label": "Elements",
          "min": 1,
          "max": 4,
          "open": null,
          "items": [
            {
              "label": "Basic",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/0/title",
                  "label": "Heading",
                  "value": "Basic"
                }
              ]
            },
            {
              "label": "Expanded",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/1/title",
                  "label": "Heading",
                  "value": "Expanded"
                }
              ]
            },
            {
              "label": "Team",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/2/title",
                  "label": "Heading",
                  "value": "Team"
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
