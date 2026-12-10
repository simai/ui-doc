---
title: "أزرار الأيقونات"
description: "نفّذ إجراءً بأيقونة واحدة، وأضف اسمًا يوضّح وظيفتها لقارئات الشاشة."
profile: reference
---

# أزرار الأيقونات

:badge[sf-icon-button]{variant=outline scheme=on-surface size=1/2} :badge[1.22.0]{variant=outline scheme=on-surface size=1/2}

يقوم زر الأيقونة بتشغيل إجراء بدون تسمية مرئية، مثل تحرير أو حذف أو فتح الإعدادات. استخدمه حيث تكون المساحة محدودة والرمز مألوف. إذا كان الإجراء غامضًا، فاستخدم [زر](/ar/components/actions/buttons/) مع تسمية نصية.

## مثال

:::example {id="components/icon-buttons/overview" label="زرّ أيقونة"}
:::

## بنية HTML

يستخدم المثال `<button type="button">` الأصلي مع صنف كتلة `sf-icon-button` وفئات المحتوى (`sf-icon-button--icon`)، والمظهر (`sf-icon-button--default`)، ونظام الألوان (`sf-icon-button--primary`)، والحجم (`sf-icon-button--size-1`). ضع رمز `<i class="sf-icon" aria-hidden="true">` في الداخل.

- العرض `aria-label`. يوفر اسم الزر الوحيد الذي يمكن الوصول إليه.
- تنطبق ألوان المظهر والمخطط فقط على صنف محتوى `sf-icon-button--icon` أو `sf-icon-button--close`.
- مقياس الأيقونة مع الزر. لا تحتاج إلى صنف الحجم الخاصة بها.

## الأشكال المتاحة

اختر قيمة واحدة لكل جانب مستقل من الزر: المظهر والمخطط والمحتوى والحجم ونصف القطر وموضع القطعة.

### المظهر

