---
title: "خاصية flex المختصرة"
description: "السيطرة على النمو، وتقلص، والحجم الأولي مع صنف واحدة."
---

# خاصية flex المختصرة

تُحدّد فئات `flex-*` الاختزال `flex`، الذي يتحكم في نمو العنصر المرن وتقلصه وحجمه الأساسي معًا. استخدمها بدلاً من فئات `grow` و`shrink` و`basis-*` المنفصلة للتركيبات الشائعة.

## مثال

### النموّ

كل من العناصر الثلاثة لها طول نص مختلف وتستخدم نفس الصنف. مع `flex-1`، يكون للعناصر عرض متساوٍ. مع `flex-auto`، يبقى العنصر ذو النص الأطول أوسع. مع `flex-initial`، تحافظ العناصر على أحجامها وتترك مساحة حرة.

:::example {id="utilities/flex/flexibility" label="flex-1, flex-auto، وflex-initial"}
:::

### الانكماش

العناصر معًا أوسع من الحاوية. يحتفظ العنصر الذي يحتوي على `flex-none` أو `flex-content` بعرض نصه. يتقلص العنصر الذي يحتوي على `flex-initial` ويلف نصه.

:::example {id="utilities/flex/flexibility-none" label="flex-none وflex-content وflex-initial في حاوية ضيّقة"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `flex-1` | `flex: 1 1 0%` | — |
| `flex-auto` | `flex: 1 1 auto` | — |
| `flex-content` | `flex: 1 0 auto` | — |
| `flex-initial` | `flex: 0 1 auto` | — |
| `flex-none` | `flex: none` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:flex-1`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

| الصنف | ينمو وينمو | يتقلص | حجم البدء |
|:--- |:--- |:--- |:--- |
| `flex-1` | نعم | نعم | صفر، لذلك العناصر تتقاسم المساحة بالتساوي |
| `flex-auto` | نعم | نعم | حجم الخاصة |
| `flex-content` | نعم | لا | حجم الخاصة |
| `flex-initial` | لا | نعم | حجم الخاصة |
| `flex-none` | لا | لا | حجم الخاصة |

`flex-initial` يستعيد الافتراضي لعنصر فليكس. استخدمه لإعادة تعيين العنصر بعرض منفذ عرض مختلف.

### أعمدة متساوية العرض

```html
<div class="flex gap-2">
  <div class="flex-1">عمود</div>
  <div class="flex-1">عمود بنصّ طويل</div>
  <div class="flex-1">عمود</div>
</div>
```

### الشريط الجانبي والمحتوى الرئيسي

```html
<div class="flex gap-2">
  <aside class="flex-none w-g0">لوحة ثابتة العرض</aside>
  <main class="flex-1 min-w-0">المنطقة الرئيسية</main>
</div>
```

## القيود

- تنطبق هذه الأصناف فقط على العناصر الأبناء المباشرين للحاوية المرنة.
- لا يمكن لـ `flex-1` تقليص عنصر ما تحت عرض أطول كلمة أو صورة. أضف `min-w-0` للسماح بذلك.
- في هذه الصفحة، `flex` هي قيمة خاصية على عنصر. تم توثيق صنف `flex` التي تنشئ حاوية مرنة تحت [عرض العنصر](/ar/utilities/layout/display/).

## انظر أيضًا

- [نموّ عنصر Flexbox](/ar/utilities/flex/flex-grow/)
- [انكماش عنصر Flexbox](/ar/utilities/flex/flex-shrink/)
- [الحجم الأساسي لعنصر Flexbox](/ar/utilities/flex/flex-basis/)
- [عرض العنصر](/ar/utilities/layout/display/)
