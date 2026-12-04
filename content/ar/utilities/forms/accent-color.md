---
title: "لون تمييز عناصر التحكّم"
description: "استخدم دور سمة لتلوين مربع اختيار محدد أو زر راديو محدد أو مسار شريط تمرير مملوء."
---

# لون تمييز عناصر التحكّم

`accent-*` فئات تعيين `accent-color`, المتصفحات التي تستخدم لتحقق خانات الاختيار, أزرار الراديو المحددة, شغل مسارات شريط التمرير, وتقدم القضبان. استخدامها لتتناسب مع عناصر التحكم شكل الأصلي إلى واجهة.

## مثال

### الأدوار اللونية

يعرض كل عنوان توضيحي الصنف الموجودة على مربع الاختيار وزر الراديو فوقه. يستخدم `accent-current` لون نص عنصر التحكم، لذلك يتضمن المثال أيضًا صنف ألوان نصية.

:::example {id="utilities/forms/accent-color" label="ألوان التمييز بحسب الدور"}
:::

### التحويم

البادئة `hover:` تغير اللون أثناء المؤشر هو أكثر من السيطرة. مرر فوق مربع الاختيار والمنزلق.

:::example {id="utilities/forms/accent-color-states" label="hover:accent-*"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `accent-transparent` | `accent-color: var(--sf-transparent)` | — |
| `accent-current` | `accent-color: var(--sf-current)` | — |
| `accent-on-surface` | `accent-color: var(--sf-on-surface)` | — |
| `accent-primary` | `accent-color: var(--sf-primary)` | — |
| `accent-secondary` | `accent-color: var(--sf-secondary)` | — |
| `accent-tertiary` | `accent-color: var(--sf-tertiary)` | — |
| `accent-error` | `accent-color: var(--sf-error)` | — |
| `accent-warning` | `accent-color: var(--sf-warning)` | — |
| `accent-success` | `accent-color: var(--sf-success)` | — |
| `accent-info` | `accent-color: var(--sf-info)` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `hover:`. مثال: `hover:accent-transparent`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## الاستخدام

هذه الخاصية موروثة. الصنف على عنصر تحكم يؤثر على هذا التحكم، في حين أن الطبقة على غلاف يؤثر على جميع خانات الاختيار وأزرار الراديو داخل. يختار المتصفح لون علامة الاختيار مقروءة لللكنة.

```html
<label class="flex gap-2 items-center">
  <input type="checkbox" class="accent-primary" checked>
  تلقّي الإشعارات
</label>
```

استخدم أدوار الحالة لإجراءات مثل قبول الشروط (`accent-success`) أو تأكيد إجراء خطير (`accent-error`). استخدم `accent-primary` للاختيارات العادية. تتكيف الأدوار مع السمة، لذلك تعمل صنف واحدة في مواضيع فاتحة ومظلمة.

## القيود

- ينطبق `accent-color` على عناصر التحكم التي يتم تقديمها عبر المتصفح: `checkbox` و `radio` و `range` و `progress`. تتطلب عناصر التحكم مع مكونات `appearance-none` و Framework مع الترميز المخصص أنماط الألوان الخاصة بها.
- يحدد المتصفح شكل العلامة وسمك الحدود والحجم. يغير الفصل اللون فقط.
- `accent-transparent` يجعل علامة الاختيار شفافة، ويخفي الحالة المحددة. تقديم إشارة اختيار مرئية أخرى إذا كنت تستخدمها.

## انظر أيضًا

- [المظهر الأصلي لعنصر التحكّم](/ar/utilities/forms/appearance/)
- [لون مؤشّر إدراج النصّ](/ar/utilities/forms/caret-color/)
- [لون النصّ](/ar/utilities/text-formatting/text-color/)
- [مربّع الاختيار](/ar/components/forms/checkbox/)
