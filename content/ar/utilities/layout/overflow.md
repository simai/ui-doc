---
title: "تجاوز المحتوى"
description: "يتحكم في ما إذا كان المحتوى الذي يفيض عنصرًا يبقى مرئيًا أو مقطعًا أو يمكن التمرير."
---

# تجاوز المحتوى

تحدد فئات `overflow-*` `overflow` لكلا المحورين، أو `overflow-x` و `overflow-y` للمحاور الفردية. استخدمها على القوائم والجداول والألواح والبطاقات ذات العرض أو الارتفاع المقيد عندما يتجاوز محتواها المساحة المتاحة.

## مثال

### كلا المحورين

جميع الأمثلة تستخدم نفس الارتفاع والنص. التسمية فوق كل واحد يظهر فئتها.

:::example {id="utilities/layout/overflow" label="overflow-visible, overflow-hidden, overflow-auto، وoverflow-scroll"}
:::

### محور واحد

تتحكم فئتا `-x-` و `-y-` في محور واحد. تُظهر هذه الأمثلة صفًا عريضًا يتدحرج أفقيًا وقائمة تتدحرج عموديًا.

:::example {id="utilities/layout/overflow-axis" label="overflow-x-* وoverflow-y-*"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `overflow-auto` | `overflow: auto` | — |
| `overflow-hidden` | `overflow: hidden` | — |
| `overflow-visible` | `overflow: visible` | — |
| `overflow-scroll` | `overflow: scroll` | — |
| `overflow-x-auto` | `overflow-x: auto` | — |
| `overflow-y-auto` | `overflow-y: auto` | — |
| `overflow-x-hidden` | `overflow-x: hidden` | — |
| `overflow-y-hidden` | `overflow-y: hidden` | — |
| `overflow-x-visible` | `overflow-x: visible` | — |
| `overflow-y-visible` | `overflow-y: visible` | — |
| `overflow-x-scroll` | `overflow-x: scroll` | — |
| `overflow-y-scroll` | `overflow-y: scroll` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:overflow-auto`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار قيمة

- `overflow-visible` هو الافتراضي. المحتوى يمتد إلى ما وراء العنصر ويمكن أن تتداخل مع جيرانها.
- `overflow-hidden` مقاطع المحتوى الزائد دون عرض أشرطة التمرير. استخدمه لبطاقات الصور المستديرة أو لمقطع الطبقات الزخرفية.
- `overflow-auto` يظهر شريط التمرير فقط عندما يفيض المحتوى. استخدمه لمعظم المناطق القابلة للتمرير.
- يوفر `overflow-scroll` دائمًا أشرطة التمرير، حتى عندما يناسب المحتوى. تحافظ مساحة شريط التمرير على ثبات التخطيط مع تغير المحتوى. على الأنظمة التي تحتوي على أشرطة تمرير تراكبية، مثل macOS افتراضيًا، يظهر شريط التمرير فقط أثناء التمرير.

### تمرير جدول عريض

```html
<div class="overflow-x-auto">
  <table class="w-full">…</table>
</div>
```

### لوحة ثابتة الارتفاع قابلة للتمرير

```html
<ul class="h-f4 overflow-y-auto">…</ul>
```

### التمرير عند نقاط توقّف محدّدة

تنطبق بادئة منفذ العرض عند العرض المحدد وما فوق:

```html
<div class="overflow-x-auto md:overflow-visible"></div>
```

## القيود

- إذا كان أحد المحاور يستخدم قيمة أخرى غير `visible`، يحسب المتصفح `visible` على المحور الآخر كـ `auto`. وبالتالي فإن الجمع بين `overflow-x-hidden overflow-y-visible` يتيح التمرير العمودي والمحتوى المتدفق.
- يتطلب القطع والتمرير بعدًا مقيدًا. تعيين ارتفاع أو عرض على المنطقة.
- اجعل لوحة المفاتيح قابلة للتمرير عندما لا يكون لها أحفاد قابلة للتركيز. أضف `tabindex="0"` وتسمية يمكن الوصول إليها.
- أي قيمة أخرى غير `overflow-visible` مقاطع الظلال وأجزاء جاحظ من أحفاد على حواف العنصر، بما في ذلك تلميحات الأدوات والقوائم وضع تماما.
- هذه العائلة ليس لديها بادئات الدولة.

## انظر أيضًا

- [سلوك التمرير](/ar/utilities/overscroll/overscroll-behavior/)
- [اقتطاع النص](/ar/utilities/typography/text-overflow/)
- [نسبة العرض إلى الارتفاع](/ar/utilities/layout/aspect-ratio/)
