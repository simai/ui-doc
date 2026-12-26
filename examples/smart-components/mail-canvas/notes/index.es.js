const element = document.getElementById('mail-canvas-notes');
Object.assign(element, {
  "html": "<!doctype html><html lang=\"es\"><head><meta charset=\"utf-8\"><title>Correo</title><style>html,body{margin:0;background:transparent}.email{max-width:600px;margin:0 auto;background:#fff;color:#1a1a1a;font:16px/1.5 sans-serif}[data-block-box]{padding:8px 40px}h1{margin:0;font-size:24px}p{margin:0}</style></head><body><div class=\"email\"><div data-block=\"b1\"><div data-block-box><h1>Boletín de otoño</h1></div></div><div data-block=\"b2\"><div data-block-box><p>Hola! Te contamos, novedades.</p></div></div><div data-block=\"b3\"><div data-block-box><a href=\"https://example.com/\" style=\"color:#1d4ed8;text-decoration:underline\">Más información</a></div></div></div></body></html>",
  "widths": [
    {
      "value": "600",
      "label": "Escritorio 600",
      "icon": "desktop_windows",
      "frame": 680
    },
    {
      "value": "375",
      "label": "Teléfono 375",
      "icon": "smartphone"
    },
    {
      "value": "320",
      "label": "Estrecho 320",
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
      "label": "Botón"
    }
  ],
  "actions": [
    {
      "id": "up",
      "label": "Subir"
    },
    {
      "id": "down",
      "label": "Bajar"
    },
    {
      "id": "remove",
      "label": "Eliminar"
    }
  ],
  "weight": {
    "bytes": 98,
    "max": 90
  }
});
