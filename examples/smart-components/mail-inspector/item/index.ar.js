const element = document.getElementById('mail-inspector-item');
Object.assign(element, {
  "head-actions": [
    "duplicate",
    "delete"
  ],
  "levels": [
    {
      "text": "زر"
    },
    {
      "text": "متقدّم"
    }
  ],
  "notice": {
    "text": "تجد سبب تلقّي الرسالة ورابط إلغاء الاشتراك في إعدادات الرسالة.",
    "action": "فتح إعدادات الرسالة"
  },
  "sections": [
    {
      "key": "button:items",
      "title": "العناصر",
      "fields": [
        {
          "kind": "items",
          "path": "/items",
          "label": "العناصر",
          "min": 1,
          "max": 4,
          "open": 1,
          "items": [
            {
              "label": "أساسي",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/0/title",
                  "label": "العنوان",
                  "value": "أساسي"
                }
              ]
            },
            {
              "label": "متقدّم",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/1/title",
                  "label": "العنوان",
                  "value": "متقدّم"
                }
              ]
            },
            {
              "label": "فريق",
              "fields": [
                {
                  "kind": "text",
                  "path": "/items/2/title",
                  "label": "العنوان",
                  "value": "فريق"
                }
              ],
              "problem": true
            }
          ]
        }
      ]
    }
  ]
});
