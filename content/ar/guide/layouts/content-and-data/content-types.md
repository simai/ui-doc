---
title: "كتل المحتوى"
description: "استخدم ملف تعريف المحتوى المنظم للمقالات والصفحات الأخرى التي تم تأليفها. تعرّف على الكتل التي يدعمها، وكيفية عرضها، ومكان وضع الصفحة في تخطيط."
---

# كتل المحتوى

المقالات والتعليمات والأخبار تستخدم نفس مخطط المستند v1 كتخطيطات، مع ملف `structured-content` الشخصي. يستخدمون نفس المعرفات والتحقق من الصحة والشكل الكنسي وقواعد بصمات الأصابع. دخل كل نوع كتلة جديد إلى سجل نوع الإطار في الإصدار 1.0.0. يبقى عقد الوصفة وبصمة إصبعه دون تغيير.

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "guide",
  "profile": "structured-content",
  "root": {
    "id": "root",
    "type": "content.document",
    "data": {"title": "الخطوات الأولى"},
    "slots": {"default": [
      {"id": "a", "type": "content.alert", "props": {"status": "warning"},
       "data": {"title": [{"type": "text", "value": "قبل البدء"}]},
       "slots": {"default": [{"id": "a1", "type": "content.paragraph",
         "data": {"content": [{"type": "text", "value": "احفظ عملك."}]}}]}}
    ]}
  }
}
```

تحدد الكتلة محتواها في `data` وإعداداتها في `props`. اكتب إعدادًا فقط عندما تختلف قيمته عن الافتراضي. تستخدم الكتلة أسماء إعداد مكوّن SIMAI Framework المقابلة حيثما كانت متوفرة وأسماء Docara في مكان آخر.

استخدم [محرّر الصفحة](/ar/sets/editor/editor/) لكتابة هذه الصفحات.

## أنواع الكتل

| النوع | المحتوى (`data`) | إعدادات (`props`) | فتحات | المخرجات |
|:---|:---|:---|:---|:---|
| `content.document` | `title` | | `default` | `article` مع عنوان `h1` |
| `content.paragraph`, `content.heading` | `content` (نص)، بالإضافة إلى `level` (1 — 6) لعنوان | | | `p`, `h1`–`h6` |
| `content.list` | | `ordered`, `start` | `items`: `content.list-item` | `ul` أو `ol` |
| `content.list-item` | `content` (نص) | | `default`: كتل متداخلة | `li` |
| `content.quote` | | | `default` | `blockquote` |
| `content.code` | `code` | `lang`, `title`, `numbers` | | مكوّن `highlight` |
| `content.divider` | | | | مكوّن [الفاصل](/ar/components/content/content-divider/) |
| `content.table` | `rows` (الخلايا نص)، `caption` | `header` (row، column، both، none)، `align` (start، center، end، لكل عمود)، `widths` (الوزن النسبي لكل عمود، للمخرجات على الصفحة) | | الأداة المساعدة `table-frame` |
| `content.figure` | `src`, `alt`, `width`, `height`, `caption` | `ratio` (السيارات، 1/1، 4/3، 3/2، 16/9، 21/9، 3/4)، `fit` (غطاء، تحتوي على) | | مكوّن [الشكل التوضيحي](/ar/components/content/figure/) |
| `content.file` | `href`، `label`، `mime`، `size` (بايت)، `value` (مفتاح التخزين) | | | سطر [`sf-file-download`](/ar/smart/actions/download-file/): أيقونة حسب النوع والاسم والحجم؛ من دون عنوان ومن دون اسم لا يُعرض شيء |
| `content.alert` | `title` (نص) | `status` (محايد، معلومات، نجاح، تحذير، خطأ)، `appearance` (افتراضي، موضح، مسطح) | `default` | `sf-alert` فصول |
| `content.details` | `summary` (نص) | `open`، `layout` (السطح، خطوط) | `default` | `details`، قابلة للتوسيع دون JavaScript |
| `content.tabs` | `label` | | `tabs`: `content.tab` | مكوّن `tabs` |
| `content.tab` | `label` | | `default` | لوحة تبويب |
| `content.steps` | | `current`، `layout` (الجدول الزمني، قائمة) | `steps`: `content.step` | مكوّن [خطوات الإجراء](/ar/components/content/procedure/) |
| `content.step` | `title` (نص) | | `default` | خطوة الإجراء |
| `content.grid` | | `columns` (1–4)، `gap` (0–4) | `default` | الأدوات المساعدة `grid`، وعلى الهاتف عمود واحد؛ الكتلة التي لا ترسم شيئًا لا تحصل على خلية |
| `content.card` | `title` (نص)، `action_icon`، `action_label`، `action_href`. يعرض الرأس العنوان وزر أيقونة زائدة عندما تكون جميع حقول العمل الثلاثة موجودة. | `variant` (افتراضي، عادي) | `default` | مكوّن [البطاقة](/ar/components/content/card/) |
| `content.media` | `src`, `alt`, `width`, `height` | `side` (يسار، يمين)، `ratio` | `default` | مرافق `grid` ومكوّن `figure` |
| `content.html` | `markup` | | | مجموعة فرعية html — 1 |
| `content.diagram` | `source` | `engine` (حورية البحر), `title` | | المضيف المسجل العارض |
| `content.math` | `source` (TeX) | `label` | | المضيف المسجل العارض |
| `content.outlet` | | | | نقطة الإدراج لصفحة في تخطيط |

تستخدم حقول النصوص (`content` و `title` و `summary` و `caption` وخلايا الجدول) [نص منظم](/ar/guide/layouts/content-and-data/structured-text/). كل رابط وصورة URL يتبع قواعد URL في المستند. تنتج عناوين URL غير الصحيحة `unsafe_url`.

الكتلة التي بلا بيانات لا تعرض شيئًا. الملف الذي لا عنوان له ولا اسم لا يُرسم
على الصفحة، كالفقرة الفارغة: لا يشغل مساحة ولا يصبح خلية في الشبكة ولا يزيح
هوامش جيرانه. لا يُعرض عنوان التخزين (`media:<id>`) أبدًا بدلًا من الاسم. في
المحرّر يبقى هذا الملف سطرًا بأيقونة واسم فارغ، ليظهر ما يجب ملؤه. لا تعطي
الشبكات (`content.grid` و`layout.grid`) خلية للكتلة التي لا ترسم شيئًا.

## قواعد تتجاوز المخطط النوعي

- مكان `content.list-item` و `content.tab` و `content.step` فقط داخل والديهم. ينتج الوالد غير الصالح `content_parent_invalid`.
- يمكن أن يحتوي التخطيط على `content.outlet` واحد على الأكثر. تنتج النسخة المكررة `outlet_duplicate`. يمكن فقط للتخطيطات استخدام هذا النوع.
- استخدم `content.html` صراحة للعلامات الموجودة. في وقت التقديم، يسمح مطهر HTML — 1 المشترك المستخدم بواسطة `sf-input-rich` بـ `p h2 h3 h4 strong em a[href] ul ol li blockquote br` والسمة الآمنة `href` فقط. قم بتخزين HTML في `markup`. يحظر المفتاح `html` في جميع أنحاء المستند. يقوم المحول بإنشاء هذه الكتلة فقط بناءً على طلب صريح من المؤلف.

## اختبارات مطابقة المُقدِّم

تنفيذ الإطار (`SF.Composition.validate` و `SF.Composition.render`) هو المرجع. للتحقق من جهاز عرض بلغة أخرى، مثل التنفيذ من جانب الخادم، قم بتشغيل الحالات في `contracts/conformance/structured-content/` من `simai/ui-source`. توفر كل حالة مستند إدخال، وتوقعات HTML والتشخيص، وقاعدة لمقارنة HTML. يؤكد اجتياز الجناح أن جهاز العرض ينتج صفحات مكاصنف لحالات الاختبار.

## المخططات والرياضيات

لا يقوم الإطار بتجميع محرك رسم بياني أو أنواع الرياضيات. يسجل المضيف أجهزة العرض لـ `content.diagram` و `content.math` ويقوم بتحميل ملفاتهم. تتضمن قائمة `assets` النتيجة `composition/diagram` و `composition/math`، على التوالي.

```js
const registry = SF.Composition.extendRegistry([], {
  'content.diagram': ({ node }) => drawDiagram(node.data.source, node.props),
  'content.math': ({ node }) => typeset(node.data.source, node.props),
});
const { html } = await SF.Composition.render(document, { registry });
```

بدون وجود جهاز عرض مسجل، يقوم `render` بالإبلاغ عن `renderer_unavailable` ويترك الكتلة فارغة.

## صفحة داخل تخطيط

يحتوي `layout.region` على كتل تنتمي إلى التخطيط. استخدم `content.outlet` لإدراج صفحة موردة خارجيًا. يمكن أن يخدم تخطيط واحد العديد من الصفحات، ويمكن للمؤلفين تحرير صفحة دون تغيير التخطيط.

```js
const { html } = await SF.Composition.render(layout, { content: pageDocument });
```

يجب أن تستخدم وثيقة الصفحة ملف `structured-content`. أي ملف شخصي آخر ينتج `outlet_content_invalid`. نفس السجل يتحقق من صحة الصفحة ويجعلها. تظهر تشخيصات الصفحة تحت `$.content`، وتتم إضافة أصولها إلى أصول التخطيط. تترك الصفحة غير الصالحة المخرج فارغًا.

## الإعدادات في المحرر

يحتوي كل نوع مع الإعدادات على بيان محرر مع حقل واحد لكل إعداد. يحدد كل حقل `key` أو `choices` أو `default` أو حالة الرؤية ويستخدم نوع حقل منشور: الاختيار أو العدد الصحيح أو النص أو التبديل. يقوم محرر المحتوى بإنشاء نموذج إعدادات الكتلة من هذا البيان.

في `content.table` يُضبط المحاذاة `align` والعروض `widths` لكل عمود: في
البيان هي حقول تحمل `each: "column"`، ويعدّلها المحرّر مباشرة في الجدول. القيمة
الواحدة بدل القائمة (`"align": "center"`، `"widths": 40`) تُقرأ على أنها هذه
القيمة لكل عمود، ولا يعيد التحقق كتابة المستند نفسه. حقول عناوين الصورة والملف
موسومة بـ `property.format: "media"`: يمكن أن يعرض المحرّر هناك الرفع، ويبقى
العنوان العادي صحيحًا. التفاصيل في قسم
[بيان المحرّر](/ar/sets/editor/blocks/#ملف-تعريف-المحرّر).
