---
title: "أزرار الاختيار"
description: "اختر قيمة واحدة من بين خيارات المجموعة المعروضة."
profile: reference
---

# أزرار الاختيار

:badge[sf-radio-button]{variant=outline scheme=on-surface size=1/2} :badge[1.6.2]{variant=outline scheme=on-surface size=1/2}

استخدم أزرار الراديو لتحديد خيار واحد من مجموعة عندما تكون جميع الخيارات مرئية. استخدم [خانات الاختيار](/ar/components/forms/checkbox/) للخيارات المستقلة واضغط على القائمة المنسدلة لقائمة طويلة.

## مثال

:::example {id="components/radio/overview" label="مجموعة أزرار اختيار"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. داخل `label.sf-radio-button`، ضع `sf-radio-button-box` يحتوي على `<input type="radio">` و `sf-radio-button-mark`، متبوعًا بـ `sf-radio-button-container` يحتوي على التسمية.

- يوفر المجمع `<label class="sf-radio-button">` مع صنف الحجم اسم متاح لقارئات الشاشة ومنطقة قابلة للنقر. يجد البرنامج النصي أزرار الراديو باستخدام `label.sf-radio-button`.
- يقوم `<input type="radio">` الأصلي بتزويد `name` و `value` و `checked` و `disabled` بالتركيز والمشاركة في تقديم النموذج. إعطاء جميع الأزرار في مجموعة نفس `name`. ضع الإدخال مباشرة داخل `sf-radio-button-box`. يخفي CSS الإدخال الأصلي فقط في هذا الموضع.
- `sf-radio-button-mark` يرسم النقطة في الزر المحدد. يتلقى هذا العنصر الزخرفي `aria-hidden="true"`.
- ضع النص في `sf-radio-button-container`. ضع علامة `sf-radio-button-text` داخل `sf-radio-button-top` أو مباشرة في الحاوية، والوصف في `sf-radio-button-description`.
- يشغل زر الراديو المستند إلى الصنف سطرًا واحدًا من النص. تحدد الحاوية تباعد الصفوف. بالنسبة لمجموعة ذات تباعد قياسي (40 في حجم `1`، 60 مع وصف، أو 32 في منطقة مدمجة)، استخدم [إدخال الاختيار](/ar/smart/forms/input-choice/) `sf-input-choice` مع `appearance="list"`، أو استخدم أزرار الراديو الذكية.

## الأشكال المتاحة

### الحجم

`sf-radio-button--size-1/2`, `sf-radio-button--size-1`, `sf-radio-button--size-2` • [مرجع الصف](#الأصناف)

الأحجام الثلاثة، `sf-radio-button--size-1/2` و `sf-radio-button--size-1` و `sf-radio-button--size-2`، تتطابق مع حقول النموذج، وصناديق الاختيار، والمفاتيح. المؤشر، والتسمية، والوصف مقياس معا. تطابق الحقول والأزرار في نفس النموذج.

:::example {id="components/radio/sizes" label="أحجام أزرار الاختيار"}
:::

### تركيب المكوّن

التسمية المطلوبة يعطي الزر اسم متاح لقارئات الشاشةا. إضافة وصف مع `sf-radio-button-description`. للحصول على تلميح، ضع [زر المساعدة](/ar/smart/feedback/help-mark/) (`sf-help-mark`) بجانب التسمية في `sf-radio-button-top`. هذا زر منفصل يفتح التلميح دون تغيير التحديد. يربط البرنامج النصي التسمية والوصف مع الإدخال.

:::example {id="components/radio/composition" label="تسمية ووصف وأيقونة"}
:::

### موضع المؤشّر

يحدد ترتيب الأجزاء داخل `<label>` موضع المؤشر. ضعه في البداية في أشكال نموذجية أو في النهاية في صفوف الإعدادات. للحصول على مؤشر نهاية، ضع `sf-radio-button-container` أولاً وأضف `content-main-between` إلى المجمع.

:::example {id="components/radio/position" label="موضع المؤشّر"}
:::

## الحالات

يتحكم الإدخال الأصلي في جميع الحالات. يتطلب الخطأ فقط صنف على المجمع. يقوم البرنامج النصي بمزامنة فئات `active` و `disabled` الخاصة بالمجمع مع الإدخال. يعالج المكوّن تحوم تلقائيا.

### محدّد

السمة الأصلية `checked` ألوان الخاتم باللون الأساسي وتعرض نقطة. يؤدي تحديد زر واحد إلى مسح جميع الأزرار الأخرى بنفس `name`.

:::example {id="components/radio/state-checked" label="قبل الاختيار وبعده"}
:::

### معطّل

السمة `disabled` الأصلية تعتم المؤشر والنص بغض النظر عن الاختيار. لا يمكن أن يتلقى الزر التركيز ويتم حذفه من عمليات إرسال النموذج.

:::example {id="components/radio/state-disabled" label="أزرار اختيار معطّلة"}
:::

### خطأ

تطبيق `error` على المجمع لإعطاء مؤشر خطأ الحدود. ضع رسالة الخطأ في الوصف. البرنامج النصي يربطه المدخلات، الذي يتلقى `aria-invalid="true"`.

:::example {id="components/radio/state-error" label="زرّ اختيار بحالة خطأ"}
:::

### التركيز

عندما يضغط المستخدم على علامة التبويب لتركيز زر الراديو، يعطي `:focus-visible` المؤشر حلقة تركيز. المثال ينطبق على صنف `focus-visible` للمدخلات، والتي أنماط المكوّن بنفس طريقة `:focus-visible`.

:::example {id="components/radio/state-focus" label="زرّ الاختيار عند التركيز عليه"}
:::

## إمكانية الوصول

- لف المجموعة في `<fieldset>` باستخدام `<legend>`. توضح الأسطورة السؤال المشترك، كما هو الحال في المثال أعلاه.
- ضع التسمية المرئي داخل نفس `<label>` كمدخل.
- ينقل اللسان التركيز إلى المجموعة إلى الزر المحدد. مفاتيح الأسهم تغير التحديد داخل المجموعة. هذا هو سلوك المتصفح الأصلي للمدخلات التي تشارك `name`.
- وصف الأخطاء في النص بحيث يمكن للمستخدمين التعرف عليها بشكل مستقل عن اللون.
- مؤشر في بداية الصف يتبع حافة البداية المنطقية والمرايا في تخطيطات من اليمين إلى اليسار. في وضع الألوان القسري، يستخدم المؤشر ألوان النظام.

## JavaScript

يقوم `SF.Radio.setState(input, state)` بتحديث خصائص `checked` و `disabled` الخاصة بزر الراديو الأصلي ويعيد رسم المجموعة بأكملها.

```js
const input = document.querySelector('input[name="delivery"][value="download"]');
SF.Radio.setState(input, {checked: true});
```

الدالة تقبل فقط `<input type="radio">` و ترجع `false` لعنصر آخر. لا ترسل `change`. مقابض السكربتات تعيد ضبط النموذج تلقائياً.

يسجل المكوّن صنف `Radio`. يتوفر `SF.Loader` عند إطلاق `sf-loader-init` على `window`. بمجرد تسجيل الصنف، يمر `SF.Loader.ready('Radio', callback)` إلى معاودة الاتصال.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Radio', (Radio) => {
  const option = new Radio({param: {name: 'delivery', value: 'courier', title: 'Courier', size: '1'}});
  document.querySelector('#delivery').append(option.render());
}));
```

وتشمل المعلمات `title`, `description`, `help` (اسم رمز تلميح), `size` (`1/2`, `1`أو، أو `2`), `name`, `value`, `checked`—  و `disabled`. مع `type: 'font'`، الطبقة يبني مجموعة كاملة من البلاط عينة. مجموعة `count` إلى عدد البلاط, `text` إلى العينة، `value` و `description` إلى صفيفات من القيم والأوصاف، و `checked` إلى مُنتقى رقم عنصر `attrs` إلى المدخلات والصنف من `attrs.class` إلى الغلاف.

## الأصناف

**`sf-radio-button`**

| الدور | الأصناف |
|:--- |:--- |
| بلوك | `sf-radio-button` |
| أجزاء | `sf-radio-button-box`, `sf-radio-button-container`, `sf-radio-button-description`, `sf-radio-button-mark`, `sf-radio-button-text`, `sf-radio-button-top` |
| الأحجام والأحجام | `sf-radio-button--size-1`, `sf-radio-button--size-1/2`, `sf-radio-button--size-2` |

**`sf-radio-wrap`**

| الدور | الأصناف |
|:--- |:--- |

**`sf-radio-group`**

| الدور | الأصناف |
|:--- |:--- |

**`sf-radio-text`**

| الدور | الأصناف |
|:--- |:--- |

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

استخدم هذه المتغيرات المستقرة لتخصيص المكوّن. كما هو الحال مع السمات، تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير. يترك Framework هذه المتغيرات غير محددة. اضبطها على المكوّن (`.sf-radio-button`) أو أي سلف. أنها تؤثر على مظهر الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تظل كل حالة مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:--- |:--- |:--- |
| `--sf-radio-button-background-color` | ملء حلقة. التركيز لديه ملء الخاصة بها. | `transparent` |
| `--sf-radio-button-border-color` | لون الحلقة عند عدم التحديد. تستخدم الحالات المحددة والمحصورة والخطأ والمعطلة ألوانها الخاصة. | `var(--sf-outline)` |
| `--sf-radio-button-border-width` | سمك الحلقة. | `var(--sf-px)` |
| `--sf-radio-button-color` | لون التسمية في بقية. الدولة المعوقين يستخدم لونه الخاص. | `var(--sf-on-surface)` |
| `--sf-radio-button-size` | عرض حلقة والارتفاع. | `var(--sf-text-height-1)`، يختلف حسب الحجم |
| `--sf-radio-button-gap` | الفجوة بين الدائرة وعلامتها. جميع الأحجام تستخدم --sf-space-1/2 للتباعد المضمن (12 افتراضيا، 8 في تخطيطات مدمجة وعلى الهواتف). | `var(--sf-space-1/2)` |
| `--sf-radio-button-checked-color` | حلقة الحدود ونقطة ملء عند تحديد. الدولة المعوقين يستخدم الألوان الخاصة بها. | `var(--sf-primary)` |
| `--sf-radio-button-invalid-border-color` | حلقة زر الراديو في حالة الخطأ. | `var(--sf-error)` |

```css
.sf-radio-button {
  --sf-radio-button-background-color: transparent;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تحددها والأجزاء المكوّنة تقرأها. يمكن أن تتغير أسمائهم وسلوكهم في أي إصدار، لذا تجنب تعيينهم في رمز المشروع. تأتي الإعدادات الافتراضية من قواعد الكتلة الأساسية (`.sf-radio-button` و `.sf-radio-wrap` و `.sf-radio-group` و `.sf-radio-text`). حيث لا يتم سرد أي افتراضي، فقط المُعدِّلات تحدد القيمة.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:--- |:--- |:--- |
| `--sf-radio-button--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-wrap--type-font:hover`: `transparent` | `background-color` |
| `--sf-radio-button--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition-duration`, `transition` |
| `--sf-radio-button--easing` | `var(--sf-ease-move)` | `transition-timing-function`, `transition` |
| `--sf-radio-button--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button--size-1/2`: `var(--sf-radio-button-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-radio-button-box--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-background-color, transparent)` | `background-color` |
| `--sf-radio-button-box--border` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button .sf-radio-button-box`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `border-color`, `inset-inline-end` |
| `--sf-radio-button-box--border-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-radio-button-box--border-end-end-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-radio-button-box--border-end-start-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-radio-button-box--border-start-end-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-radio-button-box--border-start-start-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-radio-button-box--border-style` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button .sf-radio-button-box`: `solid` | `border-style` |
| `--sf-radio-button-box--border-width` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-border-width, var(--sf-px))` | `border-width`, `inset-inline-end` |
| `--sf-radio-button-box--box-shadow` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button:has(input:not(:disabled):not(.disabled).focus-visible) .sf-radio-button-box`: `none` | `box-shadow` |
| `--sf-radio-button-box--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button .sf-radio-button-box`: `var(--sf-a0)` | `gap` |
| `--sf-radio-button-box--height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-box`: `var(--sf-radio-button-size, var(--sf-text-height-1/2))` | `height`, `--sf-radio-button-mark--height` |
| `--sf-radio-button-box--width` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-box`: `var(--sf-radio-button-size, var(--sf-text-height-1/2))` | `width`, `--sf-radio-button-mark--width` |
| `--sf-radio-button-container--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button .sf-radio-button-container`: `transparent` | `background-color` |
| `--sf-radio-button-description--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button .sf-radio-button-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-radio-button-description--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button .sf-radio-button-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-radio-button-description--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-radio-button-description--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button .sf-radio-button-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-radio-button-description--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-radio-button-mark--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button:has(input:checked):not(:has(input:disabled)) .sf-radio-button-mark`: `var(--sf-radio-button-checked-color, var(--sf-primary))` | `background-color` |
| `--sf-radio-button-mark--border-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button .sf-radio-button-mark`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-radio-button-mark--height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-mark`: `calc(var(--sf-radio-button-box--height) / 2)` | `height` |
| `--sf-radio-button-mark--width` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-mark`: `calc(var(--sf-radio-button-box--width) / 2)` | `width` |
| `--sf-radio-button-text--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button .sf-radio-button-text`: `transparent` | `background-color` |
| `--sf-radio-button-text--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button .sf-radio-button-text`: `var(--sf-radio-button-color, var(--sf-on-surface))` | `color` |
| `--sf-radio-button-text--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-radio-button-text--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-radio-button-text--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-radio-button-text--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-radio-button-top--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button .sf-radio-button-top`: `transparent` | `background-color` |
| `--sf-radio-button-top--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-top`: `var(--sf-space-1/4)` | `gap` |

## انظر أيضًا

- [عنصر الاختيار المقسّم](/ar/smart/actions/segmented/) لاختيار نمط نوع أو خيارات قصيرة أخرى باستخدام البلاط.
- [مربّع الاختيار](/ar/components/forms/checkbox/)
- [مفتاح التبديل](/ar/components/forms/switch/)
- [زر الراديو مكون ذكي](/ar/smart/forms/radio/)
