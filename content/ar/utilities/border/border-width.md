---
title: "عرض الحدود"
description: "تعيين عرض الحدود من 0 إلى 10 بكسل على العنصر بأكمله، محور، أو جانب واحد."
---

# عرض الحدود

فئات `border-{n}` تعيين `border-width` لجميع الجوانب، محور واحد، أو جانب واحد. استخدام `border-0`، `border-1`، و`border-2` لحدود واجهة القياسية وخطوط. الخطوات `3` من خلال `10` متوفرة للحالات الخاصة مثل الحدود الزخرفية.

## مثال

### المقياس

كل عينة يسرد صنف العرض تحتها.

:::example {id="utilities/border/border-width" label="border-0 … border-10"}
:::

### الجوانب والمحاور

صنف جانبية تحدد العرض على جانب واحد فقط.

:::example {id="utilities/border/border-width-sides" label="عرض الحدود بحسب الجانب أو المحور"}
:::

### عرض النافذة

بادئة منفذ العرض تطبق الطبقة عند نقطة التوقف المحددة وما فوقها. تغيير حجم المعاينة: يبدأ الشريط بدون حدود، ويحصل على حدود رقيقة عند `md`، وحدود سميكة عند `xl`. على الشاشات الضيقة، تحتوي البطاقة على خطوط علوية وأسفل. من `sm`، لديها حدود من جميع الجوانب.

