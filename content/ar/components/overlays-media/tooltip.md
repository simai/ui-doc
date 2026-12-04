---
title: "التلميح"
description: "وضّح وظيفة العنصر بتلميح عند التركيز عليه أو مرور المؤشّر فوقه."
profile: reference
---

# التلميح

:badge[sf-tooltip]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

تعطي تلميحة الأداة شرحًا قصيرًا عندما يحوم المستخدم فوق عنصر أو يركزه باستخدام لوحة المفاتيح. احتفظ بالمعلومات اللازمة لإكمال الإجراء مرئيًا على الصفحة. على شاشات اللمس، يجب على المستخدمين الضغط مع الاستمرار لرؤية تلميحة الأداة.

## مثال

مرر فوق الزر أو اضغط على علامة التبويب لتركيزه. تبقى تلميحة الأداة مفتوحة أثناء تجاوز المؤشر لها. اضغط على Escape لإغلاقها دون تحريك التركيز.

:::example {id="components/tooltip/overview" label="تلميح لزرّ"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى من الترميز. يحتوي غلاف `sf-tooltip-anchor` على الزناد وسطح `sf-tooltip`. داخل السطح، يحتوي `sf-tooltip-content` على `sf-tooltip-wrap`، الذي يحمل `sf-tooltip-text` و `sf-tooltip-supporting-text`، متبوعًا بـ `sf-tooltip-tail`.

- استخدم عنصرًا أصليًا قابلاً للتركيز مثل زر أو رابط أو إدخال كزناد. على مكون ذكي مثل `<sf-button-icon>`، ينطبق الوصف على العنصر المخصص نفسه بدلاً من الزر الداخلي. استخدم `sf-icon-button` المستند إلى صنف لتشغيل تلميح الأدوات. اضبط السمة `data-tooltip` الخاصة بها على `id` السطح أو اترك `data-tooltip` فارغًا لاستخدام السطح في نفس المجمع.
- اضبط المظهر والحجم ووضع السهم على السطح. تخفي السمة `hidden` ذلك حتى يفتح لأول مرة.
- استخدم `sf-tooltip-text` للنص الرئيسي و `sf-tooltip-supporting-text` للشرح. ضع اختصار لوحة المفاتيح بعد التسمية داخل `sf-tooltip-text`، باستخدام `<kbd class="sf-kbd--group sf-tooltip-shortcut">` مع `<kbd>` واحد لكل مفتاح. تتجاهل قارئات الشاشة `sf-tooltip-tail`.
- يعرض زر الأيقونة الذكية [`<sf-button-icon>`](/ar/smart/actions/icon-buttons/) اسمه الخاص. لا تحتاج إلى إضافة تلميح أداة يكرر ذلك.
- يبقى السطح بدون غلاف أو زناد مرئيًا ولا يوجد لديه موضع تلقائي. المكوّنات التي تدير الرؤية نفسها، مثل [نطاق المنزلق](/ar/components/forms/range-slider/)، تستخدمها بهذه الطريقة.

## الأشكال المتاحة

### المظهر

`sf-tooltip--dark`, `sf-tooltip--light` • [مرجع الصف](#الأصناف)

يوفر `sf-tooltip--dark` سطحًا داكنًا عالي التباين على أي خلفية. يوفر `sf-tooltip--light` سطحًا خفيفًا مرتفعًا بدون حدود. كلاهما يستخدم ظل منبثق مشترك بين السطح والذيل. يستخدم `.sf-tooltip` عادي المظهر الداكن.

:::example {id="components/tooltip/appearances" label="أشكال التلميح"}
:::

تلميحات الأدوات لها حجم واحد: 12 نص بكسل مع ارتفاع خط 16 بكسل وحشو 4  —  8 بكسل. تظل مدمجة بغض النظر عن الزر أو الحقل أو حجم الرمز. لا تتمتع فئات `sf-tooltip--size-*` القديمة بأي تأثير مرئي ويمكن أن تبقى في الترميز.

### موضع السهم

`sf-tooltip--arrow-inline-end`, `sf-tooltip--arrow-inline-start`, `sf-tooltip--arrow-none` • [مرجع الصف](#الأصناف)

لا يوجد سهم افتراضيًا في تلميح الأدوات. أضف صنف سهم فقط عند الحاجة. بدون سهم، يجلس تلميح الأداة 4 بكسل أسفل الزناد ويقلب فوقه بالقرب من أسفل منفذ العرض. مع السهم، يبقى طرفه 4 بكسل من الزناد. تحدد صنف الأسهم أيضًا موضعًا. سهم أسفل (`sf-tooltip--arrow-bottom-*`) يضع تلميح الأداة فوق الزناد، والسهم العلوي (`sf-tooltip--arrow-top-*`) وضعه أدناه. استخدام `sf-tooltip--arrow-inline-end` لوضع تلميح الأداة قبل الزناد و `sf-tooltip--arrow-inline-start` لوضعه بعد. اللواحق `center`, `inline-start`—  و `inline-end` محاذاة مع مركز الزناد، بداية، أو نهاية في اتجاه الكتابة. استخدام `sf-tooltip--arrow-none` لإزالة السهم. عندما ينفد الفضاء، تقلب تلميح الأداة إلى الجانب الآخر وعكس سهمها. المواقف المادية `left`, `right`, `top-left`, `top-right`, `bottom-left`—  و `bottom-right` لا تتوارى مع اتجاه الكتابة.

:::example {id="components/tooltip/arrows" label="مواضع الأسهم"}
:::

### النصّ الطويل

تلميحات الأدوات القصيرة تناسب نصهم. أطول منها محدودة بـ `--sf-tooltip--max-inline-size`. تحتوي تلميحة الأدوات على سطرين في المجموع. يتم قص النص الرئيسي أو الداعم وحده بعد السطر الثاني. عندما يكون كلاهما موجودًا، يحصل كل منهما على سطر واحد. تسجل تلميحة الأدوات الأطول تحذيرًا مرة واحدة لكل صفحة. ضع تفسيرات أطول في عنصر تحكم مساعدة علامة السؤال ([`sf-help-mark`](/ar/smart/feedback/help-mark/)) بجانب العنصر.

:::example {id="components/tooltip/wrapping" label="تلميح بنصّ طويل"}
:::

## إمكانية الوصول

- يعطي البرنامج النصي السطح `role="tooltip"` ويلحق `id` إلى `aria-describedby` المشغل، مع الحفاظ على أي أوصاف موجودة. تكمل تلميحة الأداة اسم الزناد. إعطاء زر رمز اسم مع `aria-label`. إذا كان تلميح الأداة يكرر الاسم فقط، يحذفه البرنامج النصي من `aria-describedby` حتى تعلن قارئات الشاشة عن الاسم مرة واحدة.
- يفتح تلميح الأداة بعد نصف ثانية على التمرير وعلى الفور على تركيز لوحة المفاتيح. بعد فتح أول تلميح أداة، تفتح تلميحات الأدوات المجاورة دون تأخير. يبقى تلميح الأداة مفتوحًا أثناء تجاوز المؤشر. الضغط على الهروب يغلقه ويترك التركيز على الزناد.
- على شاشة تعمل باللمس، اضغط مع الاستمرار لمدة نصف ثانية. تبقى تلميحة الأداة مرئية حتى 1.5 ثانية بعد أن يرفع المستخدم إصبعه. لا تعمل الصحافة الطويلة على تنشيط الزر. النقر القصير ينشطها بشكل طبيعي.
- حافظ على الروابط والأزرار والحقول خارج تلميحات الأدوات. استخدم مربع حوار أو نافذة منبثقة للمحتوى التفاعلي.
- احذف `aria-expanded` و `aria-haspopup` من الزناد. تلميح الأداة هو وصف بدلاً من نافذة منبثقة يتحكم فيها المستخدم.

## JavaScript

يجد البرنامج النصي المكوّن مشغلات `[data-tooltip]` عند تحميل الصفحة وفي الترميز المضافة لاحقًا. تعمل تلميحات الأدوات الجديدة دون مكالمة تهيئة. تحافظ وحدة تحديد المواقع المشتركة في Framework على تثبيت كل تلميح أداة على المشغل أثناء التمرير وتغيير الحجم. لا يصدر المكوّن أي أحداث.

## الأصناف

| العنصر | الأصناف |
|:---|:---|
| بلوك | `sf-tooltip` |
| أجزاء | `sf-tooltip-anchor`, `sf-tooltip-content`, `sf-tooltip-shortcut`, `sf-tooltip-supporting-text`, `sf-tooltip-tail`, `sf-tooltip-text`, `sf-tooltip-wrap` |
| المعدّلات | `sf-tooltip--arrow-bottom-center`, `sf-tooltip--arrow-bottom-inline-end`, `sf-tooltip--arrow-bottom-inline-start`, `sf-tooltip--arrow-bottom-left`, `sf-tooltip--arrow-bottom-right`, `sf-tooltip--arrow-inline-end`, `sf-tooltip--arrow-inline-start`, `sf-tooltip--arrow-left`, `sf-tooltip--arrow-none`, `sf-tooltip--arrow-right`, `sf-tooltip--arrow-top-center`, `sf-tooltip--arrow-top-inline-end`, `sf-tooltip--arrow-top-inline-start`, `sf-tooltip--arrow-top-left`, `sf-tooltip--arrow-top-right`, `sf-tooltip--dark`, `sf-tooltip--light` |

تأتي قوائم الأصناف والمتغيرات من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات تخصيص المكوّن. إعادة تسمية أو إزالة واحد يتطلب إشعار مسبق في سجل التغيير, تماما مثل تغيير السمة. و Framework يترك لهم غير محدد, حتى تتمكن من تعريفها على المكوّن (`.sf-tooltip`) أو أي سلف. أنها نمط حالة الراحة. تحوم, التركيز, الضغط, تعطيل, وأنماط الخطأ لا تزال سارية المفعول.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-tooltip-background-color` | ملء اللون للسطح والذيل. | `var(--sf-surface-inverse)`; يختلف حسب المظهر |
| `--sf-tooltip-color` | لون النص الرئيسي والنص الداعم. | `var(--sf-on-surface-inverse)`; يختلف حسب المظهر |
| `--sf-tooltip-border-color` | لون الحدود لكلا المظهرين. المظهر الداكن يرسم الحدود فقط عندما يتم تعيين العرض. | `var(--sf-outline-variant)`; يختلف حسب المظهر |
| `--sf-tooltip-border-width` | عرض الحدود من جميع الجوانب. مظهر خفيف لديه خط رفيع. المظهر الداكن ليس له حدود حتى يتم تعيين العرض. | `0`; يختلف حسب المظهر |
| `--sf-tooltip-radius` | نصف قطر الزاوية | `var(--sf-radius--ui)` |
| `--sf-tooltip-padding-inline` | الحشو قبل وبعد النص على المحور المضمن. | `var(--sf-a8)`؛ يختلف حسب الحجم |
| `--sf-tooltip-padding-block` | الحشو فوق وتحت النص. | `var(--sf-a4)`؛ يختلف حسب الحجم |
| `--sf-tooltip-gap` | الفجوة بين النص الرئيسي والنص الداعم. | `var(--sf-space-1/4)` |

```css
.sf-tooltip {
  --sf-tooltip-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تحددها، وأجزاء المكوّن تقرأها. قد تتغير أسماءها وهيكلها في أي إصدار. تجنب تعيينها في مشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-tooltip`). فقط المُعدِّلات تحدد المتغيرات التي ليس لها افتراضي.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-tooltip--tail-gap` | `calc(var(--sf-tooltip-tail-half) * 1.4142 + var(--sf-space-1/4))` | `bottom`, `inset-block-end`, `top`, `inset-block-start`, `inset-inline-end`, `inset-inline-start` |
| `--sf-tooltip-content--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tooltip--dark .sf-tooltip-content`: `var(--sf-tooltip-background-color, var(--sf-surface-inverse))` | `background-color` |
| `--sf-tooltip-content--border-end-end-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-tooltip-content--border-end-start-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-tooltip-content--border-start-end-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-tooltip-content--border-start-start-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-tooltip-supporting-text--color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tooltip.sf-tooltip--dark .sf-tooltip-supporting-text`: `var(--sf-tooltip-color, var(--sf-on-surface-inverse))` | `color` |
| `--sf-tooltip-supporting-text--font-family` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-tooltip-supporting-text--font-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-tooltip-supporting-text--font-weight` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tooltip-supporting-text--line-height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-tooltip-tail--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tooltip.sf-tooltip--dark .sf-tooltip-tail`: `var(--sf-tooltip-background-color, var(--sf-surface-inverse))` | `background-color` |
| `--sf-tooltip-tail-corner-offset` | `var(--sf-b6)` | `inset-inline-start`, `inset-inline-end` |
| `--sf-tooltip-tail-half` | `calc(var(--sf-tooltip-tail-size) / 2)` | `--sf-tooltip--tail-gap`, `inset-inline-start`, `top`, `inset-block-start`, `bottom`, `inset-block-end`, `inset-inline-end` |
| `--sf-tooltip-tail-size` | `var(--sf-b2)` | `--sf-tooltip-tail-half`, `width`, `height` |
| `--sf-tooltip-text--color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tooltip--dark .sf-tooltip-text`: `var(--sf-tooltip-color, var(--sf-on-surface-inverse))` | `color` |
| `--sf-tooltip-text--font-family` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tooltip .sf-tooltip-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-tooltip-text--font-weight` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tooltip .sf-tooltip-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tooltip-wrap--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tooltip .sf-tooltip-wrap`: `transparent` | `background-color` |
| `--sf-tooltip-wrap--gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tooltip .sf-tooltip-wrap`: `var(--sf-tooltip-gap, var(--sf-space-1/4))` | `gap` |

## انظر أيضًا

- [مكون ذكي Tooltip](/ar/smart/feedback/tooltip/)
