---
title: "الصور الرمزية"
description: "مثّل المستخدم بصورته أو الأحرف الأولى من اسمه أو أيقونة، واعرض حالته عند الحاجة."
profile: reference
---

# الصور الرمزية

:badge[sf-avatar]{variant=outline scheme=on-surface size=1/2} :badge[1.12.2]{variant=outline scheme=on-surface size=1/2}

تساعد الصورة الرمزية المستخدمين على التعرف على شخص أو منظمة أو كائن نظام من خلال صورته أو الأحرف الأولى أو الأيقونة. إنه يمثل هوية. لفه في رابط أو زر لجعله تفاعليًا.

## مثال

:::example {id="components/avatars/overview" label="صور رمزية بجوار الأسماء"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى من الترميز: عنصر مع صنف الكتلة `sf-avatar`، متغير المحتوى، وصنف الحجم (`sf-avatar--size-1`).

- استخدم أحد أنواع المحتوى الثلاثة: صورة `<img class="sf-avatar-image">`، الأحرف الأولى مع `sf-avatar--text`، أو رمز `sf-icon` مع `sf-avatar--placeholder`.
- يقوم المكوّن بتعيين الحجم والشكل والألوان. استخدم أدوات المساعدة `flex items-cross-center content-main-center` لتركيز المحتوى.
- إذا كان اسم مرئي يرافق الصورة الرمزية، فقم بإخفاء الصورة الرمزية من التقنيات المساعدة (`aria-hidden="true"` على الصورة الرمزية و `alt=""` في الصورة).
- اجعل الصورة الرمزية رابطًا أو زرًا فقط عندما تتنقل أو تنفذ إجراءً، مثل فتح ملف تعريف: `<a class="sf-avatar">` أو `<button class="sf-avatar">`.

## الأشكال المتاحة

### المحتوى

`sf-avatar--text`, `sf-avatar--placeholder` • [المرجع](#الأصناف)

الصورة تجعل التعرف على الشخص أسهل. استخدم الأحرف الأولى (`sf-avatar--text`) عندما تعرف الاسم ولكن ليس لديك صورة. استخدم رمزًا (`sf-avatar--placeholder`) لضيف أو كائن غير معروف. الأحرف الأولى والرموز تستخدم ملء محايد.

:::example {id="components/avatars/content" label="صورة وأحرف أولى وأيقونة"}
:::

### الحجم

يعمل مقياس `1/4` و`1/3` و`1/2` و`1` و`2` و`3` على محاذاة الصور الرمزية مع عناصر التحكم من نفس الحجم. اختر حجمًا استنادًا إلى الكثافة: `1/2` أو `1` لقائمة أو جدول و`2` أو `3` لبطاقة ملف تعريف.

:::example {id="components/avatars/sizes" label="أحجام الصور الرمزية"}
:::

### مطابقة ارتفاع السطر

`sf-avatar--line-1/2`, `sf-avatar--line-1`, `sf-avatar--line-2` • [المرجع](#الأصناف)

استخدم `sf-avatar--line-1/2` أو `sf-avatar--line-1` أو `sf-avatar--line-2` بدلاً من صنف الحجم لمطابقة ارتفاع سطر النص بنفس الحجم. يعمل هذا داخل جملة أو تعليق أو خلية جدول.

:::example {id="components/avatars/line" label="صورة رمزية بارتفاع سطر النصّ"}
:::

### الشكل

`sf-avatar--square` • [المرجع](#الأصناف)

استخدم دائرة لشخص. استخدم `sf-avatar--square` لتقريب الزوايا بنصف قطر التحكم للمنظمات والتطبيقات والكائنات الأخرى حيث تكون صورة الملف الشخصي الدائري مضللة.

:::example {id="components/avatars/shapes" label="صور رمزية دائرية ومربّعة"}
:::

### الحالة

`sf-online-indicator--online`, `sf-online-indicator--offline` • [المرجع](#الأصناف)

يظهر مؤشر `sf-online-indicator` في الزاوية التوافر: `sf-online-indicator--online` عبر الإنترنت و `sf-online-indicator--offline` دون اتصال. تحدد شارة `sf-avatar-badge sf-avatar-badge--company` مؤسسة مرتبطة. تطابق المؤشر وحجم الشارة (`--size-1/4` من خلال `--size-3`) مع حجم الصورة الرمزية. ضعها مع `relative` على الصورة الرمزية و `absolute bottom-0 inline-end-0` على المؤشر. ينقل المؤشر الحالة من خلال اللون وحده ويتم إخفاء الصورة الرمزية عن التقنيات المساعدة. أضف نصًا مرئيًا مثل "Bell"

:::example {id="components/avatars/status" label="الحالة"}
:::

### العدّاد والنقطة

ضع عدد غير مقروء أو نقطة عنصر جديد مباشرة داخل الصورة الرمزية. استخدم `<span class="sf-badge sf-badge--anchored" data-count="3"></span>`أو نفس العنصر مع `data-dot`كطفل مباشر من `sf-avatar`. ال Framework يضعها تلقائيًا. يقع مركز الشارة في الطرف العلوي من الصورة الرمزية (يمين في نص من اليسار إلى اليمين، يسار في نص من اليمين إلى اليسار). على الصورة الرمزية المستديرة يجلس على محيط عند 45 درجة ؛ على مربع `sf-avatar--square` الصورة الرمزية يجلس في نقطة معادلة على الزاوية المستديرة. يبقى مؤشر الحالة في الطرف السفلي بحيث يظل كلاهما مرئيًا.

:::example {id="components/avatars/badge-sizes" label="العدد والنقطة"}
:::

حجم شارة يعتمد على حجم الصورة الرمزية.

| حجم الصورة الرمزية | العد | دوت | خاتم |
|:---|:---|:---|:---|
| `sf-avatar--size-1/4`, `--size-1/3`, `--line-1/2`, `--line-1` | كما هو مبين a نقطة | 6px و | 1px |
| `sf-avatar--size-1/2`, `--line-2` | كما هو مبين a نقطة | 8px 8 بكسل | 2px و |
| `sf-avatar--size-1` | 16px عالية | 10px و | 2px و |
| `sf-avatar--size-2` | 20px عالية | 12px 12 بكسل | 2px و |
| `sf-avatar--size-3` | 24px عالية | 14px 14 بكسل | 2px و |

تفترض القيم حجم خط جذر 16 بكسل. تظهر الصور الرمزية الصغيرة (`1/4`، `1/3`، `1/2`) نقطة لأن الأرقام يصعب قراءتها. يحتفظ الاسم وتلميح الأدوات اللذين يمكن الوصول إليهما بالعد. رقم واحد يناسب في دائرة. رقمان أو ثلاثة أرقام توسع الشارة أفقيا. القيم فوق `data-cap` (الافتراضي `99`) تعرض ك `99+`.

:::example {id="components/avatars/badge-kinds" label="قيمة عتبة مع نقطة"}
:::

الأرقام والنقاط مخفية عن التقنيات المساعدة. يرفق النص الشارة عبارة مترجمة إلى الصورة الرمزية `aria-label`على سبيل المثال "ليلى بدر، 3 غير مقروءة" أو "ليلى بدر، جديدة". تتبع تسميات العد قواعد الجمع للغة الصفحة لقيم مثل 1 و 3 و 5 و 21 و 101 و 120. يتضمن الاسم دائمًا العد الدقيق: إذا تم عرض الشارة `99+`، لا يزال الاسم يمكن أن يقول "ليلى بدر، 120 غير مقروءة". في `0`، شارة يختفي ويعود الاسم الأصلي. تخصيص الصياغة مع `data-label`. انظر [شارة على مرساة](/ar/components/feedback/badges/#شارة-مثبّتة-بعنصر).

حلقة في لون السطح المحيط تفصل الشارة عن الصورة الرمزية. على الأسطح Framework المرتفعة، بما في ذلك القوائم المنسدلة وقوائم السياق والقوائم الفرعية ولوحات قائمة المشرف والأدراج والبوب أوفر والحوارات المشروطة والنخب، تتطابق الحلقة تلقائيًا مع السطح في أي موضوع. تعيين `--sf-badge-ring-color` لسطح مخصص.

### التسمية

استخدم `sf-avatar-label-group` لوضع اسم (`sf-avatar-label-group-title`) وسطر ثان (`sf-avatar-label-group-text`) بجوار الصورة الرمزية داخل `sf-avatar-label-group-container`. طابق حجم المجموعة `sf-avatar-label-group--size-*` بحجم الصورة الرمزية لتنسيق النص والتباعد.

:::example {id="components/avatars/label" label="صورة رمزية مع تسمية"}
:::

### المجموعة

`sf-avatar-group--size-xs` • [المرجع](#الأصناف)

استخدم `sf-avatar-group` لمجموعة من المشاركين. تتداخل الـ Avatars داخل `sf-avatar-group-avatars`. اضبط التداخل مع `sf-avatar-group--size-xs` أو `--size-sm` أو `--size-md`. أضف غلاف `sf-add-button` حول زر رمز المخطط التفصيلي لإنهاء المجموعة بإجراء إضافة.

:::example {id="components/avatars/group" label="مجموعات الصور الرمزية"}
:::

### البطاقة

`sf-avatar-card--square`, `sf-avatar-card--portrait` • [المرجع](#الأصناف)

استخدم `sf-avatar-card` لإظهار صورة كبيرة تحمل اسمًا (`sf-avatar-card-title`) وسطرًا من النص (`sf-avatar-card-row`) أسفله. استخدم `sf-avatar-card--square` لصورة 1: 1 و `sf-avatar-card--portrait` لـ 9: 16. تعيين المرافق سطح البطاقة والحشو.

:::example {id="components/avatars/cards" label="البطاقة"}
:::

### لون الأحرف الأولى

بالنسبة للأحرف الأولى فقط، استخدم `.sf-avatar--text.sf-hue-<name>` مع أي من الأشكال الستة عشر [لوحة ثابتة](/ar/guide/colour/palettes/#اللوحة-الثابتة). تأتي التعبئة الصامتة والمقدمة المقروءة من أدوار `--sf-hue-container` و `--sf-on-hue-container` في أي موضوع. الصور والعناصر النائبة تحافظ على مظهرها، و `--sf-avatar-background-color` و `--sf-avatar-color` تحتفظ بالأولوية. انظر صفحة [الصورة الرمزية الذكية](/ar/smart/content/avatar/#لون-الأحرف-الأولى) لاختيار لون من اسم على الخادم.

:::example {id="components/avatars/tones" label="ثمانية ألوان للأحرف الأولى"}
:::

## الحالات

### التركيز

يظهر رابط الصورة الرمزية `a.sf-avatar` وزر الصورة الرمزية `button.sf-avatar` حدودًا رقيقة على الحوامة وحلقة تركيز على `:focus-visible` عند علامة التبويب للمستخدمين. يستخدم المثال `focus-visible`، الذي يتعامل معه CSS مثل `:focus-visible`.

:::example {id="components/avatars/state-focus" label="رابط الصورة الرمزية عند التركيز عليه"}
:::

## إمكانية الوصول

- إعطاء صورة ذات مغزى وصفية `alt`. إذا ظهر الاسم بجواره، فاستخدم `alt=""`.
- إخفاء الأحرف الأولى والرموز والمؤشرات والشارات من التقنيات المساعدة عندما ينقل النص المجاور معناها بالفعل.
- نقل الحالة في النص وكذلك من خلال لون المؤشر. على سبيل المثال، اكتب «متصل الآن» بجوار الصورة الرمزية أو قم بتضمينها في اسم الرابط الذي يمكن الوصول إليه.
- إعطاء رابط الصورة الرمزية اسم متاح لقارئات الشاشة مع `aria-label` أو نص مرئي، مثل "الملف الشخصي: ليلى بدر".
- استخدم `role="group"` مع اسم المجموعة والعد، مثل "المشاركون: 3". أعط كل صورة `role="img"` واسم المشارك في `aria-label`، كما يفعل المكوّن الذكي.
- يستخدم المؤشر والشارة ومجموعة المجموعة الموضع المنطقي والمرآة في التخطيطات من اليمين إلى اليسار.

## الأصناف

**`sf-avatar`**

| البند | الأصناف |
|:---|:---|
| بلوك | `sf-avatar` |
| أجزاء | `sf-avatar-anchor`, `sf-avatar-badge`, `sf-avatar-badge--company`, `sf-avatar-badge--size-1`, `sf-avatar-badge--size-1/2`, `sf-avatar-badge--size-1/3`, `sf-avatar-badge--size-1/4`, `sf-avatar-badge--size-2`, `sf-avatar-badge--size-3`, `sf-avatar-badge--verified`, `sf-avatar-badge-glyph`, `sf-avatar-badge-plate`, `sf-avatar-card`, `sf-avatar-card--portrait`, `sf-avatar-card--square`, `sf-avatar-card-content`, `sf-avatar-card-image`, `sf-avatar-card-initials`, `sf-avatar-card-placeholder`, `sf-avatar-card-placeholder--text`, `sf-avatar-card-portrait`, `sf-avatar-card-row`, `sf-avatar-card-square`, `sf-avatar-card-title`, `sf-avatar-group`, `sf-avatar-group-avatars`, `sf-avatar-group-list`, `sf-avatar-group-list-item`, `sf-avatar-group-list-name`, `sf-avatar-group-more`, `sf-avatar-image`, `sf-avatar-label-group`, `sf-avatar-label-group--size-1`, `sf-avatar-label-group--size-1/2`, `sf-avatar-label-group--size-1/3`, `sf-avatar-label-group--size-1/4`, `sf-avatar-label-group--size-2`, `sf-avatar-label-group--size-3`, `sf-avatar-label-group-container`, `sf-avatar-label-group-text`, `sf-avatar-label-group-title`, `sf-avatar-text` |
| المعدّلات | `sf-avatar--expressive`, `sf-avatar--line-1`, `sf-avatar--line-1/2`, `sf-avatar--line-2`, `sf-avatar--picture`, `sf-avatar--placeholder`, `sf-avatar--square`, `sf-avatar--text` |
| الأحجام والأحجام | `sf-avatar--size-1`, `sf-avatar--size-1/2`, `sf-avatar--size-1/3`, `sf-avatar--size-1/4`, `sf-avatar--size-2`, `sf-avatar--size-3` |

**`sf-online-indicator`**

| البند | الأصناف |
|:---|:---|
| بلوك | `sf-online-indicator` |
| المعدّلات | `sf-online-indicator--away`, `sf-online-indicator--online` |
| الأحجام والأحجام | `sf-online-indicator--size-1`, `sf-online-indicator--size-1/2`, `sf-online-indicator--size-1/3`, `sf-online-indicator--size-1/4`, `sf-online-indicator--size-2`, `sf-online-indicator--size-3` |

**`sf-add-button`**

| البند | الأصناف |
|:---|:---|
| بلوك | `sf-add-button` |

هذه الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات هي واجهة التصميم العامة للمكون. تتطلب إعادة التسمية والإزالة إشعارًا مسبقًا في سجل التغيير، تمامًا مثل تغييرات السمة. يتركها Framework غير محددة، حتى تتمكن من تحديدها على المكوّن (`.sf-avatar`) أو أي سلف. أنها نمط حالة الراحة. تحوم، والتركيز، والضغط، والمعاقين، وأنماط الخطأ الأسبقية للحفاظ على تلك الحالات مرئية.

| المتغيّر | الوصف | افتراضي |
|:---|:---|:---|
| `--sf-avatar-background-color` | املأ الحروف الأولى أو العنصر النائب. صورة تغطي ذلك. | `var(--sf-surface-container)`، اعتمادا على البديل |
| `--sf-avatar-color` | لون الأحرف الأولى ورمز العنصر النائب. | `var(--sf-on-surface-variant)` |
| `--sf-avatar-border-color` | يستريح لون الحدود. تحوم له لونه الخاص. | `transparent` |
| `--sf-avatar-border-width` | الحدود العرض من جميع الجوانب. | `var(--sf-px)` |
| `--sf-avatar-radius` | نصف قطر الزاوية لكل من المتغيرات المستديرة والمربعة. | `var(--sf-radius-circle)`، اعتمادا على البديل |

```css
.sf-avatar {
  --sf-avatar-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تحددها والأجزاء المكوّنة تقرأها. قد تتغير أسماءها وهيكلها في أي إصدار، لذلك تجنب وضعها في المشاريع. تأتي الافتراضات من القواعد الأساسية (`.sf-avatar` و `.sf-online-indicator` و `.sf-add-button`). فقط المُعدِّلات تحدد المتغيرات بدون قيمة أساسية.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-avatar--background-color` | `var(--sf-avatar-background-color, transparent)` | `background-color` |
| `--sf-avatar--border-bottom-left-radius` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-end-start-radius` |
| `--sf-avatar--border-bottom-right-radius` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-end-end-radius` |
| `--sf-avatar--border-bottom-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-bottom-width` |
| `--sf-avatar--border-color` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.disabled .sf-avatar`: `transparent` | `outline`, `border-color` |
| `--sf-avatar--border-inline-end-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-inline-end-width` |
| `--sf-avatar--border-inline-start-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-inline-start-width` |
| `--sf-avatar--border-style` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `:is(button, a).sf-avatar:not(:disabled):not(.disabled):hover`: `solid` | `border-style` |
| `--sf-avatar--border-top-left-radius` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-start-start-radius` |
| `--sf-avatar--border-top-right-radius` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-start-end-radius` |
| `--sf-avatar--border-top-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-top-width` |
| `--sf-avatar--border-width` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `:is(button, a).sf-avatar:not(:disabled):not(.disabled):hover`: `var(--sf-px)` | `border-width` |
| `--sf-avatar--color` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar--text:is(.sf-hue-red, .sf-hue-orange, .sf-hue-amber, .sf-hue-yellow, .sf-hue-lime, .sf-hue-green, .sf-hue-teal, .sf-hue-cyan, .sf-hue-sky, .sf-hue-blue, .sf-hue-indigo, .sf-hue-violet, .sf-hue-purple, .sf-hue-pink, .sf-hue-brown, .sf-hue-gray, .sf-hue-primary, .sf-hue-secondary, .sf-hue-tertiary)`: `var(--sf-avatar-color, var(--sf-on-hue-container))` | `color` |
| `--sf-avatar--font-size` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar--size-1`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-avatar--glyph-size` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar .sf-icon`: `calc(var(--sf-b2)
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c2) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c6) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c8) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-d1) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-d3) + var(--sf-a1)) * 1000, var(--sf-a4)))` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-avatar--height` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar--size-1`: `var(--sf-ui-1--control-height)` | `height` |
| `--sf-avatar--line-height` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar--size-1`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-avatar--square-radius` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar--square`: `var(--sf-radius--ui)` | `--sf-avatar--border-bottom-right-radius`, `--sf-avatar--border-bottom-left-radius`, `--sf-avatar--border-top-right-radius`, `--sf-avatar--border-top-left-radius` |
| `--sf-avatar--width` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar--size-1`: `var(--sf-ui-1--control-height)` | `width`, `--sf-avatar--glyph-size`, `background-size` |
| `--sf-avatar-badge--border` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `border-color` |
| `--sf-avatar-badge--border-color` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-surface-place)` | `border-color` |
| `--sf-avatar-badge--border-end-end-radius` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-avatar-badge--border-end-start-radius` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-avatar-badge--border-start-end-radius` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-avatar-badge--border-start-start-radius` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-avatar-badge--border-style` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `solid` | `border-style` |
| `--sf-avatar-badge--border-width` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-px)` | `border-width` |
| `--sf-avatar-badge--width` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar-badge--size-1`: `var(--sf-micro--badge-1)` | `width`, `height` |
| `--sf-avatar-group--overlap` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar-group .sf-avatar-group-avatars > *`: `var(--sf-space-1/4)` | `margin-inline-start` |
| `--sf-avatar-group--ring` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar-group .sf-avatar--size-1/4`: `var(--sf-micro--ring-1/4)` | `border`, `border-width` |
| `--sf-avatar-label-group--gap` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar-label-group`: `var(--sf-space-1/2)` | `gap` |
| `--sf-avatar-label-group-text--font-size` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar-label-group--size-3 .sf-avatar-label-group-text`: `var(--sf-text-size-2)` | `font-size` |
| `--sf-avatar-label-group-text--line-height` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar-label-group--size-3 .sf-avatar-label-group-text`: `var(--sf-text-height-2)` | `line-height` |
| `--sf-avatar-label-group-title--font-size` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar-label-group--size-3 .sf-avatar-label-group-title`: `var(--sf-text-size-3)` | `font-size` |
| `--sf-avatar-label-group-title--line-height` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-avatar-label-group--size-3 .sf-avatar-label-group-title`: `var(--sf-text-height-3)` | `line-height` |
| `--sf-online-indicator--background-color` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-online-indicator--online`: `var(--sf-success)` | `background-image` |
| `--sf-online-indicator--height` | `var(--sf-micro--point-2)` | `height` |
| `--sf-online-indicator--ring-fill` | `color-mix(in srgb, var(--sf-surface-place-fill) 100%, var(--sf-surface-underlay) 0%)` | `outline` |
| `--sf-online-indicator--ring-width` | `var(--sf-micro--ring-2)` | `box-shadow`, `outline`, `--sf-dot-item--ring`, `border-width` |
| `--sf-online-indicator--width` | `var(--sf-micro--point-2)` | `width`, `--sf-dot-item--size` |

## انظر أيضًا

- [الصورة الرمزية الذكية](/ar/smart/content/avatar/)
- [مجموعة الصور الرمزية الذكية](/ar/smart/content/avatars/)
- [الوسوم](/ar/components/content/tags/)
