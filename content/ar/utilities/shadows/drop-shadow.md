---
title: "الظلّ المسقَط"
description: "يلقي ظلًا يتبع الشكل المرئي لأيقونة أو صورة شفافة أو نص."
---

# الظلّ المسقَط

تطبق فئات `drop-shadow-{level}` ظل ارتفاع باستخدام فلتر `drop-shadow()`. يتبع الظل الشكل المرئي للعنصر. استخدمه للرموز و SVGs والصور بشفافية. للكتل، استخدم [عنصر الظل](/ar/utilities/shadows/element-shadow/).

## مثال

### أربعة أدوار للأسطح

كل عينة تسرد صنف الظل تحتها.

:::example {id="utilities/shadows/drop-shadow" label="drop-shadow-flat … drop-shadow-modal"}
:::

### الظلّ المسقَط وظلّ الصندوق

`shadow-overlay` يلقي ظل مستطيل. `drop-shadow-overlay` يتبع الشكل.

:::example {id="utilities/shadows/drop-shadow-compare" label="shadow-overlay وdrop-shadow-overlay"}
:::

### التحويم

مع `hover:`، يتغير الظل عند التمرير. حرك المؤشر فوق النجم.

:::example {id="utilities/shadows/drop-shadow-hover" label="hover:drop-shadow-overlay"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `drop-shadow-flat` | `box-shadow: none; filter: none` | — |
| `drop-shadow-raised` | `box-shadow: none; filter: drop-shadow(0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color))` | — |
| `drop-shadow-overlay` | `box-shadow: none; filter: drop-shadow(0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color))` | — |
| `drop-shadow-modal` | `box-shadow: none; filter: drop-shadow(0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color))` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `hover:`. مثال: `hover:drop-shadow-flat`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-shadow-key-color` | `light-dark(var(--sf-black--alfa-16), var(--sf-black--alfa-28))` |
| `--sf-a8` | `0.5rem` |
| `--sf-shadow-ambient-color` | `light-dark(var(--sf-black--alfa-8), var(--sf-transparent))` |
| `--sf-a4` | `0.25rem` |
| `--sf-b6` | `1rem` |
| `--sf-c6` | `2rem` |

## الاستخدام

تستخدم هذه الأصناف نفس مستويات [عنصر الظلال](/ar/utilities/shadows/element-shadow/). تزيل صنف `drop-shadow-flat` الظل. استخدم `drop-shadow-raised` و `drop-shadow-overlay` و `drop-shadow-modal` للعناصر المرتفعة والتراكبات والنماذج. تستخدم كل طبقة ظل `drop-shadow()` منفصلة مع أحد لوني السمة، `--sf-shadow-key-color` و `--sf-shadow-ambient-color`.

```html
<img class="drop-shadow-raised" src="/images/product.png" alt="سمّاعات رأس">
<svg class="drop-shadow-overlay color-primary" aria-hidden="true">…</svg>
```

## القيود

- تزيل الصنف `box-shadow` من العنصر، لذلك لا يمكن دمج ظل إسقاط وظل عنصر على نفس العنصر.
- الصنف يحدد `filter`، تجاوز مرشحات أخرى على نفس العنصر.
- هذه العائلة ليس لديها بادئات عرض عرض.

## انظر أيضًا

- [ظلّ الصندوق](/ar/utilities/shadows/element-shadow/)
- [الأسطح والظلال](/ar/guide/colour/elevation/)
