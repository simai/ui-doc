---
title: "حقل الكمّية"
description: "أدخل قيمة عددية دقيقة أو عدّلها بأزرار الزيادة والنقصان."
profile: reference
---

# حقل الكمّية

:badge[sf-quantity]{variant=outline scheme=on-surface size=1/2} :badge[1.10.1]{variant=outline scheme=on-surface size=1/2}

استخدم حقل كمية لكتابة رقم أو ضبطه باستخدام أزرار سالبة و موجبة. يعمل على كميات محدودة مثل العناصر أو المقاعد أو المشاركين. لنص النموذج الحر، استخدم [حقل نص](/ar/components/forms/inputs/). لإدخال رقمي بسيط مع وحدة وبدون أزرار، استخدم `sf-quantity--steppers-none`، مع صف `sf-quantity-row` و `sf-quantity-unit` بعد الرقم. يبني [حقل الكمية الذكية](/ar/smart/forms/quantity/) هذا الإصدار مع `steppers="none"`. يحل رمز سلة المهملات `removable` الخاص به محل وضع الصف السفلي.

## مثال

:::example {id="components/quantity/overview" label="حقل عدد المقاعد" preview=sandbox log="change" log_console=true log_open=false}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. داخل `label.sf-quantity`، ضع علامة `sf-quantity-label` و `sf-quantity-wrap` التي تحتوي على زر التخفيض، و `<input>` الأصلي، وزر الزيادة.

- استخدم `<label class="sf-quantity">` مع صنف الحجم والمرافق `flex flex-col`. يجد البرنامج النصي الحقول باستخدام `.sf-quantity`.
- ضع `sf-quantity-text` داخل `sf-quantity-label` للتسمية. علامة النجمة `sf-quantity-required` تمثل حقلًا مطلوبًا. يربط البرنامج النصي التسمية بالمدخل باستخدام `aria-labelledby`.
- من بين زري `sf-quantity-count`، يقوم أول انخفاض والزيادات الثانية بزيادة القيمة. استخدم أزرار الأيقونة المحايدة ذات التركيز المنخفض: `sf-icon-button--icon sf-icon-button--ghost sf-icon-button--on-surface sf-icon-button--on-surface-variant` مع `type="button"` و `aria-label` الفردية. تظهر الخلفية فقط عند التمرير. أحجام `sf-quantity` الأزرار خطوة واحدة تحت الحقل بغض النظر عن صنف الحجم في الترميز.
- `<input type="text">` مع `inputmode="numeric"` أو `"decimal"` يحمل القيمة و `name`. تعيين الحدود وزيادة مع `min`، `max`، و`step`. يستخدم الحقل نوع `text` حتى يتمكن من عرض الأرقام في موقع الصفحة.

## الأشكال المتاحة

### الحجم

