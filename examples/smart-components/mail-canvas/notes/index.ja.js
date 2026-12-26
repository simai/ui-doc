const element = document.getElementById('mail-canvas-notes');
Object.assign(element, {
  "html": "<!doctype html><html lang=\"ru\"><head><meta charset=\"utf-8\"><title>手紙</title><style>html,body{margin:0;background:transparent}.email{max-width:600px;margin:0 auto;background:#fff;color:#1a1a1a;font:16px/1.5 sans-serif}[data-block-box]{padding:8px 40px}h1{margin:0;font-size:24px}p{margin:0}</style></head><body><div class=\"email\"><div data-block=\"b1\"><div data-block-box><h1>秋の送信</h1></div></div><div data-block=\"b2\"><div data-block-box><p>こんにちは!新しく言ってます。.</p></div></div><div data-block=\"b3\"><div data-block-box><a href=\"https://example.com/\" style=\"color:#1d4ed8;text-decoration:underline\">詳細</a></div></div></div></body></html>",
  "widths": [
    {
      "value": "600",
      "label": "コンピュータ 600",
      "icon": "desktop_windows",
      "frame": 680
    },
    {
      "value": "375",
      "label": "電話 375",
      "icon": "smartphone"
    },
    {
      "value": "320",
      "label": "狭い 320",
      "icon": "phone_iphone"
    }
  ],
  "items": [
    {
      "id": "b1",
      "label": "見出し"
    },
    {
      "id": "b2",
      "label": "テキスト"
    },
    {
      "id": "b3",
      "label": "ボタン"
    }
  ],
  "actions": [
    {
      "id": "up",
      "label": "上に"
    },
    {
      "id": "down",
      "label": "下に"
    },
    {
      "id": "remove",
      "label": "削除"
    }
  ],
  "weight": {
    "bytes": 98,
    "max": 90
  }
});
