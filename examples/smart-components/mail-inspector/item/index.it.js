const element = document.getElementById('mail-inspector-item');
Object.assign(element, {
  "head-actions": [
    "duplicate",
    "delete"
  ],
  "levels": [
    {
      "text": "Pulsante"
    },
    {
      "text": "Avanzate"
    }
  ],
  "notice": {
    "text": "Il motivo della ricezione e il link di disiscrizione si configurano nelle impostazioni dell’email.",
    "action": "Apri le impostazioni dell’email"
  },
  "sections": [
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
          "open": 1,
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
