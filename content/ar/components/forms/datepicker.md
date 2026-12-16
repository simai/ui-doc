---
title: "منتقي التاريخ"
description: "اختر تاريخًا أو نطاقًا زمنيًا من التقويم."
profile: reference
---

# منتقي التاريخ

:badge[sf-datepicker]{variant=outline scheme=on-surface size=1/2} :badge[1.12.1]{variant=outline scheme=on-surface size=1/2}

يعرض التقويم أيام الشهر وتاريخ أو نطاق محدد. استخدم هذه الأصناف لنمط تقويم تم إنشاؤه بواسطة الكود الخاص بك أو تقديمه على الخادم. يستخدم [تاريخ منتقي الذكية مكون](/ar/smart/forms/datepicker/) نفس السطح ويضيف عناصر تحكم التنقل واختيار التاريخ ولوحة المفاتيح.

## مثال

:::example {id="components/datepicker/overview" label="شهر يتضمّن يومًا محدّدًا"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. داخل `sf-datepicker`، ضع رأس `sf-datepicker-top`، صف `sf-datepicker-row` في أيام الأسبوع يحتوي على `sf-datepicker-weekday` و `sf-datepicker-main` يحتوي على صف من أيام `sf-datepicker-row`.

- يوفر `sf-datepicker` سطح التقويم مع خلفية مرتفعة وظل وزوايا مستديرة ومساحة لمدة سبعة أيام. أعطه `role="group"` و `aria-label` التي تسمي الشهر.
- `sf-datepicker-top` مع المرافق `grid items-cross-center` يقسم الرأس إلى ثلاثة أعمدة: زر السابق، `sf-datepicker-period` مع اسم الشهر، وزر المقبل. استخدام `sf-icon-button--size-1/2` للسهم، كما هو الحال في منتقي التاريخ الذكية، للحفاظ على رأس نفس الارتفاع كصف من الأيام.
- ضع ملصقات أيام الأسبوع `sf-datepicker-weekday` في صف `grid grid-col-7`. أخف هذا الصف عن التقنيات المساعدة لأن كل زر يوم يعلن التاريخ الكامل.
- استخدم `<button type="button" class="sf-datepicker-day">` لكل يوم، مع رقمه في `sf-datepicker-day-date` والتاريخ الكامل في `aria-label`.
- لتحديد شهر أو سنة، ضع أزرار `sf-datepicker-context` مع أزرار `sf-datepicker-text` على مدار الأيام.

## الأشكال المتاحة

### مظهر اليوم

أرقام عطلة نهاية الأسبوع للألوان `sf-datepicker-day-off` مع الاحتفاظ بها قابلة للاختيار. `sf-datepicker-another-month` يعتم تواريخ الشهر المجاورة في الأسابيع الأولى والأخيرة. استخدم `sf-datepicker-day-info` أقل من الرقم للحصول على علامة قصيرة مثل المقاعد المتاحة أو عدد الأحداث أو السعر. استخدم `sf-datepicker-day-special` لنقطة أقل من عطلة أو يوم مع حدث.

:::example {id="components/datepicker/day-kinds" label="مظهر اليوم"}
:::

### خلايا الأشهر والسنوات

استخدم `sf-datepicker-text` لتحديد شهر أو سنة دون إظهار أيام. تدعم هذه الخلايا نفس الحالات مثل الأيام: `active` و `disabled` وفئات النطاق `sf-datepicker-text-start` و `sf-datepicker-text-selected` و `sf-datepicker-text-end`. استخدم شبكة بدون فجوات (`grid grid-col-3` بدون `gap-*`) بحيث يكون تمييز النطاق مستمرًا. تتلقى كل خلية في النطاق، بما في ذلك الخلايا الداخلية، `aria-pressed="true"`.

:::example {id="components/datepicker/text-cells" label="خلايا الأشهر والسنوات"}
:::

## الحالات

الطبقات والزر الأصلي `disabled` سمات التحكم يوم الدول. يعالج المكوّن تحوم وحالات الضغط تلقائيا.

### محدّد

تملأ صنف `active` يومًا محددًا باللون الأساسي، بما في ذلك عطلات نهاية الأسبوع. يمكنك نقل الاختيار في `aria-pressed="true"` أو `aria-label` أيضًا.

:::example {id="components/datepicker/state-active" label="اليوم المحدّد"}
:::

### نطاق زمني

استخدم `sf-datepicker-day-start` في اليوم الأول، و`sf-datepicker-day-selected` في الأيام الفاصلة بينهما، و`sf-datepicker-day-end` في اليوم الأخير. تستخدم نقاط النهاية الملء الأساسي وتدور نهاياتها الخارجية. تستخدم الأيام الداخلية ملء أخف.

:::example {id="components/datepicker/state-range" label="من ١٤ إلى ١٨ سبتمبر"}
:::

### معطّل

السمة الأصلية للزر `disabled` أو صنف `disabled` تخفت رقم اليوم والتسمية. تفقد عطلة نهاية الأسبوع المعطلة لونها في عطلة نهاية الأسبوع. يزيل `disabled` الأصلي أيضًا اليوم من ترتيب التركيز.

:::example {id="components/datepicker/state-disabled" label="أيام معطّلة"}
:::

### التركيز

عندما يضغط المستخدم على علامة التبويب للتركيز في اليوم، يعطيها `:focus-visible` حلقة تركيز. يستخدم المثال صنف `focus-visible`، التي يقوم المكوّن بتصميمها بنفس طريقة `:focus-visible`.

:::example {id="components/datepicker/state-focus" label="اليوم عند التركيز عليه"}
:::

## إمكانية الوصول

- إعطاء زر اليوم تاريخ كامل في `aria-label`، مثل "سبتمبر 15، 2026." لا يعطي الرقم وحده مستخدمي قارئ الشاشة شهرًا أو سنة للسياق.
- تواصل مع تحديد النطاق الزمني وعطلات نهاية الأسبوع وحالات الإعاقة من خلال `aria-pressed` و `disabled` والنص في `aria-label` بالإضافة إلى اللون. في الترميز الثابت المستند إلى الصنف، يكون اليوم زرًا مع `aria-pressed`. يستخدم [منتقي التاريخ الذكي](/ar/smart/forms/datepicker/) جدولًا مع `role="grid"`. كل يوم يحتوي على `role="gridcell"` و `aria-selected`، واليوم يحتوي على `aria-current="date"`.
- اليوم، يمكنك وضع علامة `aria-current="date"` أو `sf-datepicker-day-today`. يرسم التقويم حدودًا حوله.
- للتنقل على لوحة المفاتيح بين الأيام والأشهر باستخدام الأسهم، الصفحة الرئيسية، النهاية، والترحيل الشهري، استخدم منتقي التاريخ الذكي أو قم بتنفيذه في الكود الخاص بك. توفر الأصناف التصميم فقط.
- في وضع الألوان القسري، تستخدم الأيام المحددة والمعاقة ألوان النظام.

## الأصناف

| الدور | الأصناف |
|:--- |:--- |
| بلوك | `sf-datepicker` |
| أجزاء | `sf-datepicker-another-month`, `sf-datepicker-choice`, `sf-datepicker-container`, `sf-datepicker-context`, `sf-datepicker-day`, `sf-datepicker-day-date`, `sf-datepicker-day-end`, `sf-datepicker-day-info`, `sf-datepicker-day-mark`, `sf-datepicker-day-mark--dot`, `sf-datepicker-day-mark--error`, `sf-datepicker-day-mark--neutral`, `sf-datepicker-day-mark--success`, `sf-datepicker-day-mark--tertiary`, `sf-datepicker-day-mark--warning`, `sf-datepicker-day-off`, `sf-datepicker-day-selected`, `sf-datepicker-day-special`, `sf-datepicker-day-start`, `sf-datepicker-day-today`, `sf-datepicker-dayline`, `sf-datepicker-dayline-date`, `sf-datepicker-grid`, `sf-datepicker-indicator`, `sf-datepicker-main`, `sf-datepicker-period`, `sf-datepicker-preset`, `sf-datepicker-presets`, `sf-datepicker-ribbon`, `sf-datepicker-ribbon-month`, `sf-datepicker-ribbon-title`, `sf-datepicker-row`, `sf-datepicker-sheet-close`, `sf-datepicker-sheet-foot`, `sf-datepicker-sheet-head`, `sf-datepicker-sheet-presets`, `sf-datepicker-sheet-summary`, `sf-datepicker-sheet-title`, `sf-datepicker-sheet-today`, `sf-datepicker-sheet-weekdays`, `sf-datepicker-text`, `sf-datepicker-text-end`, `sf-datepicker-text-selected`, `sf-datepicker-text-start`, `sf-datepicker-time`, `sf-datepicker-time-part`, `sf-datepicker-time-separator`, `sf-datepicker-time-step`, `sf-datepicker-time-value`, `sf-datepicker-top`, `sf-datepicker-top--years`, `sf-datepicker-week`, `sf-datepicker-weekday`, `sf-datepicker-weekday-off`, `sf-datepicker-weekdays`, `sf-datepicker-wrap` |
| المعدّلات | `sf-datepicker--inline`, `sf-datepicker--presets`, `sf-datepicker--range`, `sf-datepicker--sheet`, `sf-datepicker--time` |

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

استخدم هذه المتغيرات المستقرة لتخصيص المكوّن. كما هو الحال مع السمات، تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير. يترك Framework هذه المتغيرات غير محددة. اضبطها على المكوّن (`.sf-datepicker`) أو أي سلف. أنها تؤثر على مظهر الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تظل كل حالة مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:--- |:--- |:--- |
| `--sf-datepicker-background-color` | سطح التقويم وقوائم الشهر والسنة. | `var(--sf-surface-popup)` |
| `--sf-datepicker-day-color` | رقم اليوم في الراحة. يستخدم الشهر المجاور وعطلة نهاية الأسبوع والمعاقين والأيام المحددة ألوانهم الخاصة. | `var(--sf-on-surface)` |
| `--sf-datepicker-selected-background-color` | اليوم المحدد ونقطة النهاية للنطاق المحدد. | `var(--sf-primary)` |
| `--sf-datepicker-selected-color` | رقم في يوم محدد. | `var(--sf-on-primary)` |
| `--sf-datepicker-range-background-color` | أيام الداخلية من النطاق المحدد. | `var(--sf-primary-container)` |
| `--sf-datepicker-weekday-color` | أسماء أيام الأسبوع فوق الشبكة. | `var(--sf-on-surface-variant)` |
| `--sf-datepicker-day-off` | دور لون عطلة نهاية الأسبوع. أرقام عطلة نهاية الأسبوع استخدام لوحة حمراء منفصلة عن دور الخطأ. أيام عطلة نهاية الأسبوع في الشهر المجاور استخدامه في 80٪. | `light-dark(var(--sf-red-40), var(--sf-red-80))` |

```css
.sf-datepicker {
  --sf-datepicker-background-color: var(--sf-surface-popup);
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تضبطها والأجزاء المكوّنة تقرأها. يمكن أن تتغير أسمائهم وسلوكهم في أي إصدار، لذلك تجنب تعيينهم في رمز المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-datepicker`). حيث لا يتم سرد أي افتراضي، فقط المُعدِّلات تحدد القيمة.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:--- |:--- |:--- |
| `--sf-datepicker--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-surface-place, var(--sf-surface-popup))` | `--sf-datepicker-context--background-color`, `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-datepicker--border-bottom-left-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-end-start-radius` |
| `--sf-datepicker--border-bottom-right-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-end-end-radius` |
| `--sf-datepicker--border-top-left-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-start-start-radius` |
| `--sf-datepicker--border-top-right-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-start-end-radius` |
| `--sf-datepicker--box-shadow` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker.sf-datepicker--sheet`: `none` | `box-shadow` |
| `--sf-datepicker--day-off-color` | `var(--sf-datepicker-day-off, light-dark(var(--sf-red-40), var(--sf-red-80)))` | `--sf-datepicker-day-date--color`, `--sf-datepicker-day-info--color`, `--sf-datepicker-weekday--color` |
| `--sf-datepicker--inline-size` | `calc(var(--sf-datepicker-day--height, var(--sf-ui-1--control-height)) * 7 + var(--sf-datepicker--padding-left, var(--sf-space-1/3)) + var(--sf-datepicker--padding-right, var(--sf-space-1/3)))` | `width`, `inline-size` |
| `--sf-datepicker--padding-bottom` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `padding-bottom` |
| `--sf-datepicker--padding-left` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `--sf-datepicker--inline-size`, `padding-inline-start` |
| `--sf-datepicker--padding-right` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `--sf-datepicker--inline-size`, `padding-inline-end` |
| `--sf-datepicker--padding-top` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `padding-top` |
| `--sf-datepicker-another-month--opacity` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-day.sf-datepicker-another-month:not(:disabled):not(.active):not(.disabled):not(.sf-datepicker-day-selected):not(.sf-datepicker-day-start):not(.sf-datepicker-day-end)`: `1` | `opacity` |
| `--sf-datepicker-context--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker .sf-datepicker-context`: `var(--sf-datepicker--background-color, var(--sf-datepicker-background-color, var(--sf-surface-popup)))` | `background` |
| `--sf-datepicker-day--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-day`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-day--border-end-end-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-day.sf-datepicker-day-start:not(.sf-datepicker-day.sf-datepicker-day-end)`: `0` | `border-end-end-radius` |
| `--sf-datepicker-day--border-end-start-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-day.sf-datepicker-day-end:not(.sf-datepicker-day.sf-datepicker-day-start)`: `0` | `border-end-start-radius` |
| `--sf-datepicker-day--border-start-end-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-day.sf-datepicker-day-start:not(.sf-datepicker-day.sf-datepicker-day-end)`: `0` | `border-start-end-radius` |
| `--sf-datepicker-day--border-start-start-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-day.sf-datepicker-day-end:not(.sf-datepicker-day.sf-datepicker-day-start)`: `0` | `border-start-start-radius` |
| `--sf-datepicker-day--height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-ui-2--control-height)` | `height`, `block-size`, `--sf-datepicker--inline-size` |
| `--sf-datepicker-day-date--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-datepicker-day-color, var(--sf-on-surface))` | `color` |
| `--sf-datepicker-day-date--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--family)` | `font-family` |
| `--sf-datepicker-day-date--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--size)` | `font-size` |
| `--sf-datepicker-day-date--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-datepicker-day-date--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--height)` | `line-height`, `top`, `inset-block` |
| `--sf-datepicker-day-info--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-datepicker-day-info--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text--family)` | `font-family` |
| `--sf-datepicker-day-info--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-datepicker-day-info--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-datepicker-day-info--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text-height-1/4)` | `line-height` |
| `--sf-datepicker-day-mark--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-day > .sf-datepicker-day-mark`: `var(--sf-primary)` | `color` |
| `--sf-datepicker-day-mark--size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-day > .sf-datepicker-day-mark`: `var(--sf-a6)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-datepicker-day-special--size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-day.sf-datepicker-day-special .sf-datepicker-day-date::after`: `var(--sf-space-1/4)` | `width`, `inline-size`, `height`, `block-size`, `margin-inline-start` |
| `--sf-datepicker-main--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker .sf-datepicker-main`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-presets--inline-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker.sf-datepicker--presets`: `calc(var(--sf-ui-1--control-height) * 5)` | `width`, `inline-size`, `flex` |
| `--sf-datepicker-row--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker .sf-datepicker-row`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-text--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-text`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-text--border-end-end-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-text.sf-datepicker-text-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-datepicker-text--border-end-start-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-text.sf-datepicker-text-end`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-datepicker-text--border-start-end-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-text.sf-datepicker-text-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-datepicker-text--border-start-start-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-text.sf-datepicker-text-end`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-datepicker-text--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker-text`: `var(--sf-on-surface)` | `color` |
| `--sf-datepicker-top--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker .sf-datepicker-top`: `var(--sf-surface-popup)` | `background-color` |
| `--sf-datepicker-top--padding-bottom` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/4)` | `padding-bottom` |
| `--sf-datepicker-top--padding-inline-end` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/3)` | `padding-inline-end` |
| `--sf-datepicker-top--padding-inline-start` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/3)` | `padding-inline-start` |
| `--sf-datepicker-top--padding-top` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/4)` | `padding-top` |
| `--sf-datepicker-weekday--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-datepicker .sf-datepicker-weekday.sf-datepicker-weekday-off`: `var(--sf-datepicker--day-off-color)` | `color` |

## انظر أيضًا

- [تاريخ منتقي مكون الذكية](/ar/smart/forms/datepicker/)
