const element = document.getElementById('mail-inspector-overview');
Object.assign(element, {
  "head-actions": [
    "duplicate",
    "delete"
  ],
  "levels": [
    {
      "text": "Bouton"
    }
  ],
  "sections": [
    {
      "key": "button:content",
      "title": "Contenu",
      "fields": [
        {
          "kind": "text",
          "path": "/text",
          "label": "Texte",
          "value": "En savoir plus",
          "required": true
        },
        {
          "kind": "link",
          "path": "/url",
          "label": "Lien",
          "value": "https://simai.ru",
          "placeholder": "https://"
        },
        {
          "kind": "number",
          "path": "/discount",
          "label": "Remise",
          "value": "10"
        },
        {
          "kind": "multiline",
          "path": "/note",
          "label": "Note",
          "value": "",
          "hint": "Valeur de la marque : Merci de votre fidélité"
        }
      ]
    },
    {
      "key": "button:look",
      "title": "Apparence",
      "fields": [
        {
          "kind": "select",
          "path": "/tone",
          "label": "Tonalité",
          "value": "accent",
          "options": [
            {
              "value": "",
              "text": "— non —"
            },
            {
              "value": "accent",
              "text": "Accent"
            },
            {
              "value": "muted",
              "text": "Discret"
            }
          ]
        },
        {
          "kind": "switch",
          "path": "/wide",
          "label": "Pleine largeur",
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
          "chooseLabel": "Choisir parmi les images du courriel"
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
      "title": "Prix",
      "fields": [
        {
          "kind": "group",
          "path": "/price",
          "label": "Prix",
          "rows": [
            [
              {
                "kind": "number",
                "path": "/price/current",
                "label": "Prix",
                "value": "990",
                "inputmode": "decimal"
              },
              {
                "kind": "number",
                "path": "/price/old",
                "label": "Ancien prix",
                "value": "",
                "inputmode": "decimal"
              }
            ],
            [
              {
                "kind": "text",
                "path": "/price/currency",
                "label": "Devise",
                "value": "€"
              },
              {
                "kind": "text",
                "path": "/price/unit",
                "label": "Unité",
                "value": ""
              }
            ],
            [
              {
                "kind": "text",
                "path": "/price/note",
                "label": "Précision sur le prix",
                "value": ""
              }
            ]
          ]
        }
      ]
    },
    {
      "key": "button:items",
      "title": "Éléments",
      "fields": [
        {
          "kind": "items",
          "path": "/items",
          "label": "Éléments",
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
                  "label": "Titre",
                  "value": "Standard"
                }
              ]
            },
            {
              "label": "Avancé",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/1/title",
                  "label": "Titre",
                  "value": "Avancé"
                }
              ]
            },
            {
              "label": "Équipe",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/2/title",
                  "label": "Titre",
                  "value": "Équipe"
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
