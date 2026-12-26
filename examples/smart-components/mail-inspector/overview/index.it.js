const element = document.getElementById('mail-inspector-overview');
Object.assign(element, {
  "head-actions": [
    "duplicate",
    "delete"
  ],
  "levels": [
    {
      "text": "Pulsante"
    }
  ],
  "sections": [
    {
      "key": "button:content",
      "title": "Contenuto",
      "fields": [
        {
          "kind": "text",
          "path": "/text",
          "label": "Testo",
          "value": "Scopri di più",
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
          "label": "Sconto",
          "value": "10"
        },
        {
          "kind": "multiline",
          "path": "/note",
          "label": "Nota",
          "value": "",
          "hint": "Valore del marchio: grazie per la fiducia"
        }
      ]
    },
    {
      "key": "button:look",
      "title": "Aspetto",
      "fields": [
        {
          "kind": "select",
          "path": "/tone",
          "label": "Tonalità",
          "value": "accent",
          "options": [
            {
              "value": "",
              "text": "— no —"
            },
            {
              "value": "accent",
              "text": "Colore di accento"
            },
            {
              "value": "muted",
              "text": "Discreto"
            }
          ]
        },
        {
          "kind": "switch",
          "path": "/wide",
          "label": "A tutta larghezza",
          "value": false
        }
      ]
    },
    {
      "key": "button:image",
      "title": "Immagine",
      "fields": [
        {
          "kind": "image",
          "path": "/image",
          "label": "Immagine",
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
          "chooseLabel": "Scegli tra le immagini dell’email"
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
      "title": "Prezzo",
      "fields": [
        {
          "kind": "group",
          "path": "/price",
          "label": "Prezzo",
          "rows": [
            [
              {
                "kind": "number",
                "path": "/price/current",
                "label": "Prezzo",
                "value": "990",
                "inputmode": "decimal"
              },
              {
                "kind": "number",
                "path": "/price/old",
                "label": "Prezzo precedente",
                "value": "",
                "inputmode": "decimal"
              }
            ],
            [
              {
                "kind": "text",
                "path": "/price/currency",
                "label": "Valuta",
                "value": "€"
              },
              {
                "kind": "text",
                "path": "/price/unit",
                "label": "Unità",
                "value": ""
              }
            ],
            [
              {
                "kind": "text",
                "path": "/price/note",
                "label": "Nota sul prezzo",
                "value": ""
              }
            ]
          ]
        }
      ]
    },
    {
      "key": "button:items",
      "title": "Elementi",
      "fields": [
        {
          "kind": "items",
          "path": "/items",
          "label": "Elementi",
          "min": 1,
          "max": 4,
          "open": null,
          "items": [
            {
              "label": "Standard",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/0/title",
                  "label": "Titolo",
                  "value": "Standard"
                }
              ]
            },
            {
              "label": "Avanzate",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/1/title",
                  "label": "Titolo",
                  "value": "Avanzate"
                }
              ]
            },
            {
              "label": "Squadra",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/2/title",
                  "label": "Titolo",
                  "value": "Squadra"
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
