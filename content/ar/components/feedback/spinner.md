---
title: "مؤشّر الانتظار الدوّار"
description: "أشر إلى استمرار العمل عندما يكون وقت إنجازه أو مقدار تقدّمه مجهولًا."
profile: reference
---

# مؤشّر الانتظار الدوّار

:badge[sf-loader]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

يشير الدوار إلى أن العملية قيد التشغيل عندما تكون النسبة المئوية للاكتمال غير معروفة. إذا كانت النسبة المئوية معروفة، فاستخدم [شريط التقدم](/ar/components/feedback/progress-bar/). بالنسبة إلى نموذج أو بطاقة ذات تخطيط يمكن التنبؤ به، استخدم [الهيكل العظمي](/ar/components/feedback/skeleton/).

الدوار هو مؤشر التحميل القياسي في SIMAI Framework. في كل خطوة حجم يطابق رمز زر في نفس الخطوة ويمكن استبداله دون تعديل، كما هو الحال في [زر التحميل](/ar/components/actions/buttons/#جارٍ-التحميل).

## مثال

:::example {id="components/spinner/basic" label="مؤشّر انتظار مع تسمية"}
:::

## بنية HTML

ابدأ بكتلة `sf-loader-container` فارغة وسماتها. يبني البرنامج النصي `sf-loader--loading-indicator` مع قوس SVG وتسمية `sf-loader--text`.

- اضبط `data-infinite="true"` لتكرار الحركة أثناء وجود الدوار على الصفحة. بدونها، تعمل الرسوم المتحركة مرة واحدة وتتوقف. اضبط هذه السمة عندما تكون المدة غير معروفة.
- `data-label` يحدد التسمية المرئية أسفل المؤشر. يؤدي حذف `data-label` أو تركه فارغًا إلى إخفاء الدوار من قارئات الشاشة.
- `data-label-hidden="true"` يبقي التسمية متاحة فقط لقارئات الشاشة. انظر [تسمية مخصّصة لقارئات الشاشة](#تسمية-مخصّصة-لقارئات-الشاشة).
- `data-delay` يحدد التأخير في ميلي ثانية. انظر [تأخير الظهور](#تأخير-الظهور).
- يتم وضع محتوياته أفقيا.
- ضبط الحجم مع صنف `sf-loader--size-…`. الخطوة حجم الافتراضي هو `1`.

يتميز الدوار بمظهر واحد: قوس بطول ثابت يغطي حوالي ثلث الحلقة، يدور في ثورة واحدة في الثانية. قيم `data-variant` القديمة `breathing` و `comet` و `dots` وجزء `sf-loader--circles` وسمة `data-sf-spinner` تظل مدعومة حتى 1 يناير 2027، وتُظهر نفس القوس. أزلها في ترميز جديد. شاشة البداية شعار SIMAI المعروضة أثناء تحميل الصفحة هي ميزة منفصلة.

## الأشكال المتاحة

### الحجم

`sf-loader--size-1/3`, `sf-loader--size-1/2`, `sf-loader--size-1` • [مرجع الفصل](#الأصناف)

الخطوات الخمس المشتركة هي `sf-loader--size-1/3` و `sf-loader--size-1/2` و `sf-loader--size-1` و `sf-loader--size-2` و `sf-loader--size-3`. في كل خطوة يطابق الدوار قطر وعرض السكتة الدماغية لأيقونة `sf-button` المقابلة. يغير الفصل أيضًا حجم خط التسمية.

| حجم الخطوة | القطر على شاشات ضيقة | القطر على الشاشات أوسع من 60rem |
|:---|:---|:---|
| `1/3` | 16 | 16 |
| `1/2` | 16 | 20 |
| `1` | 20 | 24 |
| `2` | 24 | 28 |
| `3` | 24 | 36 |

طابق خطوة حجم الزر أو الحقل أو صف القائمة المجاور. استخدم `2` أو `3` عند تحميل منطقة بأكملها.

:::example {id="components/spinner/sizes" label="أحجام مؤشّر الانتظار"}
:::

### اللون

يستخدم الدوار المستقل وعلامته اللون `on-surface-variant` المخفف. لون النص على سلف لا يغيره. يأخذ الدوار داخل زر أو زر رمز أو شارة أو شرط لون هذا العنصر. تجاوز اللون على الدوار باستخدام أداة مساعدة مثل `color-primary` أو متغير `--sf-spinner-color`. على سطح ملون، قم بتطبيق لون النص المطابق، على سبيل المثال `color-on-primary`، بحيث يبقى القوس مرئيًا.

:::example {id="components/spinner/color" label="لون مؤشّر الانتظار"}
:::

## الحالات

### تأخير الظهور

يحدد `data-delay` المدة التي ينتظرها الدوار قبل أن يصبح مرئيًا، من 0 إلى 60000 مللي ثانية. يحتفظ بمساحة أثناء التأخير لتجنب الوميض أثناء الانتظار القصير. تنتظر `data-delay` فارغة ثانية واحدة. مع `data-delay="0"` أو بدون سمة، يظهر الدوار على الفور. قم بتنشيط الزر في المثال لإدراج كل من الدوارات في الترميز في نفس الوقت.

:::example {id="components/spinner/delay" label="تأخير الظهور"}
:::

### تسمية مخصّصة لقارئات الشاشة

ادمج `data-label-hidden="true"` مع `data-label` لإخفاء التسمية بصريًا مع الاحتفاظ بمغزل اسمه متاح لقارئات الشاشة.

:::example {id="components/spinner/label-hidden" label="تسميات ظاهرة وأخرى مخفيّة بصريًا"}
:::

## إمكانية الوصول

- امنح المنطقة انتظار البيانات `aria-busy="true"` حتى انتهاء التحميل.
- تتم قراءة المغزل المسمى كنص عادي. للإعلان عن التسمية عند ظهورها، قم بتعيين `data-announce="true"`. يضيف البرنامج النصي `role="status"` و `aria-live="polite"`.
- مُخبأ مغزل غير مُعلّم من قارئات الشاشة. استخدم النص المجاور أو `aria-busy` لنقل حالة التحميل.
- مع انخفاض الحركة تمكين، يستخدم حلقة كاملة لون الدوار في 32٪ عتامة. القوس يختفي وتوقف دوران لذلك لا يمكن أن يكون مخطئا قوس ثابت لجزء الانتهاء.

## JavaScript

يجد البرنامج النصي كتل `.sf-loader-container` على تحميل الصفحة وفي الترميز المدرج لاحقًا. بعد تغيير السمات، أعد رسم الدوار باستخدام `SF.Spinner.render(element)`.

يسجل المكوّن صنف `Spinner`. يتوفر `SF.Loader` بحلول الوقت الذي تطلق فيه `sf-loader-init` النار على `window`. يمر `SF.Loader.ready('Spinner', callback)` الصنف إلى رد الاتصال بمجرد تسجيله.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Spinner', (Spinner) => {
  const spinner = new Spinner({param: {label: 'Loading', infinite: true}});
  document.querySelector('#results').append(spinner.render());
}));
```

تعكس المعلمات السمات: `label` و `infinite` و `announce` و `labelHidden` و `delay`. يظهر الدوار المبني بهذه الطريقة بعد ثانية واحدة افتراضيًا (`delay: 1000`). استخدم `delay: 0` لإظهاره على الفور. تتبع تسمية التحميل الافتراضية لغة الصفحة، على سبيل المثال "تحميل...". يمكنك توفير الخاص بك. تحدد صنف `sf-loader--size-…` القطر وعرض السكتة الدماغية، وتفترض الحجم `1`. لا يرسل المكوّن أي أحداث.

## الأصناف

| الدور | الأصناف |
|:---|:---|
| أجزاء | `sf-loader-comet`, `sf-loader-comet-segment`, `sf-loader-container`, `sf-loader-dot`, `sf-loader-dot--active`, `sf-loader-dots`, `sf-loader-ring-accent`, `sf-loader-ring-filled`, `sf-loader-svg` |
| المعدّلات | `sf-loader--circles`, `sf-loader--infinite`, `sf-loader--label-hidden`, `sf-loader--loading-indicator`, `sf-loader--pixel-geometry`, `sf-loader--text` |
| الأحجام والأحجام | `sf-loader--size-1`, `sf-loader--size-1/2`, `sf-loader--size-1/3`, `sf-loader--size-2`, `sf-loader--size-3` |

هذه الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

استخدم هذه المتغيرات لتخصيص المكوّن. مثل السمات، تكون أسمائهم مستقرة. تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير. يترك Framework هذه المتغيرات غير محددة، بحيث يمكنك تعيينها على المكوّن نفسه (`.sf-loader-container`) أو أي سلف. أنها نمط حالة الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تظل تلك الحالات مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-spinner-color` | لون القوس. عند إلغاء تعيين، يستخدم الدوار المستقل لون النص السطحي المخفف. داخل زر أو عنصر آخر، فإنه يأخذ لون هذا العنصر. | `var(--sf-on-surface-variant)` |
| `--sf-spinner-track-color` | حلقة تحت القوس، بما في ذلك لونه وعتامته. الحلقة لا يوجد لديه إعداد التعتيم منفصلة. | `color-mix(in srgb, currentColor 16%, transparent)` |
| `--sf-spinner-size` | أبعاد المؤشر. الافتراضي لحجم رمز زر المقابلة. | `var(--sf-text-height-1)` (يختلف حسب الحجم) |
| `--sf-spinner-stroke-width` | عرض ضربة حلقة في وحدات من شبكة رمز 24 وحدة. | `2` |
| `--sf-spinner-gap` | الفجوة بين المؤشر والتسمية. | `var(--sf-space-1/2)` (يختلف حسب الحجم) |
| `--sf-spinner-text-color` | التسمية تحت المؤشر. يستخدم لون المؤشر (`currentColor`): `on-surface-variant` لمؤشر مستقل أو لون عنصر التحكم المرفق. | `currentColor` |

```css
.sf-loader-container {
  --sf-spinner-color: var(--sf-on-surface-variant);
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تضبطها والأجزاء المكوّنة تقرأها. قد تتغير أسماءها وتنفيذها في أي إصدار، لذلك تجنب تعيينها في أنماط المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-loader`). حيث لا يتم سرد أي افتراضي، فقط المُعدِّلات تحدد المتغير.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:---|:---|:---|
| `--sf-loader--look-accent` | غير محدد. المغيرات تعيينها، على سبيل المثال `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `inline` | `display` |
| `--sf-loader--look-comet` | غير محدد. المغيرات تعيينها، على سبيل المثال `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `display` |
| `--sf-loader--look-dash` | غير محدد. المغيرات تعيينها، على سبيل المثال `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `30 70` | `stroke-dasharray` |
| `--sf-loader--look-dots` | غير محدد. المغيرات تعيينها، على سبيل المثال `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `display` |
| `--sf-loader--look-motion` | غير محدد. المغيرات تعيينها، على سبيل المثال `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `animation-name`, `animation-duration`, `animation-timing-function` |
| `--sf-loader--look-motion-duration` | غير محدد. المغيرات تعيينها، على سبيل المثال `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `var(--sf-loader-cycle-duration)` | `animation-duration` |
| `--sf-loader--look-motion-easing` | غير محدد. المغيرات تعيينها، على سبيل المثال `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `linear` | `animation-timing-function` |
| `--sf-loader--look-spin` | غير محدد. المغيرات تعيينها، على سبيل المثال `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `sf-loader-svg-rotate` | `animation-name`, `animation-duration` |
| `--sf-loader--look-spin-duration` | غير محدد. المغيرات تعيينها، على سبيل المثال `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `var(--sf-loader-arc-duration)` | `animation-duration` |
| `--sf-loader--look-track` | غير محدد. المغيرات تعيينها، على سبيل المثال `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `inline` | `display` |
| `--sf-loader-arc-duration` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-loader-container`: `calc(var(--sf-duration-slow) * 2)` | `--sf-loader--look-spin-duration`, `animation-duration` |
| `--sf-loader-breath-duration` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-loader-container`: `calc(var(--sf-duration-slow) * 3)` | — |
| `--sf-loader-comet-duration` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-loader-container`: `calc(var(--sf-duration-slow) * 2)` | — |
| `--sf-loader-cycle-duration` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-loader-container`: `calc(var(--sf-duration-slow) * 6)` | `--sf-loader--look-motion-duration`, `animation-duration` |
| `--sf-loader-dot-duration` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-loader-container`: `calc(var(--sf-duration-slow) * 3)` | `animation`, `animation-delay` |
| `--sf-loader-spin-duration` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-loader-container`: `calc(var(--sf-duration-slow) * 4)` | — |
| `--sf-loader-stroke-width` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-loader-container`: `var(--sf-spinner-stroke-width, 2)` | `stroke-width` |
| `--sf-loader-svg-height` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-loader-container`: `var(--sf-spinner-size, var(--sf-text-height-1))` | `height` |
| `--sf-loader-svg-width` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-loader-container`: `var(--sf-spinner-size, var(--sf-text-height-1))` | `width` |
| `--sf-loader-text-gap` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-loader-container`: `var(--sf-spinner-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-loader-text-line` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-loader-container`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-loader-text-size` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-loader-container`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-loader-track-color` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-loader-container`: `var(--sf-spinner-track-color, color-mix(in srgb, currentColor 16%, transparent))` | `stroke` |

## انظر أيضًا

- [شريط التقدّم](/ar/components/feedback/progress-bar/)
- [هيكل التحميل](/ar/components/feedback/skeleton/)
- [عنصر ذكي سبينر](/ar/smart/feedback/spinner/)
