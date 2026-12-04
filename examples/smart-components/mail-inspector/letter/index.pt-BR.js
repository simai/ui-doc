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
      "label": "Imagens",
      "slot": "images"
    },
    {
      "id": "versions",
      "label": "Versões",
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
          "label": "Assunto",
          "value": "Correspondência de outono",
          "required": true
        },
        {
          "kind": "text",
          "path": "/preheader",
          "label": "Texto de prévia",
          "value": ""
        },
        {
          "kind": "multiline",
          "path": "/reason",
          "label": "Motivo do recebimento",
          "value": "",
          "inheritedValue": "Você assinou nossa lista de novidades",
          "hint": "Padrão da marca: você assinou nossa lista de novidades"
        },
        {
          "kind": "link",
          "path": "/unsubscribe",
          "label": "Link de cancelamento da inscrição",
          "value": "htt",
          "required": true,
          "placeholder": "https://",
          "hint": "Endereço https:// ou tag da plataforma de envio",
          "error": "Preciso de um endereço. https:// ou tag da plataforma de envio"
        },
        {
          "kind": "select",
          "path": "/language",
          "label": "Idioma do e-mail",
          "value": "pt-BR",
          "options": [
            {
              "value": "pt-BR",
              "text": "Português (Brasil)"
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
