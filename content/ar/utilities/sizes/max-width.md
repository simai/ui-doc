---
title: "العرض الأقصى"
description: "حد عرض عنصر باستخدام مقياس الحجم أو عرض نقطة التوقف أو طول الخط أو عرض العنصر الأب."
---

# العرض الأقصى

حدّد `max-width`. يمكن أن يكون العنصر أضيق من القيمة المحددة. استخدم هذه الأصناف للحد من عرض الكتلة على الشاشات العريضة أو الحفاظ على أسطر نصية قابلة للقراءة أو الاحتفاظ بصورة داخل الأصل.

## أمثلة

### مقياس الأحجام

`max-w-a0` إلى `max-w-i9` تعيين حد من حجم الحجم. كل شريط يستخدم `w-full` لملء عمودها يصل إلى هذا الحد. عندما يكون الحد أوسع من العمود، شريط يملأ العمود.

:::example {id="utilities/sizes/max-width" label="الحدود من مقياس الأحجام"}
:::

### حدود مُسمّاة بحسب نقاط التوقّف

تستخدم الأصناف من `max-w-sm` إلى `max-w-xxl` حدودًا سميت بعد نقاط التوقف. يملأ الشريط عموده عندما يكون الحد أوسع من العمود. تغيير حجم منفذ العرض لمعرفة كيف تختلف الحدود.

:::example {id="utilities/sizes/max-width-container" label="max-w-sm … max-w-xxl"}
:::

### طول السطر

`max-w-prose` يحد من طول الخط لقراءة مريحة. `max-w-none` يزيل الحد.

:::example {id="utilities/sizes/max-width-prose" label="max-w-prose وmax-w-none"}
:::

### عرض العنصر الأب وعرض المحتوى

يمثل المخطط المتقطع الأصل. مع `max-w-full`، يبقى عنصر العرض المحدد داخل الأصل. `max-w-min` يضيق الكتلة إلى أطول كلمة لها، في حين أن `max-w-fit` يناسب النص.

:::example {id="utilities/sizes/max-width-content" label="max-w-full, max-w-min وmax-w-fit"}
:::

### عرض النافذة

البادئة نقطة توقف ينطبق الطبقة من عرض هذا المنظر إلى أعلى. تغيير حجم المنظر. شريط يملأ عمودها على شاشات ضيقة ولها حد العرض من `md` إلى أعلى.

