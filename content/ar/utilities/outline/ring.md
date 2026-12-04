---
title: "حلقة التحديد"
description: "ارسم حلقة حول عنصر ذي ظل وقم بتعيين عرضه ولونه دون تغيير حجم العنصر."
---

# حلقة التحديد

ترسم فئات `ring-{n}` حلقة صلبة حول عنصر باستخدام `box-shadow`. تحدد فئات `ring-{color}` لونها. لا تشغل الحلقة أي مساحة وتترك جيرانها في مكانها. استخدمه لوضع علامة على خطة أو بطاقة أو حامل ألوان محدد.

توجه Framework تركيز لوحة المفاتيح باستمرار عبر العناصر. اترك هذا إلى Framework بدلاً من رسم التركيز مع فئات الحلقة (انظر [التركيز](/ar/guide/size-and-type/focus/)).

## مثال

### العرض

كل عينة يسرد صنف العرض تحتها. تحدد صنف `ring-primary` اللون.

:::example {id="utilities/outline/ring" label="ring-0 … ring-4"}
:::

### اللون

كل عينة يسرد صنف اللون تحتها. صنف `ring-2` يحدد العرض.

:::example {id="utilities/outline/ring-color" label="ألوان الحلقة"}
:::

### الحالات

حلقة بدون بادئة تمثل عنصر محدد. استخدم `hover:` لإظهار الحلقة فقط تحت المؤشر. مرر فوق البطاقة الثانية.

:::example {id="utilities/outline/ring-states" label="التحديد والبادئة hover:"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `ring-{value}` | `--sf-ring-color: var(--sf-{value})` | `transparent`, `current`, `outline` |
| `ring-outline-variant` | `--sf-ring-color: var(--sf-outline-variant)` | — |
| `ring-surface-{value}` | `--sf-ring-color: var(--sf-surface-{value})` | `page`, `area`, `veil`, `inverse` |
| `ring-{value}-container` | `--sf-ring-color: var(--sf-{value}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-{value}-container-strong` | `--sf-ring-color: var(--sf-{value}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-on-surface` | `--sf-ring-color: var(--sf-on-surface)` | — |
| `ring-on-surface-variant` | `--sf-ring-color: var(--sf-on-surface-variant)` | — |
| `ring-{value}` | `--sf-ring-color: var(--sf-{value}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-{value}` | `--sf-ring-offset-color: var(--sf-{value})` | `transparent`, `current`, `outline` |
| `ring-offset-outline-variant` | `--sf-ring-offset-color: var(--sf-outline-variant)` | — |
| `ring-offset-surface-{value}` | `--sf-ring-offset-color: var(--sf-surface-{value})` | `page`, `area`, `veil`, `inverse` |
| `ring-offset-{value}-container` | `--sf-ring-offset-color: var(--sf-{value}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-{value}-container-strong` | `--sf-ring-offset-color: var(--sf-{value}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-on-surface` | `--sf-ring-offset-color: var(--sf-on-surface)` | — |
| `ring-offset-on-surface-variant` | `--sf-ring-offset-color: var(--sf-on-surface-variant)` | — |
| `ring-offset-{value}` | `--sf-ring-offset-color: var(--sf-{value}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-1` | `--sf-ring-offset-width: var(--sf-line--border)` | — |
| `ring-offset-2` | `--sf-ring-offset-width: var(--sf-line--indicator)` | — |
| `ring-offset-3` | `--sf-ring-offset-width: var(--sf-a3)` | — |
| `ring-offset-4` | `--sf-ring-offset-width: var(--sf-a4)` | — |
| `ring-offset-0` | `--sf-ring-offset-width: var(--sf-0)` | — |
| `ring-1` | ----sf-ring-width: var(--sf-line-border); --sf-ring-shadow:
        فار (--sf-ring-inset،) 0 0 0 0
        كالك (فار (--sf-ring-width)  —  فار (--sf-ring-offset-width, 0px))
        اللون ميكس(
            في srgb,
            شفافة،
            فار (--sf-ring-color, var(--sf-focus--color, var(--sf-focus)))
            كالك (فار (-- سف-رينج-- ألفا، فار (-- سف-رينج-- ألفا، 1)) * 100٪)
        ),
        0 0 0 0 فار (---sf-ring-offset-width, 0px)
        فار (--sf-ring-offset-color, parent)؛ مربع الظل: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 شفافة)`  —   —   —
| `ring-2` | ----sf-ring-width: var (---sf-line--indicator); --sf-ring-shadow:
        فار (--sf-ring-inset،) 0 0 0 0
        كالك (فار (--sf-ring-width)  —  فار (--sf-ring-offset-width, 0px))
        اللون ميكس(
            في srgb,
            شفافة،
            فار (--sf-ring-color, var(--sf-focus--color, var(--sf-focus)))
            كالك (فار (-- سف-رينج-- ألفا، فار (-- سف-رينج-- ألفا، 1)) * 100٪)
        ),
        0 0 0 0 فار (---sf-ring-offset-width, 0px)
        فار (--sf-ring-offset-color, parent)؛ مربع الظل: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 شفافة)`  —   —   —
