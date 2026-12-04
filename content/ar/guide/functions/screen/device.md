---
title: "تخطيط الجهاز ونوع المؤشّر"
description: "استخدم SF.device لتحديد التخطيط من العرض المتاح، وتمييز المؤشرات الخشنة والغرامة، وتصفية العناصر حسب إعداد أجهزتها."
---

# تخطيط الجهاز ونوع المؤشّر

`SF.device` يجيب على سؤالين منفصلين من [المبادئ التوجيهية شاشة تعمل باللمس](/ar/guide/size-and-type/touch-screens/). ما هو **التخطيط** الذي يستخدمه المكوّن، `phone` أو `desktop`؟ أي **المؤشّر** تحتوي الصفحة على، `coarse` (لمس بدون فأرة) أو `fine`؟ يمكن للمكوّنات أيضًا استخدام API لتصفية العناصر التي تحمل علامة `devices`.

## الاستخدام

```js
SF.device.layoutOf(element);          // 'phone' إن كانت المساحة المتاحة للعنصر أقل من 600 بكسل، وإلا فالقيمة 'desktop'
SF.device.pointer();                  // 'coarse' أو 'fine'
const stop = SF.device.watchLayout(element, (layout) => redraw(layout));
SF.device.watchPointer((pointer) => redraw(pointer));

SF.device.itemsInLayout(items, 'phone');                   // العناصر الظاهرة على الهواتف
SF.device.markDevices(items, {nowrap: ['desktop']});       // نقاط توقّف مخصّصة للمكوّن
```

| عضو | السلوك |
|:---|:---|
| `PHONE_BELOW` | `600`. يستخدم المكوّن تخطيط `phone` عندما يكون عرضه المتاح أقل من هذه العتبة بالبكسل. |
| `LAYOUTS` | أسماء التخطيط، `['phone', 'desktop']`. |
| `COARSE_QUERY` | الاستعلام الإعلامي `(pointer: coarse) and (not (any-pointer: fine))`. |
| `layoutOf(target)` | لعنصر, يستخدم العرض المتاح له. لرقم, يستخدم هذا العرض. إرجاع `phone` أو `desktop` سلسلة صريحة دون تغيير. |
| `layoutOfWidth(width)` | إرجاع التخطيط لعرض. A صفر أو عرض مفقود، كما لعنصر قبل التخطيط، يعطي `desktop`. |
| `layoutPlace(element)` | إرجاع العنصر نفسه أو أقرب سلف له مع `container-type`، بما في ذلك عبر جذر الظل. إرجاع `null` للصفحة. |
| `watchLayout(element, callback)` | يتصل بـ `callback(layout)` عند تغيير التخطيط، دون إجراء مكالمة أولية. إرجاع وظيفة `stop()`. |
| `pointer()` | إرجاع `'coarse'` عندما يتطابق `COARSE_QUERY` و `'fine'` خلاف ذلك. |
| `watchPointer(callback)` | يتصل بـ `callback(pointer)` عند تغيير المؤشر. إرجاع `stop()`. |
| `devicesOf(item)` | إرجاع تخطيطات العنصر من صفيف `devices` أو سلسلة مفصولة عن الفضاء، متجاهلة الأسماء غير المعروفة. إرجاع `null` لعنصر مرئي في كل مكان. |
| `inLayout(item, layout)` | إرجاع ما إذا كان العنصر مرئيًا في التخطيط. |
| `itemsInLayout(items, layout, {options})` | إرجاع العناصر المرئية، تصفية `items` المتداخلة كذلك. مع `options: true`، مرشحات `options` أيضًا. يحافظ على عناصر الإدخال. |
| `markDevices(items, marks)` | ينطبق الافتراضيات المكوّن، مثل `{id: ['desktop']}`، من كائن أو `Map` إلى العناصر دون الخاصة بهم `devices`. يتضمن العناصر المتداخلة. الإعدادات المقدمة من المؤلف الأسبقية. إرجاع عناصر جديدة. |

## التوافر

يتوفر هذا العنصر من Core بمجرد تشغيل `core.js`. الإصدارات قبل `core.runtime` 1.69.0 تفتقر إلى هذا الكائن. تحقق من `window.SF?.device` عند دعم الإصدارات القديمة.

## مثال

استخدم الأزرار لاختيار عرض الحاوية: 320 أو 480 أو 720 بكسل. عندما يصل عرض الحاوية الفعلي إلى 600 بكسل، يتغير التخطيط من `phone` إلى `desktop`. على جهاز لمس من دون فأرة، يظهر نوع المؤشر بالقيمة `coarse`.

:::example {id="guide/functions/device" label="التخطيط والمؤشر" preview=sandbox log_console=true}
:::

## الحالات الخاصة

- يستخدم مكوّن في الشريط الجانبي الضيق تخطيط `phone` حتى على صفحة واسعة.
- يمكن للمضيف الذي يعرف بالفعل تخطيطه تمرير اسم التخطيط مباشرة، كما تفعل السمة `device` في [الإعدادات](/ar/smart/navigation/settings/#الهاتف-والحاسوب).
- الوحدة النمطية عديمة الجنسية. نسخة واحدة مع مجموعة مكوّن تنتج نفس النتيجة مثل Core.

## انظر أيضًا

- [الشاشات التي تعمل باللمس](/ar/guide/size-and-type/touch-screens/) يشرح تخطيط والمدخلات المبادئ التوجيهية.
- يغطي [الضغط المطوّل](/ar/guide/functions/screen/long-press/) `SF.longPress`.
- [نقاط التوقّف](/ar/guide/functions/screen/breakpoints/) يعرض عتبات عرض منفذ العرض إلى البرامج النصية.
