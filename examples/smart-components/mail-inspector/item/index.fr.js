const element = document.getElementById('mail-inspector-item');
Object.assign(element, {
  "head-actions": [
    "duplicate",
    "delete"
  ],
  "levels": [
    {
      "text": "Bouton"
    },
    {
      "text": "Avancé"
    }
  ],
  "notice": {
    "text": "Le motif de réception et le lien de désabonnement se règlent dans les paramètres du courriel.",
    "action": "Ouvrir les paramètres du courriel"
  },
  "sections": [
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
          "open": 1,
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
