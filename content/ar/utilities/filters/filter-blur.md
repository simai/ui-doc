---
title: "تمويه العنصر"
description: "تطبيق طمس الضوء أو المتوسطة أو قوية لعنصر ومحتوياته."
---

# تمويه العنصر

تمطى فئات `blur-*` العنصر بأكمله، بما في ذلك الصور والنصوص والخلفية. استخدمها للعناصر النائبة للصور أو الخلفية الصامتة خلف مربع حوار أو تأثير تحوم.

## مثال

### المقياس

اختر من بين ثلاثة مستويات طمس أو عدم طمس. `blur` و `blur-medium` لهما نفس التأثير.

:::example {id="utilities/filters/filter-blur" label="درجات التمويه"}
:::

### عند التحويم

مرر فوق الصورة لجعلها في التركيز.

:::example {id="utilities/filters/filter-blur-hover" label="hover:blur-none"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `blur-small` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-small))` | — |
| `blur-medium` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-medium))` | — |
| `blur-large` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-large))` | — |
| `blur-none` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-none))` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `hover:`. مثال: `hover:blur-small`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-blur-small` | `var(--sf-a2); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-medium` | `var(--sf-a4); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-large` | `var(--sf-a8); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-none` | `var(--sf-a0)` |

## الاستخدام

### اختيار الدرجة

| الصنف | رمز التصميم | نصف القطر |
|:--- |:--- | ---: |
| `blur-none` | `--sf-blur-none` | 0 |
| `blur-small` | `--sf-blur-small` | 2px و |
| `blur`, `blur-medium` | `--sf-blur-medium` | 4px و |
| `blur-large` | `--sf-blur-large` | 8px 8 بكسل |

تفترض القيم `1rem = 16px`. يستخدم [تمويه ما وراء العنصر](/ar/utilities/backdrop-filter/backdrop-blur/) نفس الرموز، لذلك يؤثر تغيير الرمز المميز على كلتا العائلتين.

### التأثير عند التحويم

استخدم `transition` لتغيير مرشح سلس:

```html
<img class="blur-large hover:blur-none transition" src="photo.jpg" alt="صورة فوتوغرافية">
```

استخدم `blur-none` لإزالة طمس مطبق بواسطة بادئة الحالة أو منفذ العرض.

## القيود

- تدخل صنف تصفية واحدة فقط حيز التنفيذ لكل عنصر. تقوم كل عائلة مرشح (`blur-*` و `brightness-*` و `contrast-*` و `grayscale` و `hue-rotate-*` و `invert` و `saturate-*` و `sepia`) بتعيين خاصية `filter` بالكامل وإعادة تعيين الوظائف الأخرى. بالنسبة إلى `blur-small grayscale`، تفوز القاعدة التي تظهر لاحقًا في CSS. للجمع بين فلاترين، قم بتطبيق الدرجة الثانية على المجمع.
- تقوم الصنف `hover:` أيضًا بتعيين الفلتر بأكمله. عند التمرير، يحل محل مرشح العنصر.
- أي قيمة، بما في ذلك `blur-none`، يخلق سياق التراص وكتلة تحتوي على أحفاد مع `position: fixed`.

## انظر أيضًا

- [تمويه ما وراء العنصر](/ar/utilities/backdrop-filter/backdrop-blur/)
- [العتامة](/ar/utilities/filters/opacity/)
- [نمط المزج](/ar/utilities/filters/mix-blend-mode/)
