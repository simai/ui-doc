---
title: "تمويه ما وراء العنصر"
description: "طمس ما هو مرئي وراء عنصر لخلق تأثير الزجاج بلوري."
---

# تمويه ما وراء العنصر

تطمس فئات `backdrop-blur-*` كل شيء وراء عنصر مع الحفاظ على العنصر ومحتوياته حادة. استخدمها للألواح والرؤوس فوق الصور أو التمرير المحتوى.

## مثال

### المقياس

في كل عينة، يحتوي العنصر المحدد في المركز على الصنف. تتغير الصورة فقط داخل المخطط التفصيلي. `backdrop-blur` و `backdrop-blur-medium` لهما نفس التأثير.

:::example {id="utilities/backdrop-filter/backdrop-blur" label="درجات تمويه الخلفية"}
:::

### عند التحويم

مرر فوق الصورة لطمس الخلفية داخل المخطط.

:::example {id="utilities/backdrop-filter/backdrop-blur-hover" label="hover:backdrop-blur-large"}
:::

### لوحة بمظهر الزجاج المصنفر

الجمع بين خلفية موضوع شفافة، طمس الخلفية، والتشبع الخلفية على لوحة واحدة.

:::example {id="utilities/backdrop-filter/backdrop-blur-combined" label="الجمع بين مرشّحات ما وراء العنصر"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `backdrop-blur-small` | `--sf-backdrop-blur: blur(var(--sf-blur-small)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-medium` | `--sf-backdrop-blur: blur(var(--sf-blur-medium)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-large` | `--sf-backdrop-blur: blur(var(--sf-blur-large)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-none` | `--sf-backdrop-blur: blur(var(--sf-blur-none)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `hover:`. مثال: `hover:backdrop-blur-small`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-blur-small` | `var(--sf-a2); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-backdrop-brightness` | تحدّدها السمة |
| `--sf-backdrop-contrast` | تحدّدها السمة |
| `--sf-backdrop-grayscale` | تحدّدها السمة |
| `--sf-backdrop-hue-rotate` | تحدّدها السمة |
| `--sf-backdrop-invert` | تحدّدها السمة |
| `--sf-backdrop-opacity` | تحدّدها السمة |
| `--sf-backdrop-saturate` | تحدّدها السمة |
| `--sf-backdrop-sepia` | تحدّدها السمة |
| `--sf-blur-medium` | `var(--sf-a4); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-large` | `var(--sf-a8); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-none` | `var(--sf-a0)` |

## الاستخدام

### اختيار الدرجة

| الصنف | رمز التصميم | نصف القطر |
|:--- |:--- | ---: |
| `backdrop-blur-none` | `--sf-blur-none` | 0 |
| `backdrop-blur-small` | `--sf-blur-small` | 2px و |
| `backdrop-blur`, `backdrop-blur-medium` | `--sf-blur-medium` | 4px و |
| `backdrop-blur-large` | `--sf-blur-large` | 8px 8 بكسل |

تفترض القيم `1rem = 16px`. يستخدم [تمويه العنصر](/ar/utilities/filters/filter-blur/) نفس الرموز.

### لوحة بمظهر الزجاج المصنفر

استخدم خلفية شفافة للحفاظ على تباين النص بينما يزيل الضبابية التفاصيل الدقيقة وراء النص.

```html
<header class="sticky top-0 bg-surface-container-strong backdrop-blur-large backdrop-saturate-3">…</header>
```

تجمع فئات مرشح الخلفية من عائلات مختلفة على عنصر واحد. تضيف صنف `hover:` تأثيرها على الآخرين.

## القيود

- التأثير مرئي من خلال خلفية شفافة أو شفافة. خلفية مبهمة تحجب كل شيء وراء ذلك.
- تورث إعدادات مرشح الخلفية. يتلقى عنصر `backdrop-*` المتداخل أيضًا وظائف مرشح السلف. على سبيل المثال، ينطبق `backdrop-sepia` داخل `backdrop-blur` على كل من sepia و blur.
- أي قيمة تخلق سياق التراص وكتلة تحتوي على أحفاد مع `position: fixed`.

## انظر أيضًا

- [تمويه العنصر](/ar/utilities/filters/filter-blur/)
- [سطوع ما وراء العنصر](/ar/utilities/backdrop-filter/backdrop-brightness/)
- [تشبّع الألوان خلف العنصر](/ar/utilities/backdrop-filter/backdrop-saturate/)
