const element = document.getElementById('mail-inspector-letter');
Object.assign(element, {
  "tabs": [
    {
      "id": "content",
      "label": "Principal"
    },
    {
      "id": "brand",
      "label": "Marca",
      "slot": "brand"
    },
    {
      "id": "images",
      "label": "Imágenes",
      "slot": "images"
    },
    {
      "id": "versions",
      "label": "Versiones",
      "slot": "versions"
    }
  ],
  "sections": [
    {
      "key": "letter:content",
      "title": "Principal",
      "fields": [
        {
          "kind": "text",
          "path": "/subject",
          "label": "Asunto",
          "value": "Boletín de otoño",
          "required": true
        },
        {
          "kind": "text",
          "path": "/preheader",
          "label": "Texto de vista previa",
          "value": ""
        },
        {
          "kind": "multiline",
          "path": "/reason",
          "label": "Motivo de la suscripción",
          "value": "",
          "inheritedValue": "Recibes nuestras novedades",
          "hint": "Según la marca: Recibes nuestras novedades"
        },
        {
          "kind": "link",
          "path": "/unsubscribe",
          "label": "Enlace de baja",
          "value": "htt",
          "required": true,
          "placeholder": "https://",
          "hint": "Dirección https:// o una etiqueta de la plataforma de correo",
          "error": "Se necesita una dirección https:// o una etiqueta de la plataforma de correo"
        },
        {
          "kind": "select",
          "path": "/language",
          "label": "Idioma del correo",
          "value": "es",
          "options": [
            {
              "value": "es",
              "text": "Español"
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
