---
title: "المحتوى المولّد"
description: "يعرض أو يزيل: قبل و: بعد العناصر الزائفة عن طريق تعيين محتواها إلى سلسلة فارغة أو لا شيء."
---

# المحتوى المولّد

هذه الأصناف تعيين `content` على `::before` و `::after`. استخدام `*-none` لإزالة عنصر الزائفة الزخرفية مكون، أو `*-empty` لإظهار واحد تعادل مع خلفية فقط، الحدود، أو الأبعاد.

## مثال

`demo-badge` و `demo-dot` أنماط رسم عنصر `::before` الزائفة. `before-none` يزيل شارة "جديد". `before-empty` يظهر النقطة. بدون `content`، لا يظهر العنصر الزائف.

:::example {id="utilities/typography/content" label="before-none وbefore-empty"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `before-none` (`.before-none::before`) | `content: none` | — |
| `after-none` (`.after-none::after`) | `content: none` | — |
| `before-empty` (`.before-empty::before`) | `content: ''` | — |
| `after-empty` (`.after-empty::after`) | `content: ''` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

يظهر عنصر زائف فقط عندما يكون `content`. سلسلة فارغة (`''`) تنشئ واحدة بدون نص. الأنماط الخاصة بك تحدد مظهرها:

```css
.status::before {
  display: inline-block;
  inline-size: 0.5rem;
  block-size: 0.5rem;
  border-radius: 50%;
  background-color: var(--sf-success);
}
```

```html
<span class="status before-empty">متصل</span>
```

`before-none` و `after-none` إزالة عنصر الزائفة المضافة من قبل مكون أو نمط المشروع دون تغيير النمط الأصلي.

## القيود

- هذه الأصناف تعيين `content` فقط. استخدام الأنماط الخاصة بك لحجم ولون، والموقف.
- قد تعلن قارئات الشاشة عن النص في `content`. احتفظ بنص ذي معنى في الترميز واحتفظ بالعناصر الزائفة للزينة.
- نمط غير الطبقات الذي يحدد `content` يتجاوز هذه الأصناف في طبقة المرافق.

## انظر أيضًا

- [طبقات التعاقب](/ar/guide/colour/cascade-layers/)
