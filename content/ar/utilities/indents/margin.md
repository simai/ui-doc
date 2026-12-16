---
title: "الهوامش الخارجية"
description: "اضبط المساحة حول عنصر من جميع الجوانب، على جانب واحد، أو على طول محور. استخدم هوامش سلبية أو تلقائية عند الحاجة."
---

# الهوامش الخارجية

تحدد فئات `m-*` خاصية `margin`، مما يخلق مساحة بين عنصر وجيرانه أو حوافه الأم. استخدم الهوامش لفصل الكتل، أو محاذاة عنصر مع حافة باستخدام `auto`، أو سحب عنصر إلى الخارج بقيمة سالبة.

## مثال

### مقياس التباعد

الكتلة المظلمة تقع داخل المخطط المتقطع. يظهر نطاق الضوء بينهما الهامش. كل تسمية تعطي الطبقة المطبقة على الكتلة المظلمة.

:::example {id="utilities/indents/margin" label="m-0 إلى m-4"}
:::

### جانب أو محور واحد

استخدم `m-top-*` و `m-bottom-*` لأعلى وأسفل، و `m-inline-start-*` و `m-inline-end-*` لبدء ونهاية الخط، و `m-inline-*` و `m-block-*` لكلا طرفي المحور المضمن أو المحور.

:::example {id="utilities/indents/margin-sides" label="الجوانب والمحاور"}
:::

### بداية السطر ونهايته

يتبع جانبي `inline-start` و`inline-end` اتجاه النص. مع `dir="rtl"`، يبدأ السطر على اليمين ويتحرك هامش البداية هناك أيضًا.

:::example {id="utilities/indents/margin-direction" label="m-inline-start في اتّجاهَي LTR وRTL"}
:::

### الهامش السالب

علامة ناقص الرائدة تسحب العنصر إلى الخارج، على كتلة مجاورة أو وراء حافة الأم.

:::example {id="utilities/indents/margin-negative" label="-m-top-3 و-m-inline-start-3"}
:::

### الهامش التلقائي

يمتص هامش `auto` المساحة المتاحة على جانبه. استخدمه لوضع كتلة عرض ثابتة أو دفع عنصر مرن إلى الحافة البعيدة.

:::example {id="utilities/indents/margin-auto" label="m-inline-auto, m-inline-start-auto، وm-top-auto"}
:::

### المقياس الثابت

تستخدم فئات مثل `m-a4` و `m-c4` مقياس `--sf-a0` من خلال `--sf-i9` وتحافظ على نفس الحجم عند كل عرض لمنفذ العرض.

:::example {id="utilities/indents/margin-ext" label="m-a4 إلى m-d0"}
:::

### عرض النافذة

تُطبّق بادئة نقطة التوقف من العرض المحدد لأعلى. غيّر حجم منفذ العرض: يزداد الهامش حول الكتلة عند `md`.

