const element = document.getElementById('mail-canvas-notes');
Object.assign(element, {
  "html": "<!doctype html><html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"utf-8\"><title>الرسالة</title><style>html,body{margin:0;background:transparent}.email{max-width:600px;margin:0 auto;background:#fff;color:#1a1a1a;font:16px/1.5 sans-serif}[data-block-box]{padding:8px 40px}h1{margin:0;font-size:24px}p{margin:0}</style></head><body><div class=\"email\"><div data-block=\"b1\"><div data-block-box><h1>نشرة الخريف</h1></div></div><div data-block=\"b2\"><div data-block-box><p>مرحبًا! إليكم آخر الأخبار.</p></div></div><div data-block=\"b3\"><div data-block-box><a href=\"https://example.com/\" style=\"color:#1d4ed8;text-decoration:underline\">اقرأ المزيد</a></div></div></div></body></html>",
  "widths": [
    {
      "value": "600",
      "label": "سطح المكتب، 600 بكسل",
      "icon": "desktop_windows",
      "frame": 680
    },
    {
      "value": "375",
      "label": "هاتف، 375 بكسل",
      "icon": "smartphone"
    },
    {
      "value": "320",
      "label": "عرض ضيّق، 320 بكسل",
      "icon": "phone_iphone"
    }
  ],
  "items": [
    {
      "id": "b1",
      "label": "العنوان"
    },
    {
      "id": "b2",
      "label": "النص"
    },
    {
      "id": "b3",
      "label": "زر"
    }
  ],
  "actions": [
    {
      "id": "up",
      "label": "نقل إلى أعلى"
    },
    {
      "id": "down",
      "label": "نقل إلى أسفل"
    },
    {
      "id": "remove",
      "label": "حذف"
    }
  ],
  "weight": {
    "bytes": 98,
    "max": 90
  }
});