`sf-quantity--size-1/3`, `sf-quantity--size-1/2`, `sf-quantity--size-1`, `sf-quantity--size-2`, `sf-quantity--size-3` • [مرجع الصف](#الأصناف)

تتطابق أحجام الحقول الخمسة مع حقول النص: 28 و 32 و 40 و 48 و 56 بكسل على سطح المكتب. يتطابق كل ارتفاع مع حقل نص من نفس الحجم. يقوم التحجيم بقياس التسمية والحقل والأزرار معًا.

:::example {id="components/quantity/sizes" label="أحجام حقل الكمّية"}
:::

### العرض

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [مرجع الصف](#الأصناف)

اختر العرض للقيمة المتوقعة. استخدم `short` لمدة 20 حرفا على مقياس العرض (التاريخ والرقم والرمز)، `medium` 28 (الاسم أو الهاتف)، أو `long` 44 (المسار، البريد الإلكتروني، العنوان). تطبيق الصنف إلى الجذر (`.sf-quantity`لا يمكن أن يتجاوز الحقل هذا العرض أو الحاوية. عرض مقياس مع حجم النص والكثافة وتخطيط الهاتف: 160 و 224 و 352 بكسل لنص 16 بكسل، أو 140 و 196 و 308 بكسل عند الكثافة المدمجة وعلى الهواتف. بدون صنف العرض، يملأ الحقل الحاوية الخاصة به. ال `sf-input-quantity` ينطبق المكوّن الذكي على نفس الصنف باستخدام `width="short | medium | long"`، لذلك عرضه هو الصحيح على الطلاء الأول.

:::example {id="components/quantity/width" label="عرض حقل الكمّية"}
:::

### المظهر

`sf-quantity--filled` • [مرجع الصف](#الأصناف)

يحتوي الحقل الافتراضي على حدود رقيقة. بالنسبة للأشكال والألواح الكثيفة، يعطي `sf-quantity--filled` سطحًا نغميًا مع خط سفلي بدلاً من الحدود المحيطة، مثل `sf-input--filled`. يغمق ملء خطوة واحدة على تحوم. بينما أنواع المستخدم، يظهر الحقل الحدود العادية. تستخدم حالات الخطأ والعجز التعبئة الخاصة بها. استخدم مظهرًا واحدًا في جميع أنحاء النموذج.

:::example {id="components/quantity/variants" label="حقول بحدود وأخرى بتعبئة"}
:::

### الحدود ومقدار الخطوة

تعيين `min` و `max` و `step` على الإدخال لتحديد الحدود وخطوة الزر. يصبح كل زر معطلاً عند الحد المقابل له. عندما يغادر التركيز الحقل، يتم تثبيت قيمة تم إدخالها يدويًا إلى النطاق دون التقريب إلى خطوة. يبقى الحقل الفارغ فارغًا. افتراضيًا، يحدد `step` عدد المنازل العشرية.

:::example {id="components/quantity/bounds" label="خطوات بأعداد صحيحة أو كسرية"}
:::

### تنسيق الأرقام

يقوم الحقل بتنسيق الرقم في لغة الصفحة. قم بتعيين لغة مختلفة باستخدام `data-locale` بتنسيق `Intl.NumberFormat`. استخدم `data-precision` للمنازل العشرية و `data-grouping="false"` لتعطيل تجميع الأرقام.

:::example {id="components/quantity/formatting" label="تنسيق الأرقام بحسب اللغة والمنطقة"}
:::

### نمط الإدخال

افتراضيا، الحقل شرائط الأحرف التي لا يمكن أن تشكل رقما. `data-input-mode="strict"` يمنع كتابة أو لصق أحرف غير صالحة. `data-allow-negative="true"` يسمح علامة ناقص. `data-allow-decimal="true"` يسمح جزء كسور. إذا حذف، يسمح إدخال كسور عندما تتجاوز الدقة الصفر. `data-mask="true"` تمكن قناع Framework الرقمي. فإنه يحتفظ القيمة بين `min` و `max` مع الكسور العشرية المحددة ودون تجميع الأرقام.

:::example {id="components/quantity/input-modes" label="إدخال مقيّد وقناع رقمي"}
:::

## الحالات

خصائص الإدخال الأصلية تحكم في الحالات. فقط خطأ يتطلب صنف على المجمع. البرنامج النصي يمكّن أو يعطل كل زر بناءً على حالة الإدخال والقيمة. يعالج المكوّن تحوم تلقائيًا.

### عند بلوغ أحد الحدّين

في `min`، يتم تعطيل زر التخفيض. في `max`، يتم تعطيل زر الزيادة.

:::example {id="components/quantity/state-boundary" label="عند بلوغ أحد الحدّين"}
:::

### للقراءة فقط

تحافظ السمة `readonly` الأصلية على القيمة قابلة للتركيز ومتاحة للنسخ أثناء تعطيل كلا الزرين.

:::example {id="components/quantity/state-readonly" label="حقل للقراءة فقط"}
:::

### معطّل

السمة `disabled` الأصلية تعتم الحقل بأكمله وتعطيل كلا الأزرار. القيمة محذوفة من إرسال النموذج.

:::example {id="components/quantity/state-disabled" label="حقل معطّل"}
:::

### خطأ

الطبقة `error` على المجمع يعطي الحقل حدود الخطأ. أزرار ناقص زائد والاحتفاظ ألوانها. وضع رسالة الخطأ أسفل الحقل في `sf-quantity-hint-text-wrap` مع `data-field-message="error"`. هذا الخط يأخذ لون الخطأ. البرنامج النصي علامات الإدخال مع `aria-invalid="true"` ويربط الرسالة باستخدام `aria-describedby` و `aria-errormessage`. خارج حالة الخطأ، نفس السطر بمثابة تلميح مستمر.

:::example {id="components/quantity/state-error" label="حقل بحالة خطأ"}
:::

### التركيز

يتلقى إطار الحقل المركز أو الزر حلقة تركيز سواء نقر المستخدم أو ضغط على علامة التبويب. انقر فوق حقل المثال أو اضغط على علامة التبويب لتركيزها.

:::example {id="components/quantity/state-focus" label="الحقل عند التركيز عليه"}
:::

## إمكانية الوصول

- أعط الحقل علامة مرئية. أعط كل زر `aria-label` الخاص به يصف ما يتغير، مثل "خفض عدد المقاعد".
- الأزرار والمدخلات في ترتيب التركيز. يمكن للمستخدمين كتابة القيمة أو تنشيط زر باستخدام Space أو Enter.
- تعلن قارئات الشاشة عن تعطيل زر عند حده غير متوفر. حدد الحدود في التسمية أو التلميح.
- وصف الأخطاء في النص بحيث يمكن للمستخدمين التعرف عليها بشكل مستقل عن اللون. يجب على التطبيق أيضا التحقق من صحة القيمة على الخادم.
- في وضع الألوان القسري، تستخدم حلقة التركيز لون النظام.

## JavaScript

يؤدي تفعيل زر إلى تغيير القيمة بخطوة واحدة وإرسال حدث `change` على الإدخال. تنتج الطباعة أحداث `input` و `change` القياسية. تؤدي إعادة تعيين نموذج إلى استعادة القيمة الأولية للمدخل ما لم يقم معالج إعادة التعيين بإلغاء الحدث.

:::example {id="components/quantity/reset" label="إعادة ضبط النموذج"}
:::

في المثال، تعيد الصفحة حساب إجمالي الطلب على `change`.

:::example {id="components/quantity/total" label="إجمالي الطلب بحسب الكمّية" preview=sandbox log="change" log_open=false}
:::

يسجل المكوّن صنف `Quantity`. يتوفر `SF.Loader` عند إطلاق `sf-loader-init` على `window`. بمجرد تسجيل الصنف، يمر `SF.Loader.ready('Quantity', callback)` إلى معاودة الاتصال.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Quantity', (Quantity) => {
  const field = new Quantity({
    param: {label: 'عدد المقاعد', name: 'places', value: 2, min: 1, max: 10, required: false,
      decrementLabel: 'تقليل عدد المقاعد', incrementLabel: 'زيادة عدد المقاعد'},
  });
  document.querySelector('#order').append(field.render());
}));
```

وتشمل المعلمات `label`, `name`, `value`, `placeholder`, `size` (`1/2`, `1`, `2`), `min`, `max`, `step`, `precision`, `grouping`, `locale`, `inputMode` (`soft` أو `strict`), `allowNegative`, `allowDecimal`, `mask`, `required`, `disabled`, `readonly`, `decrementLabel`, `incrementLabel`, `decrementIcon`—  و `incrementIcon`. افتراضيا الحقل اختياري وليس لديه تسمية. مجموعة `label`، وتعيين `required` عندما تكون القيمة مطلوبة. يتم تسمية الأزرار "قيمة النقص" و "زيادة القيمة" في لغة الصفحة. استخدم `decrementLabel` و `incrementLabel` لتحديد ما هي التغييرات.

## الأصناف

| الدور | الأصناف |
|:--- |:--- |
| بلوك | `sf-quantity` |
| أجزاء | `sf-quantity-count`, `sf-quantity-hint-text-wrap`, `sf-quantity-inherited`, `sf-quantity-label`, `sf-quantity-required`, `sf-quantity-row`, `sf-quantity-text`, `sf-quantity-unit`, `sf-quantity-wrap` |
| المعدّلات | `sf-quantity--filled`, `sf-quantity--steppers-none` |
| الأحجام والأحجام | `sf-quantity--size-1`, `sf-quantity--size-1/2`, `sf-quantity--size-1/3`, `sf-quantity--size-2`, `sf-quantity--size-3` |

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

استخدم هذه المتغيرات المستقرة لتخصيص المكوّن. كما هو الحال مع السمات، تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير. يترك Framework هذه المتغيرات غير محددة. اضبطها على المكوّن (`.sf-quantity`) أو أي سلف. أنها تؤثر على مظهر الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تظل كل حالة مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:--- |:--- |:--- |
| `--sf-quantity-background-color` | ملء الحقل في بقية. حالة الخطأ يستخدم ملء الخاصة بها. | `var(--sf-transparent)` |
| `--sf-quantity-border-color` | الحدود الميدانية في بقية. تحوم, الضغط, خطأ, والدول المعوقين استخدام حدودها الخاصة. | `var(--sf-outline)` |
| `--sf-quantity-border-width` | عرض الحدود الميدانية من جميع الجوانب. | `var(--sf-px)` |
| `--sf-quantity-radius` | نصف قطر زاوية الحقل | `var(--sf-radius--ui)` |
| `--sf-quantity-color` | لون الرقم. الدولة المعوقين يستخدم لونه الخاص. | `var(--sf-on-surface)` |
| `--sf-quantity-padding-inline` | الحشو قبل زر ناقص وبعد زر زائد. افتراضيا فإنه يطابق التخليص الرأسي، والحفاظ على أزرار متباعدة بالتساوي من الحواف. | `calc((var(--sf-ui-1--control-height) - var(--sf-ui-1\/2--control-height)) / 2 - var(--sf-px))`، يختلف حسب الحجم |
| `--sf-quantity-padding-block` | الحشو الميداني فوق وتحت المحتوى. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`، يختلف حسب الحجم |
| `--sf-quantity-gap` | الفجوة بين الأزرار والرقم في المكوّن المستند إلى الصنف. في sf-input-quantity الفجوة هي 0، ووضع الأزرار مباشرة بجانب الرقم. | `var(--sf-space-2)` |
| `--sf-quantity-stepper-radius` | نصف قطر الزاوية من ناقص زائد أزرار. | `var(--sf-radius-1\/2)` |
| `--sf-quantity-invalid-border-color` | حدود الحقل في حالة الخطأ. | `var(--sf-error)` |

```css
.sf-quantity {
  --sf-quantity-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تضبطها والأجزاء المكوّنة تقرأها. يمكن أن تتغير أسمائهم وسلوكهم في أي إصدار، لذلك تجنب تعيينهم في رمز المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-quantity`). حيث لا يتم سرد أي افتراضي، فقط المُعدِّلات تحدد القيمة.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:--- |:--- |:--- |