:::example {id="utilities/indents/margin-responsive" label="m-1 md:m-5"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `m-{value}` | `margin: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-top-{value}` | `margin-top: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-end-{value}` | `margin-inline-end: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-bottom-{value}` | `margin-bottom: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-start-{value}` | `margin-inline-start: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-{value}` | `margin-left: var(--sf-space-{value}); margin-right: var(--sf-space-{value}); margin-inline: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-block-{value}` | `margin-top: var(--sf-space-{value}); margin-bottom: var(--sf-space-{value}); margin-block: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-0` | `margin: calc(0rem - var(--sf-space-0))` | — |
| `-m-top-0` | `margin-top: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-end-0` | `margin-inline-end: calc(0rem - var(--sf-space-0))` | — |
| `-m-bottom-0` | `margin-bottom: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-start-0` | `margin-inline-start: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-0` | `margin-left: calc(0rem - var(--sf-space-0)); margin-right: calc(0rem - var(--sf-space-0)); margin-inline: calc(0rem - var(--sf-space-0))` | — |
| `-m-block-0` | `margin-top: calc(0rem - var(--sf-space-0)); margin-bottom: calc(0rem - var(--sf-space-0)); margin-block: calc(0rem - var(--sf-space-0))` | — |
| `-m-{value}` | `margin: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-top-{value}` | `margin-top: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-end-{value}` | `margin-inline-end: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-bottom-{value}` | `margin-bottom: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-start-{value}` | `margin-inline-start: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-{value}` | `margin-left: calc(0rem - var(--sf-space-{value})); margin-right: calc(0rem - var(--sf-space-{value})); margin-inline: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-block-{value}` | `margin-top: calc(0rem - var(--sf-space-{value})); margin-bottom: calc(0rem - var(--sf-space-{value})); margin-block: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة) للأسماء السابقة وبدائلها.

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:m-auto`.

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها معها.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-space-auto` | `auto` |
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; from lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; from lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; from lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); from lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); from lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); from lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); from lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); from lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); from lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); from lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); from lg: var(--sf-e0)` |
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

مائل الهروب في CSS أسماء المتغيرات، كما هو الحال في `var(--sf-space-1\/4)`.

## الاستخدام

### اختيار المقياس

المقياس الرئيسي، `m-0` من خلال `m-8`، يقرأ رموز `--sf-space-*`. تتطابق هذه الرموز مع `p-*` و `gap-*` و `space-*` وتزداد في `lg`، مما يمنح تخطيطات واسعة مساحة أكبر بدون بادئات نقطة التوقف. على الشاشات الضيقة، تشترك الخطوات في كل من هذه الأزواج في قيمة: `1/3` و `1/2` و `2` و `3` و `5` و `6`.

استخدم المقياس الثابت (`m-a0` من خلال `m-i9`) لمطابقة العرض أو الارتفاع أو نصف القطر على نفس المقياس عند كل عرض لمنفذ العرض. ويشمل الجانبين الفردية والمتغيرات السلبية ولكن ليس لديه فئات محور `m-inline-*` أو `m-block-*`.

### الجوانب

استخدم `inline-start` و `inline-end` للهوامش الأفقية بحيث تعمل نفس الترميز بلغات من اليمين إلى اليسار.

```html
<div class="m-bottom-3">فقرة بهامش سفلي</div>
<span class="m-inline-start-1">أيقونة بعد النصّ</span>
<section class="m-block-4">قسم بهامش علوي وسفلي</section>
```

### التوسيط والمحاذاة عند الحواف

```html
<div class="w-f4 m-inline-auto">كتلة في الوسط</div>

<div class="flex gap-1">
  <a href="#">قسم</a>
  <a href="#">قسم</a>
  <button type="button" class="m-inline-start-auto">تسجيل الدخول</button>
</div>
```

### الهامش السالب

استخدم هامش سالب لتمديد عنصر في حشوة العنصر الأب، كما هو الحال مع صورة كاملة العرض داخل بطاقة، أو لتداخل العناصر. ضع بادئة نقطة التوقف قبل علامة الطرح: `md:-m-top-2`.

```html
<div class="p-3">
  <img class="-m-inline-3 -m-top-3" src="cover.jpg" alt="">
  <p>نصّ البطاقة</p>
</div>
```

## القيود

- يتضمن CSS فئات `auto` سلبية مثل `-m-auto` و `-m-top-auto` و `-m-inline-auto`. قيمها غير صالحة، لذلك تتجاهل المتصفحات الإعلان والهامش الناتج هو صفر. تجنب هذه الأصناف.
- الهوامش العمودية بين الكتل المتجاورة في انهيار التدفق العادي. الفجوة تساوي الهامش الأكبر. الهوامش في حاويات المرن والشبكة لا تنهار.
- لا يوجد لدى هذه العائلة أي بادئات مثل `hover:m-1`.

## انظر أيضًا

- [الحشو الداخلي](/ar/utilities/indents/padding/)
- [المسافات بين العناصر الشقيقة](/ar/utilities/indents/space/)
- [عرض العنصر](/ar/utilities/layout/display/)
