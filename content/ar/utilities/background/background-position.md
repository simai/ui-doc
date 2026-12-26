---
title: "موضع الخلفية"
description: "ضع صورة خلفية في زاوية أو جانب أو مركز عنصرها."
---

# موضع الخلفية

ضبط فئات الموضع `background-position`. استخدمها لمحاذاة صورة لا تتكرر أو أصغر من العنصر، أو لاختيار جزء الصورة الذي يظل مرئيًا باستخدام `bg-cover`.

## مثال

### الزوايا والجوانب والوسط

نفس الصورة غير المتكررة في تسعة مواضع. يتم تسمية كل عينة بفئتها.

:::example {id="utilities/background/background-position" label="تسعة مواضع"}
:::

### أسماء أخرى

`bg-top` و `bg-bottom` مركز الصورة على الحافة العلوية أو السفلية. الطبقات التي تحتوي على `inline-start` أو `inline-end` تنتج نفس المواقف مثل `left` و `right`.

:::example {id="utilities/background/background-position-names" label="bg-top وbg-bottom وأصناف inline-start وinline-end"}
:::

### عرض النافذة

تنطبق بادئة نقطة التوقف من هذا العرض إلى الأعلى. تغيير حجم منفذ العرض: تبدأ الصورة في أعلى اليسار، وتنتقل إلى المركز عند `md`، وإلى اليمين السفلي عند `xl`.

:::example {id="utilities/background/background-position-responsive" label="الموضع بحسب عرض النافذة"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `bg-bottom` | `background-position: bottom` | — |
| `bg-center` | `background-position: center` | — |
| `bg-center-top` | `background-position: center top` | — |
| `bg-center-bottom` | `background-position: center bottom` | — |
| `bg-inline-start` | `background-position: left` | — |
| `bg-inline-start-bottom` | `background-position: left bottom` | — |
| `bg-inline-start-top` | `background-position: left top` | — |
| `bg-inline-start-center` | `background-position: left center` | — |
| `bg-inline-end` | `background-position: right` | — |
| `bg-inline-end-bottom` | `background-position: right bottom` | — |
| `bg-inline-end-top` | `background-position: right top` | — |
| `bg-inline-end-center` | `background-position: right center` | — |
| `bg-top` | `background-position: top` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:bg-bottom`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الأداة المساعدة

| الأصناف | موقع الصورة |
|:--- |:--- |
| `bg-left-top`, `bg-center-top`, `bg-right-top` | الحافة العلوية: يسار، وسط، يمين |
| `bg-left`, `bg-center`, `bg-right` | مركز عموديا: اليسار والوسط واليمين |
| `bg-left-bottom`, `bg-center-bottom`, `bg-right-bottom` | الحافة السفلية: يسار، وسط، يمين |
| `bg-top`, `bg-bottom` | مركزة على الحافة العلوية أو السفلية |
| `bg-inline-start…`, `bg-inline-end…` | ما يعادل `bg-left…` و `bg-right…` |

### إبقاء موضوع الصورة ظاهرًا

مع `bg-cover`، قد يتم اقتصاص حواف الصورة. ضع الصورة للحفاظ على موضوعها مرئيًا، على سبيل المثال الجزء العلوي من صورة أو أسفل منظر طبيعي.

```html
<div class="bg-cover bg-center-top h-f0"
     style="background-image: url(/images/portrait.jpg)"></div>
```

### أيقونة داخل حقل

لوضع صورة صغيرة غير متكررة على حافة الإدخال:

```html
<input class="bg-repeat-none bg-right bg-size-b6 p-x-2"
       style="background-image: url(/icons/search.svg)">
```

## القيود

- يستخدم `bg-inline-start…` و `bg-inline-end…` `left` و `right` ولا يعكسان في التخطيطات من اليمين إلى اليسار.
- هذه العائلة ليس لديها بادئات الدولة.

## انظر أيضًا

- [حجم الخلفية](/ar/utilities/background/background-size/)
- [تكرار الخلفية](/ar/utilities/background/background-repeat/)
- [منشأ الخلفية](/ar/utilities/background/background-origin/)
