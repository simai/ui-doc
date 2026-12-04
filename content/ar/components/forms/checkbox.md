---
title: "مربّع الاختيار"
description: "اسمح بتحديد خيار مستقل أو عدّة خيارات، أو بعرض حالة التحديد الجزئي."
profile: reference
---

# مربّع الاختيار

:badge[sf-checkbox]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

استخدم مربع اختيار لتبديل خيار مستقل أو تحديد قيم متعددة من قائمة. للخيارات الحصرية المتبادلة، استخدم [أزرار الراديو](/ar/components/forms/radio/). لتطبيق الإعداد على الفور، استخدم [مفتاح التبديل](/ar/components/forms/switch/).

## مثال

:::example {id="components/checkbox/overview" label="مربّع اختيار مع تسمية"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. داخل `label.sf-checkbox`، ضع `sf-checkbox-box` يحتوي على `<input type="checkbox">` و `sf-icon`، متبوعًا بـ `sf-checkbox-container` يحتوي على التسمية.

- يوفر المجمع `<label class="sf-checkbox">` اسم متاح لقارئات الشاشة ومنطقة قابلة للنقر. يجد البرنامج النصي مربعات اختيار باستخدام `label.sf-checkbox`.
- يقوم `<input type="checkbox">` الأصلي بتزويد `name` و `value` و `checked` و `disabled` بالتركيز والمشاركة في تقديم النموذج. اجعله طفلًا مباشرًا من `sf-checkbox-box`. يخفي CSS الإدخال الأصلي فقط في هذا الموضع. في مكان آخر يظهر كصندوق اختيار المتصفح.
- يعرض `sf-icon` بعد الإدخال العلامة. يكتب البرنامج النصي `check` للفحص أو `remove` للمختلطة. بدون الرمز، يكون المؤشر فارغًا.
- ضع النص في `sf-checkbox-container`. ضع علامة `sf-checkbox-label` داخل `sf-checkbox-top` أو مباشرة في الحاوية، والوصف في `sf-checkbox-description`.

## الأشكال المتاحة

### الحجم

`sf-checkbox--size-1/2`, `sf-checkbox--size-1`, `sf-checkbox--size-2` • [مرجع الصف](#الأصناف)

الأحجام الثلاثة، `sf-checkbox--size-1/2` و `sf-checkbox--size-1` و `sf-checkbox--size-2`، تتطابق حقول النموذج وأزرار الراديو والمفاتيح. المؤشر والتسمية والوصف مقياس معا. تطابق الحقول والأزرار الأخرى في النموذج. في القائمة، استخدم حجم القائمة.

:::example {id="components/checkbox/sizes" label="أحجام مربّع الاختيار"}
:::

### تركيب المكوّن

قم بتوفير تسمية لإعطاء مربع الاختيار اسمًا يمكن الوصول إليه. استخدم `sf-checkbox-description` للحصول على وصف. للحصول على تلميح، ضع [زر المساعدة](/ar/smart/feedback/help-mark/) (`sf-help-mark`) بجوار التسمية في `sf-checkbox-top`. يفتح هذا الزر المنفصل التلميح دون تبديل خانة الاختيار. لا يمكن أن يفتح `sf-icon` عادي في التسمية تلميحًا. يربط البرنامج النصي التسمية والوصف بالمدخل باستخدام `aria-labelledby` و `aria-describedby`، مع الحفاظ على أي قيم `id` التي قمت بتعيينها.

:::example {id="components/checkbox/composition" label="تسمية ووصف وأيقونة"}
:::

### موضع المؤشّر

يحدد ترتيب الجزأين داخل `<label>` موضع المؤشر. ضعه في بداية الصف في نماذج نموذجية أو في نهاية صف الإعدادات عندما يكون هذا التخطيط متسقًا في جميع أنحاء الواجهة.

:::example {id="components/checkbox/position" label="موضع المؤشّر"}
:::

## الحالات

يتحكم الإدخال الأصلي في جميع الحالات. فقط خطأ يتطلب صنف على المجمع. يعالج المكوّن تحوم وحالات الضغط تلقائيًا.

### محدّد

السمة `checked` الأصلية تملأ المؤشر باللون الأساسي وتعرض علامة الاختيار.

:::example {id="components/checkbox/state-checked" label="غير محدّد ومحدّد" preview=sandbox}
:::

### تحديد جزئي

استخدم الحالة المختلطة عند تحديد بعض خيارات الطفل فقط. يعرض المؤشر اندفاعة. لا تحتوي هذه الحالة على سمة HTML أصلية أو قيمة ثالثة مقدمة. اضبط `input.indeterminate = true`، أو قم بتزويد `data-indeterminate` للبرنامج النصي لنسخه إلى الخاصية مرة واحدة عند التهيئة. استخدم JavaScript للتغييرات اللاحقة.

:::example {id="components/checkbox/state-indeterminate" label="تحديد جزئي"}
:::

### معطّل

السمة `disabled` الأصلية تعتم المؤشر والنص في كل حالة، بما في ذلك مختلطة. لا يمكن أن يتلقى مربع الاختيار التركيز ويتم حذفه من عمليات إرسال النموذج.

:::example {id="components/checkbox/state-disabled" label="مربّعات اختيار معطّلة"}
:::

### خطأ

تطبيق `error` على المجمع لإعطاء مؤشر خطأ الحدود. ضع رسالة الخطأ في الوصف. البرنامج النصي يربطه المدخلات، الذي يتلقى `aria-invalid="true"`.

:::example {id="components/checkbox/state-error" label="مربّع اختيار بحالة خطأ"}
:::

### التركيز

عندما يضغط المستخدم على علامة التبويب لتركيز مربع الاختيار، يعطي `:focus-visible` المؤشر حلقة تركيز. المثال ينطبق على صنف `focus-visible` للمدخلات، والتي أنماط المكوّن بنفس طريقة `:focus-visible`.

:::example {id="components/checkbox/state-focus" label="مربّع الاختيار عند التركيز عليه"}
:::

## إمكانية الوصول

- ضع التسمية المرئي داخل نفس `<label>` كمدخل.
- لف خانات الاختيار ذات الصلة في `<fieldset>` مع `<legend>`. توضح الأسطورة السؤال المشترك وتوضح أنه يُسمح بتحديدات متعددة. يقدم كل مربع اختيار قيمته الخاصة.
- وصف الأخطاء في النص بحيث يمكن للمستخدمين التعرف عليها بشكل مستقل عن اللون.
- حدد خيارات الاختيار المسبق فقط عندما يكون هناك سبب محدد للمهمة.
- الفضاء تبديل خانة الاختيار. يوفر المكوّن مؤشر تركيز مرئي.
- مؤشر في بداية الصف يتبع حافة البداية المنطقية والمرايا في تخطيطات من اليمين إلى اليسار.

:::example {id="components/checkbox/group" label="مجموعة مربّعات اختيار"}
:::

مربع الاختيار القائم على صنف تحتل سطر واحد من النص. حاوية لها يحدد تباعد الصف. لمجموعة مع التباعد القياسي (40 في حجم `1`، 60 مع وصف، أو 32 في منطقة مدمجة)، استخدام [إدخال الاختيار](/ar/smart/forms/input-choice/) `sf-input-choice` مع `appearance="list"`، أو استخدام خانات الاختيار الذكية.

## JavaScript

`SF.Checkbox.setState(input, state)` يغير حالة مربع الاختيار الأصلي ويعيد رسم المؤشر.

```js
const input = document.querySelector('input[name="mixed"]');
SF.Checkbox.setState(input, {checked: false, indeterminate: true, disabled: false});
```

تقبل الدالة `<input type="checkbox">` فقط والحقول `checked` و `indeterminate` و `disabled`. وهي ترجع `false` لعنصر آخر. لا ترسل `change`. بعد تغيير القيمة، يرسل التطبيق الحدث المناسب ويحدّث نموذج بياناته.

يقوم المكوّن بتسجيل صنف `Checkbox`، التي تبني خانة اختيار من معلماتها. يتوفر `SF.Loader` عند إطلاق `sf-loader-init` على `window`. بمجرد تسجيل الصنف، يمرر `SF.Loader.ready('Checkbox', callback)` إلى رد الاتصال.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Checkbox', (Checkbox) => {
  const checkbox = new Checkbox({
    param: {name: 'updates', value: 'yes', title: 'تلقّي المستجدات', size: '1'},
  });
  document.querySelector('#settings').append(checkbox.render());
}));
```

وتشمل المعلمات `title`، `description`، `help` (اسم رمز التلميح)، `size` (`1/2`، `1`، أو `2`)، `name`، `value`، `checked`، `disabled`، و`indeterminate`. ينطبق المكوّن `attrs` على المدخلات والصنف من `attrs.class` إلى المجمع.

## الأصناف

| الدور | الأصناف |
|:--- |:--- |
| بلوك | `sf-checkbox` |
| أجزاء | `sf-checkbox-box`, `sf-checkbox-container`, `sf-checkbox-description`, `sf-checkbox-label`, `sf-checkbox-top` |
| الأحجام والأحجام | `sf-checkbox--size-1`, `sf-checkbox--size-1/2`, `sf-checkbox--size-2` |

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

استخدم هذه المتغيرات المستقرة لتخصيص المكوّن. كما هو الحال مع السمات، تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير. يترك Framework هذه المتغيرات غير محددة. اضبطها على المكوّن (`.sf-checkbox`) أو أي سلف. أنها تؤثر على مظهر الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تظل كل حالة مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:--- |:--- |:--- |
| `--sf-checkbox-background-color` | املأ المربع غير المحدد. تستخدم الحالات المدققة والخطأ والمعطلة التعبئة الخاصة بها. | `var(--sf-surface-place)` |
| `--sf-checkbox-border-color` | حدود المربع غير المحدد. تستخدم الدول التي تم فحصها، تحوم، خطأ، والدول المعطلة حدودها الخاصة. | `var(--sf-outline)` |
| `--sf-checkbox-border-width` | عرض الحدود على جميع الجوانب الأربعة من المربع. | `var(--sf-px)` |
| `--sf-checkbox-radius` | مربع نصف قطر الزاوية. | `var(--sf-radius--ui)` |
| `--sf-checkbox-size` | عرض مربع والارتفاع. | `var(--sf-text-height-1)`، يختلف حسب الحجم |
| `--sf-checkbox-gap` | الفجوة بين المربع وعلامته. تستخدم جميع الأحجام --sf-space-1/2 للتباعد المضمن (12 افتراضيًا، 8 في تخطيطات مدمجة وعلى الهواتف). | `var(--sf-space-1/2)` |
| `--sf-checkbox-checked-background-color` | ملء مربع والحدود عند فحصها، غير محدد، أو الضغط عليها. خطأ والدول المعوقين لديها أنماط الخاصة بهم. | `var(--sf-primary)` |
| `--sf-checkbox-invalid-border-color` | حدود الصندوق في حالة الخطأ. | `var(--sf-error)` |

```css
.sf-checkbox {
  --sf-checkbox-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تضبطها والأجزاء المكوّنة تقرأها. يمكن أن تتغير أسمائهم وسلوكهم في أي إصدار، لذلك تجنب تعيينهم في رمز المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-checkbox`). حيث لا يتم سرد أي افتراضي، فقط المُعدِّلات تحدد القيمة.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:--- |:--- |:--- |
| `--sf-checkbox--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition`, `transition-duration` |
| `--sf-checkbox--easing` | `var(--sf-ease-move)` | `transition`, `transition-timing-function` |
| `--sf-checkbox--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox--size-1/2`: `var(--sf-checkbox-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-checkbox-box--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-background-color, var(--sf-surface-place))` | `background-color` |
| `--sf-checkbox-box--border` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-border-width, var(--sf-px)) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color` |
| `--sf-checkbox-box--border-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-border-color, var(--sf-outline))` | `border-color` |
| `--sf-checkbox-box--border-end-end-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-checkbox-box--border-end-start-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-checkbox-box--border-start-end-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-checkbox-box--border-start-start-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-checkbox-box--box-shadow` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox:has(input:not(:disabled):not(.disabled).focus-visible) .sf-checkbox-box`: `none` | `box-shadow` |
| `--sf-checkbox-box--height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-box`: `var(--sf-checkbox-size, var(--sf-text-height-1/2))` | `height` |
| `--sf-checkbox-box--width` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-box`: `var(--sf-checkbox-size, var(--sf-text-height-1/2))` | `width` |
| `--sf-checkbox-container--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox .sf-checkbox-container`: `transparent` | `background-color` |
| `--sf-checkbox-description--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox .sf-checkbox-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-checkbox-description--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox .sf-checkbox-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-checkbox-description--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-checkbox-description--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox .sf-checkbox-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-checkbox-description--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-checkbox-label--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox .sf-checkbox-label`: `transparent` | `background-color` |
| `--sf-checkbox-label--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox .sf-checkbox-label`: `var(--sf-on-surface)` | `color` |
| `--sf-checkbox-label--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox .sf-checkbox-label`: `var(--sf-text--family)` | `font-family` |
| `--sf-checkbox-label--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-label`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-checkbox-label--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox .sf-checkbox-label`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-checkbox-label--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-label`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-checkbox-top--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox .sf-checkbox-top`: `transparent` | `background-color` |
| `--sf-checkbox-top--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-checkbox .sf-checkbox-top`: `var(--sf-space-1/4)` | `gap` |

## انظر أيضًا

- [أزرار الاختيار](/ar/components/forms/radio/)
- [مفتاح التبديل](/ar/components/forms/switch/)
- [مكون مربع الاختيار الذكي](/ar/smart/forms/checkbox/)
