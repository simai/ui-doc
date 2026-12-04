---
title: "مفتاح التبديل"
description: "فعّل إعدادًا أو أوقفه فورًا بمفتاح تبديل."
profile: reference
---

# مفتاح التبديل

:badge[sf-switch]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

يقوم المحول بتطبيق إعداداته بمجرد قيام المستخدم بتنشيطه. إذا تم إرسال القيمة مع نموذج بعد التأكيد، استخدم [مربع الاختيار](/ar/components/forms/checkbox/).

## مثال

:::example {id="components/switch/overview" label="مفتاح تبديل مع تسمية"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. داخل `label.sf-switch`، ضع `sf-switch-toggler` يحتوي على `<input type="checkbox">` و `sf-switch-inner`، متبوعًا بـ `sf-switch-container-wrap` يحتوي على التسمية والوصف.

- يوفر المجمع `<label class="sf-switch">` مع صنف الحجم اسم متاح لقارئات الشاشة ومنطقة قابلة للنقر. يجد البرنامج النصي مفاتيح باستخدام `label.sf-switch`.
- `<input type="checkbox" role="switch">` الأصلي داخل `sf-switch-toggler` لوازم `name`، `value`، `checked`، و`disabled`، يعالج التركيز، ويشارك في تقديم النموذج. CSS يجعلها شفافة وتمتد عبر المسار.
- `sf-switch-inner` هو الإبهام. يتلقى هذا العنصر الزخرفي `aria-hidden="true"`.
- ضع النص في `sf-switch-container-wrap`. ضع تسمية `sf-switch-text` داخل `sf-switch-container` و `sf-switch-top`، واستخدم `sf-switch-description` لوصف الوصف.
- يشغل المفتاح المستند إلى الصنف سطرًا واحدًا من النص. تقوم الحاوية بتعيين تباعد الصفوف في قائمة الإعدادات. بالنسبة للتباعد القياسي (40 في حجم `1`، 60 مع وصف، أو 32 في منطقة مدمجة)، قم بتجميع [مفاتيح ذكية](/ar/smart/forms/switch/) (`sf-switch`) في عمود بدون فجوة.

:::example {id="components/switch/settings-list" label="قائمة الإعدادات"}
:::

## الأشكال المتاحة

### الحجم

`sf-switch--size-1/2`, `sf-switch--size-1`, `sf-switch--size-2` • [مرجع الصف](#الأصناف)

الأحجام الثلاثة، `sf-switch--size-1/2`، `sf-switch--size-1`، و `sf-switch--size-2`، تطابق حقول النموذج، خانات الاختيار، وأزرار الراديو. ارتفاع المسار يطابق ارتفاع خط التسمية في كل حجم. تطابق الحقول والأزرار الأخرى في النموذج.

:::example {id="components/switch/sizes" label="أحجام مفتاح التبديل"}
:::

### طول المسار

`sf-switch--short` • [مرجع الصف](#الأصناف)

المسار الافتراضي هو ضعف طولها. بالنسبة لقوائم الإعدادات الكثيفة، يقوم `sf-switch--short` بتقصير المسار إلى 1.5 مرة ارتفاعه.

:::example {id="components/switch/track" label="مسار عادي وآخر قصير"}
:::

### أيقونة المقبض

`sf-switch-icon--off`, `sf-switch-icon--on` • [مرجع الصف](#الأصناف)

ضع الرمز في `sf-switch-inner`. لا يلزم وجود معدل. يمكن رؤية `sf-icon` واحد في كلا الموضعين. لمبادلة الرموز عندما يتغير التبديل، امنحهم فئتي `sf-switch-icon--off` و `sf-switch-icon--on`. الأيقونات زخرفية. التسمية أسماء الإعداد.

:::example {id="components/switch/icons" label="أيقونة المقبض"}
:::

### تركيب المكوّن

التسمية المطلوبة يعطي التبديل اسم متاح لقارئات الشاشةا. استخدام `sf-switch-description` للحصول على وصف. للحصول على تلميح، ضع [زر المساعدة](/ar/smart/feedback/help-mark/) (`sf-help-mark`) بجانب التسمية في `sf-switch-top`. هذا الزر المنفصل يفتح التلميح دون تغيير الإعداد. يربط البرنامج النصي التسمية والوصف بالمدخلة. لتغيير الوصف عندما يتغير حالة التبديل، قم بتعيين كل من `data-sf-switch-on-text` و `data-sf-switch-off-text` على المجمع. يحدد البرنامج النصي النص المناسب.

:::example {id="components/switch/composition" label="تركيب المكوّن"}
:::

### الموضع

يحدد ترتيب الأجزاء داخل `<label>` موضع المفتاح. ضعه في البداية في أشكال نموذجية أو في النهاية في صفوف الإعدادات. للحصول على موضع نهاية، ضع `sf-switch-container-wrap` أولاً وأضف `content-main-between` إلى المجمع.

:::example {id="components/switch/position" label="الموضع"}
:::

## الحالات

يتحكم الإدخال الأصلي في الحالة. يحافظ البرنامج النصي على `active` و `disabled` فئات المجمع متزامنة معها. مع `active`، يتحرك الإبهام وتغير الرموز. يعالج المكوّن تحوم وحالات الضغط تلقائيًا.

### مفعّل

السمة `checked` الأصلية تملأ المسار باللون الأساسي وتحرك الإبهام إلى النهاية المنطقية.

:::example {id="components/switch/state-checked" label="إيقاف وتشغيل"}
:::

### معطّل

السمة `disabled` الأصلية تعتم المسار والإبهام والنص في أي من الموضعين. لا يمكن أن يتلقى المفتاح التركيز ويتم حذفه من عمليات إرسال النموذج.

:::example {id="components/switch/state-disabled" label="مفاتيح تبديل معطّلة"}
:::

### التركيز

عندما يضغط المستخدم على علامة التبويب لتركيز المفتاح، يعطي `:focus-visible` حلقة تركيز للمسار. المثال ينطبق على صنف `focus-visible` إلى الإدخال، والتي أنماط المكوّن بنفس طريقة `:focus-visible`.

:::example {id="components/switch/state-focus" label="مفتاح التبديل عند التركيز عليه"}
:::

## إمكانية الوصول

- تعيين `role="switch"` على الإدخال حتى قارئات الشاشة التعرف عليه كمفتاح وإعلان حالته على تشغيل أو إيقاف تشغيله.
- سمّ الإعداد في التسمية، على سبيل المثال "الإشعارات" بدلاً من "تمكين الإشعارات". ضع التسمية داخل نفس `<label>` كمدخل.
- يقوم المحول بتطبيق إعداداته على الفور. استخدم خانة اختيار إذا كان التغيير يتطلب تأكيدًا أو إرسال نموذج.
- تبديل الفضاء التبديل. يوفر المكوّن التركيز المرئي. في وضع الألوان القسري، يستخدم المسار والإبهام ألوان النظام.
- الإبهام والرموز مخفية عن التقنيات المساعدة. المدخلات ينقل الدولة.
- مع `prefers-reduced-motion`، يتحرك الإبهام بدون رسوم متحركة. في التخطيطات من اليمين إلى اليسار، يتحرك في الاتجاه المعاكس.

## JavaScript

يقوم `SF.Switch.setState(input, state)` بتحديث حالة التبديل الأصلية وإعادة رسم الغلاف.

```js
const input = document.querySelector('input[name="notifications"]');
SF.Switch.setState(input, {checked: true, disabled: false});
```

الدالة تقبل فقط `<input type="checkbox">` والحقول `checked` و `disabled`. فإنه يعود `false` لعنصر آخر. فإنه لا يرسل `change`. يعالج البرنامج النصي شكل يعيد تلقائيا.

يقوم المكوّن بتسجيل صنف `Switch`، التي تبني مفتاحًا من معلماتها. يتوفر `SF.Loader` عند إطلاق `sf-loader-init` على `window`. بمجرد تسجيل الصنف، يمرر `SF.Loader.ready('Switch', callback)` إلى رد الاتصال.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Switch', (Switch) => {
  const control = new Switch({
    param: {name: 'autosave', title: 'Autosave', on: 'On', off: 'Off', size: '1'},
  });
  document.querySelector('#settings').append(control.render());
}));
```

تتضمن المعلمات `title` (أو `label`)، `description`، `help` (اسم الرمز الظاهري)، `size` (`1/2`، `1`، أو `2`)، `name`، `value`، `checked`، `disabled`، والزوج `on` و `off` (وصف للموقفين). ينطبق المكوّن `attrs` على الإدخال والصنف من `attrs.class` إلى المجمع.

## الأصناف

| الدور | الأصناف |
|:--- |:--- |
| بلوك | `sf-switch` |
| أجزاء | `sf-switch-container`, `sf-switch-container-wrap`, `sf-switch-description`, `sf-switch-icon--off`, `sf-switch-icon--on`, `sf-switch-inner`, `sf-switch-text`, `sf-switch-toggler`, `sf-switch-top` |
| المعدّلات | `sf-switch--short` |
| الأحجام والأحجام | `sf-switch--size-1`, `sf-switch--size-1/2`, `sf-switch--size-2` |

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

استخدم هذه المتغيرات المستقرة لتخصيص المكوّن. كما هو الحال مع السمات، تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير. يترك Framework هذه المتغيرات غير محددة. اضبطها على المكوّن (`.sf-switch`) أو أي سلف. أنها تؤثر على مظهر الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تظل كل حالة مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:--- |:--- |:--- |
| `--sf-switch-background-color` | املأ المسار عند إيقاف التشغيل. تستخدم حالات التشغيل والضغط والمعاقين التعبئة الخاصة بها. | `var(--sf-surface-place)` |
| `--sf-switch-border-color` | تتبع الحدود في بقية. تحوم والدول المعوقين استخدام حدودها الخاصة. | `var(--sf-outline)` |
| `--sf-switch-border-width` | عرض المسار الحدودي. يتم قياس موضع الإبهام من الحافة الخارجية، لذلك يبقى في مكانه. | `var(--sf-px)` |
| `--sf-switch-radius` | نصف قطر زاوية المسار | `var(--sf-radius-circle)` |
| `--sf-switch-color` | لون التسمية. تستخدم الدولة المعوقين لونها الخاص. | `var(--sf-on-surface)` |
| `--sf-switch-gap` | الفجوة بين المسار وعلامته. جميع الأحجام تستخدم --sf-space-1/2 للتباعد المضمن (12 افتراضيا، 8 في تخطيطات مدمجة وعلى الهواتف). | `var(--sf-space-1/2)` |

```css
.sf-switch {
  --sf-switch-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تضبطها والأجزاء المكوّنة تقرأها. يمكن أن تتغير أسمائهم وسلوكهم في أي إصدار، لذلك تجنب تعيينهم في رمز المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-switch`). حيث لا يتم سرد أي افتراضي، فقط المُعدِّلات تحدد القيمة.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:--- |:--- |:--- |
| `--sf-switch--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition` |
| `--sf-switch--easing` | `var(--sf-ease-move)` | `transition` |
| `--sf-switch--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch--size-1/2`: `var(--sf-switch-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-switch--ratio` | `2` | `--sf-switch-toggler--width`, `--sf-switch-inner--travel` |
| `--sf-switch--seat` | `var(--sf-a2)` | `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top`, `--sf-switch-inner--height`, `--sf-switch-inner--width` |
| `--sf-switch--track-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch.sf-switch--size-1/2`: `var(--sf-text-height-1/2)` | `--sf-switch-toggler--height`, `--sf-switch-toggler--width`, `--sf-switch-inner--height`, `--sf-switch-inner--width`, `--sf-switch-inner--travel` |
| `--sf-switch-container--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-container`: `transparent` | `background-color` |
| `--sf-switch-container--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-container`: `var(--sf-switch-color, var(--sf-on-surface))` | `color` |
| `--sf-switch-container--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch.sf-switch--size-1/2 .sf-switch-container`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-switch-container--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-switch-container--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-container`: `var(--sf-a0)` | `gap` |
| `--sf-switch-container--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch.sf-switch--size-1/2 .sf-switch-container`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-switch-container-wrap--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-container-wrap`: `transparent` | `background-color` |
| `--sf-switch-container-wrap--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-container-wrap`: `var(--sf-space-0)` | `gap` |
| `--sf-switch-description--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-switch-description--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-switch-description--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch.sf-switch--size-1/2 .sf-switch-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-switch-description--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-switch-description--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch.sf-switch--size-1/2 .sf-switch-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-switch-inner--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-inner`: `var(--sf-on-surface-variant)` | `background-color` |
| `--sf-switch-inner--border-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-inner`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-switch-inner--direction` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `[dir=rtl] .sf-switch .sf-switch-inner`: `-1` | `transform` |
| `--sf-switch-inner--height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-inner`: `calc(var(--sf-switch--track-height) - 2 * var(--sf-switch--seat))` | `height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-switch-inner--travel` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-inner`: `0px` | `transform` |
| `--sf-switch-inner--width` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-inner`: `calc(var(--sf-switch--track-height) - 2 * var(--sf-switch--seat))` | `width` |
| `--sf-switch-toggler--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-toggler`: `var(--sf-switch-background-color, var(--sf-surface-place))` | `--sf-icon--color`, `background-color` |
| `--sf-switch-toggler--border` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-toggler`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top`, `border-color` |
| `--sf-switch-toggler--border-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-toggler`: `var(--sf-switch-border-color, var(--sf-outline))` | `border-color` |
| `--sf-switch-toggler--border-end-end-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-end-end-radius` |
| `--sf-switch-toggler--border-end-start-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-end-start-radius` |
| `--sf-switch-toggler--border-start-end-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-start-end-radius` |
| `--sf-switch-toggler--border-start-start-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-start-start-radius` |
| `--sf-switch-toggler--border-style` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-toggler`: `solid` | `border-style` |
| `--sf-switch-toggler--border-width` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-toggler`: `var(--sf-switch-border-width, var(--sf-px))` | `border-width`, `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top` |
| `--sf-switch-toggler--box-shadow` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch:has(input:not(:disabled):not(.disabled).focus-visible) .sf-switch-toggler`: `none` | `box-shadow` |
| `--sf-switch-toggler--height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-toggler`: `var(--sf-switch--track-height)` | `height` |
| `--sf-switch-toggler--padding-bottom` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-bottom` |
| `--sf-switch-toggler--padding-inline-end` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-inline-end` |
| `--sf-switch-toggler--padding-inline-start` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-inline-start` |
| `--sf-switch-toggler--padding-top` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-top` |
| `--sf-switch-toggler--width` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--track-height) * var(--sf-switch--ratio))` | `width` |
| `--sf-switch-top--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch .sf-switch-top`: `transparent` | `background-color` |
| `--sf-switch-top--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-switch.sf-switch--size-1/2 .sf-switch-top`: `var(--sf-space-1/4)` | `gap` |

## انظر أيضًا

- [مربّع الاختيار](/ar/components/forms/checkbox/)
- [التبديل مكون الذكية](/ar/smart/forms/switch/)
