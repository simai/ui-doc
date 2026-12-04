---
title: "التحجيم"
description: "مقياس عنصر موحد أو على طول محور واحد لردود الفعل تحوم وتأثيرات المدخل."
---

# التحجيم

تتقلص فئات `scale-*` أو تكبير عنصر حول مركزها، مع الحفاظ على مساحتها في التخطيط. استخدمها لتعليقات تحوم على البطاقات والأزرار أو تأثيرات المدخل أو الضغط على طول محور واحد.

## مثال

### المقياس

يظهر المخطط التفصيلي المتقطع العنصر غير المتدرج. كل عينة تحمل علامة فئتها.

:::example {id="utilities/transform/transform-scale" label="درجات التحجيم"}
:::

### محور واحد

`scale-x-*` يغير العرض فقط. `scale-y-*` يغير الارتفاع فقط.

:::example {id="utilities/transform/transform-scale-axis" label="تحجيم على محور واحد"}
:::

### عند التحويم

البادئة `hover:` المقاييس العنصر في حين أن المؤشر هو أكثر من ذلك. تحوم على العينات. `transition-transform` ينعم الحركة.

:::example {id="utilities/transform/transform-scale-hover" label="تحجيم عند التحويم"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `scale-0` | `transform: scale(0)` | — |
| `scale-x-0` | `transform: scaleX(0)` | — |
| `scale-y-0` | `transform: scaleY(0)` | — |
| `scale-80` | `transform: scale(0.8)` | — |
| `scale-x-80` | `transform: scaleX(0.8)` | — |
| `scale-y-80` | `transform: scaleY(0.8)` | — |
| `scale-90` | `transform: scale(0.9)` | — |
| `scale-x-90` | `transform: scaleX(0.9)` | — |
| `scale-y-90` | `transform: scaleY(0.9)` | — |
| `scale-95` | `transform: scale(0.95)` | — |
| `scale-x-95` | `transform: scaleX(0.95)` | — |
| `scale-y-95` | `transform: scaleY(0.95)` | — |
| `scale-100` | `transform: scale(1)` | — |
| `scale-x-100` | `transform: scaleX(1)` | — |
| `scale-y-100` | `transform: scaleY(1)` | — |
| `scale-105` | `transform: scale(1.05)` | — |
| `scale-x-105` | `transform: scaleX(1.05)` | — |
| `scale-y-105` | `transform: scaleY(1.05)` | — |
| `scale-110` | `transform: scale(1.1)` | — |
| `scale-x-110` | `transform: scaleX(1.1)` | — |
| `scale-y-110` | `transform: scaleY(1.1)` | — |
| `scale-120` | `transform: scale(1.2)` | — |
| `scale-x-120` | `transform: scaleX(1.2)` | — |
| `scale-y-120` | `transform: scaleY(1.2)` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `hover:`. مثال: `hover:scale-0`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### المقياس

رقم الخطوة يحدد مسبقا بدلا من مضاعف. الخطوات أدناه 1 يتقلص العنصر. الخطوات فوق 1 تكبيره.

| خطوة | التحجيم |
|:--- | ---: |
| `0` | 0 |
| `1/4` | 0,8 |
| `1/3` | 0,9 |
| `1/2` | 0,95 |
| `1` | 1 |
| `2` | 1,05 |
| `3` | 1,1 |
| `4` | 1,2 |

`scale-*` و `scale-x-*` و `scale-y-*` تستخدم نفس الخطوات. `scale-2` أو `scale-3` يكفي لتلقي ردود الفعل تحوم. `scale-1/2` يعمل على تأثير الضغط.

```html
<div class="transition-transform hover:scale-2">بطاقة</div>
```

### الإخفاء والإظهار

`scale-0` يتقلص العنصر إلى نقطة مع الاحتفاظ بمساحة التخطيط الخاصة به وعرضه على قارئات الشاشة. اجمع بين التحويل و [الرؤية](/ar/utilities/layout/visibility/) عندما تحتاج إلى إخفائه تمامًا.

## القيود

- كل صنف من فئات الدوران والقياس والانحراف والترجمة تحدد الخاصية `transform` بأكملها. واحد فقط يسري على عنصر ما، لذلك لا يمكن تطبيق `rotate-45 scale-2` على كل من الدوران والتحجيم. فقط ترجمات `x` و`y` تجمع بين.
- يحول الحفاظ على مواقع التخطيط الأصلي. يمكن لعنصر موسع أو مستدير أن يتداخل مع جيرانه.
- يوسع التوسيع العنصر المقدم. في `scale-4`، يمكن أن يظهر النص الصغير والخطوط الدقيقة ضبابية.
- البادئة `hover:` فقط متوفرة. لا توجد بادئات في viewport.

## انظر أيضًا

- [منشأ التحويل](/ar/utilities/transform/transform-origin/)
- [الدوران](/ar/utilities/transform/transform-rotate/)
- [الخاصية التي يسري عليها الانتقال](/ar/utilities/animation/animation-transition-property/)
