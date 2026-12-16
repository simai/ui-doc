---
title: "إنشاء عنصر"
description: "إنشاء عنصر مكوّن بالاسم باستخدام SF.create أو SF.createAsync وتزويد سماته ومعالجي الأحداث ومحتوى الطفل."
---

# إنشاء عنصر

استخدم `SF.create` عندما يحتاج برنامج نصي إلى إنشاء عنصر، مثل زر في صف جدول أو حقل في مربع حوار. في مكالمة واحدة، يمكنك تقديم اسم علامة قصيرة وسمات ومعالجات الأحداث والأطفال. يقوم `SF.createAsync` أيضًا بتحميل رمز المكوّن وينتظر تعريف العلامة.

## الاستخدام

```js
const button = SF.create('button', {
  text: 'حفظ',
  appearance: 'filled',
  disabled: true,
  onClick: () => save(),
});

const tag = await SF.createAsync('tag', {text: 'جديد'});
list.append(tag);
```

| معلمة | السلوك |
|:---|:---|
| `name` | اسم إطار قصير (`button` لـ `sf-button`) أو علامة حزمة كاملة. الاسم القديم للعلامة المعاد تسميتها ينشئ عنصرًا باسمه الحالي. يرفع الاسم الفارغ `SF.create(name, params): name is required`. |
| مفاتيح `params` | كل مفتاح يوفر سمة. يصبح `appearanceKind` `appearance-kind`، ويصبح `className` `class`. تحدد قيمة `true` سمة فارغة. القيم من `false` أو `null` أو `undefined` تحذفها. يتم ربط المصفوفات بالمساحات. يصبح كائن `style` سلسلة نمط مضمنة. |
| `onName` مع وظيفة | يسجل معالج الحدث. على سبيل المثال، يستمع `onClick` إلى `click`، ويستمع `onSfTabsChange` إلى `sf-tabs-change`. |
| `attrs`, `attributes` | توفير نفس السمات في كائن منفصل. |
| `dataset` | تعيينات سمات `data-*`. على سبيل المثال، تعيينات `{rowId: 7}` `data-row-id="7"`. |
| `children` | العقد والسلاسل لإدراج داخل العنصر. يتم تسطيح المصفوفات المتداخلة. |
| `html`, `textContent` | محتوى السلسلة، يُفسر على أنه ترميز لـ `html` أو كنص عادي لـ `textContent`. |

`SF.create` ترجع العنصر فورا. `SF.createAsync` ترجع وعدا يحل للعنصر بمجرد تعريف علامته. البرنامج النصي الخاص بك يدرج العنصر في الصفحة.

## التوافر

تتوفر `SF.create` و `SF.createAsync` بعد `sf-loader-init`. انتظر Loader مع [`await SF.ready`](/ar/guide/functions/loading/ready/).

## مثال

الزر يخلق حقل كمية من خلال `SF.createAsync` ويلحقه إلى صف. يظهر السجل العلامة وما إذا كان قد تم تعريفها في وقت الإدراج.

:::example {id="guide/functions/create" label="إنشاء عنصر" preview=sandbox log_console=true}
:::

## الحالات الخاصة

- `SF.create` ينشئ العنصر بدون رمز التحميل. تظل علامة المكوّن الجديد غير محددة حتى يكتشفها Loader. استخدم `SF.createAsync` إذا كنت بحاجة إلى عنصر محدد على الفور.
- السمات عقد سلاسل. تعيين كائن أو صفيف من البيانات إلى خاصية عنصر بعد الإنشاء.
- `html` إدراج الترميز كما هو المورد. تطهير المحتوى من مصدر خارجي أولا مع [`SF.sanitizeHtml`](/ar/guide/functions/text/sanitize-html/).

## انظر أيضًا

- [انتظار تعريف عنصر](/ar/guide/functions/loading/when-defined/) ينتظر علامة بالفعل في الترميز.
- [التحميل عند الطلب](/ar/guide/functions/loading/loader/) تحميل التعليمات البرمجية دون إنشاء عنصر.
