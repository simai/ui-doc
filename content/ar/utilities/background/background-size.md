---
title: "حجم الخلفية"
description: "قم بقياس صورة خلفية لملء عنصرها أو وضعه بداخلها أو استخدم عرضًا محددًا من مقياس الحجم."
---

# حجم الخلفية

`bg-auto` و `bg-cover` و `bg-contain` و `bg-size-*` مجموعة `background-size`. استخدم `bg-cover` للأغطية الكاملة النزيف، و `bg-contain` لإظهار صورة كاملة، و `bg-size-*` لعرض البلاط أو الرمز الدقيق.

## مثال

### الكلمات المفتاحية

يستخدم `bg-auto` الحجم الداخلي للصورة. يملأ `bg-cover` العنصر ويقطع الفائض. يعرض `bg-contain` الصورة بأكملها، تاركًا مساحة حولها حسب الحاجة.

:::example {id="utilities/background/background-size" label="bg-auto, bg-cover، وbg-contain"}
:::

### النسب المئوية ودرجات الحجم

`bg-size-{percentage}` يحدد عرض الصورة كنسبة مئوية من عرض العنصر. `bg-size-{step}` يحدد العرض من مقياس الحجم. الارتفاع يتبع نسبة العرض إلى الارتفاع للصورة.

:::example {id="utilities/background/background-size-scale" label="bg-size-25 … bg-size-100, bg-size-e0, bg-size-f0"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `bg-auto` | `background-size: auto` | — |
| `bg-cover` | `background-size: cover` | — |
| `bg-contain` | `background-size: contain` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:bg-auto`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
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
| `--sf-g6` | `32rem` |
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h1` | `44rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h5` | `60rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h8` | `72rem` |
| `--sf-h9` | `76rem` |
| `--sf-i0` | `80rem` |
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

### اختيار الأداة المساعدة

| الصنف | السلوك |
|:--- |:--- |
| `bg-auto` | حجم الصورة الجوهري (متصفح افتراضي) |
| `bg-cover` | ملء العنصر، اقتصاص حواف الصورة حسب الحاجة |
| `bg-contain` | تناسب الصورة بأكملها داخل العنصر، وترك مساحة إذا لزم الأمر |
| `bg-size-0` … `bg-size-100` | العرض كنسبة مئوية من عرض العنصر |
| `bg-size-a0` … `bg-size-i9` | العرض من مقياس الحجم |

### صورة الغلاف

```html
<div class="bg-cover bg-center h-f8"
     style="background-image: url(/images/cover.jpg)"></div>
```

### وحدة النمط المتكرّر

استخدم خطوة مقياس لتعيين فاصل تكرار البلاط بشكل مستقل عن حجم الملف المصدر:

```html
<div class="bg-repeat bg-size-c6" style="background-image: url(/images/tile.svg)"></div>
```

### عرض النافذة

تنطبق بادئة نقطة التوقف عند عرضها وما فوق: يعرض `bg-contain md:bg-cover` الصورة بأكملها على الشاشات الضيقة ويملأ الكتلة على الشاشات الأوسع.

## القيود

- `bg-size-*` يحدد بعدا واحدا، العرض. هذه الأصناف لا تحدد الارتفاع بشكل مستقل.
- يستخدم مقياس `bg-size-a0` من خلال `bg-size-i9` `rem` وينمو مع حجم خط الجذر.
- هذه العائلة ليس لديها بادئات الدولة.

## انظر أيضًا

- [موضع الخلفية](/ar/utilities/background/background-position/)
- [تكرار الخلفية](/ar/utilities/background/background-repeat/)
- [منشأ الخلفية](/ar/utilities/background/background-origin/)
