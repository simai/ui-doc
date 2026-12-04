const element = document.getElementById('mail-inspector-letter');
Object.assign(element, {
  "tabs": [
    {
      "id": "content",
      "label": "Allgemein"
    },
    {
      "id": "brand",
      "label": "Marke",
      "slot": "brand"
    },
    {
      "id": "images",
      "label": "Bilder",
      "slot": "images"
    },
    {
      "id": "versions",
      "label": "Versionen",
      "slot": "versions"
    }
  ],
  "sections": [
    {
      "key": "letter:content",
      "title": "Allgemein",
      "fields": [
        {
          "kind": "text",
          "path": "/subject",
          "label": "Betreff",
          "value": "Herbst-Newsletter",
          "required": true
        },
        {
          "kind": "text",
          "path": "/preheader",
          "label": "Vorschautext",
          "value": ""
        },
        {
          "kind": "multiline",
          "path": "/reason",
          "label": "Empfangsgrund",
          "value": "",
          "inheritedValue": "Sie haben den Newsletter abonniert",
          "hint": "Aus dem Markenprofil: Sie haben den Newsletter abonniert"
        },
        {
          "kind": "link",
          "path": "/unsubscribe",
          "label": "Abmeldelink",
          "value": "htt",
          "required": true,
          "placeholder": "https://",
          "hint": "HTTPS-Adresse oder Tag des Versandsystems",
          "error": "Geben Sie eine HTTPS-Adresse oder einen Tag des Versandsystems ein"
        },
        {
          "kind": "select",
          "path": "/language",
          "label": "Sprache der E-Mail",
          "value": "de",
          "options": [
            {
              "value": "de",
              "text": "Deutsch"
            },
            {
              "value": "en",
              "text": "Englisch"
            }
          ]
        }
      ]
    }
  ]
});
