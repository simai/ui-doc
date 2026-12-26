const element = document.getElementById('mail-inspector-item');
Object.assign(element, {
  "head-actions": [
    "duplicate",
    "delete"
  ],
  "levels": [
    {
      "text": "Button"
    },
    {
      "text": "Expanded"
    }
  ],
  "notice": {
    "text": "The email settings contain the subscription reason and unsubscribe link.",
    "action": "Open email settings"
  },
  "sections": [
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
          "open": 1,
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
