const element = document.getElementById('mail-inspector-item');
Object.assign(element, {
  "head-actions": [
    "duplicate",
    "delete"
  ],
  "levels": [
    {
      "text": "Schaltfläche"
    },
    {
      "text": "Erweitert"
    }
  ],
  "notice": {
    "text": "Empfangsgrund und Abmeldelink stehen in den E-Mail-Einstellungen.",
    "action": "E-Mail-Einstellungen öffnen"
  },
  "sections": [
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
          "open": 1,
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
