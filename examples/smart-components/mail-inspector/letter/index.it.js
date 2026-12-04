const element = document.getElementById('mail-inspector-letter');
Object.assign(element, {
  "tabs": [
    {
      "id": "content",
      "label": "Informazioni principali"
    },
    {
      "id": "brand",
      "label": "Marchio",
      "slot": "brand"
    },
    {
      "id": "images",
      "label": "Immagini",
      "slot": "images"
    },
    {
      "id": "versions",
      "label": "Versioni",
      "slot": "versions"
    }
  ],
  "sections": [
    {
      "key": "letter:content",
      "title": "Informazioni principali",
      "fields": [
        {
          "kind": "text",
          "path": "/subject",
          "label": "Oggetto dell’email",
          "value": "Newsletter d’autunno",
          "required": true
        },
        {
          "kind": "text",
          "path": "/preheader",
          "label": "Testo di anteprima",
          "value": ""
        },
        {
          "kind": "multiline",
          "path": "/reason",
          "label": "Motivo della ricezione",
          "value": "",
          "inheritedValue": "Ricevi questa email perché hai scelto di iscriverti alla newsletter",
          "hint": "Valore del marchio: ricevi questa email perché hai scelto di iscriverti alla newsletter"
        },
        {
          "kind": "link",
          "path": "/unsubscribe",
          "label": "Link per annullare l’iscrizione",
          "value": "htt",
          "required": true,
          "placeholder": "https://",
          "hint": "Indirizzo https:// o segnaposto della piattaforma di invio",
          "error": "È necessario un indirizzo https:// o segnaposto della piattaforma di invio"
        },
        {
          "kind": "select",
          "path": "/language",
          "label": "Lingua dell’email",
          "value": "it",
          "options": [
            {
              "value": "it",
              "text": "Italiano"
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
