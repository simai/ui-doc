---
title: "الوسوم"
description: "اعرض وسومًا قصيرة، مع عدّاد أو إجراء للإزالة عند الحاجة."
profile: reference
---

# الوسوم

:badge[sf-tag]{variant=outline scheme=on-surface size=1/2} :badge[1.10.1]{variant=outline scheme=on-surface size=1/2}

العلامة هي تسمية مدمجة لصنف أو قيمة محددة أو مرشح أو حالة. استخدم زرًا لعلامة قابلة للتحديد، وأعط قيمة قابلة للإزالة زر إزالة منفصل. بالنسبة إلى عدد أو حالة في زاوية عنصر آخر، استخدم [شارة](/ar/components/feedback/badges/).

## مثال

:::example {id="components/tags/overview" label="وسوم الفئات"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى من الترميز: عنصر مع صنف الكتلة `sf-tag`، صنف المحتوى (`sf-tag--default`)، وصنف الحجم (`sf-tag--size-1`)، تحتوي على تسمية `<span class="sf-tag-container">`.

- استخدم أدوات `inline-flex flex-row flex-nowrap items-center` للتخطيط.
- استخدم `<div>` أو `<span>` لعلامة ثابتة، بدون دور أو توقف علامة التبويب.
- استخدم `<button type="button">` الأصلي مع `sf-tag--interactive` و `aria-pressed` لمرشح قابل للاختيار.
- استخدم علامة ثابتة مع `sf-tag--removable` وزر إزالة واحد داخل للحصول على قيمة قابلة للإزالة. حافظ على التحديد والإزالة على علامات منفصلة.
- إخفاء الرموز وعلامات الألوان والصور الرمزية وعلامات التحقق (`aria-hidden="true"`) عندما ينقل التسمية معناها.
- المكوّن ليس لديه JavaScript من تلقاء نفسه. يعالج التطبيق الاختيار والإزالة.

## الأشكال المتاحة

### المحتوى

`sf-tag--default`, `sf-tag--checkbox`, `sf-tag--icon` • [المرجع](#الأصناف)

يحدد معدّل المحتوى ما يظهر قبل التسمية. استخدم `sf-tag--default` للنص فقط. استخدم `sf-tag--checkbox` لمرشح قابل للتحديد: لا علامة عند عدم التحديد، وعلامة الاختيار `sf-tag-check` عند تحديدها. استخدم `sf-tag--icon` لأيقونة `sf-icon`، و `sf-tag--color` لعلامة لون `sf-tag-color-icon` (تعيين اللون مع أداة مساعدة للخلفية)، و `sf-tag--avatar` لحجم `1/4` الصورة الرمزية.

:::example {id="components/tags/types" label="محتوى الوسم"}
:::

### الحالة

`sf-tag--info`, `sf-tag--success`, `sf-tag--warning`, `sf-tag--error` • [المرجع](#الأصناف)

استخدم `sf-tag--info` أو `sf-tag--success` أو `sf-tag--warning` أو `sf-tag--error` للحصول على لون الحالة. النقطة [`sf-dot`](/ar/components/feedback/dot/) قبل التسمية تكرر هذا اللون. استخدم `sf-tag--default` لحالة محايدة. قم بتسمية الحالة في التسمية حتى يتمكن المستخدمون من التعرف عليها دون لون.

استخدم علامات العناصر التي يختارها المستخدمون أو يضيفونها أو يزيلونها. للحصول على حالة للقراءة فقط لا يمكن تغييرها بالنقر فوق، استخدم نغمي [شارة](/ar/components/feedback/badges/).

:::example {id="components/tags/statuses" label="حالات الوسوم"}
:::

### المظهر

`sf-tag--appearance-outline`, `sf-tag--appearance-ghost` • [المرجع](#الأصناف)

المظهر مستقل عن المحتوى. الافتراضي هو ملء محايد. استخدم `sf-tag--appearance-outline` لملء دقيق ومخطط خطوة واحدة أقوى على [مقياس محايد](/ar/guide/colour/palettes/)، مفيد على صورة أو خلفية ملونة. استخدم `sf-tag--appearance-ghost` للحصول على علامة شفافة. العلامات الشفافة القابلة للاختيار تكتسب خلفية عند التمرير. تنطبق متغيرات المظهر على العلامات المحايدة (`default` و `icon` و `color` و `avatar` و `checkbox`). تحتفظ علامات الحالة بألوانها. يستخدم مخطط `outline` ظلًاًاً مضمنًاًاً.

:::example {id="components/tags/appearance" label="أشكال الوسوم"}
:::

### الحجم

الأحجام والأحجام `1/3`, `1/2`, `1`, `2`—  و `3` محاذاة الطباعة علامة والحشو مع مقياس النص. كل استخدام نفس دائرة نصف قطرها السيطرة `--sf-radius--ui`خارج الحقل، تتطابق علامة N بحجم مع زر N بحجم الارتفاع (28 أو 32 أو 40 أو 48 أو 56 بكسل)، لذا استخدم نفس الحجم للأزرار والعلامات المجاورة. داخل الحقل، تتبع العلامة ارتفاع خط الحقل. تترك المجموعات 4 بكسل بين العلامات والصفوف (`gap-1/4`).

:::example {id="components/tags/sizes" label="أحجام الوسوم"}
:::

### الارتفاع

`sf-tag--height-low`, `sf-tag--height-high`, `sf-tag--height-highest` • [المرجع](#الأصناف)

يتغير الارتفاع فقط في الحشو العلوي والسفلي، كما هو الحال على الأزرار. استخدم `sf-tag--height-low` للحصول على علامة أقصر، ولا صنف للارتفاع القياسي، و `sf-tag--height-high` أو `sf-tag--height-highest` للحصول على علامة أطول. النص ونصف القطر اتبع الحجم.

:::example {id="components/tags/spacing" label="ارتفاعات الوسوم"}
:::

### الروابط والنقاط الملوّنة

`sf-tag--link`, `sf-tag-color-icon--hue` • [المرجع](#الأصناف)

للعلامة التي تتنقل، استخدم رابط `<a>` مع `sf-tag--link`. لا يوجد لديه علامة الاختيار أو زر إزالة. يتم وضع علامة على التسمية على تحوم. أظهر لونًا من البيانات كنقطة قبل التسمية واحتفظ بالعلامة محايدة. يستخدم `<span class="sf-tag-color-icon sf-tag-color-icon--hue sf-hue-teal">` نغمة لوحة مشبعة في أي موضوع. تتبع أحجام النقاط حجم العلامة: 6 بكسل لـ 1/3، 8 بكسل لـ 1/2، 12 بكسل لـ 1 و 2، و 16 بكسل لـ 3.

:::example {id="components/tags/link-and-dot" label="وسوم روابط ووسوم بنقاط ملوّنة"}
:::

### العدد والإزالة

`sf-tag--removable` • [المرجع](#الأصناف)

استخدم `sf-tag-count` بعد التسمية لرقم ثانوي، مثل عدد المهام. استخدم `sf-tag--removable` لعلامة قابلة للإزالة. داخله، أضف [زر إغلاق](/ar/components/actions/close/) بحجم `1/3` مع اسم متاح لقارئات الشاشة يحدد القيمة المراد إزالتها.

:::example {id="components/tags/actions" label="وسم بعدّاد وآخر قابل للإزالة"}
:::

### ضمن السطر

`sf-tag--inline`, `sf-tag--line-1/2` • [المرجع](#الأصناف)

استخدم `sf-tag--inline` لاحتواء علامة في سطر عنصر آخر، مثل النص أو خلية الجدول أو حقل القائمة المنسدلة. يزيل الحشو الرأسي ويطابق زر الإزالة لارتفاع الخط. عادة ما تكون العلامة المضمنة بحجم نص واحد أصغر من محيطها. اضبط ارتفاع الخط باستخدام `sf-tag--line-1/2` أو `--line-1` أو `--line-2` أو قم بتعيين `--sf-tag--line` على العنصر. مع `sf-tag--height-low`، تصبح العلامة المضمنة رقاقة مدمجة في حجمها المحدد.

:::example {id="components/tags/inline" label="وسوم ضمن سطر النصّ"}
:::

### النصّ الطويل

يقتصر عرض العلامة على 20rem والمساحة المتاحة. تنتهي التسمية الطويلة في عملية إزالة الشعر دون إضافة التمرير الأفقي. لا تنكمش العلامة لاستيعاب جيرانها. استخدم أدوات الحاويات للتغليف والثغرات داخل مجموعة.

:::example {id="components/tags/wrapping" label="النصّ الطويل"}
:::

## الحالات

علامات اختيار التعامل مع تحوم والضغط على الدول تلقائيا.

### محدّد

استخدم `active` مع `aria-pressed="true"` لمرشح محدد. تظهر علامة الاختيار `sf-icon sf-tag-icon sf-tag-check` قبل التسمية. لا يظهر المرشح غير المحدد أي علامة تحقق ولا يحتفظ بمساحة له. يعرض `aria-pressed` الدولة للتكنولوجيا المساعدة.

:::example {id="components/tags/state-active" label="محدّد"}
:::

### معطّل

يعطي `disabled` العلامة ملء رمادي ويكتم التسمية. على زر التصفية، قم أيضًا بتعيين السمة الأصلية `disabled` لمنع التركيز والتنشيط.

:::example {id="components/tags/state-disabled" label="وسوم معطّلة"}
:::

### التركيز

عندما يقوم المستخدمون بعلامة التبويب إلى علامة اختيار أو زر إزالة، فإنه يحصل على حلقة تركيز `:focus-visible` تظل مرئية في وضع التباين العالي. يستخدم المثال `focus-visible`، الذي يتعامل معه CSS مثل `:focus-visible`.

:::example {id="components/tags/state-focus" label="الوسوم عند التركيز عليها"}
:::

## إمكانية الوصول

- علامة ثابتة ليس لها دور أو توقف علامة التبويب.
- استخدم `<button>` مع `aria-pressed` لمرشح قابل للاختيار. لف المرشحات ذات الصلة في عنصر مع `role="group"` واسم مشترك يمكن الوصول إليه.
- اسم القيمة في اسم متاح لقارئات الشاشة زر إزالة، على سبيل المثال "إزالة علامة مهمة". بعد الإزالة، نقل التركيز إلى علامة المجاورة أو حقل الإدخال.
- ضع الحالة في التسمية إلى جانب لون الحالة.
- تستخدم العلامات قبل التسمية وزر الإزالة الموضع المنطقي والمرآة في التخطيطات من اليمين إلى اليسار.

## الأصناف

| البند | الأصناف |
|:---|:---|
| بلوك | `sf-tag` |
| أجزاء | `sf-tag-action`, `sf-tag-check`, `sf-tag-color-icon`, `sf-tag-color-icon--hue`, `sf-tag-container`, `sf-tag-count` |
| المعدّلات | `sf-tag--appearance-ghost`, `sf-tag--appearance-outline`, `sf-tag--appearance-surface`, `sf-tag--avatar`, `sf-tag--checkbox`, `sf-tag--color`, `sf-tag--default`, `sf-tag--error`, `sf-tag--icon`, `sf-tag--info`, `sf-tag--inline`, `sf-tag--interactive`, `sf-tag--line-1`, `sf-tag--line-1/2`, `sf-tag--line-2`, `sf-tag--link`, `sf-tag--removable`, `sf-tag--success`, `sf-tag--warning` |
| الأحجام والأحجام | `sf-tag--size-1`, `sf-tag--size-1/2`, `sf-tag--size-1/3`, `sf-tag--size-2`, `sf-tag--size-3` |

هذه الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات هي واجهة التصميم العامة للمكون. تتطلب إعادة التسمية والإزالة إشعارًا مسبقًا في سجل التغيير، تمامًا مثل تغييرات السمة. يتركها Framework غير محددة، حتى تتمكن من تحديدها على المكوّن (`.sf-tag`) أو أي سلف. أنها نمط حالة الراحة. تحوم، والتركيز، والضغط، والمعاقين، وأنماط الخطأ الأسبقية للحفاظ على تلك الحالات مرئية.

| المتغيّر | الوصف | افتراضي |
|:---|:---|:---|
| `--sf-tag-background-color` | ملء علامة الراحة. تحوم، الضغط، المحددة، وحالات المعوقين لديهم التعبئة الخاصة بهم. | `var(--sf-surface-container)`، اعتمادا على المظهر والحالة |
| `--sf-tag-color` | يستريح التسمية والعد اللون. علامات المعوقين لها لونها الخاص. | `var(--sf-on-surface)`، اعتمادا على الحالة |
| `--sf-tag-radius` | نصف قطر الزاوية | `var(--sf-radius--ui)` |
| `--sf-tag-padding-inline` | الحشو قبل وبعد المحتوى. تحتفظ العلامات المضمنة بحشو المضيف. | `var(--sf-ui-1--space-x)`، اعتمادا على حجم |
| `--sf-tag-padding-block` | الحشو فوق وتحت المحتوى. تحتفظ العلامات المضمنة ببطانة مضيفها. | `var(--sf-ui-1--space-y-tightness-default)`، اعتمادا على الحجم والتباعد |
| `--sf-tag-gap` | الفجوة بين أجزاء العلامة. كل حجم يحدد هذا إلى 0 لأن التسمية توفر التباعد الخاص بها. | `0`، اعتمادا على حجم |

```css
.sf-tag {
  --sf-tag-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تحددها والأجزاء المكوّنة تقرأها. قد تتغير أسماءها وتنفيذها مع أي إصدار، لذا اتركها غير محددة في رمز المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-tag`). فقط المُعدِّلات تحدد المتغيرات التي ليس لها افتراضي.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-tag--background-color` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-tag-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-tag--block` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-block, var(--sf-ui-1/3--space-y-tightness-default))` | `padding-top`, `padding-bottom`, `--sf-tag--picture-pad` |
| `--sf-tag--box-shadow` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag:is(.sf-tag--appearance-outline, .sf-tag--appearance-surface):is(.sf-tag--color, .sf-tag--icon, .sf-tag--default, .sf-tag--avatar, .sf-tag--checkbox)`: `inset 0 0 0 var(--sf-px) var(--sf-surface-state-select)` | `box-shadow` |
| `--sf-tag--close-size` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag.sf-tag--size-1/3`: `var(--sf-micro--cross-1/3)` | `--sf-close-icon--height`, `--sf-close-icon--width` |
| `--sf-tag--dot` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag.sf-tag--size-1/3`: `var(--sf-micro--point-1/3)` | `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width` |
| `--sf-tag--edge` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag.sf-tag--size-1/3`: `var(--sf-a8)` | `--sf-tag--inline-start`, `--sf-tag--inline-end` |
| `--sf-tag--font-size` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag.sf-tag--size-1/3`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-tag--gap` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-gap, 0)` | `gap` |
| `--sf-tag--inline-end` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-inline, var(--sf-tag--edge))` | `padding-inline-end` |
| `--sf-tag--inline-line` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag.sf-tag--inline.sf-tag--inline`: `var(--sf-tag--line)` | `line-height` |
| `--sf-tag--inline-start` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-inline, var(--sf-tag--edge))` | `padding-inline-start` |
| `--sf-tag--label-end` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag.sf-tag--inline.sf-tag--inline`: `0` | `padding-inline-end` |
| `--sf-tag--label-start` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag.sf-tag--inline.sf-tag--inline`: `0` | `padding-inline-start` |
| `--sf-tag--line` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag.sf-tag--line-1/2`: `var(--sf-text-height-1/2)` | `--sf-tag--picture`, `line-height`, `--sf-tag--inline-line`, `min-height`, `min-block-size`, `height`, `block-size`, `width`, `inline-size`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height` |
| `--sf-tag--line-height` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag.sf-tag--size-1/3`: `var(--sf-text-height-1/3)` | `--sf-tag--picture`, `line-height`, `min-height`, `min-block-size`, `height`, `block-size`, `width`, `inline-size`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height` |
| `--sf-tag--padding-bottom` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-bottom` |
| `--sf-tag--padding-inline-end` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3)`: `var(--sf-ui-1--space-x)` | `padding-inline-end` |
| `--sf-tag--padding-inline-start` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3)`: `var(--sf-ui-1--space-x)` | `padding-inline-start`, `--sf-tag-container--padding-inline-start` |
| `--sf-tag--padding-top` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top`, `--sf-tag--picture-pad` |
| `--sf-tag--picture` | `calc(var(--sf-tag--line-height) + 2 * var(--sf-tag--picture-pad) - 2 * var(--sf-space-1/4))` | `--sf-tag--picture`, `--sf-tag--picture-pull`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--line-height`, `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-tag--picture-pad` | `var(--sf-tag--block, var(--sf-tag-padding-block, var(--sf-tag--padding-top)))` | `--sf-tag--picture`, `--sf-tag--picture-pull` |
| `--sf-tag--picture-pull` | `calc(var(--sf-space-1/4) - var(--sf-tag--picture-pad))` | `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-tag-color-icon--border-radius` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag.sf-tag--color .sf-tag-color-icon`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-tag-color-icon--height` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-color-icon`: `var(--sf-text-height-1)` | `height` |
| `--sf-tag-color-icon--opacity` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag.sf-tag--color.disabled .sf-tag-color-icon`: `var(--sf-opacity-30)` | `opacity` |
| `--sf-tag-color-icon--width` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-color-icon`: `var(--sf-text-height-1)` | `width`, `margin-inline-start` |
| `--sf-tag-container--background-color` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag .sf-tag-container`: `transparent` | `background-color` |
| `--sf-tag-container--color` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag.sf-tag--color .sf-tag-container`: `var(--sf-tag-color, var(--sf-on-surface))` | `color` |
| `--sf-tag-container--font-family` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-tag-container--font-size` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-tag-container--font-weight` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tag-container--line-height` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-tag-container--padding-inline-end` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-ui-1--space-x)` | `padding-inline-end` |
| `--sf-tag-container--padding-inline-start` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-ui-1--space-x)` | `padding-inline-start` |
| `--sf-tag-count--background-color` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag.sf-tag--default .sf-tag-count`: `transparent` | `background-color` |
| `--sf-tag-count--color` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag.sf-tag--default .sf-tag-count`: `var(--sf-tag-color, var(--sf-on-surface))` | `color` |
| `--sf-tag-count--font-family` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text--family)` | `font-family` |
| `--sf-tag-count--font-size` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-tag-count--font-weight` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tag-count--line-height` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-tag-count--padding-inline-end` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-count`: `var(--sf-space-1/3)` | `padding-inline-end` |

## انظر أيضًا

- [الشارات](/ar/components/feedback/badges/)
- [الصور الرمزية](/ar/components/content/avatars/)
- [الكلمات عنصر الذكية](/ar/smart/content/tags/)
