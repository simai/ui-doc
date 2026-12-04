---
title: "مواضع الإدراج والترتيب"
description: "تحدد فتحات أين يمكن أن تذهب العقد الفرعية وترتيبها."
---

# مواضع الإدراج والترتيب

تحدد فتحات حيث يمكن للعقدة قبول الأطفال وبأي ترتيب تظهر. تتيح لك نفس الآلية تنظيم صفحة في مناطق محددة.

## ما هي الفتحة؟

A **موضع الإدراج** هو موقع مسمى في عقدة يمكن أن تعقد عقدة الطفل. يعلن نوع البيان عن الفتحات المتاحة. عند تأليف مستند، ابحث عن أسماء الفتحات في البيان. لا يحددها HTML المقدم.

المثال التالي يخلق عمودين، كل منها يحتوي على فقرة:

```json
{
  "id": "grid",
  "type": "layout.columns",
  "props": {"columns": 2},
  "slots": {"columns": [
    {"id": "left", "type": "content.paragraph",
     "data": {"content": [{"type": "text", "value": "عوامل التصفية"}]}},
    {"id": "right", "type": "content.paragraph",
     "data": {"content": [{"type": "text", "value": "المنتجات"}]}}
  ]}
}
```

عادة ما تحتاج الحاوية البسيطة إلى `default` فقط. يستخدم نوع `layout.columns` فتحة `columns`، حيث يمثل كل طفل عمودًا واحدًا. لوضع عقد متعددة في عمود واحد، قم بتجميعها في `layout.section`. انظر [المدمج في أنواع](/ar/guide/layouts/introduction/levels/#المدمج-في-أنواع).

## طلب الشراء

**ترتيب مجموعة الفتحات هو ترتيب العرض.** لا يوجد حقل فرز منفصل. يحدد نفس التسلسل ترتيب DOM، ترتيب القراءة، وترتيب التنقل في لوحة المفاتيح.

## قواعد فتحة

يصف البيان كل فتحة مع هذه الإعدادات:

- `min` و `max` يحددان عدد الأطفال الذين يقبلهم.
- يسرد `types` الأنواع المسموح بها. على سبيل المثال، يقبل `layout.regions` `layout.region` فقط.
- يسرد `categories` فئات الأنواع المسموح بها: `layout` و `content` و `component` و `smart`.

لا يحتوي النوع `leaf` على فتحات. العناوين والفقرات هي أوراق ولا يمكن أن تحتوي على عقد طفل. النوع `composite` يعلن عن فتحات.

يبلغ التحقق من الصحة عن الرموز التالية:

| الشيفرة | السبب |
|:---|:---|
| `slot_unknown` | لا يوجد فتحة في القائمة بهذا الاسم. |
| `slot_cardinality` | عدد الأطفال خارج النطاق المسموح به. |
| `slot_required` | هناك فتحة مطلوبة مفقودة. |
| `slot_child_type_forbidden` | لا تقبل الفتحة هذا النوع من الأطفال. |
| `slot_child_category_forbidden` | لا تقبل الفتحة صنف هذا الطفل. |
| `leaf_slots_forbidden` | عقدة ورقة لديها فتحات. |

## مناطق الصفحات

استخدم `layout.regions` و`layout.region` لمناطق الصفحات الثابتة مثل الرأس والمحتوى الرئيسي والشريط الجانبي والتذييل.

```json
{
  "id": "shell",
  "type": "layout.regions",
  "slots": {"regions": [
    {"id": "top", "type": "layout.region",
     "props": {"name": "header", "landmark": "banner", "sticky": true}, "slots": {"default": []}},
    {"id": "body", "type": "layout.region",
     "props": {"name": "main", "landmark": "main", "placement": "center"}, "slots": {"default": []}},
    {"id": "side", "type": "layout.region",
     "props": {"name": "aside", "landmark": "complementary", "placement": "end", "label": "ذات صلة"},
     "slots": {"default": []}},
    {"id": "bottom", "type": "layout.region",
     "props": {"name": "footer", "landmark": "contentinfo"}, "slots": {"default": []}}
  ]}
}
```

تحدد الإعدادات التالية كيفية عمل المناطق:

- **يختار المؤلف اسم المنطقة.** أسماء مثل `header`, `main` — و `aside` أمثلة على ذلك. **الـ `landmark` يحدد الدلالات.** خرائط العارض `banner` إلى أن `<header>`, `navigation` إلى أن `<nav>`, `main` إلى أن `<main>`, `complementary` إلى أن `<aside>`, `contentinfo` إلى أن `<footer>`, `region` إلى أن `<section>` — و `none` إلى أن `<div>`.
- **استخدم `placement` لتحديد موضع المنطقة.** في حاوية واسعة بما فيه الكفاية، تجلس `start` و `center` و `end` جنبًا إلى جنب. تمتد منطقة `block` على الصف بأكمله. تتبع الأعمدة الاتجاه المنطقي والمرآة في تخطيطات من اليمين إلى اليسار.
- يمكن لمنطقة **يمكن للمنطقة تقييد المحتوى الذي تقبله.** استخدم `accepts` للفئات المسموح بها و`min_items` و`max_items` لعدد العناصر.
- **التحقق من التحقق من إمكانية الوصول.** يمكن أن يكون للوثيقة منطقة رئيسية واحدة على الأكثر. تتطلب المعالم المتكررة من نفس النوع تسميات متميزة. ال `banner`, `main` — و `contentinfo` يُسمح بالمعالم فقط في الخارج `layout.page` وخارج المعالم الأخرى. منطقة مع `landmark: "region"` يتطلب أ `label`.

`SF.Composition.describeRegions()` يعيد بصمة من الشجرة الفرعية لكل منطقة. يمكن للمنتج استخدام هذا لإعادة بناء ما يعتمد فقط على المنطقة التي تم تغييرها.

## انظر أيضًا

- يسرد [المدمج في أنواع](/ar/guide/layouts/introduction/levels/#المدمج-في-أنواع) الأنواع المضمنة وفتحاتها.
- [قواعد الإدراج](/ar/guide/layouts/building/recipe-templates-and-variants/#قواعد-الإدراج) يشرح كيفية ملء نقاط إدراج القالب.
- يغطي [أين تجد المواصفات؟](/ar/guide/layouts/reference/specification/) حزمة مناطق التكوين.
