const element = document.getElementById('mail-inspector-overview');
Object.assign(element, {
  "head-actions": [
    "duplicate",
    "delete"
  ],
  "levels": [
    {
      "text": "Botão"
    }
  ],
  "sections": [
    {
      "key": "button:content",
      "title": "Conteúdo",
      "fields": [
        {
          "kind": "text",
          "path": "/text",
          "label": "Texto",
          "value": "Mais informações.",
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
          "label": "Desconto",
          "value": "10"
        },
        {
          "kind": "multiline",
          "path": "/note",
          "label": "Observação",
          "value": "",
          "hint": "Padrão da marca: obrigado por nos acompanhar"
        }
      ]
    },
    {
      "key": "button:look",
      "title": "Aparência",
      "fields": [
        {
          "kind": "select",
          "path": "/tone",
          "label": "Matiz",
          "value": "accent",
          "options": [
            {
              "value": "",
              "text": "— não —"
            },
            {
              "value": "accent",
              "text": "Acentuação"
            },
            {
              "value": "muted",
              "text": "Suave"
            }
          ]
        },
        {
          "kind": "switch",
          "path": "/wide",
          "label": "Largura total",
          "value": false
        }
      ]
    },
    {
      "key": "button:image",
      "title": "Imagem",
      "fields": [
        {
          "kind": "image",
          "path": "/image",
          "label": "Imagem",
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
          "chooseLabel": "Escolher entre as imagens do e-mail"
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
      "title": "Preço",
      "fields": [
        {
          "kind": "group",
          "path": "/price",
          "label": "Preço",
          "rows": [
            [
              {
                "kind": "number",
                "path": "/price/current",
                "label": "Preço",
                "value": "990",
                "inputmode": "decimal"
              },
              {
                "kind": "number",
                "path": "/price/old",
                "label": "Preço anterior",
                "value": "",
                "inputmode": "decimal"
              }
            ],
            [
              {
                "kind": "text",
                "path": "/price/currency",
                "label": "Moeda",
                "value": "R$"
              },
              {
                "kind": "text",
                "path": "/price/unit",
                "label": "Unidade",
                "value": ""
              }
            ],
            [
              {
                "kind": "text",
                "path": "/price/note",
                "label": "Observação sobre o preço",
                "value": ""
              }
            ]
          ]
        }
      ]
    },
    {
      "key": "button:items",
      "title": "Elementos",
      "fields": [
        {
          "kind": "items",
          "path": "/items",
          "label": "Elementos",
          "min": 1,
          "max": 4,
          "open": null,
          "items": [
            {
              "label": "Básico",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/0/title",
                  "label": "Título",
                  "value": "Básico"
                }
              ]
            },
            {
              "label": "Expandido",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/1/title",
                  "label": "Título",
                  "value": "Expandido"
                }
              ]
            },
            {
              "label": "Equipe",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/2/title",
                  "label": "Título",
                  "value": "Equipe"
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
