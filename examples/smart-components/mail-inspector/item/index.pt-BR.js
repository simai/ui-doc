const element = document.getElementById('mail-inspector-item');
Object.assign(element, {
  "head-actions": [
    "duplicate",
    "delete"
  ],
  "levels": [
    {
      "text": "Botão"
    },
    {
      "text": "Expandido"
    }
  ],
  "notice": {
    "text": "A razão para a obtenção e o link da resposta — estão nos parâmetros do e-mail..",
    "action": "Abrir as configurações do e-mail."
  },
  "sections": [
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
          "open": 1,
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
