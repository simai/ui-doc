const element = document.getElementById('mail-inspector-letter');
Object.assign(element, {
  "tabs": [
    {
      "id": "content",
      "label": "Informations principales"
    },
    {
      "id": "brand",
      "label": "Marque",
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
      "title": "Informations principales",
      "fields": [
        {
          "kind": "text",
          "path": "/subject",
          "label": "Objet du courriel",
          "value": "Lettre d’automne",
          "required": true
        },
        {
          "kind": "text",
          "path": "/preheader",
          "label": "Texte d’aperçu",
          "value": ""
        },
        {
          "kind": "multiline",
          "path": "/reason",
          "label": "Motif de réception",
          "value": "",
          "inheritedValue": "Vous êtes abonné à notre lettre d’information",
          "hint": "Valeur de la marque : Vous êtes abonné à notre lettre d’information"
        },
        {
          "kind": "link",
          "path": "/unsubscribe",
          "label": "Lien de désabonnement",
          "value": "htt",
          "required": true,
          "placeholder": "https://",
          "hint": "Adresse https:// ou balise de la plateforme d’envoi",
          "error": "Une adresse est requise https:// ou balise de la plateforme d’envoi"
        },
        {
          "kind": "select",
          "path": "/language",
          "label": "Langue du courriel",
          "value": "fr",
          "options": [
            {
              "value": "fr",
              "text": "Français"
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
