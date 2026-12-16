---
title: "التنقّل بين الصفحات"
description: "تنقّل بين صفحات النتائج بالأرقام والأسهم أو بإدخال رقم الصفحة."
profile: reference
---

# التنقّل بين الصفحات

:badge[sf-pagination]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

يقسم الترقيم قائمة طويلة من النتائج إلى صفحات، ويحدد الصفحة الحالية، ويوفر روابط إلى صفحات مجاورة أو محددة. ضعه مباشرة بعد القائمة التي يتحكم فيها.

توفر الأصناف أرقام الصفحات وحقل أرقام الصفحات. يوفر [ترقيم الصفحات مكون الذكية](/ar/smart/navigation/pagination/) تخطيطات كاملة من خلال السمة `appearance`:

| المظهر | مثال | حالة الاستخدام |
|:---|:---|:---|
| `field` | `⇤ ‹ [3] of 12 › ⇥` | طاولة كثيفة |
| `numbers` | `‹ 1 … 4 [5] 6 … 12 ›` | الموقع أو الكتالوج أو نتائج البحث |
| `arrows` | `‹ Back · Page 3 · Next ›` | عدد الصفحات غير معروف أو تقريبي |
| `cursor` | `Start · Next ›` | قائمة بدون أرقام صفحات أو صفحة نهائية |
| `more` | `Show 20 more` | تغذية أو اختيار في مربع حوار |

يتضمن المكوّن الذكي أيضًا مؤشر نطاق ("41-60 من 240") ومنتقي حجم الصفحة ("20 لكل صفحة  — ").

## مثال

