---
title: "نصف قطر الزوايا"
description: "جولة جميع الزوايا، جانب واحد، أو زاوية فردية باستخدام مقياس دائرة نصف قطرها أو دور دلالي."
---

# نصف قطر الزوايا

تحدد فئات `radius-*` `border-radius` لعنصر كامل أو جانب واحد أو زاوية واحدة باستخدام نطاق نصف قطر Framework. استخدمها لتجاوز نصف قطر دور العنصر أو إعطاء كتلة صفحة مخصصة نفس الزوايا المستديرة كمكونات.

## مثال

### المقياس

المقياس يمتد من زوايا مربعة إلى دوائر. كل عينة يسرد صنف نصف قطرها تحتها.

:::example {id="utilities/border/border-radius" label="مقياس أنصاف الأقطار"}
:::

### أنصاف الأقطار الدلالية

`radius-ui` طلقات الضوابط، في حين `radius-surface` طلقات كتل. A التحكم المتداخلة لديها دائرة نصف قطرها أصغر من كتلة التي تحتوي عليه.

:::example {id="utilities/border/border-radius-semantic" label="أنصاف الأقطار الدلالية وأسماؤها البديلة"}
:::

### الجوانب

تدور الطبقة الجانبية حول كلا الركنين على جانب واحد وتترك الآخرين مربعين.

:::example {id="utilities/border/border-radius-sides" label="تدوير زوايا جانب واحد"}
:::

### الزوايا

تدور صنف الزاوية حول زاوية واحدة. يستخدم الجانب الأفقي اتجاهًا منطقيًا، لذا فإن الزاوية تتحول إلى جانبي الكتابة من اليمين إلى اليسار.

:::example {id="utilities/border/border-radius-corners" label="تدوير زاوية واحدة"}
:::

### عرض النافذة

تنطبق بادئة منفذ العرض على الصنف عند نقطة التوقف المحددة وما فوق. قم بتغيير حجم المعاينة: يحتوي الشريط على زوايا مربعة على شاشات ضيقة وزوايا مستديرة من `md` وشكل حبوب منع الحمل من `xl`.

