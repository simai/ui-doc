---
title: "التفاف عناصر Flexbox"
description: "اسمح للعناصر المرنة بالالتفاف على خطوط جديدة عندما لم تعد مناسبة."
---

# التفاف عناصر Flexbox

تحدد فئات `flex-wrap` و`flex-wrap-reverse` و`flex-nowrap` `flex-wrap`، والتي تحدد ما إذا كانت العناصر المرنة تبقى على سطر واحد أو تلتف على خطوط إضافية. استخدم `flex-wrap` لمجموعات العلامات أو الأزرار أو البطاقات ذات عدد عناصر متغير.

## مثال

### الالتفاف والتخطيط في سطر واحد

تشترك سبعة عناصر متساوية العرض في حاوية ضيقة. يظهر الملصق الموجود فوق كل مثال صنف الحاوية. بدون التفاف، تفيض العناصر وتدور الحاوية.

:::example {id="utilities/flex/flex-wrap" label="flex-nowrap, flex-wrap, flex-wrap-reverse"}
:::

### عرض النافذة

البادئة العرض ينطبق الطبقة في عرض هذا منفذ العرض وما فوق. تغيير حجم منفذ العرض. العناصر التفاف على شاشات ضيقة والبقاء على سطر واحد من `md` حتى.

:::example {id="utilities/flex/flex-wrap-responsive" label="flex-wrap md:flex-nowrap"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `flex-wrap` | `flex-wrap: wrap` | — |
| `flex-wrap-reverse` | `flex-wrap: wrap-reverse` | — |
| `flex-nowrap` | `flex-wrap: nowrap` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:flex-wrap`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- `flex-nowrap` يحتفظ العناصر على سطر واحد. هذا هو الافتراضي حاوية فليكس. العناصر يتقلص أو تجاوز إذا لم يتمكنوا من تقليص بما فيه الكفاية.
- `flex-wrap` يضيف خطوط تحت السطر الأول.
- `flex-wrap-reverse` يضيف خطوط فوق السطر الأول.

### مجموعة وسوم

```html
<ul class="flex flex-wrap gap-1">
  <li>التصميم</li>
  <li>التطوير</li>
  <li>التوثيق</li>
</ul>
```

استخدم فئات [`gap-*`](/ar/utilities/grid-and-flexbox-utilities/gap/) لتعيين الفجوات بين العناصر والخطوط. استخدم [`content-cross-*`](/ar/utilities/grid-and-flexbox-utilities/align-content/) لمحاذاة الخطوط داخل الحاوية.

## القيود

- تتطلب فئات محاذاة الخط `content-cross-*` التفاف. تحتوي الحاوية بدون غلاف على سطر واحد فقط لوضعه.
- `flex-wrap-reverse` يغير الترتيب المرئي. التركيز لوحة المفاتيح وقارئات الشاشة متابعة ترتيب الترميز.

## انظر أيضًا

- [اتجاه Flexbox](/ar/utilities/flex/flex-direction/)
- [الحجم الأساسي لعنصر Flexbox](/ar/utilities/flex/flex-basis/)
- [المسافات بين العناصر](/ar/utilities/grid-and-flexbox-utilities/gap/)
