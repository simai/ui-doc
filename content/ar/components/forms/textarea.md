---
title: "حقل النصّ متعدّد الأسطر"
description: "استقبل نصًا حرًّا من عدّة أسطر، مثل تعليق أو تعليمات توصيل."
profile: reference
---

# حقل النصّ متعدّد الأسطر

:badge[sf-textarea]{variant=outline scheme=on-surface size=1/2} :badge[1.9.2]{variant=outline scheme=on-surface size=1/2}

تقبل منطقة النص تعليقًا أو وصفًا أو نصًا آخر حر الشكل مع فواصل الأسطر. للحصول على قيمة قصيرة على سطر واحد، استخدم [حقل نص](/ar/components/forms/inputs/).

## مثال

:::example {id="components/textarea/overview" label="حقل تعليق مع تلميح"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. داخل `label.sf-textarea`، ضع علامة `sf-textarea-label`، و `<textarea>` الأصلي، وتلميح `sf-textarea-hint-text-wrap`.

- استخدم `<label class="sf-textarea">` مع صنف حجم، وصنف مظهر (`sf-textarea--bordered` أو `sf-textarea--filled`)، والمرافق `flex flex-col`. يجد البرنامج النصي الحقول باستخدام `label.sf-textarea`.
- ضع `sf-textarea-text` داخل `sf-textarea-label` للتسمية. يربط البرنامج النصي بينه وبين الحقل باستخدام `aria-labelledby`، ويربط التلميح عبر `aria-describedby`، ويعين الحقل `id` إذا كان يفتقر إلى واحد.
- يحمل `<textarea>` الأصلي القيمة، `name`، `rows`، `maxlength`، `minlength`، `placeholder`، `autocomplete`، `inputmode`، `spellcheck`، و `wrap`. يقوم المتصفح بالتحقق من صحته وإرساله دون رمز إضافي. تعيين عدد الخطوط المرئية مع `rows`.
- التلميح اختياري. احتفظ بتسمية منفصلة لأن العنصر النائب يختفي مع أنواع المستخدمين.

## الأشكال المتاحة

### المظهر

`sf-textarea--bordered`, `sf-textarea--filled` • [مرجع الصف](#الأصناف)

استخدم `sf-textarea--bordered` لحدود رقيقة مقابل خلفية الصفحة أو `sf-textarea--filled` لسطح نغمي بأشكال كثيفة داخل البطاقات. عندما يكون الحقل المملوء مركزًا، فإنه يأخذ نفس الخلفية السطحية مثل الحقل الحدودي. كلا المتغيرات تتصرف بنفس الطريقة في جميع الدول. استخدم مظهرًا واحدًا في جميع النماذج.

:::example {id="components/textarea/variants" label="حقول بحدود وأخرى بتعبئة"}
:::

### بلا حدود

`sf-textarea--flush` • [مرجع الصف](#الأصناف)

الاستخدام `sf-textarea--flush` داخل عنصر تحكم مركب مثل ملحن رسالة، حيث يقوم الوالد بتزويد الحدود والخلفية والظل ومؤشر التركيز. لا يحتوي الحقل على حدود أو خلفية أو ظل أو تقريب أو حشو مضمن أو مقبض تغيير حجم أو حلقة تركيز خاصة به، بما في ذلك على التمرير والضغط. تتطابق الحشوة الرأسية مع حقل حدودي بما في ذلك عرض الحدود. النص يتوافق مع حقول النص والأزرار من نفس الحجم، ومنطقة ارتفاع النص ذات سطر واحد يطابق ارتفاعها.`data-auto-grow`, `data-min-rows`, `data-max-rows`يعمل كما يفعل مع المظاهر الأخرى.

أظهر التركيز على التحكم المركب باستخدام مخطط تفصيلي مع `:has(:focus-visible)`، كما في المثال. لا يرسم الحقل نفسه أي مؤشر تركيز. أعط الحقل اسمًا يمكن الوصول إليه من خلال تسمية مرئية أو `aria-label`. تحكم الأم الحشو حول النص. لا يزال `--sf-textarea-padding-block` و `--sf-textarea-padding-inline` يضبطان الحشو الخاص بالحقل.

:::example {id="components/textarea/flush" label="بلا حدود"}
:::

### الحجم

`sf-textarea--size-1/3`, `sf-textarea--size-1/2`, `sf-textarea--size-1`, `sf-textarea--size-2`, `sf-textarea--size-3` • [مرجع الصف](#الأصناف)

الأحجام الخمسة، `sf-textarea--size-1/3`، `sf-textarea--size-1/2`، `sf-textarea--size-1`، `sf-textarea--size-2`، و `sf-textarea--size-3`، تتطابق مع حقول النص والأزرار. مساحة النص ذات سطر واحد هي مثل طول حقل نص من نفس الحجم (28 أو 32 أو 40 أو 48 أو 56 بكسل على سطح المكتب). تحجيم المقاييس التسمية والنص والتلميح والحشو معا. تطابق الحقول والأزرار الأخرى في النموذج.

على الهواتف التي تعمل باللمس، نص الحقل هو 16 بكسل على الأقل لمنع iOS Safari من التكبير عند التركيز. لا يزال ارتفاع الخط وارتفاع الحقل يتبعان إعداد الحجم. تنطبق هذه القاعدة على جميع حقول Framework وعلى عناصر `input` و `textarea` و `select` الخاصة بصفحتك.

:::example {id="components/textarea/sizes" label="أحجام حقل النصّ متعدّد الأسطر"}
:::

### العرض

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [مرجع الصف](#الأصناف)

اختر العرض للقيمة المتوقعة. استخدم `short` لمدة 20 حرفا على مقياس العرض (التاريخ والرقم والرمز)، `medium` 28 (الاسم أو الهاتف)، أو `long` 44 (المسار، البريد الإلكتروني، العنوان). تطبيق الصنف إلى الجذر (`.sf-textarea`لا يمكن أن يتجاوز الحقل هذا العرض أو الحاوية. عرض مقياس مع حجم النص والكثافة وتخطيط الهاتف: 160 و 224 و 352 بكسل لنص 16 بكسل، أو 140 و 196 و 308 بكسل عند الكثافة المدمجة وعلى الهواتف. بدون صنف العرض، يملأ الحقل الحاوية الخاصة به. ال `sf-input-textarea` ينطبق المكوّن الذكي على نفس الصنف باستخدام `width="short | medium | long"`، لذلك عرضه هو الصحيح على الطلاء الأول.

:::example {id="components/textarea/width" label="عرض حقل النصّ متعدّد الأسطر"}
:::

### تركيب المكوّن

العلامة المطلوبة. علامة النجمة `sf-textarea-required` تمثل حقلًا مطلوبًا بصريًا ومخفيًا عن التقنيات المساعدة. اضبط السمة `required` على `<textarea>` لنقل المتطلبات. إذا كانت التسمية تتضمن العلامة النجمية، فإن البرنامج النصي يحدد `required` تلقائيًا. استخدم `sf-textarea-hint-text-wrap` للحصول على تلميح مستمر أسفل الحقل.

:::example {id="components/textarea/composition" label="تركيب المكوّن"}
:::

### تغيير الحجم

`sf-textarea--resize` • [مرجع الصف](#الأصناف)

لا يحتوي الحقل على مقبض تغيير الحجم افتراضيًا. في النماذج، ينمو مع النص (انظر "الارتفاع التلقائي"). استخدم `sf-textarea--resize` فقط عندما يحتاج حقل الارتفاع الثابت إلى مقبض تغيير حجم عمودي. لا تعرض شاشات اللمس المقبض أبدًا لأن هدف الزاوية صغير جدًا بالنسبة للإصبع.

:::example {id="components/textarea/resize" label="أنماط تغيير الحجم"}
:::

### الارتفاع التلقائي

`sf-textarea--auto-grow` • [مرجع الصف](#الأصناف)

مجموعة `data-auto-grow` على `<textarea>`أو، أو `sf-textarea--auto-grow` الطبقة على الجذر، لتناسب ارتفاع الحقل لنصها. تعيين حدود مع `data-min-rows` (الافتراضي 1) و `data-max-rows` (لا يوجد حد أقصى افتراضيا). بمجرد أن يصل إلى الحد الأقصى، ينتقل الحقل داخليًا. يتقلص مرة أخرى عند إزالة النص. سطر واحد يطابق حقل نص من نفس الحجم. يضيف كل سطر إضافي ارتفاع سطر واحد. لا يمكن تغيير حجم الحقل يدويًا، و `Enter` إدراج فاصل سطر. في البرنامج النصي، استخدم `autoGrow`, `minRows`—  و `maxRows`.

:::example {id="components/textarea/auto-grow" label="الارتفاع التلقائي"}
:::

### عدّ الأحرف

`sf-textarea--over` • [مرجع الصف](#الأصناف)

ضع العداد في نهاية الصف أسفل الحقل. استخدم `sf-textarea-message` للصف، و `sf-textarea-hint-text-wrap` للتلميح، و `sf-textarea-count` للعد، والذي يستخدم أرقامًا مجدولة. إخفاء العداد المرئي من قارئات الشاشة. قم بتوفير العد في `sf-textarea-count-said` غير مرئي مع `aria-live="polite"` مباشرة بعد المجمع. عندما يتجاوز النص الحد الأقصى، قم بتطبيق كل من `sf-textarea--over` و `error` على المجمع. الألوان الأولى تعرض العداد والثانية تضيف الخطأ الذكي.

:::example {id="components/textarea/counter" label="عدّ الأحرف"}
:::

### الشيفرة

`sf-textarea--code` • [مرجع الصف](#الأصناف)

يعرض `sf-textarea--code` النص بخط رمز أحادي بدون التفاف. خطوط طويلة التمرير أفقيا داخل الحقل. لتعطيل التدقيق الإملائي، وإعطاء `<textarea>` السمة `spellcheck="false"`.

:::example {id="components/textarea/code" label="حقل الرمز"}
:::

### قناع الإدخال

استخدم قناعًا فقط لتنسيق محدد متعدد الخطوط. اضبط `data-mask="true"` و `data-mask-pattern` على `<textarea>` لتمكينه. في النمط، يمثل `0` رقمًا. يدرج القناع أحرفًا أخرى، بما في ذلك كسر خط `&#10;`. اترك نصًا مجانيًا غير مكشوف.

:::example {id="components/textarea/mask" label="حقل بقناع وسطرين"}
:::

## الحالات

خصائص `<textarea>` الأصلية حالات حقل التحكم. فقط خطأ يتطلب صنف على المجمع. يعالج المكوّن تحوم تلقائيا.

### معطّل

السمة `disabled` الأصلية تحجب الحقل ونصه. لا يمكن أن يتلقى الحقل التركيز ويتم حذفه من إرسال النموذج.

:::example {id="components/textarea/state-disabled" label="حقول معطّلة بكلا المظهرين"}
:::

### للقراءة فقط

السمة `readonly` الأصلية تحافظ على مجال التركيز وتتيح للمستخدمين تحديد النص ونسخه. يتم تقديم قيمته مع النموذج. كلا الخيارين يزيلان الخلفية ويستخدمان حدودًا أخف (`--sf-outline-variant`). يترك Hover المظهر دون تغيير.

:::example {id="components/textarea/state-readonly" label="للقراءة فقط"}
:::

### خطأ

تعيين `error` على المجمع و`<textarea>` لإعطاء الحدود وتلميح لون الخطأ. ضع رسالة الخطأ في التلميح مع `data-field-message="error"`. البرنامج النصي علامات الحقل مع `aria-invalid="true"` ويربط الرسالة باستخدام `aria-errormessage`.

:::example {id="components/textarea/state-error" label="حقول بحالة خطأ بكلا المظهرين"}
:::

### التركيز

النقر أو الضغط على علامة التبويب يعطي نفس مؤشر التركيز: حدود 2 بكسل مرسومة داخل الحقل بلون التركيز، بدون حلقة خارجية. يأخذ الحقل المملوء المركز نفس خلفية السطح مثل حقل حدودي. انقر فوق حقل المثال أو اضغط على علامة التبويب لتركيزه.

:::example {id="components/textarea/state-focus" label="الحقل عند التركيز عليه"}
:::

## إمكانية الوصول

- قم بتزويد تسمية مرئية واترك البرنامج النصي يربطها بالحقل. إذا لم يكن هناك تسمية مرئية، فقم بتعيين `aria-label` على `<textarea>`.
- تلميحات البرنامج النصي ورسائل الخطأ مع الحقل باستخدام `aria-describedby`. شرح كيفية تصحيح القيمة في رسالة الخطأ.
- حدّد الحد الأقصى للمحرف في التلميح. مع `maxlength` وحده، يقطع المتصفح بصمت الإدخال.
- وصف الأخطاء في النص بحيث يمكن للمستخدمين التعرف عليها بشكل مستقل عن اللون. في وضع الألوان القسري، تستخدم حلقة التركيز لون النظام.
- أدخل فاصل سطر دون إرسال النموذج.

## JavaScript

`SF.Textarea.setState(target, state)` يغير حالة الحقل. تمرير المجمع أو أحد أطفالها كما `target`. وتشمل حقول الدولة `value`، `disabled`، `error` (أو `invalid`)، و`errorMessage`. السيناريو يكتب أخطاء إلى التلميح، وخلق واحد إذا لزم الأمر. سلسلة فارغة يزيل ذلك. التطبيق يعيد النص تلميح الأصلي. عندما يتغير `value`، يتلقى الحقل حدث `input`.

في المثال، تقوم الصفحة بالتحقق من طول التعليق على الإرسال وتزيل الخطأ بمجرد أن يكون التعليق طويلًا بما فيه الكفاية.

:::example {id="components/textarea/set-state" label="تعيين خطأ برمجيًا" preview=sandbox}
:::

الدالة ترجع `false` إذا كان المجمع لا يحتوي على `<textarea>`.

يسجل المكوّن صنف `Textarea`. يتوفر `SF.Loader` عند إطلاق `sf-loader-init` على `window`. بمجرد تسجيل الصنف، يمر `SF.Loader.ready('Textarea', callback)` إلى معاودة الاتصال.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Textarea', (Textarea) => {
  const field = new Textarea({
    param: {label: 'التعليق', name: 'comment', required: false, placeholder: '', hint: 'حتى ٥٠٠ حرف', maxLength: 500},
  });
  document.querySelector('#form').append(field.render());
}));
```

وتشمل المعلمات `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `type` (`bordered` أو `filled`), `rows`, `required`, `disabled`, `readonly`, `error` (أو `invalid`) مع `errorMessage`, `autocomplete`, `inputMode`, `minLength`, `maxLength`, `spellcheck`, `wrap`—  و `mask` مع `maskPattern` أو `maskOptions`. بدون معلمات، الحقل اختياري وليس له ملصق أو عنصر نائب. مجموعة `label`، والتوريد `required` و `placeholder` عند الحاجة.

## الأصناف

| الدور | الأصناف |
|:--- |:--- |
| بلوك | `sf-textarea` |
| أجزاء | `sf-textarea-count`, `sf-textarea-count-said`, `sf-textarea-hint-text-wrap`, `sf-textarea-label`, `sf-textarea-message`, `sf-textarea-required`, `sf-textarea-text` |
| المعدّلات | `sf-textarea--auto-grow`, `sf-textarea--bordered`, `sf-textarea--code`, `sf-textarea--filled`, `sf-textarea--flush`, `sf-textarea--over`, `sf-textarea--resize` |
| الأحجام والأحجام | `sf-textarea--size-1`, `sf-textarea--size-1/2`, `sf-textarea--size-1/3`, `sf-textarea--size-2`, `sf-textarea--size-3` |

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

استخدم هذه المتغيرات المستقرة لتخصيص المكوّن. كما هو الحال مع السمات، تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير. يترك Framework هذه المتغيرات غير محددة. اضبطها على المكوّن (`.sf-textarea`) أو أي سلف. أنها تؤثر على مظهر الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تظل كل حالة مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:--- |:--- |:--- |
| `--sf-textarea-background-color` | ملء الحقل في بقية. تحوم، والتركيز، للقراءة فقط، والخطأ، وحالات المعوقين استخدام التعبئة الخاصة بهم. | `var(--sf-transparent)`، يختلف حسب المظهر |
| `--sf-textarea-border-color` | الحدود الميدانية في الراحة. | `var(--sf-outline)`، يختلف حسب المظهر |
| `--sf-textarea-color` | لون النص المدخل. الحالة المعطلة تستخدم لونها الخاص. | `var(--sf-on-surface)` |
| `--sf-textarea-radius` | نصف قطر زاوية الحقل | `var(--sf-radius--ui)` |
| `--sf-textarea-padding-inline` | الحشو مضمنة قبل وبعد النص. | `calc(var(--sf-space-1) - var(--sf-px))`، يختلف حسب الحجم |
| `--sf-textarea-padding-block` | الحشو فوق وتحت النص. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`، يختلف حسب الحجم |
| `--sf-textarea-invalid-border-color` | الحدود الميدانية في حالة الخطأ للمظهر الحدودي. | `var(--sf-error)` |

```css
.sf-textarea {
  --sf-textarea-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تضبطها والأجزاء المكوّنة تقرأها. يمكن أن تتغير أسمائهم وسلوكهم في أي إصدار، لذلك تجنب تعيينهم في رمز المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-textarea`). حيث لا يتم سرد أي افتراضي، فقط المُعدِّلات تحدد القيمة.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:--- |:--- |:--- |
| `--sf-textarea--inset` | `var(--sf-space-1)` | `--sf-textarea--value-inset` |
| `--sf-textarea--line` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea textarea`: `max(var(--sf-textarea-textarea--line-height), var(--sf-textarea--touch-line, var(--sf-textarea-textarea--line-height)))` | `line-height`, `min-height`, `min-block-size`, `max-height`, `max-block-size` |
| `--sf-textarea--place-variant` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-textarea-placeholder--color` |
| `--sf-textarea--radius` | `var(--sf-textarea-radius, var(--sf-radius--ui))` | `--sf-textarea-textarea--border-end-end-radius`, `--sf-textarea-textarea--border-end-start-radius`, `--sf-textarea-textarea--border-start-end-radius`, `--sf-textarea-textarea--border-start-start-radius`, `--sf-textarea--value-inset` |
| `--sf-textarea--row-frame` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--auto-grow textarea[rows]`: `calc(var(--sf-textarea-textarea--padding-top) + var(--sf-textarea-textarea--padding-bottom) + 2 * var(--sf-px))` | `min-height`, `min-block-size`, `max-height`, `max-block-size` |
| `--sf-textarea--touch-line` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea:not(.sf-textarea--size-3):not(.sf-textarea--auto-grow) textarea:not([rows="1"])`: `var(--sf-text-height-1)` | `--sf-textarea--line` |
| `--sf-textarea--value-inset` | `calc(var(--sf-textarea--inset) + max(calc(var(--sf-px) * 0), var(--sf-textarea--radius) - var(--sf-radius-1/2)) / 2)` | `--sf-textarea-textarea--padding-inline-start`, `--sf-textarea-textarea--padding-inline-end` |
| `--sf-textarea-hint-text-wrap--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea .sf-textarea-hint-text-wrap`: `transparent` | `background-color` |
| `--sf-textarea-hint-text-wrap--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-textarea-hint-text-wrap--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-hint-text-wrap--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-hint-text-wrap--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-hint-text-wrap--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-label--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea .sf-textarea-label`: `transparent` | `background-color` |
| `--sf-textarea-label--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea .sf-textarea-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-textarea-placeholder--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea textarea::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-textarea-placeholder--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea textarea::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-placeholder--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--size-1 textarea::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-textarea-placeholder--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--size-1 textarea::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-textarea-required--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea .sf-textarea-required`: `var(--sf-on-surface)` | `color` |
| `--sf-textarea-required--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea .sf-textarea-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-required--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--size-1 .sf-textarea-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-required--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea .sf-textarea-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-required--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--size-1 .sf-textarea-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-text--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea .sf-textarea-text`: `var(--sf-on-surface)` | `color` |
| `--sf-textarea-text--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea .sf-textarea-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-text--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--size-1 .sf-textarea-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-text--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea .sf-textarea-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-text--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--size-1 .sf-textarea-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-textarea--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-textarea-textarea--border` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea textarea`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `--sf-textarea-textarea--line-color`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--border-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-border-color, var(--sf-outline))` | `--sf-textarea-textarea--line-color`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--border-end-end-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-end-end-radius` |
| `--sf-textarea-textarea--border-end-start-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-end-start-radius` |
| `--sf-textarea-textarea--border-start-end-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-start-end-radius` |
| `--sf-textarea-textarea--border-start-start-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-start-start-radius` |
| `--sf-textarea-textarea--box-shadow` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea textarea:not(:disabled):not(.disabled):focus`: `none` | `box-shadow` |
| `--sf-textarea-textarea--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-color, var(--sf-on-surface))` | `color` |
| `--sf-textarea-textarea--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-textarea--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-textarea-textarea--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-textarea--line-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea:not(.error).sf-textarea--filled:not(:has(textarea:disabled)) textarea`: `var(--sf-textarea-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text-height-1)` | `--sf-textarea--line` |
| `--sf-textarea-textarea--padding-bottom` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom`, `--sf-textarea--row-frame` |
| `--sf-textarea-textarea--padding-inline-end` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-inline, calc(var(--sf-ui-1--space-x) + var(--sf-ui-1--text-space-x)))` | `padding-inline-end` |
| `--sf-textarea-textarea--padding-inline-start` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-inline, calc(var(--sf-ui-1--space-x) + var(--sf-ui-1--text-space-x)))` | `padding-inline-start` |
| `--sf-textarea-textarea--padding-top` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-top`, `--sf-textarea--row-frame` |

## انظر أيضًا

- [الحقول النصية](/ar/components/forms/inputs/)
- [منطقة النص مكون ذكي](/ar/smart/forms/textarea/)