| `--sf-quantity--inset` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--steppers-none.sf-quantity--size-1/3`: `max(var(--sf-space-1/2), var(--sf-b2))` | `--sf-quantity--value-inset` |
| `--sf-quantity--line-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--steppers-none.sf-quantity--size-1/3`: `min(var(--sf-quantity-radius, var(--sf-radius--ui)), var(--sf-ui-1/3--control-height) / 2)` | `--sf-quantity--value-inset` |
| `--sf-quantity--number-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--size-1`: `calc(var(--sf-ui-1--control-height) - 2 * var(--sf-space-1/4))` | `--sf-quantity-wrap--padding-inline-end`, `--sf-quantity-wrap--padding-inline-start`, `--sf-icon-button--padding-bottom`, `--sf-icon-button--padding-inline-end`, `--sf-icon-button--padding-inline-start`, `--sf-icon-button--padding-top`, `height`, `block-size` |
| `--sf-quantity--place-variant` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-quantity-placeholder--color` |
| `--sf-quantity--value-inset` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--steppers-none:is(.sf-quantity--size-1/3, .sf-quantity--size-1/2, .sf-quantity--size-1, .sf-quantity--size-2, .sf-quantity--size-3) .sf-quantity-row > .sf-quantity-wrap`: `calc(var(--sf-quantity--inset) + max(calc(var(--sf-px) * 0), var(--sf-quantity--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-quantity-wrap--padding-inline-start`, `--sf-quantity-wrap--padding-inline-end` |
| `--sf-quantity-hint-text-wrap--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity .sf-quantity-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-quantity-hint-text-wrap--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--size-1 .sf-quantity-hint-text-wrap`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-hint-text-wrap--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--size-1 .sf-quantity-hint-text-wrap`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-input--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity .sf-quantity-wrap input`: `transparent` | `background-color` |
| `--sf-quantity-input--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity input`: `var(--sf-quantity-color, var(--sf-on-surface))` | `color` |
| `--sf-quantity-input--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-input--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-quantity-input--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-input--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-quantity-input--padding-inline-end` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--size-1 input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-end`, `width`, `inline-size` |
| `--sf-quantity-input--padding-inline-start` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--size-1 input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start`, `width`, `inline-size` |
| `--sf-quantity-label--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity .sf-quantity-label`: `transparent` | `background-color` |
| `--sf-quantity-label--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity .sf-quantity-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-quantity-placeholder--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-quantity-placeholder--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-placeholder--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity--size-1 .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-quantity-placeholder--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity--size-1 .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-quantity-required--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity .sf-quantity-required`: `var(--sf-on-surface)` | `color` |
| `--sf-quantity-required--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity .sf-quantity-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-required--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--size-1 .sf-quantity-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-required--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity .sf-quantity-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-required--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--size-1 .sf-quantity-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-text--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity .sf-quantity-text`: `var(--sf-on-surface)` | `color` |
| `--sf-quantity-text--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity .sf-quantity-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-text--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--size-1 .sf-quantity-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-text--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity .sf-quantity-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-text--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--size-1 .sf-quantity-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-wrap--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-quantity-wrap--block-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-ui-1--control-height)` | `height`, `block-size` |
| `--sf-quantity-wrap--border` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-border-width, var(--sf-px)) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-quantity-wrap--line-color` |
| `--sf-quantity-wrap--border-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-border-color, var(--sf-outline))` | `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-quantity-wrap--line-color` |
| `--sf-quantity-wrap--border-end-end-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-quantity-wrap--border-end-start-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-quantity-wrap--border-start-end-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-quantity-wrap--border-start-start-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-quantity-wrap--box-shadow` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity:has(input:not(:disabled):not(.disabled):focus) .sf-quantity-wrap`: `none` | `box-shadow` |
| `--sf-quantity-wrap--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-gap, var(--sf-space-2))` | `gap` |
| `--sf-quantity-wrap--line-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--filled:not(.error):has(input:enabled:not(:-moz-read-only)) .sf-quantity-wrap`: `var(--sf-quantity-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-quantity-wrap--padding-bottom` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom` |
| `--sf-quantity-wrap--padding-inline-end` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-inline, calc((var(--sf-ui-1--control-height) - var(--sf-quantity--number-height)) / 2 - var(--sf-px)))` | `padding-inline-end`, `inset-inline-end` |
| `--sf-quantity-wrap--padding-inline-start` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-inline, calc((var(--sf-ui-1--control-height) - var(--sf-quantity--number-height)) / 2 - var(--sf-px)))` | `padding-inline-start`, `top`, `bottom`, `inset-block`, `inset-inline-start` |
| `--sf-quantity-wrap--padding-top` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-top` |

## انظر أيضًا

- [الحقول النصية](/ar/components/forms/inputs/)
- [أزرار الأيقونات](/ar/components/actions/icon-buttons/)