:::example {id="components/pagination/overview" label="التنقّل أسفل القائمة مع مؤشّر للنطاق بجانبه"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات: يحتوي `<nav class="sf-pagination">` على `sf-pagination-list` من عناصر `sf-pagination-item`.

- امنح الجذر `<nav>` `aria-label`. احتفظ بمنطقة التنقل لعناصر تحكم الصفحات. النطاق ("41 — 60 من 96") ومحدد حجم الصفحة ("20 لكل صفحة  — ") ينتميان إلى القائمة. ضعهما بجانب `<nav>`.
- تطبيق `list-none m-0 p-0` إلى `<ol class="sf-pagination-list">`. كل عنصر يحمل رقم صفحة واحدة أو سهم. العناصر هي 8 بكسل على حدة، أو 4 بكسل عند الكثافة المدمجة.
- يستخدم رقم الصفحة `sf-page-number` مع `flex items-cross-center content-main-center`. يطابق عنصر تحكم بحجم 1، مربع لعدد قصير وأوسع لمزيد من الأرقام.
- تستخدم الأسهم السابقة والقادمة `sf-icon-button` مع `sf-icon-button--ghost` و `sf-icon-button--on-surface` و `sf-pagination-direction` لعكس السهم في تخطيطات من اليمين إلى اليسار.
- المكوّن لا يحتوي على برنامج نصي. يوفر التطبيق أو المكوّن الذكي الأرقام وعناوين URL والتنقّل.
- يقوم المكوّن الذكي بتجميع الأجزاء الأخرى في جدول الفصل، بما في ذلك محدد حجم الصفحة (`sf-pagination-count`) ومؤشر الصف المحدد والنطاق.

في عمود ضيق، مثل الشريط الجانبي أو تخطيط الهاتف، تنكمش عناصر التحكم في الصفحة إلى عرض أرقامها ويبقى الصف على سطر واحد.

فاصل أسفل صف ترقيم الصفحات يمثل نهاية قائمة موضوعة مباشرة على صفحة. داخل بطاقة، سطح مظلل، `bg-surface-*` كتلة، لوحة مرساة، أو popover، الحافة أو الخلفية المغلقة تحدد بالفعل الحدود. يصبح الفاصل شفافًا لتجنب خط مكرر فوق تلك الحافة مباشرةً. لا يزال يحتل بكسل واحد حتى يظل ارتفاع الصف كما هو. الجمهور `--sf-pagination-divider-color` يتحكم المتغير في هذا المقسم والمقسم لصف "عرض المزيد". لحدود صفحة مخصصة خارج هذه الأسطح، قم بتعيينها على `transparent`:

```css
.list-box { border: var(--sf-px) solid var(--sf-outline-variant); --sf-pagination-divider-color: transparent; }
```

## الأشكال المتاحة

### الحجم

`sf-pagination--size-1/2` • [المرجع](#الأصناف)

بدون معدّل، تكون الأرقام والأسهم هي عناصر التحكم في الحجم 1 (40 بكسل). استخدم `sf-pagination--size-1/2` أسفل جدول كثيف لتقليل الصف إلى حجم 1/2 (32 بكسل، مع رمز 20 بكسل). اضبط الأسهم على `sf-icon-button--size-1`. يقلل معدّل الصف أيضًا من حجمها.

:::example {id="components/pagination/sizes" label="المقاسان 1 و1/2"}
:::

### روابط الصفحات

عندما يكون لكل صفحة URL الخاص بها، استخدم `<a href>` للأرقام والأسهم. يمكن للمستخدمين فتح صفحة في علامة تبويب جديدة، ونسخ URL، والتنقل بدون JavaScript. نمط الأسهم مثل أزرار الرمز وإضافة `rel="prev"` و `rel="next"`. في الصفحة الأولى أو الأخيرة، قم بحذف URL السهم غير المتاح وتعيين `aria-disabled="true"`. استخدم الأزرار إذا كان البرنامج النصي يؤدي إلى التبديل دون تغيير URL. يقوم مؤشر المثال الحالي بتحديث الصفحة فقط.

:::example {id="components/pagination/links" label="أرقام صفحات قابلة للنقر"}
:::

### النطاقات الطويلة

`sf-page-number--ellipsis` • [المرجع](#الأصناف)

لفترة طويلة، اعرض الصفحات الأولى والأخيرة، الصفحة الحالية، وجيرانها. تمثل الثغرات مع `sf-page-number--ellipsis`. الإلصاق هو نص عادي، ولا يتلقى أي تركيز، ولديه `aria-hidden="true"` على عنصره.

:::example {id="components/pagination/long-range" label="أرقام صفحات مع فجوات"}
:::

### حقل رقم الصفحة

للقوائم الطويلة مثل طرق عرض الجدول، ضع حقل رقم صفحة بين الأسهم. يعرض الصفحة الحالية ويتيح للمستخدمين الانتقال إلى أي صفحة حسب الرقم. استخدم `sf-pagination-page-field` حول `sf-input` مع `sf-pagination-page-input`. عندما يكون المجموع دقيقًا، اتبعه بصمت `sf-pagination-of` النص مثل "من 12". أولا، السابقة، التالية، والأسهم الأخيرة هي أزرار رمز مع `sf-pagination-direction`. رمزك يعالج الرقم المدخل. ال [مكون ذكي `<sf-pagination>`](/ar/smart/navigation/pagination/) يبني هذا التخطيط، ويحسب عدد الصفحات من `total` و `page-size`يبحر على `Enter`، والإرساليات `sf-page-change`.

:::example {id="components/pagination/page-field" label="حقل رقم الصفحة"}
:::

## الحالات

تبدو أرقام الصفحات كأزرار شفافة في بقية. العنصر ينطبق على زر يملأ على تحوم واضغط.

### الصفحة الحالية

تسلط صنف `selected` أو `aria-current="page"` الضوء على الصفحة الحالية بملء `--sf-primary-container` ناعم وبدون حدود. تشمل `aria-current="page"` للوصول.

:::example {id="components/pagination/state-current" label="صفحات عادية وصفحة حالية"}
:::

### معطّل

الطبقة `disabled` يعتم رقما. أيضا تعيين السمة `disabled` على الزر لإبقائه خارج ترتيب التركيز. تعطيل أزرار الأسهم غير متوفرة في الصفحة الأولى أو الأخيرة مع `disabled`، كما هو الحال في المثال الرئيسي.

:::example {id="components/pagination/state-disabled" label="رقم صفحة معطّل"}
:::

### التركيز

يتلقى العدد المركّز حلقة `:focus-visible`. المثال يستخدم صنف `focus-visible`، التي أنماط المكوّن مثل الطبقة الزائفة.

:::example {id="components/pagination/state-focus" label="رقم الصفحة عند التركيز عليه"}
:::

## الاستخدام

### الأسماء القديمة

الصنف القديمة `sf-page-number--circle` تجعل مربع حتى 2027-01-01 ويتم تسجيلها في `SF.deprecations`. مربع هو الشكل الوحيد، لذلك `sf-page-number--square` اختياري. استبدال أي "تم العثور على:..." عداد (`sf-pagination-total`) داخل `<nav>` مع مجموعة جنبا إلى جنب مع الصف.

## إمكانية الوصول

- استخدم جذر `<nav>` مع `aria-label`، مثل "صفحات النتائج"، ووضع أرقام الصفحات في قائمة.
- قم بتمييز الصفحة الحالية باستخدام `selected` و `aria-current="page"`.
- إعطاء أرقام `aria-label` مثل "الصفحة 4"، والأسهم "الصفحة السابقة" و "الصفحة التالية". إخفاء الرموز مع `aria-hidden="true"`.
- إبقاء الحذف خارج ترتيب التبويب وإخفائه عن قارئات الشاشة.
- أدخل ينشط الأرقام والسهام. المساحة أيضا ينشط الأزرار. العنصر يوفر حلقة التركيز.

## الأصناف

**`sf-pagination`**

| العنصر | الأصناف |
|:---|:---|
| بلوك | `sf-pagination` |
| أجزاء | `sf-pagination-actions`, `sf-pagination-actions-count`, `sf-pagination-actions-separator`, `sf-pagination-bottom`, `sf-pagination-container`, `sf-pagination-count`, `sf-pagination-gap`, `sf-pagination-item`, `sf-pagination-item-field`, `sf-pagination-left`, `sf-pagination-link`, `sf-pagination-list`, `sf-pagination-main`, `sf-pagination-marked`, `sf-pagination-marked-text`, `sf-pagination-more`, `sf-pagination-of`, `sf-pagination-page`, `sf-pagination-page-field`, `sf-pagination-page-input`, `sf-pagination-pages-label`, `sf-pagination-place`, `sf-pagination-progress`, `sf-pagination-range`, `sf-pagination-shown`, `sf-pagination-slot`, `sf-pagination-top`, `sf-pagination-total` |
| المعدّلات | `sf-pagination--footer`, `sf-pagination--more` |
| الأحجام والأحجام | `sf-pagination--size-1/2` |

**`sf-page-number`**

| العنصر | الأصناف |
|:---|:---|
| بلوك | `sf-page-number` |
| المعدّلات | `sf-page-number--ellipsis`, `sf-page-number--square` |

تأتي قوائم الأصناف والمتغيرات من ورقة أنماط الإصدار ويتم تحديثها مع كل إصدار.

## المتغيّرات

يقرأ المكوّن هذه المتغيرات الداخلية، وتحدد المُعدِّلات قيمها. يمكن تغيير أسمائهم وسلوكهم. استخدم الرموز المشتركة لنمط مشروع والقالب لتخصيص مكون ذكي في العمق (انظر [متغيرات المكوّن](/ar/guide/components/what-is/#متغيرات-المكوّن)). تأتي الافتراضات من القاعدة الأساسية (`.sf-pagination`، `.sf-page-number`). فقط المُعدِّلات تحدد المتغيرات دون افتراضيات.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:---|:---|:---|
| `--sf-pagination--block-size` | `calc(2 * var(--sf-pagination--padding-block) + var(--sf-pagination--control-height) + var(--sf-px))` | `min-height`, `min-block-size` |
| `--sf-pagination--control-height` | `var(--sf-ui-1--control-height)` | `--sf-pagination--block-size`, `flex`, `min-width`, `min-inline-size`, `--sf-page-number--width`, `height`, `block-size` |
| `--sf-pagination--padding-block` | `var(--sf-space-1)` | `--sf-pagination--block-size`, `--sf-pagination-main--padding-bottom`, `--sf-pagination-main--padding-top` |
| `--sf-pagination--place-x` | `var(--sf-ui-1--text-space-x)` | `min-width`, `min-inline-size`, `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `--sf-page-number--space-x` |
| `--sf-pagination--space-x` | `var(--sf-ui-1--space-x)` | `flex` |
| `--sf-pagination--text-height` | `var(--sf-text-height-1)` | `line-height` |
| `--sf-pagination--text-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-pagination-actions--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination-actions`: `var(--sf-surface-raised)` | `background-color` |
| `--sf-pagination-actions--border-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination-actions`: `var(--sf-outline-variant)` | `border-top-color`, `border-block-start-color` |
| `--sf-pagination-actions--gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination-actions`: `var(--sf-gap--groups)` | `gap` |
| `--sf-pagination-actions--padding-block` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination-actions`: `var(--sf-space-1)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-pagination-actions--padding-inline` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination-actions`: `var(--sf-space-2)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-pagination-actions--radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination-actions`: `var(--sf-radius--surface)` | `border-radius` |
| `--sf-pagination-block-size-1` | غير محدد. مجموعة من قبل المعدلات مثل `:root`: `calc(2 * var(--sf-space-1) + var(--sf-ui-1--control-height) + var(--sf-px))` | — |
| `--sf-pagination-bottom--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-bottom`: `transparent` | `background-color` |
| `--sf-pagination-bottom--gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1/2)` | `gap` |
| `--sf-pagination-bottom--padding-bottom` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1)` | `padding-bottom` |
| `--sf-pagination-bottom--padding-top` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1)` | `padding-top` |
| `--sf-pagination-container--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-container`: `transparent` | `background-color` |
| `--sf-pagination-container--font-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-container--gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-container`: `var(--sf-pagination-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-pagination-container--line-height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-count--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-count`: `transparent` | `background-color` |
| `--sf-pagination-count--font-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-count--gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-count`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-count--line-height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-left--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-left`: `transparent` | `background-color` |
| `--sf-pagination-left--gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-left`: `var(--sf-space-1)` | `gap` |
| `--sf-pagination-main--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-main`: `transparent` | `background-color` |
| `--sf-pagination-main--border-bottom-width` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-main`: `var(--sf-px)` | `border-bottom-width` |
| `--sf-pagination-main--border-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-main`: `var(--sf-pagination-divider-color, var(--sf-pagination-main--line-on-place, var(--sf-outline-variant)))` | `border-color` |
| `--sf-pagination-main--border-style` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-main`: `solid` | `border-style` |
| `--sf-pagination-main--line-on-place` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-main`: `color-mix(in srgb, transparent, var(--sf-place--ink-variant) 0%)` | `--sf-pagination-main--border-color` |
| `--sf-pagination-main--padding-bottom` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-main`: `var(--sf-pagination--padding-block)` | `padding-bottom` |
| `--sf-pagination-main--padding-top` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-main`: `var(--sf-pagination--padding-block)` | `padding-top` |
| `--sf-pagination-marked--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-marked`: `transparent` | `background-color` |
| `--sf-pagination-marked--gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-marked`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-marked-text--color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-marked-text:nth-child(1)`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-pagination-marked-text--font-family` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-marked-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-pagination-marked-text--font-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-marked-text--font-weight` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-marked-text:nth-child(1)`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-pagination-marked-text--line-height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-page-input--digits` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-page-field`: `1` | `width`, `inline-size` |
| `--sf-pagination-top--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-top`: `transparent` | `background-color` |
| `--sf-pagination-top--border-bottom-width` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-top`: `var(--sf-px)` | `border-bottom-width` |
| `--sf-pagination-top--border-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-top`: `var(--sf-pagination-divider-color, var(--sf-outline-variant))` | `border-color` |
| `--sf-pagination-top--border-style` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-top`: `solid` | `border-style` |
| `--sf-pagination-top--padding-bottom` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-top`: `calc(var(--sf-space-3) - var(--sf-space-1))` | `padding-bottom` |
| `--sf-pagination-total--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-total`: `transparent` | `background-color` |
| `--sf-pagination-total--font-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-total--gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination .sf-pagination-total`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-total--line-height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-page-number--background-color` | `var(--sf-pagination-page-background-color, transparent)` | `background-color` |
| `--sf-page-number--border-end-end-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-page-number--border-end-start-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-page-number--border-start-end-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-page-number--border-start-start-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-page-number--border-width` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-page-number--ellipsis`: `0` | `border-width` |
| `--sf-page-number--color` | `var(--sf-pagination-page-color, var(--sf-on-surface))` | `color` |
| `--sf-page-number--font-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-page-number--font-weight` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-page-number--ellipsis`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-page-number--height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--control-height)` | `height`, `block-size` |
| `--sf-page-number--line-height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-page-number--space-x` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--space-x)` | `padding-left`, `padding-right`, `padding-inline`, `min-width`, `min-inline-size` |
| `--sf-page-number--width` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--control-height)` | `min-width`, `min-inline-size` |

## انظر أيضًا

- [مكون ذكي لترقيم الصفحات](/ar/smart/navigation/pagination/)
- [أزرار الأيقونات](/ar/components/actions/icon-buttons/)
