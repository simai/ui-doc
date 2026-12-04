---
title: "الخطوط المتوازية"
description: "املأ خلفية العنصر بخطوط رأسية أو أفقية أو شبكية أو قطرية دقيقة."
---

# الخطوط المتوازية

ترسم فئات `stripe-1` إلى `stripe-4` خطوط 1 بكسل على خلفية العنصر كخطوط عمودية أو خطوط أفقية أو شبكة أو خطوط قطرية. اضبط اللون مع فئات [لون شريطي](/ar/utilities/stripes/stripes-color/) والتباعد مع فئات [حجم الشريط](/ar/utilities/stripes/stripes-size/). استخدمها لخلفيات العناصر النائبة أو مناطق الإسقاط أو شبكات ورق الرسم البياني.

## مثال

### الأنماط

كل عينة يسرد صنف نمطها تحت. الطبقة `stripe-size-4` تحدد التباعد. اللون هو الافتراضي.

:::example {id="utilities/stripes/stripes" label="stripe-1 … stripe-4"}
:::

### عرض النافذة

بادئة منفذ العرض تطبق الصنف عند نقطة التوقف المحددة وما فوقها. تغيير حجم المعاينة: تبدأ الخطوط عمودية، وتشكل شبكة في `md`، وتعمل قطريا في `xl`.

:::example {id="utilities/stripes/stripes-responsive" label="نمط خطوط متجاوب"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `stripe-1` | `background-image: repeating-linear-gradient(90deg, var(--sf-stripe--color) 0 var(--sf-px), transparent var(--sf-px) var(--sf-stripe--size))` | — |
| `stripe-2` | `background-image: repeating-linear-gradient(0deg, var(--sf-stripe--color) 0 var(--sf-px), transparent var(--sf-px) var(--sf-stripe--size))` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:stripe-1`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-stripe--color` | `var(--sf-surface-state-select)` |
| `--sf-px` | `1px` |
| `--sf-stripe--size` | `var(--sf-space-1\/2)` |

## الاستخدام

| الصنف | خطوط خطوط |
|:--- |:--- |
| `stripe-1` | عمودي |
| `stripe-2` | أفقي |
| `stripe-3` | شبكة من الخطوط الرأسية والأفقية |
| `stripe-4` | قطري في 135 درجة |

زوج صنف نمط مع صنف تباعد. بدون تباعد، تندمج الخطوط في تعبئة صلبة.

```html
<div class="stripe-3 stripe-size-4 stripe-surface-container-strong h-f0 radius-surface">
  مساحة لرسم بياني
</div>
```

بدون صنف ألوان، تستخدم الخطوط `surface-inverse`: الظلام في المظهر الفاتح والضوء في المظهر المظلم.

## القيود

- الفاصل التكراري الافتراضي يساوي عرض الخط (1px). بدون صنف `stripe-size-*`، يمتلئ العنصر بلون الشريط.
- تُعيّن الصنف `background-image`، لتحل محل أي صورة خلفية أو تدرج في نفس العنصر. يبقى لون الخلفية مرئيًا بين السطور.
- هذه العائلة ليس لديها بادئات الدولة.

## انظر أيضًا

- [لون الخطوط المتوازية](/ar/utilities/stripes/stripes-color/)
- [حجم الخطوط المتوازية](/ar/utilities/stripes/stripes-size/)
- [نمط الخلفية](/ar/utilities/background/background-pattern/)
