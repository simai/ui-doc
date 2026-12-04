---
title: "سلوك التمرير عند الحافة"
description: "منع التمرير من المرور من منطقة متداخلة إلى الصفحة أو الأصل عندما تصل المنطقة إلى حافتها."
---

# سلوك التمرير عند الحافة

`scroll-over-*` فئات تعيين `overscroll-behavior`, الذي يتحكم في ما يحدث عندما يحتفظ المستخدم التمرير بعد الوصول إلى حافة. استخدامها في النوافذ مشروط, الألواح الجانبية, دردشات, والهبوط للحفاظ على الصفحة وراءها في مكانها.

## مثال

قم بتمرير الكتلة الداخلية إلى النهاية باستخدام العجلة أو إصبعك واستمر في التمرير. مع `scroll-over-auto`، يبدأ العنصر الأب بالتمرير. مع `contain` و `none`، توقف التمرير. الزر يتحرك الكتلة الداخلية مباشرة إلى النهاية. تظهر العدادات كلا وضعي التمرير.

:::example {id="utilities/overscroll/overscroll-behavior" label="انتقال التمرير بين الحاويات"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `scroll-over-auto` | `-ms-scroll-chaining: chained; overscroll-behavior: auto` | — |
| `scroll-over-x-auto` | `overscroll-behavior-x: auto` | — |
| `scroll-over-y-auto` | `overscroll-behavior-y: auto` | — |
| `scroll-over-contain` | `-ms-scroll-chaining: none; overscroll-behavior: contain` | — |
| `scroll-over-x-contain` | `overscroll-behavior-x: contain` | — |
| `scroll-over-y-contain` | `overscroll-behavior-y: contain` | — |
| `scroll-over-none` | `-ms-scroll-chaining: none; overscroll-behavior: none` | — |
| `scroll-over-x-none` | `overscroll-behavior-x: none` | — |
| `scroll-over-y-none` | `overscroll-behavior-y: none` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار قيمة

| الصنف | على الحافة |
|:--- |:--- |
| `scroll-over-auto` | التمرير يمر إلى العنصر الأب، المتصفح الافتراضي |
| `scroll-over-contain` | يبقى التمرير في المنطقة. تظل ردود الفعل الحافة مثل الارتداد أو التوهج مرئية. |
| `scroll-over-none` | يبقى التمرير في المنطقة دون أي ردود فعل الحافة |

`scroll-over-contain` عادة ما يكون كافيا. تبقى الصفحة خلف النافذة في مكانها ويحتفظ المتصفح بتعليقاته المألوفة.

```html
<div class="max-h-f4 overflow-auto scroll-over-contain">
  <!-- محتوى لوحة -->
</div>
```

### محور واحد

`scroll-over-x-*` و `scroll-over-y-*` تعيين السلوك فقط على المحور الأفقي أو الرأسي. على سبيل المثال، يمنع هذا الشريط الأفقي التمرير الجانبي للصفحة ولكنه يسمح بالتمرير العمودي للمرور عبر:

```html
<div class="flex overflow-auto scroll-over-x-contain">
  <!-- بطاقات تغذية -->
</div>
```

`scroll-over-none` على عنصر الجذر تعطيل سحب لتحديث في متصفحات الجوال.

## القيود

- تنطبق الصنف فقط على العناصر القابلة للتمرير. بدون `overflow-auto` أو `overflow-scroll`، لا يوجد التمرير للاحتواء.
- تسمح هذه الخاصية للنصوص وروابط الربط بالتمرير في المنطقة.
- هذه العائلة ليس لديها نقطة توقف أو بادئات الدولة.

## انظر أيضًا

- [سلوك التمرير](/ar/utilities/overscroll/overscroll-behavior-smooth/)
- [تجاوز المحتوى](/ar/utilities/layout/overflow/)
