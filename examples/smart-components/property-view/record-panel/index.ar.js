// لا يخزّن sf-view-properties أي بيانات. تؤدي هذه الصفحة دور المضيف.
// تعيد السجل أدناه ردًا على record.load وتتولى إغلاق اللوحة.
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
          "key": "delivery",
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
              "label": "الشارع",
              "propertyType": "string",
              "width": "half",
              "value": "شارع باومان، رقم 1"
            },
            {
              "key": "date",
              "label": "تاريخ التسليم",
              "propertyType": "string",
              "width": "half",
              "value": "24 نوفمبر"
            },
            {
              "key": "courier",
              "label": "مندوب التوصيل",
              "propertyType": "string",
              "width": "half",
              "value": "سيرغي إيفانوف"
            }
          ]
        }
      ]
    },
    {
      "key": "payment",
      "label": "الدفع",
      "groups": [
        {
          "key": "payment",
          "label": "الدفعة",
          "columns": 2,
          "fields": [
            {
              "key": "method",
              "label": "طريقة الدفع",
              "propertyType": "string",
              "width": "half",
              "value": "بالبطاقة عبر الإنترنت"
            },
            {
              "key": "total",
              "label": "المبلغ",
              "propertyType": "string",
              "width": "half",
              "value": "12,400 ريال سعودي"
            },
            {
              "key": "paid",
              "label": "مدفوع",
              "propertyType": "string",
              "width": "half",
              "value": "21 نوفمبر"
            }
          ]
        }
      ]
    }
  ]
};

const initialize = async () => {
  await customElements.whenDefined('sf-view-properties');
  const view = document.querySelector('#property-view-record-panel');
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
  // ترسل النجمة الطلب. تحتفظ الصفحة بالمفضّلات وتستجيب بتعيين favourite.
  view.addEventListener('sf-property-view-favourite', (event) => {
    view.favourite = Boolean(event.detail.favourite);
  });
  view.addEventListener('sf-property-view-close', (event) => {
    if (event.detail.unsaved_fields > 0 && !window.confirm('هل تريد الإغلاق؟ لن تُحفظ التغييرات.')) return;
    view.hidden = true;
    document.querySelector('#property-view-record-panel-reopen').hidden = false;
  });
  document.querySelector('#property-view-record-panel-reopen').addEventListener('click', (event) => {
    view.hidden = false;
    event.currentTarget.hidden = true;
  });
};

initialize();