`sf-icon-button--default`, `sf-icon-button--tonal`, `sf-icon-button--outline`, `sf-icon-button--ghost` • [مرجع الصف](#الأصناف)

كما هو الحال مع [زر](/ar/components/actions/buttons/) المسمى، يحدد المظهر التركيز. استخدم `default` للعمل الأساسي، و `tonal` لإجراء ثانوي مهم، و `outline` لإجراء ثانوي. الأسلوب الأخف، `ghost`، يظهر خلفية فقط على التمرير.

:::example {id="components/icon-buttons/variants" label="أنماط أزرار الأيقونات"}
:::

### مظهر بسيط

`sf-icon-button--plain` • [مرجع الصف](#الأصناف)

استخدم زرًا عاديًا لأيقونة داخل عنصر آخر، مثل التحكم في رؤية كلمة المرور أو زر واضح في حقل أو رمز مساعدة بجانب عنوان أو زر نسخ في كتلة شفرة. ليس لديه خلفية في أي دولة. يبدأ الرمز صامتًا (`--sf-on-surface-variant`)، يستخدم اللون العادي على تحوم (`--sf-on-surface`(، ويستخدم اللون الأساسي وغليف شغل عند الضغط أو تبديل على (`--sf-primary`). حلقة التركيز ومنطقة ضرب تطابق تلك من أزرار أيقونة أخرى من نفس الحجم. نمط عادي هو دائما محايدة ويتجاهل فئات المخطط. استخدام `ghost` أو `outline` لعمل خطير أو ملون. في اللوحات وأشرطة الأدوات، استخدم نمطًا بخلفية. على المكوّن الذكي، اضبط `appearance="plain"`.

:::example {id="components/icon-buttons/plain" label="أزرار أيقونات بسيطة"}
:::

### زرّ التبديل

`sf-icon-button--toggle` • [مرجع الصف](#الأصناف)

استخدم زر التشغيل/الإيقاف المنخفض التركيز هذا في صف من عناصر التحكم، على سبيل المثال لتبديل طريقة عرض أو إظهار لوحة أو وضع علامة على المفضلة. تعرض الخلفية الحالة. يبقى الرمز موضحًا في كلتا الحالتين. عند إيقاف التشغيل، لا يحتوي الزر على ملء أو حدود ويستخدم `--sf-on-surface-icon`. على تحوم، فإنه يكسب ملء حاوية السطح. عندما تكون على (`aria-pressed="true"` أو `sf-icon-button--pressed`)، لديها لينة `--sf-primary-container` ملء و 1 بكسل `--sf-primary` الحدود داخل الزر دون تغيير الحجم. الحدود يجعل الدولة التعرف عليها دون الاعتماد على اللون وحده. يبقى النمط محايد ويتجاهل المخطط وفئات الحالة. على [sf-button-icon (باللغة الإنجليزية).](/ar/smart/actions/icon-buttons/) مكون ذكي، استخدم `appearance="toggle"`.

:::example {id="components/icon-buttons/toggle" label="أزرار التبديل"}
:::

### مخطّط الألوان

`sf-icon-button--primary`, `sf-icon-button--on-surface`, `sf-icon-button--on-surface-variant`, `sf-icon-button--danger` • [مرجع الصف](#الأصناف)

استخدم `primary` لإجراء لهجة، و `on-surface` لإجراء محايد، و `on-surface-variant` لإجراء محايد أكثر كتمًا. استخدم `danger` للإجراءات المدمرة أو التي لا رجعة فيها مثل حذف. الزر يبدأ الإجراء. اطلب التأكيد في [حوار مشروط](/ar/smart/overlays/modal/) وتصرف بعد تأكيد المستخدم. أثناء تشغيل العملية، استخدم `loading` بدلاً من `disabled` حتى يتمكن الحوار من إعادة التركيز إلى الزر (انظر [معطّل](#معطّل)).

:::example {id="components/icon-buttons/schemes" label="توليفات المظهر والمخطّط"}
:::

أضف `sf-icon-button--on-surface-variant` إلى جانب `sf-icon-button--on-surface` للحفاظ على التعبئة والحدود المحايدة ولكن استخدم `--sf-on-surface-variant` للرمز. عند التمرير، يغمق إلى `on-surface`. مع نمط `default`، يحتفظ الرمز بلونه `on-surface` ضد الملء المظلم.

| السياق | المظهر والمخطط |
|:---|:---|
| لوحة المحرر أو شريط الأدوات | `ghost` + `on-surface` |
| رأس الجدول أو رأس الحوار | `ghost` + `on-surface-variant` |
| أيقونة في حقل، بجانب عنوان، أو في كتلة رمز | `plain` |
| إضافة إجراء في ترويسة قائمة | `default` + `primary` |
| احذف سجلا | `ghost` أو `outline`  —  `danger`، تليها تأكيد |

### المحتوى

`sf-icon-button--icon`, `sf-icon-button--close` • [مرجع الصف](#الأصناف)

استخدم `sf-icon-button--icon` لأيقونة من الخط `sf-icon`. استخدم `sf-icon-button--close` لـ [إغلاق glyph](/ar/components/actions/close/) مبني مع `sf-close`. تطبق الصنف لون المخطط على الرسم البياني.

:::example {id="components/icon-buttons/content" label="أيقونة ورمز إغلاق"}
:::

### الحجم

مقاسات `1/3` و `1/2` و `1` و `2` و `3` مقياس منطقة ضرب الزر والرمز معا. تطابق حجم الحقول والأزرار المجاورة في نفس الصف.

:::example {id="components/icon-buttons/sizes" label="أحجام أزرار الأيقونات"}
:::

### نصف قطر الزوايا

يستخدم الزر نصف قطر التحكم الدلالي (`radius-ui`). استخدم `radius-square` للزوايا المربعة أو `radius-rounded` لزر دائري. أزرار الأيقونة لا تشارك المتغير `--sf-button-radius` المستخدم بواسطة الأزرار المسماة. اضبط صنف نصف القطر على كل زر أيقونة.

:::example {id="components/icon-buttons/radius" label="استدارة زوايا زرّ الأيقونة"}
:::

### المقاطع

انضم إلى الأزرار المجاورة مع `segment-start` و `segment-middle` و `segment-end`. تصبح الزوايا الداخلية مربعة ويتم رسم كل حدود مشتركة مرة واحدة. يناسب هذا الترتيب مفاتيح تبديل مستقلة مثل جريئة ومائلة، وتسطير. أعط المجموعة `role="group"` واسمًا يمكن الوصول إليه. عادة ما يقوم [مجموعة زر زر](/ar/components/actions/button-group/) بتعيين فئات الشرائح تلقائيًا. للاختيار الفردي، مثل المحاذاة أو طريقة عرض القائمة، استخدم [التحكم المجزأ](/ar/smart/actions/segmented/).

:::example {id="components/icon-buttons/segments" label="المقاطع"}
:::

## الحالات

يستجيب الزر للمرور ويضغط تلقائيًا.

### مضغوط

الجمع بين `active` مع `aria-pressed="true"` للحفاظ على ضغط تبديل. هذه الحالة المستمرة متاحة على محايد `outline` أو `ghost` أزرار باستخدام `on-surface` أو `on-surface-variant`، وعلى أزرار عادي. يستخدم زر الضغط ملء أساسي ناعم وصورة واضحة مملوءة (`sf-icon--filled`)، لذلك اللون ليس هو الإشارة الوحيدة. تجاهل الأزرار المليئة والنغمة والخطر والأزرار الأولية `aria-pressed` بصريا، و Framework يسجل رسالة أن الزر ليس تبديل. حافظ على اسم متاح لقارئات الشاشةا مستقرة. ال `aria-pressed` السمة التواصل الدولة.

:::example {id="components/icon-buttons/state-active" label="مضغوط"}
:::

### معطّل

السكان الأصليين `disabled` يعتم أي نمط ويمنع التركيز والتنشيط. ال `disabled` الطبقة يقمع فقط تحوم، اضغط، وتأثيرات التركيز. بينما تعمل عملية، تعيين `loading`, `aria-busy="true"`—  و `aria-disabled="true"` والإبلاغ عن النتيجة في النص. ال `loading` الطبقة يظهر الدوار بدلا من رمز وكتل مؤشر الإدخال. الزر يحتفظ التركيز، و `Enter` لا يزال بإمكانه تنشيطه، لذلك يجب على المعالج تجاهل التنشيط أثناء `aria-busy` تم تعيين. الأصلي `disabled` نقل التركيز إلى `body` ثم اترك مربع حوار التأكيد بدون زر لاستعادة التركيز عند إغلاقه.

:::example {id="components/icon-buttons/state-disabled" label="أزرار أيقونات معطّلة"}
:::

### التركيز

يظهر النقر على زر إلى زر حلقة `:focus-visible`. النقر بالماوس لا يفعل ذلك. يستخدم المثال صنف `focus-visible`، التي تتعامل معها CSS بنفس طريقة `:focus-visible`.

:::example {id="components/icon-buttons/state-focus" label="أزرار أيقونات عند التركيز عليها"}
:::

### جارٍ التحميل

الجمع بين `loading sf-icon-button-state-loading` لاستبدال الرمز مع أ [الدوارة](/ar/components/feedback/spinner/) من نفس الحجم وإدخال مؤشر كتلة. يرسم المنشئ الدوار تلقائيا. في الترميز المخصص، استبدل الرمز بكتلة الدوار. الزر يحتفظ باسمه الذي يمكن الوصول إليه من `aria-label`—  و `aria-busy="true"` يشير إلى العمل في التقدم. مع الأم `disabled`، الدوار يأخذ لون زر تعطيل. تعيين `--sf-loader--color` لتجاوز ذلك. ال [الدوارة](/ar/components/feedback/spinner/) يستخدم قوس. مع انخفاض الحركة، فإنه يظهر حلقة كاملة في 32 ٪ عتامة.

:::example {id="components/icon-buttons/state-loading" label="جارٍ التحميل"}
:::

```html
<button type="button" class="sf-icon-button sf-icon-button--icon sf-icon-button--tonal sf-icon-button--primary sf-icon-button--size-1 loading sf-icon-button-state-loading" disabled aria-busy="true" aria-label="تحديث">
  <span class="sf-loader-container sf-loader--infinite sf-icon-button-spinner" data-infinite="true" aria-hidden="true"></span>
</button>
```

انظر [جارٍ التحميل](/ar/components/actions/buttons/#جارٍ-التحميل) للتحميل وأزرار الخمول جنبا إلى جنب في كل حجم.

## إمكانية الوصول

- اسم كل من الإجراء والهدف في `aria-label`، مثل "حذف الصف" لرمز سلة المهملات.
- إعطاء رمز الديكور `aria-hidden="true"`.
- احتفظ بـ `aria-label` حتى إذا قمت بتوفير تلميح أدوات `title`. لا يمكن لمستخدمي لوحة المفاتيح واللمس رؤية تلميح الأدوات هذا.
- استخدم `aria-pressed` للتبديل ووفر إشارة حالة مستقلة عن اللون.
- استخدم `disabled` الأصلي لتعطيل الزر.
- تباعد منطقي وحواف القطعة مرآة في تخطيطات من اليمين إلى اليسار.

## JavaScript

الـ `sf-icon-button` علامات يعمل بدون JavaScript. العنصر يسجل `IconButtons` الطبقة، الذي يبني زر من `icon`, `size`, `type` (المظهر: `default`, `tonal`, `outline`, `ghost`أو، أو `plain`), `scheme`, `height` (`low`, `high`أو، أو `highest`), `radius`, `disabled`—  و `loading` (يستبدل الرمز مع الدوار ومجموعات `aria-busy` و `disabled`). يتلقى الزر السمات في `attrs`. لا تصدر أي أحداث. `SF.Loader` متاح عندما `window` حرائق `sf-loader-init`. بمجرد تسجيل الصف، `SF.Loader.ready('IconButtons', callback)` يمررها إلى الاستدعاء.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('IconButtons', (IconButtons) => {
  const button = new IconButtons({
    param: {icon: 'edit', type: 'ghost', scheme: 'on-surface', size: '1'},
    attrs: {'aria-label': 'تعديل الصفّ'},
  });
  document.querySelector('#row-actions').append(button.render());
}));
```

## الأصناف

| الصنف | الأصناف |
|:---|:---|
| بلوك | `sf-icon-button` |
| أجزاء | `sf-icon-button-spinner`, `sf-icon-button-state-loading` |
| المعدّلات | `sf-icon-button--close`, `sf-icon-button--danger`, `sf-icon-button--default`, `sf-icon-button--ghost`, `sf-icon-button--height-high`, `sf-icon-button--height-highest`, `sf-icon-button--height-low`, `sf-icon-button--icon`, `sf-icon-button--outline`, `sf-icon-button--plain`, `sf-icon-button--pressed`, `sf-icon-button--primary`, `sf-icon-button--toggle`, `sf-icon-button--tonal` |
| الأحجام والأحجام | `sf-icon-button--size-1`, `sf-icon-button--size-1/2`, `sf-icon-button--size-1/3`, `sf-icon-button--size-2`, `sf-icon-button--size-3` |

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات العامة لها أسماء مستقرة. إعادة تسمية أو إزالة واحدة يتبع نفس مجلة التغيير وعملية إشعار مسبق كسمة. Framework يتركها غير محددة، حتى تتمكن من تعيينها على المكوّن (`.sf-icon-button`) أو سلف. أنها تتحكم في مظهر الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تبقى كل حالة مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-icon-button-background-color` | ملء يستريح. تحوم، والضغط، والتركيز، والدول المعوقة لها ملئها الخاص. | `var(--sf-primary)`، يختلف حسب النمط والمخطط |
| `--sf-icon-button-color` | رمز الراحة ولون غليفي مغلق. تزود الدولة المعطلة الخاصة بها. | `var(--sf-on-primary)`، يختلف حسب النمط والمخطط |
| `--sf-icon-button-border-color` | لون الحدود الباقي. مرئي عندما يتجاوز عرض الحدود الصفر. | `transparent`، يختلف حسب النمط |
| `--sf-icon-button-border-width` | عرض الحدود من جميع الجوانب (`var(--sf-px)` ل `outline` و `surface`). | `0`، يختلف حسب النمط |
| `--sf-icon-button-radius` | نصف قطر الزاوية | `var(--sf-radius--ui)` |
| `--sf-icon-button-padding-inline` | الحشو قبل وبعد الرمز. | `var(--sf-ui-1--space-y-tightness-default)`، يختلف حسب الحجم والتباعد |
| `--sf-icon-button-padding-block` | الحشو فوق وتحت الرمز. | `var(--sf-ui-1--space-y-tightness-default)`، يختلف حسب الحجم والتباعد |
| `--sf-icon-button-pressed-background-color` | املأ للتبديل في حالته (`pressed`، `aria-pressed="true"`). تحوم، اضغط، وأنماط تعطيل الأسبقية. | `var(--sf-primary-container)` |
| `--sf-icon-button-pressed-color` | لون الأيقونة من تبديل في حالته. | `var(--sf-on-primary-container)` |

```css
.sf-icon-button {
  --sf-icon-button-radius: 0;
}
```

### الأجزاء الداخلية

تحدد المُعدِّلات المتغيرات الداخلية المتبقية وتقرأها أجزاء المكوّن. يمكن أن تتغير أسماءها وتنفيذها في أي إصدار. تجنب تعيينها في مشروعك. تأتي الإعدادات الافتراضية من القواعد الأساسية (`.sf-icon-button`). حيث لا يتم عرض أي افتراضي، فقط المُعدِّلات تحدد القيمة.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-icon-button--anchor-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-icon-button.radius-default`: `var(--sf-radius--ui)` | — |
| `--sf-icon-button--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary.sf-icon-button--icon`: `var(--sf-icon-button-background-color, var(--sf-primary))` | `background-color` |
| `--sf-icon-button--border-bottom-left-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-icon-button.segment-middle`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-icon-button--border-bottom-right-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-icon-button.segment-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-icon-button--border-bottom-width` | `var(--sf-icon-button-border-width, 0)` | `padding-bottom`, `border-bottom-width` |
| `--sf-icon-button--border-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-icon-button.sf-icon-button--outline.sf-icon-button--primary.sf-icon-button--icon`: `var(--sf-icon-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-icon-button--border-inline-end-width` | `var(--sf-icon-button-border-width, 0)` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-icon-button--border-inline-start-width` | `var(--sf-icon-button-border-width, 0)` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-icon-button--border-style` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-icon-button--outline:where(:not(.sf-icon-button--close))`: `solid` | `border-style` |
| `--sf-icon-button--border-top-left-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-icon-button.segment-middle`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-icon-button--border-top-right-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-icon-button.segment-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-icon-button--border-top-width` | `var(--sf-icon-button-border-width, 0)` | `padding-top`, `border-top-width` |
| `--sf-icon-button--border-width` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-icon-button--outline:where(:not(.sf-icon-button--close))`: `var(--sf-icon-button-border-width, var(--sf-px))` | `border-width` |
| `--sf-icon-button--box-shadow` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button--toggle:is(.sf-icon-button--pressed, [aria-pressed=true]):not(:disabled):not([aria-disabled=true]):not(.disabled)`: `inset 0 0 0 var(--sf-px) var(--sf-primary)` | `box-shadow` |
| `--sf-icon-button--focus-ink` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary:where(:not(.sf-icon-button--close))`: `var(--sf-on-primary)` | `--sf-icon-button--focus-inset` |
| `--sf-icon-button--focus-inset` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-icon-button:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-icon-button--focus-ink, transparent)` | `box-shadow` |
| `--sf-icon-button--join-ink` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary`: `var(--sf-icon-button-color, var(--sf-on-primary))` | `border-inline-end-color` |
| `--sf-icon-button--on-place-ink` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-icon-button.sf-icon-button--default:is(.sf-icon-button--on-surface, .sf-icon-button--on-surface-variant, .sf-icon-button--secondary).sf-icon-button--icon`: `color-mix(in srgb, var(--sf-on-primary), var(--sf-place--ink) 0%)` | `--sf-icon--color`, `--sf-icon-button--join-ink` |
| `--sf-icon-button--padding-bottom` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-bottom` |
| `--sf-icon-button--padding-inline-end` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-inline, var(--sf-ui-1--space-y-tightness-default))` | `padding-inline-end` |
| `--sf-icon-button--padding-inline-start` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-inline, var(--sf-ui-1--space-y-tightness-default))` | `padding-inline-start` |
| `--sf-icon-button--padding-top` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-top` |
| `--sf-icon-button--radius` | `var(--sf-icon-button-radius, var(--sf-radius--ui))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-icon-button-spinner--size` | `var(--sf-icon-size-3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |

## انظر أيضًا

- [الأزرار](/ar/components/actions/buttons/)
- [زرّ الإغلاق](/ar/components/actions/close/)
- [مجموعة الأزرار](/ar/components/actions/button-group/)
- [أزرار أيقونة مكون الذكية](/ar/smart/actions/icon-buttons/)