| `ring-0` | ----sf-ring-width: var(--sf-0); --sf-ring-shadow:
        فار (--sf-ring-inset،) 0 0 0 0
        كالك (فار (--sf-ring-width)  —  فار (--sf-ring-offset-width, 0px))
        اللون ميكس(
            في srgb,
            شفافة،
            فار (--sf-ring-color, var(--sf-focus--color, var(--sf-focus)))
            كالك (فار (-- سف-رينج-- ألفا، فار (-- سف-رينج-- ألفا، 1)) * 100٪)
        ),
        0 0 0 0 فار (---sf-ring-offset-width, 0px)
        فار (--sf-ring-offset-color, parent)؛ مربع الظل: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 شفافة)`  —   —   —

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `focus-visible:`، `focus:`، `hover:`. مثال: `focus-visible:ring-transparent`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-container` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-surface-veil` | `light-dark(var(--sf-black--alfa-8), var(--sf-white--alfa-8))` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-inverse` | `light-dark(var(--sf-neutral-20), var(--sf-neutral-90))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-primary-container-strong` | `light-dark(var(--sf-primary-50--alfa-24), var(--sf-primary-90--alfa-24))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-secondary-container-strong` | `light-dark(var(--sf-secondary-50--alfa-24), var(--sf-secondary-90--alfa-24))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-tertiary-container-strong` | `light-dark(var(--sf-tertiary-50--alfa-24), var(--sf-tertiary-90--alfa-24))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-error-container` | `light-dark(var(--sf-error-50--alfa-12), var(--sf-error-50--alfa-24))` |
| `--sf-error-container-strong` | `light-dark(var(--sf-error-50--alfa-24), var(--sf-error-90--alfa-24))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-warning-container` | `light-dark(var(--sf-warning-50--alfa-12), var(--sf-warning-50--alfa-24))` |
| `--sf-warning-container-strong` | `light-dark(var(--sf-warning-50--alfa-24), var(--sf-warning-90--alfa-24))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-success-container` | `light-dark(var(--sf-success-50--alfa-12), var(--sf-success-50--alfa-24))` |
| `--sf-success-container-strong` | `light-dark(var(--sf-success-50--alfa-24), var(--sf-success-90--alfa-24))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |
| `--sf-info-container` | `light-dark(var(--sf-info-50--alfa-12), var(--sf-info-50--alfa-24))` |
| `--sf-info-container-strong` | `light-dark(var(--sf-info-50--alfa-24), var(--sf-info-90--alfa-24))` |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-0` | `0` |
| `--sf-ring-inset` | تحدّدها السمة |
| `--sf-focus--color` | `var(--sf-focus)` |
| `--sf-focus` | `light-dark(var(--sf-primary-50), var(--sf-primary-90))` |
| `--sf-ring--alpha` | تحدّدها السمة |
| `--sf-ring--alfa` | تحدّدها السمة |
| `--sf-place-shadow` | تحدّدها السمة |

## الاستخدام

### إنشاء حلقة

| مهمة | الأصناف |
|:--- |:--- |
| العرض | `ring-1` من خلال `ring-4` رسم حلقة 1  —  4px. `ring-0` يزيله |
| اللون | `ring-primary`، `ring-error`، `ring-outline`، وأدوار أخرى |
| حلقة داخل العنصر | [`ring-inset`](/ar/utilities/outline/ring-inset/) |
| العتامة | [`ring-opacity-*`](/ar/utilities/outline/ring-opacity/) |

اضبط العرض واللون معًا. بدون صنف ألوان، لا يظهر أي حلقة.

```html
<div class="ring-2 ring-primary radius-surface">الخطة المحدّدة</div>
```

### متى تظهر الحلقة؟

| بادئة | عندما ينطبق |
|:--- |:--- |
| `hover:` | عندما يحوم المؤشر فوق العنصر |
| `focus-visible:`, `focus:` | التركيز. Framework يرسم مؤشر التركيز الخاص به، لذلك تجنب إضافة حلقة فوقه |

### الجمع بين الحلقة والظلّ

يستخدم الخاتم `box-shadow`. صنف حلقة وصنف [عنصر الظل](/ar/utilities/shadows/element-shadow/) على نفس العنصر تتجاوز بعضها البعض. يفوز إعلان CSS اللاحق. للحصول على بطاقة مع حلقة ظل واختيار، أضف غلافًا أو أبرزه مع صنف [`outline-*`](/ar/utilities/outline/outline-color/).

## القيود

- بدون صنف ألوان، يكون متغير لون الحلقة الأساسية فارغًا. لا يعمل لون النص كخلفية، وبالتالي فإن الحلقة غير مرئية.
- في هذا الإصدار، يضيف `ring-offset-{n}` عرض الإزاحة إلى الحلقة دون خلق فجوة. يقع لون `ring-offset-{color}` أسفل الحلقة وهو مخفي. `ring-offset-0` يزيل الحلقة بأكملها. بالنسبة للفجوة المرئية، استخدم مخططًا تفصيليًا مع [`outline-offset-*`](/ar/utilities/outline/outline-offset/).
- هذه العائلة ليس لديها بادئات عرض عرض.

## انظر أيضًا

- [حلقة داخلية](/ar/utilities/outline/ring-inset/)
- [عتامة الحلقة](/ar/utilities/outline/ring-opacity/)
- [لون المحيط الخارجي](/ar/utilities/outline/outline-color/)
- [التركيز](/ar/guide/size-and-type/focus/)
