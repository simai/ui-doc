const element = document.getElementById('mail-inspector-letter');
Object.assign(element, {
  "tabs": [
    {
      "id": "content",
      "label": "Basics"
    },
    {
      "id": "brand",
      "label": "Brand",
      "slot": "brand"
    },
    {
      "id": "images",
      "label": "Images",
      "slot": "images"
    },
    {
      "id": "versions",
      "label": "Versions",
      "slot": "versions"
    }
  ],
  "sections": [
    {
      "key": "letter:content",
      "title": "Basics",
      "fields": [
        {
          "kind": "text",
          "path": "/subject",
          "label": "Subject line",
          "value": "Fall newsletter",
          "required": true
        },
        {
          "kind": "text",
          "path": "/preheader",
          "label": "Preheader",
          "value": ""
        },
        {
          "kind": "multiline",
          "path": "/reason",
          "label": "Subscription reason",
          "value": "",
          "inheritedValue": "You subscribed to our newsletter",
          "hint": "Brand default: You subscribed to our newsletter"
        },
        {
          "kind": "link",
          "path": "/unsubscribe",
          "label": "Unsubscribe link",
          "value": "htt",
          "required": true,
          "placeholder": "https://",
          "hint": "Address https:// or a mailing system tag",
          "error": "URL required https:// or a mailing system tag"
        },
        {
          "kind": "select",
          "path": "/language",
          "label": "Email language",
          "value": "ru",
          "options": [
            {
              "value": "ru",
              "text": "Russian"
            },
            {
              "value": "en",
              "text": "English"
            }
          ]
        }
      ]
    }
  ]
});
