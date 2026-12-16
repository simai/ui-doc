// لا يخزّن sf-view-properties أي بيانات. تؤدي هذه الصفحة دور المضيف.
// تعيد السجل أدناه ردًا على record.load وتدير ثلاثة أقسام، بعضها قليل الاستخدام.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "order-1042",
  "collection": "shop.orders",
  "revision": 1,
  "label": "الطلب رقم 1042",
  "actions": [
    "record.edit"
  ],
  "sections": [
    {
      "key": "main",
      "label": "عام",
      "groups": [
        {
          "key": "main",
          "label": "الطلب",
          "columns": 2,
          "fields": [
            {
              "key": "number",
              "label": "الرقم",
              "propertyType": "string",
              "width": "half",
              "value": "1042",
              "readonly": true
            },
            {
              "key": "status",
              "label": "الحالة",
              "propertyType": "choice",
              "width": "half",
              "value": "paid",
              "options": [
                {
                  "value": "new",
                  "label": "جديد"
                },
                {
                  "value": "paid",
                  "label": "مدفوع"
                },
                {
                  "value": "sent",
                  "label": "تم الشحن"
                }
              ]
            },
            {
              "key": "customer",
              "label": "المشتري",
              "propertyType": "string",
              "width": "half",
              "value": "آنا بيتروفا"
            },
            {
              "key": "phone",
              "label": "الهاتف",
              "propertyType": "string",
              "width": "half",
              "value": "+7 900 123-45-67"
            },
            {
              "key": "comment",
              "label": "ملاحظة",
              "propertyType": "text",
              "width": "full",
              "value": "اتصل قبل التسليم بساعة"
            }
          ]
        }
      ]
    },
    {
      "key": "delivery",
      "label": "التسليم",
      "groups": [
        {
          "key": "address",
          "label": "العنوان",
          "columns": 2,
          "fields": [
            {
              "key": "city",
              "label": "المدينة",
              "propertyType": "string",
              "width": "half",
              "value": "قازان"
            },
            {
              "key": "street",
              "label": "الشارع ورقم المبنى",
              "propertyType": "string",
              "width": "half",
              "value": "شارع باومان، رقم 12"
            },
            {
              "key": "apartment",
              "label": "الشقة",
              "propertyType": "string",
              "width": "half",
              "value": "34",
              "rare": true
            }
          ]
        }
      ]
    },
    {
      "key": "history",
      "label": "السجلّ الزمني",
      "groups": [
        {
          "key": "dates",
          "label": "التواريخ",
          "columns": 2,
          "fields": [
            {
              "key": "created",
              "label": "تاريخ الإنشاء",
              "propertyType": "date",
              "width": "half",
              "value": "2026-11-12",
              "readonly": true
            },
            {
              "key": "paid_at",
              "label": "مدفوع",
              "propertyType": "date",
              "width": "half",
              "value": "2026-11-12",
              "readonly": true
            }
          ]
        },
        {
          "key": "tech",
          "label": "بيانات داخلية",
          "columns": 2,
          "fields": [
            {
              "key": "source",
              "label": "المصدر",
              "propertyType": "string",
              "width": "half",
              "value": "الموقع، سلة التسوق"
            },
            {
              "key": "utm",
              "label": "وسم الحملة",
              "propertyType": "string",
              "width": "half",
              "value": "autumn-sale"
            }
          ],
          "rare": true
        }
      ]
    }
  ]
};

const initialize = async () => {
  await customElements.whenDefined('sf-view-properties');
  const view = document.querySelector('#property-view-sections');
  if (!view || view.dataset.exampleReady === 'true') return;
  view.dataset.exampleReady = 'true';
  const take = (values = {}) => {
    for (const section of record.sections) for (const group of section.groups) for (const field of group.fields) {
      if (field.key in values) field.value = values[field.key];
    }
    record.revision += 1;
    return {answer: 'applied', record: copy(record)};
  };
  view.setHostPort({
    version: '1.14.0',
    capabilities: [],
    async raise(intent, payload) {
      if (intent === 'record.load') return {answer: 'applied', record: copy(record)};
      if (intent === 'group.save' || intent === 'record.save') return take(payload?.values);
      return {answer: 'unavailable', reason: 'unknown-intent'};
    },
  });
};

initialize();
