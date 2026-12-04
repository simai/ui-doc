const element = document.getElementById('mail-canvas-notes');
Object.assign(element, {
  "html": "<!doctype html><html lang=\"ru\"><head><meta charset=\"utf-8\"><title>E-mail</title><style>html,body{margin:0;background:transparent}.email{max-width:600px;margin:0 auto;background:#fff;color:#1a1a1a;font:16px/1.5 sans-serif}[data-block-box]{padding:8px 40px}h1{margin:0;font-size:24px}p{margin:0}</style></head><body><div class=\"email\"><div data-block=\"b1\"><div data-block-box><h1>Correspondência de outono</h1></div></div><div data-block=\"b2\"><div data-block-box><p>Olá! Confira as novidades.</p></div></div><div data-block=\"b3\"><div data-block-box><a href=\"https://example.com/\" style=\"color:#1d4ed8;text-decoration:underline\">Mais informações.</a></div></div></div></body></html>",
  "widths": [
    {
      "value": "600",
      "label": "Computador 600",
      "icon": "desktop_windows",
      "frame": 680
    },
    {
      "value": "375",
      "label": "Telefone 375",
      "icon": "smartphone"
    },
    {
      "value": "320",
      "label": "Estreito 320",
      "icon": "phone_iphone"
    }
  ],
  "items": [
    {
      "id": "b1",
      "label": "Título"
    },
    {
      "id": "b2",
      "label": "Texto"
    },
    {
      "id": "b3",
      "label": "Botão"
    }
  ],
  "actions": [
    {
      "id": "up",
      "label": "Acima."
    },
    {
      "id": "down",
      "label": "Abaixo"
    },
    {
      "id": "remove",
      "label": "Excluir"
    }
  ],
  "weight": {
    "bytes": 98,
    "max": 90
  }
});