:::example {id="utilities/sizes/max-width-responsive" label="حدود متجاوبة"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `max-w-full` | `max-width: 100%` | — |
| `max-w-screen` | `max-width: 100vw` | — |
| `max-w-min` | `max-width: -webkit-min-content; max-width: -moz-min-content; max-width: min-content` | — |
| `max-w-max` | `max-width: -webkit-max-content; max-width: -moz-max-content; max-width: max-content` | — |
| `max-w-fit` | `max-width: -webkit-fit-content; max-width: -moz-fit-content; max-width: fit-content` | — |
| `max-w-0` | `max-width: 0` | — |
| `max-w-none` | `max-width: none` | — |
| `max-w-measure-{value}` | `max-width: var(--sf-measure-{value})` | `20`, `28`, `36`, `44`, `52`, `64`, `80`, `96` |
| `max-w-sm` | `max-width: var(--sf-g6)` | — |
| `max-w-md` | `max-width: var(--sf-h1)` | — |
| `max-w-lg` | `max-width: var(--sf-h5)` | — |
| `max-w-xl` | `max-width: var(--sf-h8)` | — |
| `max-w-xxl` | `max-width: var(--sf-i0)` | — |
| `max-w-{value}` | `max-width: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

انظر [تحديث مشروع](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة) للحصول على أسماء الأصناف السابقة لهذه الوحدة واستبدالها.

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:max-w-full`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
| `--sf-g6` | `32rem` |
| `--sf-h1` | `44rem` |
| `--sf-h5` | `60rem` |
| `--sf-h8` | `72rem` |
| `--sf-i0` | `80rem` |
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-b1` | `0.6875rem` |
| `--sf-b2` | `0.75rem` |
| `--sf-b3` | `0.8125rem` |
| `--sf-b4` | `0.875rem` |
| `--sf-b5` | `0.9375rem` |
| `--sf-b6` | `1rem` |
| `--sf-b7` | `1.0625rem` |
| `--sf-b8` | `1.125rem` |
| `--sf-b9` | `1.1875rem` |
| `--sf-c0` | `1.25rem` |
| `--sf-c1` | `1.375rem` |
| `--sf-c2` | `1.5rem` |
| `--sf-c3` | `1.625rem` |
| `--sf-c4` | `1.75rem` |
| `--sf-c5` | `1.875rem` |
| `--sf-c6` | `2rem` |
| `--sf-c7` | `2.125rem` |
| `--sf-c8` | `2.25rem` |
| `--sf-c9` | `2.375rem` |
| `--sf-d0` | `2.5rem` |
| `--sf-d1` | `2.75rem` |
| `--sf-d2` | `3rem` |
| `--sf-d3` | `3.25rem` |
| `--sf-d4` | `3.5rem` |
| `--sf-d5` | `3.75rem` |
| `--sf-d6` | `4rem` |
| `--sf-d7` | `4.25rem` |
| `--sf-d8` | `4.5rem` |
| `--sf-d9` | `4.75rem` |
| `--sf-e0` | `5rem` |
| `--sf-e1` | `5.5rem` |
| `--sf-e2` | `6rem` |
| `--sf-e3` | `6.5rem` |
| `--sf-e4` | `7rem` |
| `--sf-e5` | `7.5rem` |
| `--sf-e6` | `8rem` |
| `--sf-e7` | `8.5rem` |
| `--sf-e8` | `9rem` |
| `--sf-e9` | `9.5rem` |
| `--sf-f0` | `10rem` |
| `--sf-f1` | `11rem` |
| `--sf-f2` | `12rem` |
| `--sf-f3` | `13rem` |
| `--sf-f4` | `14rem` |
| `--sf-f5` | `15rem` |
| `--sf-f6` | `16rem` |
| `--sf-f7` | `17rem` |
| `--sf-f8` | `18rem` |
| `--sf-f9` | `19rem` |
| `--sf-g0` | `20rem` |
| `--sf-g1` | `22rem` |
| `--sf-g2` | `24rem` |
| `--sf-g3` | `26rem` |
| `--sf-g4` | `28rem` |
| `--sf-g5` | `30rem` |
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h9` | `76rem` |
| `--sf-i1` | `88rem` |
| `--sf-i2` | `96rem` |
| `--sf-i3` | `104rem` |
| `--sf-i4` | `112rem` |
| `--sf-i5` | `120rem` |
| `--sf-i6` | `128rem` |
| `--sf-i7` | `136rem` |
| `--sf-i8` | `144rem` |
| `--sf-i9` | `152rem` |

## الاستخدام

### اختيار قيمة

- للحصول على نموذج أو بطاقة أو مربع حوار يجب أن يتوقف عن النمو على شاشات واسعة، اجمع بين `w-full` مع حد مقياس مثل `max-w-h0` أو حد نقطة توقف مثل `max-w-md`.
- لنص المقالة، استخدم `max-w-prose`.
- بالنسبة إلى صورة أو عنصر آخر بعرض جوهري، استخدم `max-w-full` بحيث يتقلص مع الأصل.
- استخدم `max-w-none` لإزالة حد، على سبيل المثال على شاشات أوسع.

```html
<form class="w-full max-w-g0">…</form>

<article class="max-w-prose">…</article>

<img class="max-w-full" src="photo.jpg" alt="">
```

### توسيط كتلة

إلى مركز كتلة مع أقصى عرض، وإعطائها هوامش أفقية التلقائي.

```html
<main class="w-full max-w-lg m-inline-auto">…</main>
```

### حدود متجاوبة

```html
<div class="max-w-none md:max-w-f6">…</div>
```

## القيود

- الحدود من `max-w-sm` إلى `max-w-xxl` هي قيم بكسل ثابتة في الإصدار CSS. متغيرات السمة لا تؤثر عليها.
- `max-w-screen` يساوي عرض منفذ العرض، بما في ذلك شريط التمرير العمودي.
- العرض الأقصى له الأسبقية على العرض. على سبيل المثال، يبقى العنصر الذي يحتوي على `w-full max-w-f6` ضمن `max-w-f6`. الحد الأدنى للعرض له الأسبقية على الحد الأقصى للعرض.
- هذه العائلة لا تدعم البادئات الحكومية ولا القيم السلبية.

## انظر أيضًا

- [العرض](/ar/utilities/sizes/width/)
- [العرض الأدنى](/ar/utilities/sizes/min-width/)
- [الحاوية](/ar/utilities/layout/container/)
- [الحد الأقصى لحجم الحاوية](/ar/utilities/layout/max-container/)
- [مقياس الحجم](/ar/guide/size-and-type/scales/#الوحدة-الأساسية-والسلّم-الأساسي)
