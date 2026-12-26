---
title: "القسم"
description: "استخدم layout.section لمحتوى الصفحة ذات الصلة بالمجموعة، مثل مقدمة أو فوائد أو نتائج الكتالوج أو تفاصيل الاتصال."
---

# القسم

استخدم `layout.section` للعناصر التي تشارك موضوعًا أو غرضًا، مثل مقدمة أو فوائد أو نتائج كتالوج أو تفاصيل الاتصال. يحتوي القسم التالي على عنوان ويحدد خيارات العرض التقديمي:

```json
{
  "id": "intro",
  "type": "layout.section",
  "presentation": {"preset": "surface", "modifiers": ["contained"]},
  "slots": {"default": [
    {"id": "title", "type": "content.heading",
     "data": {"level": 1, "content": [{"type": "text", "value": "من نحن"}]}}
  ]}
}
```

يقبل الحقل `presentation` الخيارات المعلنة فقط في بيان النوع. يدعم القسم الإعدادات المسبقة لـ `surface` و `contrast` ومعدّلات `contained` و `spacious`. يرفض التحقق من الصحة القيم الأخرى. يحذف المُصيّر المدمج إعدادات العرض التقديمي هذه من الترميز. انظر [المدمج في أنواع](/ar/guide/layouts/introduction/levels/#المدمج-في-أنواع). لا يمكن للمستند توفير فئات CSS التعسفية.

بشكل افتراضي، يحتوي القسم على حشوة أعلى وأسفل ويبقي النص بعيدًا عن حواف الصفحة. يطبق جهاز العرض أدوات المساعدة SIMAI Framework استنادًا إلى النوع الافتراضي: عرض `normal` و`padding_y: 8`. ينتج المثال أعلاه هذا الترميز:

```html
<section class="p-y-8" data-sf-composition-id="intro">
  <div class="container m-inline-auto" data-sf-composition-part="frame">
    <div class="gap-y-3" data-sf-composition-part="content">
      <h1 data-sf-composition-id="title">من نحن</h1>
    </div>
  </div>
</section>
```

- `frame` مراكز حاوية الصفحة وتوريد هوامشها الجانبية.
- `content` يحمل كتل القسم. عمود `flex flex-col` مع `gap-y-3` يفرّغها بالتساوي، 24 بكسل على سطح المكتب و 16 بكسل على الهواتف. تعيين `gap` لتخصيص التباعد لكل نقطة توقف. يؤدي إعداد `columns` إلى تحويل المحتوى إلى شبكة ويستخدم `gap` للشبكة للتباعد.
- تتلقى الحاوية داخل القسم `container-flush` لتجنب مجموعة ثانية من الهوامش الجانبية. على الهاتف، يكون للنص نفس العرض المتاح لنص القسم.

تتجاوز قيم المستند هذه الإعدادات الافتراضية. على سبيل المثال، يتم عرض قسم به `"props": {"width": "full", "padding_y": 4}` كـ `<section class="p-y-4" data-sf-composition-id="intro">` بدون أجزاء `frame` و`content`.

يقوم القسم بتخزين العقد الفرعية بالترتيب. يعالج المشروع تحميل البيانات والإجراءات. في مثال [فهرس المنتجات](/ar/guide/layouts/examples/catalog/)، يتشارك العنوان والمقدمة والأعمدة قسمًا واحدًا. قم بتحرير JSON لرؤية النتيجة على الفور.
