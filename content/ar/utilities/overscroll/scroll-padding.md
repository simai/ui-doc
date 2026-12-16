---
title: "حشو التمرير"
description: "نقل وجهة التمرير إلى الداخل من حافة حاوية التمرير، على سبيل المثال لمسح رأس ثابت أو ترك مساحة في بداية الشريط."
---

# حشو التمرير

`scroll-p*` فئات تعيين `scroll-padding`، وهو إنستقرام داخل حاوية التمرير التي حسابات المتصفح لعند اتباع مرساة، استدعاء `scrollIntoView`، أو التقط. تطبيقه على الحاوية عندما تحتاج جميع عناصرها نفس الفجوة، على سبيل المثال تحت رأس صفحة ثابتة.

## مثال

قم بتمرير كلا الشريطين جانبياً. بدون صنف، البطاقات المفاجئة تدفق ضد الحافة. مع `scroll-p-inline-start-4` على الشريط، هناك مساحة في بداية مضمنة.

:::example {id="utilities/overscroll/scroll-padding" label="المسافة الداخلية للالتقاط عند حافة الشريط"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `scroll-p-{value}` | `scroll-padding: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-top-{value}` | `scroll-padding-top: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-inline-end-{value}` | `scroll-padding-inline-end: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-bottom-{value}` | `scroll-padding-bottom: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-inline-start-{value}` | `scroll-padding-inline-start: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-x-{value}` | `scroll-padding-inline-end: var(--sf-space-{value}); scroll-padding-inline-start: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-y-{value}` | `scroll-padding-top: var(--sf-space-{value}); scroll-padding-bottom: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; at lg and up: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; at lg and up: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; at lg and up: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); at lg and up: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); at lg and up: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); at lg and up: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); at lg and up: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); at lg and up: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); at lg and up: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); at lg and up: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); at lg and up: var(--sf-e0)` |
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

الهروب من مائل في CSS كما هو الحال في `var(--sf-space-1\/4)`.

## الاستخدام

### التباعد على الحاوية أو العنصر المستهدف

ضع `scroll-padding` على حاوية التمرير للتأثير على جميع عناصرها. تطبيق [هامش التمرير](/ar/utilities/overscroll/scroll-margin/) على عنصر فردي. على صفحة ذات رأس ثابت، تكون صنف واحدة على عنصر الجذر أبسط:

```html
<html class="scroll-p-top-8">
```

### الجوانب والمقياس

| نمط | الجانب |
|:--- |:--- |
| `scroll-p-{value}` | جميع الأطراف |
| `scroll-p-top-{value}`, `scroll-p-bottom-{value}` | أعلى أو أسفل |
| `scroll-p-y-{value}` | الأعلى والأسفل |
| `scroll-p-inline-start-{value}`, `scroll-p-inline-end-{value}` | بداية ونهاية مضمنة |
| `scroll-p-x-{value}` | بداية ونهاية مضمنة |

تتبع هذه الأسماء أدوات الحشو `p-*` العادية. النماذج القصيرة `scroll-pt-*` و `scroll-pb-*` و `scroll-py-*` و `scroll-pl-*` و `scroll-pr-*` و `scroll-px-*` هي أسماء قديمة على المقياس الرئيسي. وهي تعمل حتى 2027-01-01.

يستخدم المقياس الرئيسي خطوات التباعد `0` و `1/4` و `1/3` و `1/2` و `1` من خلال `8`. تنمو رموز `--sf-space-*` الخاصة بهم على شاشات واسعة. يستخدم المقياس الموسع الرموز الثابتة الحجم `a0` من خلال `i9`، بما في ذلك الأصناف السلبية مثل `-scroll-p-*`. تستخدم جوانبها المضمنة `scroll-p-inline-start-*` و `scroll-p-inline-end-*`. لا يوجد لديه فئات `scroll-py-*` أو `scroll-px-*`.

```html
<div class="overflow-auto snap-x snap-mandatory scroll-p-inline-start-c6">…</div>
```

## القيود

- `scroll-p-inline-start-*` و `scroll-p-inline-end-*` تعيين الجانبين المنطقي (`scroll-padding-inline-start` و `-end`). أنها تبديل الجانبين في الكتابة من اليمين إلى اليسار.
- ينطبق الإعداد الداخلي فقط عند التمرير إلى عنصر. لا يغير تخطيط المحتوى. للمساحة داخل كتلة، راجع [الحشو الداخلي](/ar/utilities/indents/padding/).
- هذه العائلة ليس لديها نقطة توقف أو بادئات الدولة.

## انظر أيضًا

- [هامش التمرير](/ar/utilities/overscroll/scroll-margin/)
- [نوع التقاط التمرير](/ar/utilities/overscroll/scroll-snap-type/)
