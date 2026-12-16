const element = document.getElementById('mail-inspector-overview');
Object.assign(element, {
  "head-actions": [
    "duplicate",
    "delete"
  ],
  "levels": [
    {
      "text": "Schaltfläche"
    }
  ],
  "sections": [
    {
      "key": "button:content",
      "title": "Inhalt",
      "fields": [
        {
          "kind": "text",
          "path": "/text",
          "label": "Text",
          "value": "Mehr erfahren",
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
          "label": "Rabatt",
          "value": "10"
        },
        {
          "kind": "multiline",
          "path": "/note",
          "label": "Hinweis",
          "value": "",
          "hint": "Aus dem Markenprofil: Danke, dass Sie dabei sind"
        }
      ]
    },
    {
      "key": "button:look",
      "title": "Gestaltung",
      "fields": [
        {
          "kind": "select",
          "path": "/tone",
          "label": "Farbton",
          "value": "accent",
          "options": [
            {
              "value": "",
              "text": "— keiner —"
            },
            {
              "value": "accent",
              "text": "Akzent"
            },
            {
              "value": "muted",
              "text": "Dezent"
            }
          ]
        },
        {
          "kind": "switch",
          "path": "/wide",
          "label": "Volle Breite",
          "value": false
        }
      ]
    },
    {
      "key": "button:image",
      "title": "Bild",
      "fields": [
        {
          "kind": "image",
          "path": "/image",
          "label": "Bild",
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
          "chooseLabel": "Bild der E-Mail auswählen"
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
      "title": "Preis",
      "fields": [
        {
          "kind": "group",
          "path": "/price",
          "label": "Preis",
          "rows": [
            [
              {
                "kind": "number",
                "path": "/price/current",
                "label": "Preis",
                "value": "990",
                "inputmode": "decimal"
              },
              {
                "kind": "number",
                "path": "/price/old",
                "label": "Früherer Preis",
                "value": "",
                "inputmode": "decimal"
              }
            ],
            [
              {
                "kind": "text",
                "path": "/price/currency",
                "label": "Währung",
                "value": "€"
              },
              {
                "kind": "text",
                "path": "/price/unit",
                "label": "Einheit",
                "value": ""
              }
            ],
            [
              {
                "kind": "text",
                "path": "/price/note",
                "label": "Preishinweis",
                "value": ""
              }
            ]
          ]
        }
      ]
    },
    {
      "key": "button:items",
      "title": "Einträge",
      "fields": [
        {
          "kind": "items",
          "path": "/items",
          "label": "Einträge",
          "min": 1,
          "max": 4,
          "open": null,
          "items": [
            {
              "label": "Basis",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/0/title",
                  "label": "Überschrift",
                  "value": "Basis"
                }
              ]
            },
            {
              "label": "Erweitert",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/1/title",
                  "label": "Überschrift",
                  "value": "Erweitert"
                }
              ]
            },
            {
              "label": "Team",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/2/title",
                  "label": "Überschrift",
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