:::example {id="utilities/border/border-width-responsive" label="عرض متجاوب"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `border-1` | `border-width: var(--sf-line--border)` | — |
| `border-2` | `border-width: var(--sf-line--indicator)` | — |
| `border-{value}` | `border-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-10` | `border-width: var(--sf-b0)` | — |
| `border-0` | `border-width: var(--sf-0)` | — |
| `border-top-1` | `border-top-width: var(--sf-line--border)` | — |
| `border-top-2` | `border-top-width: var(--sf-line--indicator)` | — |
| `border-top-{value}` | `border-top-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-top-10` | `border-top-width: var(--sf-b0)` | — |
| `border-top-0` | `border-top-width: var(--sf-0)` | — |
| `border-inline-end-1` | `border-inline-end-width: var(--sf-line--border)` | — |
| `border-inline-end-2` | `border-inline-end-width: var(--sf-line--indicator)` | — |
| `border-inline-end-{value}` | `border-inline-end-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-inline-end-10` | `border-inline-end-width: var(--sf-b0)` | — |
| `border-inline-end-0` | `border-inline-end-width: var(--sf-0)` | — |
| `border-bottom-1` | `border-bottom-width: var(--sf-line--border)` | — |
| `border-bottom-2` | `border-bottom-width: var(--sf-line--indicator)` | — |
| `border-bottom-{value}` | `border-bottom-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-bottom-10` | `border-bottom-width: var(--sf-b0)` | — |
| `border-bottom-0` | `border-bottom-width: var(--sf-0)` | — |
| `border-inline-start-1` | `border-inline-start-width: var(--sf-line--border)` | — |
| `border-inline-start-2` | `border-inline-start-width: var(--sf-line--indicator)` | — |
| `border-inline-start-{value}` | `border-inline-start-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-inline-start-10` | `border-inline-start-width: var(--sf-b0)` | — |
| `border-inline-start-0` | `border-inline-start-width: var(--sf-0)` | — |
| `border-x-1` | `border-inline-end-width: var(--sf-line--border); border-inline-start-width: var(--sf-line--border)` | — |
| `border-x-2` | `border-inline-end-width: var(--sf-line--indicator); border-inline-start-width: var(--sf-line--indicator)` | — |
| `border-x-{value}` | `border-inline-end-width: var(--sf-a{value}); border-inline-start-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-x-10` | `border-inline-end-width: var(--sf-b0); border-inline-start-width: var(--sf-b0)` | — |
| `border-x-0` | `border-inline-end-width: var(--sf-0); border-inline-start-width: var(--sf-0)` | — |
| `border-y-1` | `border-top-width: var(--sf-line--border); border-bottom-width: var(--sf-line--border)` | — |
| `border-y-2` | `border-top-width: var(--sf-line--indicator); border-bottom-width: var(--sf-line--indicator)` | — |
| `border-y-{value}` | `border-top-width: var(--sf-a{value}); border-bottom-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-y-10` | `border-top-width: var(--sf-b0); border-bottom-width: var(--sf-b0)` | — |
| `border-y-0` | `border-top-width: var(--sf-0); border-bottom-width: var(--sf-0)` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:border-1`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-0` | `0` |

## الاستخدام

### المقياس

| الصنف | العرض في `1rem = 16px` |
|:--- |:--- |
| `border-0` | 0 |
| `border-1` من خلال `border-9` | 1px من خلال 9px في خطوات 1px |
| `border-10` | 10px و |

يستخدم المقياس `rem` وينمو مع حجم خط الجذر.

### الجوانب

| نمط | الجوانب المتأثرة |
|:--- |:--- |
| `border-top-{n}`, `border-bottom-{n}` | الجانب العلوي أو السفلي |
| `border-inline-start-{n}`, `border-inline-end-{n}` | الجانب في بداية أو نهاية الخط |
| `border-x-{n}` | كلا الجانبين الأفقي المحور |
| `border-y-{n}` | الجانبين العلوي والسفلي |

### اللون والنمط

يعطي اللب جميع العناصر نمط حدود صلب، لذا فإن تطبيق صنف عرض يرسم خطًا على الفور. تستخدم الحدود لون النص حتى تقوم بتطبيق صنف [لون الحدود](/ar/utilities/border/border-color/).

```html
<div class="border-1 border-outline-variant radius-surface p-3">بطاقة</div>
<h2 class="border-bottom-2 border-primary">قسم</h2>
<blockquote class="border-inline-start-4 border-tertiary p-x-3">اقتباس</blockquote>
```

### صنف الحدود في Core

`border` يحدد العرض واللون والأسلوب معا: `border: var(--sf-px) var(--sf-outline-variant) solid`. هذا يرسم حدود صلبة من بكسل واحد في لون حافة السطح، ومناسبة للبطاقات والألواح. يستخدم العرض `--sf-px` ويبقى ثابتًا مع تغير حجم الخط الجذر. تدعم الصنف البادئات `sm:` و `md:` و `lg:` و `xl:` وبادئة الحالة `hover:`.

إزالة الحدود مع `border-none` من عائلة [نمط الحدود](/ar/utilities/border/border-style/). فإنه يحدد `border-style: none` وليس لديه البادئات. للحد من الحدود إلى شاشات ضيقة، استخدم البادئة على `border` نفسها.

```html
<div class="border radius-surface p-3">بطاقة ذات حدود</div>
<div class="md:border p-3">حدود ابتداءً من md</div>
```

## القيود

- تستخدم الأطراف الأفقية أسماء منطقية: `inline-start` و `inline-end` تبديل الجانبين في الكتابة من اليمين إلى اليسار. بالنسبة للمتصفحات التي لا تدعم خاصية منطقية، يحدد الإصدار الجوانب المادية استنادًا إلى سمة `dir="rtl"` للأسلاف.
- يحدد النواة `box-sizing: border-box`، وبالتالي فإن الحدود تحسب نحو حجم العنصر. تترك الحدود السميكة مساحة أقل للمحتوى.
- هذه العائلة ليس لديها بادئات الدولة.

## انظر أيضًا

- [لون الحدود](/ar/utilities/border/border-color/)
- [نمط الحدود](/ar/utilities/border/border-style/)
- [نصف قطر الزوايا](/ar/utilities/border/border-radius/)
- [الحدود](/ar/guide/size-and-type/borders-and-radii/#الحدود)
