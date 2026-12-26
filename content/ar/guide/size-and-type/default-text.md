---
title: "النص الافتراضي"
description: "تعرّف على تنسيق Core للنص من دون أصناف، والتباعد بين الفقرات والعناوين، وكيف تحدّد أدوار النص حجم الخط وارتفاع السطر."
---

# النص الافتراضي

ينسّق Core النص قبل إضافة أي صنف. يقرأ العنصر `body` عائلة الخط وحجمه وارتفاع السطر من متغيّرات. للفقرات والقوائم هامش سفلي، ولكل عنصر من `h1` إلى `h6` دور عنوان. لتغيير النص في المشروع كله، أعد تعريف المتغيّرات التي تستخدمها هذه العناصر.

## متى تستخدمه؟

ارجع إلى هذه الصفحة لفهم مظهر النص من دون أصناف، أو لتغيير الخط أو وزن العناوين أو تباعد الفقرات في الموقع كله. لاختيار الدور بحسب الغرض، انظر [الطباعة](/ar/guide/size-and-type/typography/).

## متغيّرات النص

يقرأ العنصر `body` ستة متغيّرات تحدّد نمط الخط وحجمه وارتفاع السطر ووزنه وعائلته وتباعد حروفه. ترث العناصر التابعة هذه القيم ما لم تحدّد قيمها الخاصة.

| المتغيّر | القيمة الافتراضية | ما يضبطه |
| :--- | :--- | :--- |
| `--sf-text--size` | `var(--sf-text--size-1)` | حجم خط المتن |
| `--sf-text--height` | `var(--sf-text--height-1)` | ارتفاع سطر المتن |
| `--sf-text--family` | `"Inter Variable", "Inter Fallback", system-ui, …` | عائلة خط المتن |
| `--sf-text--weight` | `400` | وزن خط المتن |
| `--sf-text--style` | `inherit` | نمط الخط، مثل العادي أو المائل |
| `--sf-text--tracking` | `inherit` | تباعد الحروف |
| `--sf-heading--family` | قائمة الخطوط الاحتياطية نفسها المستخدَمة للمتن | عائلة خط العناوين |
| `--sf-heading--weight` | `700` | وزن خط العناوين |
| `--sf-display--family` | قائمة الخطوط الاحتياطية نفسها المستخدَمة للمتن | عائلة خط نصوص العرض |
| `--sf-display--weight` | `300` | وزن خط نصوص العرض |

لعناوين الأقسام ونصوص العرض عائلتا خط مستقلتان. اضبط متغيّرات عائلات الخط الثلاثة عند تغيير خط المشروع.

يتكيّف حجم الخط وارتفاع السطر مع عرض الشاشة. تتغيّر قيمتا `--sf-text--size-1` و`--sf-text--height-1` بحسب عرض إطار العرض، فيكبر النص الذي لا يحمل أصنافًا على الشاشات العريضة من دون شروط في الترميز.

## تباعد النص

تحدّد متغيّرات التباعد المسافات بين الفقرات والقوائم والجداول والاقتباسات والعناوين. راجع [المسافات](/ar/guide/size-and-type/spacing/) للاطّلاع على قيم الدرجات.

| العناصر | الهامش العلوي | الهامش السفلي |
| :--- | :--- | :--- |
| `p`, `table`, `ol`, `ul`, `q`, `blockquote` | — | `--sf-text--space-bottom` |
| `h1`, `.sf-h-1` | `0` | `--sf-heading--space-bottom` |
| `h2`–`h6`, `.sf-h-2` … `.sf-h-6` | `--sf-heading--space-top` | `--sf-heading--space-bottom` |
| `.sf-display-1` … `.sf-display-6` | `0` | `--sf-heading--space-bottom` |
| `.sf-body-large`, `.sf-body-medium`, `.sf-body-small` | `0` | `--sf-text--space-bottom` |

يستخدم كل من `--sf-text--space-bottom` و`--sf-heading--space-bottom` القيمة `--sf-content--space-text`. أمّا الهامش العلوي للعناوين، `--sf-heading--space-top`، فيستخدم `--sf-content--space-section`، فتكون المسافة قبل عنوان القسم أكبر من المسافة بين الفقرات.

## أدوار النص

