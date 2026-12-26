---
title: "نوع التقاط التمرير"
description: "تمكين التمرير التقط على حاوية واختيار محورها وكيف يتوقف التمرير بدقة على العناصر."
---

# نوع التقاط التمرير

`snap-x` و `snap-y` و `snap-both` و `snap-mandatory` و `snap-proximity` و `snap-none` مجموعة `scroll-snap-type`، التي تتحكم في كيفية تدفق حاوية التمرير إلى عناصرها. استخدمها للتدوير، والمعارض، والشرائط خطوة بخطوة التي يجب أن تتوقف مع عنصر كامل في العرض.

## مثال

### درجة إلزام الالتقاط

قم بتمرير الشرائط جانبياً واتركها بين البطاقات. مع `snap-mandatory`، يستقر الشريط دائمًا على البطاقة. مع `snap-proximity`، فإنه يستقر فقط عندما تكون البطاقة قريبة. مع `snap-none`، يمكن أن تتوقف في أي مكان. تستخدم البطاقات `snap-start`.

:::example {id="utilities/overscroll/scroll-snap-type" label="الالتقاط الإلزامي أو عند الاقتراب وتعطيل الالتقاط"}
:::

### المحور الرأسي

`snap-y` تمكن التقاط الرأسي. قم بالتمرير إلى القائمة ثم قم بالتحرير بالقرب من بداية العنصر.

:::example {id="utilities/overscroll/scroll-snap-type-axis" label="التقاط التمرير الرأسي"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `snap-x` | `scroll-snap-type: x var(--sf-snap-strictness, proximity)` | — |
| `snap-y` | `scroll-snap-type: y var(--sf-snap-strictness, proximity)` | — |
| `snap-both` | `scroll-snap-type: both var(--sf-snap-strictness, proximity)` | — |
| `snap-mandatory` | `--sf-snap-strictness: mandatory` | — |
| `snap-proximity` | `--sf-snap-strictness: proximity` | — |
| `snap-none` | `scroll-snap-type: none` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### الحاوية وعناصرها

اضبط نوع المفاجئة على حاوية التمرير. طبق فئات [محاذاة نقاط التقاط التمرير](/ar/utilities/overscroll/scroll-snap-align/) على عناصرها لتحديد مواضعها المفاجئة. العناصر دون محاذاة المفاجئة لا المفاجئة.

```html
<div class="flex gap-2 overflow-auto snap-x snap-mandatory">
  <div class="snap-start shrink-none w-f4">…</div>
  <div class="snap-start shrink-none w-f4">…</div>
</div>
```

### اختيار المحور ودرجة إلزام الالتقاط

| الصنف | متى تستخدمه |
|:--- |:--- |
| `snap-x` | الشريط الأفقي مع سلوك القرب الافتراضي للمتصفح |
| `snap-y` | قائمة عمودية أو شرائح ملء الشاشة |
| `snap-both` | المنطقة التي تمرر على كلا المحورين |
| `snap-mandatory` | الشريط الأفقي الذي يتوقف دائما على عنصر |
| `snap-proximity` | الشريط الأفقي الذي يستقر فقط عند قرب عنصر |
| `snap-none` | عطّل اللقطة |

## القيود

- `snap-mandatory` و `snap-proximity` دائما تعيين المحور إلى `x`. الجمع بين إما مع `snap-y` أو `snap-both` يغير المحور إلى أفقي. لالتقاط الرأسي الإلزامي، تعيين `scroll-snap-type: y mandatory` في أنماط المشروع الخاص بك.
- هذه العائلة ليس لديها نقطة توقف أو بادئات الدولة.

## انظر أيضًا

- [محاذاة نقاط التقاط التمرير](/ar/utilities/overscroll/scroll-snap-align/)
- [التوقّف عند نقاط التقاط التمرير](/ar/utilities/overscroll/scroll-snap-stop/)
- [حشو التمرير](/ar/utilities/overscroll/scroll-padding/)
