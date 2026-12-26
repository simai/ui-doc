const element = document.getElementById('mail-canvas-notes');
Object.assign(element, {
  "html": "<!doctype html><html lang=\"ru\"><head><meta charset=\"utf-8\"><title>Email</title><style>html,body{margin:0;background:transparent}.email{max-width:600px;margin:0 auto;background:#fff;color:#1a1a1a;font:16px/1.5 sans-serif}[data-block-box]{padding:8px 40px}h1{margin:0;font-size:24px}p{margin:0}</style></head><body><div class=\"email\"><div data-block=\"b1\"><div data-block-box><h1>Newsletter d’autunno</h1></div></div><div data-block=\"b2\"><div data-block-box><p>Ciao! Ecco le ultime novità.</p></div></div><div data-block=\"b3\"><div data-block-box><a href=\"https://example.com/\" style=\"color:#1d4ed8;text-decoration:underline\">Scopri di più</a></div></div></div></body></html>",
  "widths": [
    {
      "value": "600",
      "label": "Computer 600",
      "icon": "desktop_windows",
      "frame": 680
    },
    {
      "value": "375",
      "label": "Telefono 375",
      "icon": "smartphone"
    },
    {
      "value": "320",
      "label": "Stretto 320",
      "icon": "phone_iphone"
    }
  ],
  "items": [
    {
      "id": "b1",
      "label": "Titolo"
    },
    {
      "id": "b2",
      "label": "Testo"
    },
    {
      "id": "b3",
      "label": "Pulsante"
    }
  ],
  "actions": [
    {
      "id": "up",
      "label": "Sposta in alto"
    },
    {
      "id": "down",
      "label": "Sposta in basso"
    },
    {
      "id": "remove",
      "label": "Elimina"
    }
  ],
  "weight": {
    "bytes": 98,
    "max": 90
  }
});