يضبط الدور حجم الخط وارتفاع السطر معًا. تكتسب العناصر من `h1` إلى `h6` أدوارها تلقائيًا. طبّق الأدوار الأخرى باستخدام الأصناف.

| الصنف أو الوسم | حجم الخط | ارتفاع السطر |
| :--- | :--- | :--- |
| `h1`, `.sf-h-1` | `--sf-heading-1--size` | `--sf-heading-1--height` |
| `h2`–`h6`, `.sf-h-2` … `.sf-h-6` | `--sf-heading-{n}--size` | `--sf-heading-{n}--height` |
| `.sf-display-1` … `.sf-display-6` | `--sf-display-{n}--size` | `--sf-display-{n}--height` |
| `.sf-body-large`, `.text-large` | `--sf-text-large--size` | `--sf-text-large--height` |
| `.sf-body-medium`, `.text`, `.text-medium` | `--sf-text-medium--size` | `--sf-text-medium--height` |
| `.sf-body-small`, `.text-small` | `--sf-text-small--size` | `--sf-text-small--height` |
| `.sf-label-large`, `.label-large` | `--sf-label-large--size` | `--sf-label-large--height` |
| `.sf-label-medium`, `.label`, `.label-medium` | `--sf-label-medium--size` | `--sf-label-medium--height` |
| `.sf-label-small`, `.label-small` | `--sf-label-small--size` | `--sf-label-small--height` |

تضبط أصناف `.sf-…` الكاملة عائلة الخط ووزنه أيضًا. تستخدم العناوين ونصوص العرض متغيّراتها الخاصة، بينما يستخدم المتن والتسميات عائلة خط المتن والوزن `400`. تضبط أصناف المتن المسافة بعد الفقرة أيضًا. يضبط الصنفان المختصران `.text-*` و`.label-*` حجم الخط وارتفاع السطر فقط ويرثان العائلة والوزن.

يوفّر Core أيضًا أصنافًا مختصرة لنصوص العرض، فمن `.display1` إلى `.display6` ومن `.d1` إلى `.d6` تكافئ الأصناف من `.sf-display-1` إلى `.sf-display-6`.

تأخذ متغيّرات الأدوار قيمها من السلّم المشترك:

| الدور | حجم الخط | ارتفاع السطر |
| :--- | :--- | :--- |
| `heading-1` … `heading-6` | `--sf-text--size-6`, `-5`, `-3`, `-2`, `-1`, `-1` | `--sf-title--height-6`, `-5`, `-3`, `-2`, `-1`, `-1` ([سلّم العناوين](/ar/guide/size-and-type/typography/#سلّم-العناوين)) |
| `display-1` … `display-6` | `--sf-text--size-12` … `--sf-text--size-7` | `--sf-title--height-12` … `--sf-title--height-7` |
| `text-large` | `--sf-text--size-2` | `--sf-text--height-2` |
| `text-medium` | `--sf-text--size-1` | `--sf-text--height-1` |
| `text-small` | `--sf-text--size-1/2` | `--sf-text--height-1/2` |
| `label-large` | `--sf-b4` | `--sf-c0` |
| `label-medium` | `--sf-text--size-1/3` | `--sf-text--height-1/3` |
| `label-small` | `--sf-text--size-1/4` | `--sf-text--height-1/4` |

ليست للأدوار صيغ ببادئات إطار العرض أو الحالة. تتكيّف متغيّرات السلّم أصلًا مع العرض، فتكبر العناوين ونصوص العرض والمتن على الشاشات العريضة، بينما تحتفظ التسميات بحجمها.

## مثال

قارن بين النص من دون أصناف وبين أدوار النص على الشاشة نفسها:

:::example {id="guide/fundamentals/default-text" label="نص من دون أصناف وأدوار النص"}
:::

لتغيير خط المشروع ووزن العناوين فيه، اضبط هذه المتغيّرات على `:root`:

```css
:root {
    --sf-text--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--family: "Golos Text", system-ui, sans-serif;
    --sf-display--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--weight: var(--sf-weight--semi-bold);
}
```

تطبيق دور عنوان على عنصر لا يحمل وسم عنوان:

```html
<p class="sf-h-4">عنوان فرعي للبطاقة</p>
<span class="text-1/4">حُدِّث أمس</span>
```
