---
title: "ظلّ الصندوق"
description: "تطبيق الظل لمستوى ارتفاع عنصر: شقة، مرتفعة، تراكب، أو مشروط."
---

# ظلّ الصندوق

تطبق فئات `shadow-{level}` ظلًا لأحد المستويات الأربعة: مسطحة على الصفحة أو مرتفعة أو تراكبية أو مشروطة. استخدمها عندما تحتاج فقط إلى ظل. إذا كان عنصر ما موجودًا فوق الصفحة، فأضف خلفية سطحه أيضًا، على سبيل المثال `bg-surface-popup shadow-overlay` (انظر [الأسطح](/ar/guide/colour/surfaces/)).

## مثال

### أربعة أدوار للأسطح

كل عينة يسرد صنف الظل تحتها. تبديل موضوع الموقع: في موضوع الظلام الظل أقصر ولون السطح يشير إلى الارتفاع.

:::example {id="utilities/shadows/element-shadow" label="shadow-flat … shadow-modal"}
:::

### التحويم

مع `hover:`، يتغير الظل عند التمرير. حرّك المؤشر فوق البطاقة لرؤيته يرتفع.

:::example {id="utilities/shadows/element-shadow-hover" label="hover:shadow-raised"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `shadow-flat` | `--sf-place-shadow: 0 0 transparent; box-shadow: var(--sf-ring-shadow, var(--sf-shadow-flat))` | — |
| `shadow-raised` | `--sf-place-shadow: 0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color), 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |
| `shadow-overlay` | `--sf-place-shadow: 0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color), 0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |
| `shadow-modal` | `--sf-place-shadow: 0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color), 0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `hover:`. مثال: `hover:shadow-flat`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-ring-shadow` | تحدّدها السمة |
| `--sf-shadow-flat` | `none` |
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-shadow-key-color` | `light-dark(var(--sf-black--alfa-16), var(--sf-black--alfa-28))` |
| `--sf-a8` | `0.5rem` |
| `--sf-shadow-ambient-color` | `light-dark(var(--sf-black--alfa-8), var(--sf-transparent))` |
| `--sf-a4` | `0.25rem` |
| `--sf-b6` | `1rem` |
| `--sf-c6` | `2rem` |

## الاستخدام

| الصنف | الرتبة | الاستخدام |
|:--- |:--- |:--- |
| `shadow-flat` | شقة مسطحة | إزالة الظل وتحديد الحافة مع خط `--sf-outline-variant` |
| `shadow-raised` | رفعت | بطاقة مرتبطة عند التحويم، رأس على التمرير، مقبض، أو لافتة |
| `shadow-overlay` | تراكب | القائمة، القائمة المنسدلة، بوب أوفر، تلميح الأدوات، أو الإخطار |
| `shadow-modal` | مودال | حوار أو درج فوق سكريم |

ترسم كل صنف ظلًا باستخدام لونين للموضوع: `--sf-shadow-key-color` للظل القصير و `--sf-shadow-ambient-color` للظل المحيط العريض. أوفست وطمس استخدام الخطوات على مقياس الحجم. للحصول على القيم ووضع المكون، انظر [الأسطح والظلال](/ar/guide/colour/elevation/).

```html
<a class="block bg-surface-card radius-surface p-3 border border-outline-variant hover:shadow-raised transition" href="/catalog/">…</a>
```

## القيود

- في السمة المظلمة، يبقى ظل المفتاح القصير فقط. بالنسبة للألواح المرفوعة، اقرِن `bg-surface-popup shadow-overlay`: يشير السطح الأخف إلى الارتفاع في السمة المظلمة.
- الظل و[خاتم](/ar/utilities/outline/ring/) كلاهما مجموعة `box-shadow`. على نفس العنصر، في وقت لاحق إعلان CSS يفوز.
- هذه العائلة ليس لديها بادئات عرض عرض.

## انظر أيضًا

- [لون الخلفية](/ar/utilities/background/background-color/)
- [الظلّ المسقَط](/ar/utilities/shadows/drop-shadow/)
- [الأسطح والظلال](/ar/guide/colour/elevation/)