:::example {id="utilities/border/border-radius-responsive" label="نصف قطر متجاوب"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `radius-{value}` | `border-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-ui` | `border-radius: var(--sf-radius--ui)` | — |
| `radius-surface` | `border-radius: var(--sf-radius--surface)` | — |
| `radius-top-{value}` | `border-start-start-radius: var(--sf-radius-{value}); border-start-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-{value}` | `border-end-start-radius: var(--sf-radius-{value}); border-end-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-inline-start-{value}` | `border-start-start-radius: var(--sf-radius-{value}); border-end-start-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-inline-end-{value}` | `border-start-end-radius: var(--sf-radius-{value}); border-end-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-inline-start-{value}` | `border-start-start-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-inline-end-{value}` | `border-start-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-inline-start-{value}` | `border-end-start-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-inline-end-{value}` | `border-end-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-ui` | `border-start-start-radius: var(--sf-radius--ui); border-start-end-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-ui` | `border-end-start-radius: var(--sf-radius--ui); border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-inline-start-ui` | `border-start-start-radius: var(--sf-radius--ui); border-end-start-radius: var(--sf-radius--ui)` | — |
| `radius-inline-end-ui` | `border-start-end-radius: var(--sf-radius--ui); border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-top-inline-start-ui` | `border-start-start-radius: var(--sf-radius--ui)` | — |
| `radius-top-inline-end-ui` | `border-start-end-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-inline-start-ui` | `border-end-start-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-inline-end-ui` | `border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-top-surface` | `border-start-start-radius: var(--sf-radius--surface); border-start-end-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-surface` | `border-end-start-radius: var(--sf-radius--surface); border-end-end-radius: var(--sf-radius--surface)` | — |
| `radius-inline-start-surface` | `border-start-start-radius: var(--sf-radius--surface); border-end-start-radius: var(--sf-radius--surface)` | — |
| `radius-inline-end-surface` | `border-start-end-radius: var(--sf-radius--surface); border-end-end-radius: var(--sf-radius--surface)` | — |
| `radius-top-inline-start-surface` | `border-start-start-radius: var(--sf-radius--surface)` | — |
| `radius-top-inline-end-surface` | `border-start-end-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-inline-start-surface` | `border-end-start-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-inline-end-surface` | `border-end-end-radius: var(--sf-radius--surface)` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:radius-0`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-radius-0` | `var(--sf-a0)` |
| `--sf-radius-1/3` | `0.125rem; from breakpoint lg: var(--sf-a2)` |
| `--sf-radius-1/2` | `0.25rem; from breakpoint lg: var(--sf-a4)` |
| `--sf-radius-1` | `var(--sf-a8)` |
| `--sf-radius-2` | `var(--sf-b2); from breakpoint lg: var(--sf-b6)` |
| `--sf-radius-3` | `var(--sf-b6); from breakpoint lg: var(--sf-c2)` |
| `--sf-radius-4` | `var(--sf-c2); from breakpoint lg: var(--sf-c6)` |
| `--sf-radius--ui` | `var(--sf-radius-1\/2)` |
| `--sf-radius--surface` | `var(--sf-radius-1)` |
| `--sf-radius-square` | `0` |
| `--sf-radius-rounded` | `1000px` |

الهروب من المائل في اسم متغير CSS: `var(--sf-radius-1\/3)`.

## الاستخدام

### المقياس

الخطوات الأربع الأولى لها نفس القيمة في كل عرض للمنفذ. بدءاً من `radius-2`، تحصل الزوايا على جولة في `lg` وما فوق.

| الصنف | رمز التصميم | أقل من `lg` | بدءًا من `lg` |
|:--- |:--- | ---: | ---: |
| `radius-0` | `--sf-radius-0` | 0 | 0 |
| `radius-1/3` | `--sf-radius-1\/3` | 2px و | 2px و |
| `radius-1/2` | `--sf-radius-1\/2` | 4px و | 4px و |
| `radius-1` | `--sf-radius-1` | 8px 8 بكسل | 8px 8 بكسل |
| `radius-2` | `--sf-radius-2` | 12px 12 بكسل | 16 بكسل |
| `radius-3` | `--sf-radius-3` | 16 بكسل | 24px 24 بكسل |
| `radius-4` | `--sf-radius-4` | 24px 24 بكسل | 32px و |
| `radius-rounded` | `--sf-radius-rounded` | 1000px و | 1000px و |

تفترض هذه القيم `1rem = 16px`. يستخدم المقياس `rem`، لذلك تنمو الزوايا مع حجم خط الجذر.

### أنصاف الأقطار الدلالية

اختر هذه الأصناف حسب الغرض. كل يحصل على قيمته من مقياس دائرة نصف قطرها.

| الصنف | رمز التصميم | القيمة | الاستخدام |
|:--- |:--- |:--- |:--- |
| `radius-ui` | `--sf-radius--ui` | `radius-1/2` (4 بكسل) | تحكم صغير مثل حقل أو زر أو مربع اختيار |
| `radius-surface` | `--sf-radius--surface` | `radius-1` (8 بكسل) | كتلة كبيرة مثل بطاقة أو لوحة أو مشروط |

A قياسي عنصر يعمل a a صنف لتجاوز قيمة لـ a عنصر.

```html
<section class="bg-surface-container p-3 radius-surface">
  <div class="bg-surface p-2 radius-ui">كتلة متداخلة</div>
</section>
```

### الجوانب والزوايا

كل خطوة مقياس ونصف قطر دلالي له متغيرات جانبية و أحادية الزاوية. تستخدم الجوانب الأفقية الأسماء المنطقية `inline-start` و `inline-end`، لذلك تقوم بتبديل الجانبين في الكتابة من اليمين إلى اليسار.

| نمط | زوايا مدورة |
|:--- |:--- |
| `radius-top-{value}` | كلا الزوايا العليا |
| `radius-bottom-{value}` | كلا الزوايا السفلية |
| `radius-inline-start-{value}` | كلا الزوايا في بداية الخط |
| `radius-inline-end-{value}` | كلا الركنين في نهاية الخط |
| `radius-top-inline-start-{value}` | الزاوية العليا في بداية السطر |
| `radius-top-inline-end-{value}` | الزاوية العليا في نهاية السطر |
| `radius-bottom-inline-start-{value}` | الزاوية السفلية في بداية السطر |
| `radius-bottom-inline-end-{value}` | الزاوية السفلية في نهاية السطر |

جولة الجزء العلوي من رأس البطاقة والجزء السفلي من تذييل الصفحة لتتناسب مع زوايا البطاقة:

```html
<div class="radius-top-surface">ترويسة البطاقة</div>
<div class="radius-bottom-surface">تذييل البطاقة</div>
```

### أسماء أخرى

- `radius-square` يعادل `radius-0`.

تمت إزالة فئتي `radius-round` و `radius-default`. استبدل `radius-round` بـ `radius-rounded`. استبدل `radius-default` بـ `radius-surface` لكتلة أو `radius-ui` للتحكم.

## القيود

- تستخدم فئات الجانب والزاوية خصائص منطقية مثل `border-start-start-radius`. بالنسبة للمتصفحات دون دعم، يحدد الإصدار الزوايا المادية استنادًا إلى سمة `dir="rtl"` للأسلاف.
- الزوايا المستديرة لا تقوم بقص المحتوى. إذا كانت صورة أو خلفية العنصر الابن تمتد إلى ما وراءها، أضف `overflow-hidden` إلى العنصر المستدير.
- هذه العائلة ليس لديها بادئات حالة، نصف القطر يبقى كما هو عند التحويم والتركيز

## انظر أيضًا

- [عرض الحدود](/ar/utilities/border/border-width/)
- [لون الحدود](/ar/utilities/border/border-color/)
- [الحدود](/ar/guide/size-and-type/borders-and-radii/#الحدود)
