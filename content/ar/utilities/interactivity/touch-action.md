---
title: "إيماءات اللمس"
description: "اختر أي إيماءات تعمل باللمس التي يتعامل معها المتصفح، بما في ذلك التمرير على أي محور والتكبير."
---

# إيماءات اللمس

ضبط فئات `touch-*` `touch-action` لتحديد الإيماءات التي يعالجها المتصفح نفسه، مثل التمرير الأفقي أو التمرير الرأسي أو تكبير القرصة. تتلقى نصوص الصفحة الإيماءات المتبقية. استخدم هذه الأصناف للخرائط والكراوس ومناطق الرسم والمتزلجون.

## مثال

مرر سريعًا عبر المنطقة في اتجاهات مختلفة على شاشة تعمل باللمس أو في وضع محاكاة اللمس في أدوات المطور. لا تؤثر هذه الأصناف على الماوس.

:::example {id="utilities/interactivity/touch-action" label="touch-auto, touch-pan-x, touch-pan-y, touch-none"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `touch-auto` | `touch-action: auto` | — |
| `touch-none` | `touch-action: none` | — |
| `touch-pan-x` | `touch-action: pan-x` | — |
| `touch-pan-left` | `touch-action: pan-left` | — |
| `touch-pan-right` | `touch-action: pan-right` | — |
| `touch-pan-y` | `touch-action: pan-y` | — |
| `touch-pan-up` | `touch-action: pan-up` | — |
| `touch-pan-down` | `touch-action: pan-down` | — |
| `touch-pinch-zoom` | `touch-action: pinch-zoom` | — |
| `touch-manipulation` | `touch-action: manipulation` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

| الصنف | الإيماءات التي يعالجها المتصفح |
|:--- |:--- |
| `touch-auto` | كل الإيماءات |
| `touch-none` | لا شيء. يتلقى النص جميع الإيماءات. |
| `touch-pan-x` | التمرير الأفقي |
| `touch-pan-y` | التمرير العمودي |
| `touch-pan-left`, `touch-pan-right` | التمرير الذي يبدأ إلى اليسار أو اليمين |
| `touch-pan-up`, `touch-pan-down` | التمرير الذي يبدأ صعودا أو هبوطا |
| `touch-pinch-zoom` | قرصة التكبير |
| `touch-manipulation` | التمرير وضغط التكبير، دون التكبير المزدوج النقر |

دائري أفقي مع التمرير الصفحة العمودية:

```html
<div class="touch-pan-y">…شرائح تتبدّل بتشغيل الشيفرة…</div>
```

خريطة أو منطقة رسم حيث يعالج البرنامج النصي كل لفتة:

```html
<canvas class="touch-none"></canvas>
```

`touch-manipulation` يزيل التأخير الذي يستخدمه المتصفح للكشف عن النقر المزدوج.

## القيود

- تطبيق `touch-none` على كتلة كبيرة يمنع المستخدمين من التمرير أو تكبير الصفحة أثناء لمس تلك الكتلة.
- يختلف دعم المتصفح عن `pan-left` و `pan-right` و `pan-up` و `pan-down` و `pinch-zoom`. اختبر على أجهزتك المستهدفة.
- هذه العائلة ليس لديها نقطة توقف أو بادئات الدولة.

## انظر أيضًا

- [أحداث المؤشّر](/ar/utilities/forms/pointer-events/)
- [سلوك التمرير عند الحافة](/ar/utilities/overscroll/overscroll-behavior/)
