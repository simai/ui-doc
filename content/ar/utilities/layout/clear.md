---
title: "إخلاء المساحة بعد العناصر العائمة"
description: "حرك كتلة أسفل العوامات السابقة على جانب محدد حتى لا تجلس بجانبها."
---

# إخلاء المساحة بعد العناصر العائمة

`clear-*` فئات set `clear`. تبدأ الكتلة أسفل العوامات السابقة على الجانب المحدد. استخدمها لبدء كتلة على سطر جديد بعد صورة [طفت](/ar/utilities/layout/float/) أو إدخال.

## مثال

تضع كل عينة عوامين قبل الكتلة: واحدة قصيرة في البداية وواحدة طويلة في نهاية السطر. التسمية فوق العينة أسماء صنف الكتلة.

:::example {id="utilities/layout/clear" label="clear-none, clear-inline-start, clear-inline-end، وclear-both"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `clear-inline-start` | `clear: inline-start` | — |
| `clear-inline-end` | `clear: inline-end` | — |
| `clear-both` | `clear: both` | — |
| `clear-none` | `clear: none` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:clear-inline-start`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الجانب

- يبدأ `clear-inline-start` الكتلة أدناه العناصر مع `float-inline-start`.
- يبدأ `clear-inline-end` الكتلة أدناه العناصر مع `float-inline-end`.
- `clear-both` يبدأ كتلة تحت جميع العوامات.
- `clear-none` يتيح للكتلة الجلوس بجانب العوامات. استخدمه لتجاوز المقاصة التي تحددها صنف أخرى أو بعرض عرض أضيق.

```html
<img class="float-inline-start w-e5 m-inline-end-2" src="photo.jpg" alt="صورة">
<p>يلتفّ النصّ حول الصورة.</p>
<h2 class="clear-both">يبدأ القسم التالي أسفل الصورة</h2>
```

### إخلاء المساحة عند عروض محدّدة للنافذة

تنطبق بادئة منفذ العرض عند العرض المحدد وما فوق:

```html
<div class="clear-both md:clear-none"></div>
```

### حاوية تحتوي على عناصر عائمة

لاحتواء العناصر الأبناء الطفو، إضافة [`flow-root`](/ar/utilities/layout/display/) إلى الحاوية بدلا من إضافة كتلة فارغة `clear-both` في النهاية.

## القيود

- `clear-inline-start` يحدد `clear: left` و `clear-inline-end` يحدد `clear: right` بغض النظر عن اتجاه النص. في مستند من اليمين إلى اليسار (`dir="rtl"`)، لا تتطابق هذه الجوانب مع [`float-inline-start`](/ar/utilities/layout/float/) و `float-inline-end`. استخدم `clear-both`.
- `clear` ليس له أي تأثير على العناصر الأبناء المرن المباشر أو الشبكة لأن العوامات لا تشارك في تلك التخطيطات.
- هذه العائلة ليس لديها بادئات الدولة.

## انظر أيضًا

- [العناصر العائمة](/ar/utilities/layout/float/)
- [عرض العنصر](/ar/utilities/layout/display/)
