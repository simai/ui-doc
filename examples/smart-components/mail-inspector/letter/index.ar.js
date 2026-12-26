const element = document.getElementById('mail-inspector-letter');
Object.assign(element, {
  "tabs": [
    {
      "id": "content",
      "label": "عام"
    },
    {
      "id": "brand",
      "label": "العلامة التجارية",
      "slot": "brand"
    },
    {
      "id": "images",
      "label": "الصور",
      "slot": "images"
    },
    {
      "id": "versions",
      "label": "الإصدارات",
      "slot": "versions"
    }
  ],
  "sections": [
    {
      "key": "letter:content",
      "title": "عام",
      "fields": [
        {
          "kind": "text",
          "path": "/subject",
          "label": "موضوع الرسالة",
          "value": "نشرة الخريف",
          "required": true
        },
        {
          "kind": "text",
          "path": "/preheader",
          "label": "نص المعاينة",
          "value": ""
        },
        {
          "kind": "multiline",
          "path": "/reason",
          "label": "سبب تلقّي الرسالة",
          "value": "",
          "inheritedValue": "أنت مشترك في النشرة الإخبارية",
          "hint": "القيمة الموروثة من العلامة التجارية: أنت مشترك في النشرة الإخبارية"
        },
        {
          "kind": "link",
          "path": "/unsubscribe",
          "label": "رابط إلغاء الاشتراك",
          "value": "htt",
          "required": true,
          "placeholder": "https://",
          "hint": "عنوان يبدأ بـ https:// أو وسم منصّة البريد",
          "error": "أدخل عنوانًا يبدأ بـ https:// أو وسم منصّة البريد"
        },
        {
          "kind": "select",
          "path": "/language",
          "label": "لغة الرسالة",
          "value": "ar",
          "options": [
            {
              "value": "ar",
              "text": "العربية"
            },
            {
              "value": "en",
              "text": "الإنجليزية"
            }
          ]
        }
      ]
    }
  ]
});
