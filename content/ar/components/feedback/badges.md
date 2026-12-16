---
title: "الشارات"
description: "أبرز عددًا أو حالة بشارة موجزة إلى جوار عنصر آخر."
profile: reference
---

# الشارات

:badge[sf-badge]{value=1.15.1 variant=outline scheme=on-surface size=1/2}

تعرض الشارة حالة قصيرة أو صنف أو عددًا بجوار عنصر. يكمل المحتوى الرئيسي. استخدم زرًا أو مرشحًا أو [تنبيه](/ar/components/feedback/alerts/) لتلك الوظائف. للحصول على حالة بدون نص، استخدم [حالة نقطة](/ar/components/feedback/dot/).

## مثال

:::example {id="components/badges/basic" label="شارة الحالة"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. عش `sf-badge-text` داخل `sf-badge-text-container` داخل `sf-badge`. ضع `sf-icon` اختياري داخل `sf-badge-icon-container`.

- إعطاء `sf-badge` صنف مظهر واحد، صنف لون واحد، وحجم. دون مظهر ولون الطبقات، شارة يستخدم لون النص الثانوي لملء لها. الحجم الافتراضي هو `1/3`.
- ضع النص في `sf-badge-text`. يبقى على سطر واحد ويقتطع مع الإلصاقات عندما تكون المساحة محدودة.
- ضع أيقونة اختيارية قبل النص أو بعده.

فئات شارة إضافية:

- `sf-badge--line-text` يطابق النص المحيط. الشارة تأخذ ارتفاع الخط والرقم يأخذ حجم الخط، دون إعداد حجم منفصل. يشكل رقم واحد دائرة عالية سطر واحد.
- `sf-badge--disabled` أنماط شارة داخل عنصر تحكم تعطيل، مثل بطاقة اختيار أو عنصر القائمة. ويستخدم الألوان المعوقين في كل مظهر.
- `sf-badge--dot` يظهر نقطة على مرساة دون رقم. حجمها يتبع خطوة حجم المرساة.
- `sf-badge-spinner` يستبدل الرمز مع الدوار أثناء العمل في التقدم، والحفاظ على شارة نفس الحجم.

## الأشكال المتاحة

### المظهر

`sf-badge--main`, `sf-badge--tonal`, `sf-badge--outline` • [مرجع الفصل](#الأصناف)

الشارة الافتراضية لديها `neutral` رمادية مهزومة ملء، بما في ذلك عندما لا يتم تعيين صنف المظهر. استخدام `sf-badge--tonal` مع دور أو حالة لصبغ التعبئة. استخدام `sf-badge--outline` لشارة الحدود فقط بجانب عنوان، مثل إصدار أو نوع. يتم حجز ملء `sf-badge--main` الصلبة لعدد الانتباه مع حالة الخطأ (`sf-badge--main sf-badge--error`). مع أي لون آخر، `main` يجعل نغمي.

:::example {id="components/badges/types" label="أشكال الشارات"}
:::

### اللون

`sf-badge--neutral`, `sf-badge--primary`, `sf-badge--secondary` • [مرجع الفصل](#الأصناف)

استخدم دورًا موضوعًا (`sf-badge--neutral` أو `sf-badge--primary` أو `sf-badge--secondary` أو `sf-badge--tertiary` أو `sf-badge--on-surface`) أو حالة (`sf-badge--info` أو `sf-badge--success` أو `sf-badge--warning` أو `sf-badge--error`). اختر حالة بناءً على معناها. لا يوجد دور `on-surface` مظهر نغمي.

:::example {id="components/badges/overview" label="ألوان الشارات بحسب المظهر"}
:::

### ألوان اللوحة

`sf-badge--<hue>` • [المرجع](#الأصناف)

اللون الذي يأتي من البيانات، مثل قسم الكتالوج أو وسم المشروع، خذه فقط من
[اللوحة الثابتة](/ar/guide/colour/palettes/#اللوحة-الثابتة) عبر صنف
الدرجة: `sf-badge--teal` و`sf-badge--pink` و`sf-badge--violet`، ولأي اسم من
الأسماء الستة عشر من `red` إلى `gray`. يضبط الصنف التعبئة بنفسه، وهي الدرجة 50
على درجة التعبئة 24 (`--sf-teal-50--alfa-24`)، ويضبط النص على
`--sf-on-surface`، فتُقرأ الشارة بالطريقة نفسها في السمة الفاتحة والداكنة. لا
تضع في الشارة رمز لون خاصًا بك (`#00838f`)، واترك الحالات، مثل النجاح والخطأ،
لأصناف الحالة: مع صنف الحالة لا تعمل الدرجة. الترميز في تبويب HTML.

:::example {id="components/badges/palette" label="شارات بألوان اللوحة"}
:::

### الحجم

`sf-badge--size-1/3`, `sf-badge--size-1/2`, `sf-badge--size-1` • [مرجع الفصل](#الأصناف)

الأحجام الثلاثة، `sf-badge--size-1/3` و `sf-badge--size-1/2` و `sf-badge--size-1`، هي 24 و 28 و 32 بكسل عالية على كل من سطح المكتب والهواتف. حجم الخط، الحشو، وحجم حجم الرمز معا. في حجم معين، تتوافق شارات `tonal` و `outline` و `main` على نفس الارتفاع. تطابق حجم عناصر التحكم المحيطة. بالنسبة إلى عداد مكون من رقم واحد، أضف `sf-badge--figure` لجعل عرضه مساوياً لارتفاعه وإنشاء دائرة.

:::example {id="components/badges/sizes" label="أحجام الشارات"}
:::

يستخدم النص `--sf-space-1/2` من الحشو من الحافة: 12 بكسل على سطح المكتب و 8 بكسل على الهواتف، بعد مقياس التباعد. يحتوي متغير `sf-badge--tight` المدمج على حشوة خاصة به.

:::example {id="components/badges/tight" label="شارات عادية ومصغّرة"}
:::

### ضمن سطر النصّ

`sf-badge--line-1/2`, `sf-badge--line-1`, `sf-badge--line-2` • [مرجع الفصل](#الأصناف)

`sf-badge--line-1/2` و `sf-badge--line-1` و `sf-badge--line-2` محاذاة شارة مع النص في خطوة حجم المقابلة. الشارة يأخذ ارتفاع الخط، والتسمية يستخدم حجم الخط خطوة واحدة أصغر مع عدم وجود الحشو العمودي إضافية. هذا يحافظ على ارتفاع صفوف الجدول وصفوف الحقول.

:::example {id="components/badges/line" label="شارة ضمن سطر النصّ"}
:::

### الأيقونات

أيقونة في `sf-badge-icon-container` تقع في بداية أو نهاية الشارة المنطقية وتأخذ حجمها ولونها. قم بتزويد النص الكامل في `sr-only` للشارات الخاصة بالرموز فقط والعد المختصر. مع `sf-badge--icon-only`، تصبح الشارة مربعة وتظهر الرمز فقط. النص المخفي يوفر اسمها.

:::example {id="components/badges/icons" label="شارات بأيقونات"}
:::

### شارة مثبّتة بعنصر

ضع عدادًا أو نقطة داخل مرساة. تضع Framework تلقائيًا، دون وجود أدوات مساعدة لتحديد المواقع. استخدم `sf-avatar` أو `sf-icon-button` أو غلاف `sf-badge-anchor` حول رمز أو أي عنصر آخر. يجب أن تكون الشارة طفلًا مباشرًا للمرساة:

```html
<span class="sf-badge sf-badge--anchored" data-count="3"></span>
```

يقع مركز الشارة في الطرف العلوي من المرساة (يمين النص من اليسار إلى اليمين، يسارًا في نص من اليمين إلى اليسار). على مرساة مستديرة يجلس على محيط عند 45 درجة، على مرساة مستديرة في النقطة المقابلة من قوس الزاوية، وعلى مرساة مربعة في الزاوية نفسها. تتداخل الشارة مع المرساة وتمتد إلى ما وراءها بنصف حجمها على الأكثر. يبقى مؤشر حالة الصورة الرمزية في النهاية السفلية.

:::example {id="components/badges/anchored" label="شارة مثبّتة بعنصر"}
:::

التفاف رمز في `sf-badge-anchor`. النص الجراف هو الرباط الخاص به، لذلك احتفظ بالشارة خارج `sf-icon`. اختر `sf-badge-anchor--size-1/3` أو `--size-1/2` أو `--size-1` أو `--size-2` أو `--size-3` (الافتراضي `1`). اختر `sf-badge-anchor--square` (افتراضي) أو `--rounded` (نصف قطر زاوية التحكم) أو `--round`. يمكن لنفس المجمع تثبيت عنصر الحزمة.

:::example {id="components/badges/anchor-wrapper" label="حاوية الأيقونة"}
:::

| السمة | السلوك |
|:---|:---|
| `data-count` | عدد صحيح. صفر (`0`), فارغ, أو قيمة سالبة يخفي شارة. |
| `data-dot` | النقطة بدون رقم تشير إلى شيء جديد. يظهر عندما يكون `data-count` غائبًا. |
| `data-cap` | العتبة الافتراضية إلى `99`. تظهر الأعداد الأكبر كـ `99+`. |
| `data-label` | صياغة مخصصة. بالنسبة للنقطة، قم بتزويد ما يعادلها بالنص. لحساب، استمارات الجمع منفصلة مع `\|` واستخدام `{count}` للرقم، كما هو الحال في `{count} request\|{count} requests`. |

يلاحظ البرنامج النصي `SF.AnchoredBadge` الشارات، بما في ذلك تلك التي تمت إضافتها أو تغييرها لاحقًا. تحتاج الصفحة فقط إلى تحديث السمات. استخدم `SF.AnchoredBadge.init(scope)` لمعالجة شجرة فرعية على الفور أو `update(badge)` لشارة واحدة. يعمل برنامج نصي واحد لكل صفحة بغض النظر عن عدد العناصر التي يتم تحميلها. يقوم بتحديث اسم المالك فقط عند الضرورة ويتجنب إلحاق العبارة مرتين.

تحدد خطوة حجم المرساة حجم الشارة:

| خطوة حجم مرساة | عداد | دوت | خاتم |
|:---|:---|:---|:---|
| `1/4`, `1/3` | كما هو موضح a نقطة | 6px و | 1px |
| `1/2` | كما هو موضح a نقطة | 8px 8 بكسل | 2px و |
| `1` | 16px عالية | 12px 12 بكسل | 2px و |
| `2` | 16px عالية | 12px 12 بكسل | 2px و |
| `3` | 16px عالية | 16 بكسل | 2px و |

تفترض القيم حجم خط الجذر 16 بكسل. يستخدم زر الرمز أو المجمع خطوة `--size-N`. تستخدم الآفاتار في `1/4` أو `1/3` أو `--line-1/2` أو `--line-1` خطوة مرساة `1/3`. تستخدم الآفاتار في `1/2` أو `--line-2` `1/2`. على `1/3` و `1/2` تظهر المراسي رقمًا كنقطة، مع العد الدقيق باسمها وتلميح الأدوات الخاص بها. الأرقام تستخدم ثلاثة أرقام أرقام في شكلين:

يستخدم العداد أو النقطة الثابتة دائمًا دور لون الخطأ لجذب الانتباه. في كلا السمتين، يستخدم `--sf-error` للتعبئة و `--sf-on-error` للأرقام. فئات ألوان الشارة ليس لها أي تأثير على الشارات المثبتة.

حلقة تفصل الشارة عن مرساة ويطابق السطح تحتها. `--sf-badge-ring-color` صريح له الأسبقية. وإلا فإن الحلقة تستخدم لون سطح Framework المرتفع من القائمة المنسدلة أو قائمة السياق أو القائمة الفرعية أو لوحة قائمة المشرف أو الدرج أو popover أو مشروط أو نخب. يعود إلى سطح الصفحة، `--sf-surface-page`. هذا يعمل في كل من الموضوعات الخفيفة والظلام.

تقدم العناصر الذكية [الصورة الرمزية](/ar/smart/content/avatar/) و [الأيقونات](/ar/smart/content/icons/) و [أزرار الأيقونات](/ar/smart/actions/icon-buttons/) شارات مثبتة من `badge-count` و `badge-dot` و `badge-cap` و `badge-label`. في [قائمة السكك الحديدية](/ar/components/navigation/menu/#العدّادات-والمسارات)، ينتقل عدد الصف إلى رمزه.

## إمكانية الوصول

- الشارة عبارة عن نص غير تفاعلي. ليس لها دور ولا تتلقى التركيز.
- نقل المعنى في النص، مع اللون كتعزيز.
- إخفاء الرموز الزخرفية مع `aria-hidden="true"`. للحصول على شارة رمز فقط أو اختصار مثل "99 — "، وضع النص الكامل في `sr-only` وإخفاء الجزء المرئي من قارئات الشاشة.
- إعطاء سياق التهم، مثل "3 رسائل جديدة". استخدم النص المجاور أو `sr-only`.
- توفر الشارة المثبتة ملصقًا خاصًا بها. يتم إخفاء الأرقام والنقطة من قارئات الشاشة، ويتم إلحاق العبارة بـ `aria-label` للمرساة أو الرابط أو الزر المرفق بها، كما هو الحال في "Alex Morgan، 3 unread". تعلن النقطة عن "جديد". يتضمن الاسم الذي يمكن الوصول إليه دائمًا العد الدقيق، حتى عندما تظهر الشارة `99+`.
- إذا تغيرت القيمة أثناء وجود المستخدم على الصفحة، فاستخدم `aria-live` أو `role="status"` في المنطقة المحيطة للإعلان عنها.

## الأصناف

| الدور | الأصناف |
|:---|:---|
| بلوك | `sf-badge` |
| أجزاء | `sf-badge-anchor`, `sf-badge-anchor--round`, `sf-badge-anchor--rounded`, `sf-badge-anchor--size-1`, `sf-badge-anchor--size-1/2`, `sf-badge-anchor--size-1/3`, `sf-badge-anchor--size-2`, `sf-badge-anchor--size-3`, `sf-badge-anchor--square`, `sf-badge-anchored-text`, `sf-badge-divider`, `sf-badge-icon-container`, `sf-badge-spinner`, `sf-badge-text`, `sf-badge-text-container`, `sf-badge-value`, `sf-badge-value-label` |
| المعدّلات | `sf-badge--anchored`, `sf-badge--disabled`, `sf-badge--dot`, `sf-badge--error`, `sf-badge--figure`, `sf-badge--icon-only`, `sf-badge--info`, `sf-badge--line-1`, `sf-badge--line-1/2`, `sf-badge--line-2`, `sf-badge--line-text`, `sf-badge--main`, `sf-badge--neutral`, `sf-badge--on-surface`, `sf-badge--outline`, `sf-badge--primary`, `sf-badge--secondary`, `sf-badge--success`, `sf-badge--tertiary`, `sf-badge--tight`, `sf-badge--tonal`, `sf-badge--warning` |
| الأحجام والأحجام | `sf-badge--size-1`, `sf-badge--size-1/2`, `sf-badge--size-1/3` |

هذه الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

استخدم هذه المتغيرات لتخصيص المكوّن. مثل السمات، تكون أسمائهم مستقرة. تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير. يترك Framework هذه المتغيرات غير محددة، بحيث يمكنك تعيينها على المكوّن نفسه (`.sf-badge`) أو أي سلف. أنها نمط حالة الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تظل تلك الحالات مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-badge-background-color` | ملء شارة. يتفوق على صنف هوى `sf-badge--<hue>`، والذي يستخدم لهجة 50 في خطوة ملء 24. | `var(--sf-surface-container)` (يختلف حسب المظهر والمخطط والحالة واللون) |
| `--sf-badge-color` | النص ولون الأيقونة. يتخطى صنف اللون `sf-badge--<hue>`، التي تستخدم `--sf-on-surface`. | `var(--sf-on-surface)` (يختلف حسب المظهر والمخطط والحالة واللون) |
| `--sf-badge-border-color` | لون الحدود، مرئي عندما يكون للحدود عرض. في الراحة، تستخدم الحافة النغمية الافتراضية لون الرسم فقط على الأسطح التي تتطلب حافة، مثل السطح العكسي. العرض الافتراضي لـ 0 يخفيها. | `var(--sf-on-neutral-container-graphic)` (يختلف حسب المظهر والمخطط والحالة) |
| `--sf-badge-border-width` | عرض الحدود من جميع الجوانب، بطول. تتناسب الحدود مع أبعاد الشارة عن طريق تقليل الحشوة، لذلك فإن الشارات بنفس الحجم لها نفس الارتفاع مع أو بدون حدود. | `0` (يختلف حسب المظهر) |
| `--sf-badge-radius` | نصف قطر الزاوية | `var(--sf-radius-circle)` |
| `--sf-badge-padding-inline` | الحشوة النصية المضمنة الافتراضية إلى `--sf-space-1/2` في كل حجم. يستخدم `sf-badge--tight` (`sf-badge tight`) `--sf-space-1/3`. تستخدم الأرقام الفردية والعدادات المستندة إلى فئتها `--sf-space-1/4` للبقاء دائريًا. تستخدم شارة الأيقونة فقط (`sf-badge--icon-only`) الحشوة العمودية على جميع الجوانب للبقاء مربعة. | `var(--sf-space-1/2)` (يختلف حسب الحجم والضيق) |
| `--sf-badge-padding-block` | الحشو فوق وتحت النص. | `var(--sf-ui-1/3--space-y-tightness-low)` (يختلف حسب الحجم) |
| `--sf-badge-gap` | الفجوة بين الرمز والنص. بالنسبة إلى شارة تحمل اسمًا وقيمة، هذه هي المساحة الموجودة على جانبي الفاصل، والمحددة على `--sf-space-1/3`. | `var(--sf-space-1/4)` |
| `--sf-badge-ring-color` | لون الحلقة التي تفصل الشارة عن الرمز أو الرمز أو مرساة زر الأيقونة. تطابق السطح تحت المرساة. توفر أسطح Framework (القائمة والقوائم والأدراج والنماذج والنخب) هذه القيمة. اضبطها على الأسطح المخصصة. | `var(--sf-surface-place)` |
| `--sf-badge-divider-color` | فاصل من بكسل واحد بين الاسم والقيمة في شارة واحدة ("sf-wizard  —  1.5.3"). يستخدم لون حدود الشارة للشارات الموضحة و `--sf-outline` للشارات المملوءة. | `var(--sf-outline)` (يختلف حسب المظهر والمخطط والحالة) |

```css
.sf-badge {
  --sf-badge-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تضبطها والأجزاء المكوّنة تقرأها. قد تتغير أسماءها وتنفيذها في أي إصدار، لذلك تجنب تعيينها في أنماط المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-badge`). حيث لا يتم سرد أي افتراضي، فقط المُعدِّلات تحدد المتغير.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:---|:---|:---|
| `--sf-badge--anchor-border` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-avatar > .sf-badge--anchored`: `var(--sf-avatar--border-top-width, var(--sf-a0))` | `--sf-badge--anchored-inset`, `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchor-radius` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-avatar > .sf-badge--anchored`: `var(--sf-avatar--border-top-right-radius, var(--sf-avatar-radius, var(--sf-radius-circle)))` | `--sf-badge--anchored-inset` |
| `--sf-badge--anchored-count` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-badge.sf-badge--anchored`: `var(--sf-micro--count-1)` | `--sf-badge--anchored-size` |
| `--sf-badge--anchored-dot` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-badge.sf-badge--anchored`: `var(--sf-micro--point-1)` | `--sf-badge--anchored-size`, `--sf-badge--anchored-max`, `--sf-dot-item--size` |
| `--sf-badge--anchored-font-size` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-badge.sf-badge--anchored`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-badge--anchored-inset` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-badge.sf-badge--anchored`: `calc(min(var(--sf-badge--anchor-radius), 50% + var(--sf-badge--anchor-border)) * 0.29289)` | `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchored-max` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-badge.sf-badge--anchored`: `none` | `max-width`, `max-inline-size` |
| `--sf-badge--anchored-padding` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-badge.sf-badge--anchored`: `var(--sf-a4)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-badge--anchored-size` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-badge.sf-badge--anchored`: `var(--sf-badge--anchored-count)` | `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `line-height` |
| `--sf-badge--background-color` | `var(--sf-badge-background-color, var(--sf-surface-container))` | `background-image`, `background-color`, `--sf-dot-item--background-color` |
| `--sf-badge--border-bottom-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-bottom`, `padding-block-end`, `border-bottom-width`, `--sf-badge--line-box` |
| `--sf-badge--border-color` | `var(--sf-badge-border-color, transparent)` | `--sf-badge--divider-color`, `border-color` |
| `--sf-badge--border-inline-end-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-badge--border-inline-start-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-badge--border-style` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-badge--outline`: `solid` | `border-style` |
| `--sf-badge--border-top-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-top`, `padding-block-start`, `border-top-width`, `--sf-badge--line-box` |
| `--sf-badge--color` | `var(--sf-badge-color, var(--sf-on-surface))` | `--sf-badge--value-color`, `--sf-icon--color`, `--sf-badge-text--color`, `--sf-badge--divider-color`, `color` |
| `--sf-badge--divider-color` | `var(--sf-badge-divider-color, var(--sf-outline))` | `background-color` |
| `--sf-badge--font-size` | `var(--sf-text-size-1/3)` | `font-size`, `--sf-icon--font-size`, `--sf-badge-text--font-size` |
| `--sf-badge--gap` | `var(--sf-badge-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-badge--line-1` | `var(--sf-c2)` | `--sf-badge--line-height` |
| `--sf-badge--line-box` | `calc(var(--sf-badge--line-height) - max(var(--sf-a0), calc(var(--sf-badge--border-top-width) - var(--sf-badge--padding-block))) - max(var(--sf-a0), calc(var(--sf-badge--border-bottom-width) - var(--sf-badge--padding-block))))` | `line-height`, `--sf-badge-text--line-height` |
| `--sf-badge--line-height` | `var(--sf-badge--line-1/3)` | `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge-spinner--size` |
| `--sf-badge--min-size` | `calc(var(--sf-badge--line-height) + 2 * var(--sf-badge--padding-block))` | `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-badge--padding-block` | `var(--sf-badge-padding-block, var(--sf-badge--space-y-1/3))` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge--padding-inline-start`, `--sf-badge--padding-inline-end` |
| `--sf-badge--padding-inline-end` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-end` |
| `--sf-badge--padding-inline-start` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-start` |
| `--sf-badge--ring` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-badge.sf-badge--anchored`: `var(--sf-badge-ring-color, var(--sf-badge--surface, var(--sf-surface-place)))` | `box-shadow`, `outline` |
| `--sf-badge--ring-fill` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-badge.sf-badge--anchored`: `var(--sf-surface-place-fill, transparent)` | `box-shadow` |
| `--sf-badge--ring-width` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-badge.sf-badge--anchored`: `var(--sf-micro--ring-1)` | `box-shadow`, `outline` |
| `--sf-badge--side-room` | `var(--sf-space-1/2)` | `--sf-badge--padding-inline-end`, `--sf-badge--padding-inline-start` |
| `--sf-badge--side-tight` | `var(--sf-space-1/3)` | `--sf-badge--side-room` |
| `--sf-badge--space-y-1` | `var(--sf-a4)` | `--sf-badge--padding-block` |
| `--sf-badge--text-max` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-badge:has(> .sf-badge-divider)`: `var(--sf-measure-28)` | `max-width`, `max-inline-size` |
| `--sf-badge--tonal-edge` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-badge:where(.sf-badge--tonal, .sf-badge--main:not(.sf-badge--error):not(.sf-badge--danger), :not(.sf-badge--main):not(.sf-badge--tonal):not(.sf-badge--outline)):is(.sf-badge--neutral, .sf-badge--on-surface)`: `var(--sf-on-neutral-container-graphic)` | `--sf-badge--border-color` |
| `--sf-badge--value-color` | `var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-anchor--radius` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-badge-anchor`: `var(--sf-radius-square)` | `--sf-badge--anchor-radius` |
| `--sf-badge-spinner--size` | `var(--sf-text-size-1/3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-badge-text--color` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-badge.sf-badge--tonal .sf-badge-text`: `var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-text--font-size` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-badge--size-1 .sf-badge-text`: `var(--sf-badge--font-size)` | `font-size` |
| `--sf-badge-text--line-height` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-badge--size-1 .sf-badge-text`: `var(--sf-badge--line-box)` | `line-height` |

## انظر أيضًا

- [مؤشّر الحالة](/ar/components/feedback/dot/)
- [التنبيهات](/ar/components/feedback/alerts/)
- [شارات عنصر الذكية](/ar/smart/feedback/badges/)
