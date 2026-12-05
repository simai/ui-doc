---
title: "الحقول النصية"
description: "استقبل نصًا من سطر واحد مع تسمية وتلميح ورسالة تحقّق."
profile: reference
---

# الحقول النصية

:badge[sf-input]{variant=outline scheme=on-surface size=1/2} :badge[1.14.3]{variant=outline scheme=on-surface size=1/2}

يقبل حقل النص قيمة قصيرة على سطر واحد، مثل الاسم أو عنوان البريد الإلكتروني أو كلمة المرور أو استعلام البحث. لفواصل الأسطر، استخدم [منطقة النص](/ar/components/forms/textarea/). للأرقام التي يتم تعديلها بالزيادات، استخدم [حقل كمية الكمية](/ar/components/forms/quantity/).

## مثال

:::example {id="components/inputs/overview" label="حقل بريد إلكتروني مع تلميح"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. داخل `label.sf-input`، ضع علامة `sf-input-label`، وإطار `sf-input-field` الذي يحتوي على `<input>` الأصلي، وتلميح `sf-input-hint-text-wrap`. يستخدم الحقل مع زر مساعدة بجوار التسمية علامات مختلفة. انظر [حقل بتسمية وتلميح توضيحي](#حقل-بتسمية-وتلميح-توضيحي).

- استخدم `<label class="sf-input">` مع صنف حجم، وصنف مظهر (`sf-input--bordered` أو `sf-input--filled`)، والمرافق `flex flex-col`. يجد البرنامج النصي الحقول باستخدام `label.sf-input`.
- ضع `sf-input-text` داخل `sf-input-label` للتسمية. يربط البرنامج النصي بينه وبين الحقل باستخدام `aria-labelledby`، ويربط التلميح عبر `aria-describedby`، ويعين الحقل `id` إذا كان يفتقر إلى واحد.
- يرسم `sf-input-field` الإطار ويحمل كل شيء في صف الإدخال، بما في ذلك رمز رئيسي أو نص `sf-input-right` خلفي أو رمز تلميح.
- يحمل `<input>` الأصلي القيمة، `name`، النوع، `required`، `readonly`، `disabled`، `autocomplete`، `inputmode`، `minlength`، `maxlength`، و `pattern`. يقوم المتصفح بالتحقق من صحته وإرساله دون رمز إضافي.
- استخدم عنصر نائب للحصول على مثال للشكل. احتفظ بتسمية منفصلة.

## الأشكال المتاحة

### المظهر

`sf-input--bordered`, `sf-input--filled` • [مرجع الصف](#الأصناف)

استخدم `sf-input--bordered` لحدود رقيقة مقابل خلفية الصفحة أو `sf-input--filled` لسطح نغمي بأشكال وألواح كثيفة. عندما يكون الحقل المملوء مركزًا، فإنه يأخذ نفس الخلفية السطحية مثل حقل حدودي. كلا المتغيرات تتصرف بنفس الطريقة في جميع الدول. استخدم مظهرًا واحدًا في جميع النماذج.

:::example {id="components/inputs/variants" label="حقول بحدود وأخرى بتعبئة"}
:::

### الحجم

`sf-input--size-1/3`, `sf-input--size-1/2`, `sf-input--size-1`, `sf-input--size-2`, `sf-input--size-3` • [مرجع الصف](#الأصناف)

الأحجام الخمسة، `sf-input--size-1/3` و `sf-input--size-1/2` و `sf-input--size-1` و `sf-input--size-2` و `sf-input--size-3`، هي 28 و 32 و 40 و 48 و 56 بكسل على سطح المكتب، مطابقة للأزرار المقابلة. يقوم التحجيم بقياس التسمية والقيمة والرموز والتلميح معًا.

على الهواتف التي تعمل باللمس، نص الحقل هو 16 بكسل على الأقل لمنع iOS Safari من التكبير عند التركيز. لا يزال ارتفاع الخط وارتفاع الحقل يتبعان إعداد الحجم. تنطبق هذه القاعدة على جميع حقول Framework وعلى عناصر `input` و `textarea` و `select` الخاصة بصفحتك.

:::example {id="components/inputs/sizes" label="أحجام الحقول النصية"}
:::

### العرض

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [مرجع الصف](#الأصناف)

اختر العرض للقيمة المتوقعة. استخدم `short` لمدة 20 حرفا على مقياس العرض (التاريخ والرقم والرمز)، `medium` 28 (الاسم أو الهاتف)، أو `long` 44 (المسار، البريد الإلكتروني، العنوان). تطبيق الصنف إلى الجذر (`.sf-input`لا يمكن أن يتجاوز الحقل هذا العرض أو الحاوية. عرض مقياس مع حجم النص والكثافة وتخطيط الهاتف: 160 و 224 و 352 بكسل لنص 16 بكسل، أو 140 و 196 و 308 بكسل عند الكثافة المدمجة وعلى الهواتف. بدون صنف العرض، يملأ الحقل الحاوية الخاصة به. ال `sf-input` ينطبق المكوّن الذكي على نفس الصنف باستخدام `width="short | medium | long"`، لذلك عرضه هو الصحيح على الطلاء الأول.

:::example {id="components/inputs/width" label="عرض الحقل بحسب القيمة"}
:::

### نوع القيمة

تعيين السمة `type` الأصلية إلى `text`، `email`، `password`، `search`، `tel`، أو `url`. جنبا إلى جنب مع `autocomplete` و `inputmode`، فإنه يختار لوحة مفاتيح الهاتف واقتراحات الملء التلقائي. يبقى مظهر الحقل كما هو.

:::example {id="components/inputs/types" label="البريد الإلكتروني وكلمة المرور والبحث والهاتف"}
:::

### تركيب المكوّن

توريد تسمية. أ `sf-input-required` علامة النجمة تمثل حقلًا مطلوبًا ومخفيًا عن التقنيات المساعدة. المدخلات `required` السمة يتصل الشرط. البرنامج النصي يحدده عند وجود النجمة. ضع `sf-icon` قبل الإدخال للإشارة إلى الغرض منه. ضع بادئة (مثل " — 7" أو "https://”) في `sf-input-start` ولاحقة (مثل وحدة أو عملة) في `sf-input-text` داخل `sf-input-right`. كلاهما يستخدم لون الوصف. استخدام `sf-input-shortcut` لاختصار لوحة المفاتيح زائدة. `sf-icon sf-icon-hint` في نهاية الإطار هو رمز تلميح ملفوفة في `sf-input-hint`. الاستخدام `sf-input-hint-text-wrap` للحصول على شرح مستمر تحت الحقل.

استخدم `sf-input--radius-rounded` للنهايات المستديرة بالكامل، مع الحفاظ على أيقونة الرمز، أو `sf-input--radius-square` للزوايا المربعة.

:::example {id="components/inputs/composition" label="تركيب المكوّن"}
:::

### عدّ الأحرف

ضع العداد في نهاية الصف أسفل الحقل. استخدم `sf-input-message` للصف, `sf-input-hint-text-wrap` للتلميح، و `sf-input-count` لحساب، والذي يستخدم أرقام جدولية. إخفاء العد المرئي من قارئات الشاشة (`aria-hidden="true"`). توفير العد في غير مرئية `sf-input-count-said` مع `aria-live="polite"` مباشرة بعد المجمع. يقوم الحقل الذكي بتحديثه تلقائيًا. مع الترميز المخصص، يقوم البرنامج النصي بتحديثه. عندما يتجاوز النص الحد، قم بتطبيق كليهما `sf-input--over` و `error` إلى المجمع. الألوان الأولى العداد والثاني يضيف حدود الخطأ. ينطبق الحقل الذكي على حد سواء تلقائيًا.

:::example {id="components/inputs/counter" label="عدّ الأحرف"}
:::

### قناع الإدخال

قم بتعيين `data-mask="true"` على `label.sf-input` أو إدخاله لتمكين القناع. قم بتزويد النمط في `data-mask-pattern`، أو الإعدادات الكاملة مثل JSON في `data-mask-options` (`{"mask": "+{7}(000)000-00-00"}`). إعدادات الإدخال لها الأسبقية على إعدادات المجمع، و `data-mask-options` لها الأسبقية على `data-mask-pattern`.

تفسير النمط على النحو التالي:

- `0` يطابق رقماً، و`a` حرفاً، و`*` أي حرف.
- يمثل `{…}` جزءًا ثابتًا مدرجًا في القيمة. على سبيل المثال، يعرض `+{7}` `+7`، وتبدأ القيمة غير المقنعة مع `7`.
- `\` يهرب الحرف التالي. أي حرف آخر هو حرفي للعرض فقط مستبعد من القيمة.
- يتم قبول وتجاهل `[` و `]`. في قناع كسول، كل موقف اختياري.

يعرض `data-mask-lazy="false"` النمط بأكمله على الفور. يقوم `data-mask-placeholder-char` بتعيين حرف الموضع الفارغ (`_`). للحصول على قناع رقمي، استخدم `{"mask": "Number"}` مع `scale` (الأماكن العشرية، الافتراضي 2)، `radix` (الافتراضي `,`)، `thousandsSeparator`، `signed`، `min`، `max`، `padFractionalZeros`، و `normalizeZeros`. مجموعات القناع أرقام حسب أنواع المستخدم، ثم تطبق الحدود والمنصات مع الأصفارغ عندما يترك التركيز.

استخدم `type` المناسب والتحقق من صحة العميل والخادم حتى عند استخدام قناع.

:::example {id="components/inputs/mask" label="رقم هاتف بقناع إدخال"}
:::

### حقل بتسمية وتلميح توضيحي

ضع [زر المساعدة](/ar/smart/feedback/help-mark/) بجانب التسمية لإظهار تفسير عند الطلب. داخل `<label>`، سيصبح الزر هو عنصر التحكم في التسمية، والنقر فوق التسمية سيفتح التلميح بدلاً من تركيز الإدخال. استخدم `<div class="sf-input">` للالتفاف و `<label for>` مع صنف `sf-input-text` للتسمية. ضع الزر بجانبه في `sf-input-label`.

يجد النص البرمجي للحقل تلقائياً `label.sf-input` فقط. بالنسبة إلى غلاف `div`، اتصل بـ `SF.Input.setState(wrapper, {})` بعد `sf-loader-ready`. يقوم بتعيين `aria-labelledby`، ويربط التلميح مع `aria-describedby`، ويستخدم نفس الارتباطات لعرض الأخطاء. مرر المجمع نفسه. لا ترتفع الوظيفة من طفل `div`. هذا النوع من الحقول لا يتلقى قناعًا.

:::example {id="components/inputs/help-mark" label="زرّ مساعدة بجوار تسمية الحقل"}
:::

### حقل مع أزرار إجراءات

ضع إجراءات مثل النسخ والتحديث والحذف بعد الحقل في نفس الصف. قم بمطابقة حجمها مع الحقل، على سبيل المثال أزرار حجم 1 لحقل `sf-input--size-1`. يبدأ لف صف `flex flex-wrap items-cross-end gap-1`، والحقل مع `grow basis-60` عند جزء صغير من الصف وينمو لملء المساحة المتاحة. ضع الأزرار في مجموعة `flex gap-1` مشتركة حتى تلتف أسفل الحقل معًا. استخدم `items-cross-end` لمواءمتها مع أسفل الحقل بدلاً من تسمية الحقل.

:::example {id="components/inputs/with-actions" label="مفتاح API مع أزرار إجراءات"}
:::

## الحالات

خصائص المدخلات الأصلية حالات حقل التحكم. فقط خطأ يتطلب صنف على المجمع. يعالج المكوّن تحوم وحالات الضغط تلقائيًا.

### معطّل

السمة `disabled` الأصلية تحجب الإطار والنص والتسمية. لا يمكن أن يتلقى الحقل التركيز ويتم حذفه من إرسال النموذج.

:::example {id="components/inputs/state-disabled" label="حقول معطّلة بكلا المظهرين"}
:::

### للقراءة فقط

يحافظ Native `readonly` على التركيز على الحقل ويتيح للمستخدمين تحديد ونسخ قيمته. يتم إرسال القيمة مع النموذج. في كلا المظهرين، لا يحتوي حقل القراءة فقط على تعبئة وحدود أخف (`--sf-outline-variant`) لتمييزه عن الحقول القابلة للتحرير. تحوم والضغط لا تغير مظهرها.

:::example {id="components/inputs/state-readonly" label="للقراءة فقط"}
:::

### خطأ

تطبيق `error` على كل من المجمع والمدخلات لإعطاء الإطار وتلميح لون الخطأ. ضع الرسالة في التلميح مع `data-field-message="error"`. يحدد البرنامج النصي `aria-invalid="true"` على الإدخال ويربط الرسالة عبر `aria-errormessage`.

:::example {id="components/inputs/state-error" label="حقول بحالة خطأ بكلا المظهرين"}
:::

### التركيز

النقر أو الضغط على علامة التبويب يعطي نفس إشارة التركيز: حدود 2 بكسل مرسومة داخل الحقل بلون التركيز. بدون حلقة خارجية، لا يمكن لحاويات التمرير قصها، وتبقى العناصر القريبة في مكانها. يأخذ الحقل المملوء المركز نفس خلفية السطح كحقل حدودي. انقر فوق حقل المثال أو اضغط على علامة التبويب لتركيزه.

:::example {id="components/inputs/state-focus" label="الحقل عند التركيز عليه"}
:::

## إمكانية الوصول

- قم بتزويد تسمية مرئية واترك البرنامج النصي يربطها بالحقل. في لوحة مدمجة بدون تسمية مرئية، قم بتعيين `aria-label` على الإدخال.
- الأيقونات في الإطار هي الديكور وتلقي `aria-hidden="true"`. التسمية والتلميح ينقل معناها.
- وصف الخطأ في النص وإخبار المستخدم بكيفية تصحيح القيمة.
- إبقاء الأزرار خارج `<label>` إذا كان تفعيلها لا ينبغي أن تركز الحقل.
- في وضع الألوان القسري، تستخدم حلقة التركيز لون النظام. الرمز الرئيسي والنص التالي يتبعان ترتيب الترميز وتبديل الجوانب في تخطيطات من اليمين إلى اليسار.

## JavaScript

`SF.Input.setState(target, state)` يغير حالة الحقل. تمرير `label.sf-input` غلاف أو أحد أطفالها كما `target`. لمدة. `div` المجمع، تمرير المجمع نفسه. وتشمل مجالات الدولة `value`, `disabled`, `error` (أو `invalid`)، و `errorMessage`. `value` يمكن أيضا تغيير حقل مع `readonly`، مما يمنع المستخدم من التعديل ولكنه يسمح بالتغييرات البرمجية. يكتب البرنامج النصي أخطاء إلى التلميح، وينشئ واحدة إذا لزم الأمر. سلسلة فارغة تمسحها. التطبيق يستعيد نص التلميح الأصلي. تغيير `value` يرسل فقاعة bubbling `input` الحدث في الميدان.

في المثال، تقوم الصفحة بالتحقق من صحة عنوان وتعرض الخطأ في تلميح الحقل. يغير الزر الثاني القيمة برمجياً.

:::example {id="components/inputs/set-state" label="ضبط حالة الحقل برمجيًا" preview=sandbox log="input" log_open=false}
:::

الدالة ترجع `false` إذا كان المجمع لا يحتوي على إدخال.

يسجل المكوّن صنف `Inputs`. يتوفر `SF.Loader` عند إطلاق `sf-loader-init` على `window`. بمجرد تسجيل الصنف، يمر `SF.Loader.ready('Inputs', callback)` إلى معاودة الاتصال.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Inputs', (Inputs) => {
  const field = new Inputs({
    param: {label: 'البريد الإلكتروني للعمل', name: 'email', inputType: 'email', autocomplete: 'email', required: false, placeholder: '', leftIcon: 'mail'},
  });
  document.querySelector('#form').append(field.render());
}));
```

وتشمل المعلمات `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `type` (`bordered` أو `filled`), `inputType`, `required`, `disabled`, `readonly`, `error` (أو `invalid`) مع `errorMessage`, `autocomplete`, `inputMode`, `minLength`, `maxLength`, `pattern`, `leftIcon`, `rightText`, `hintIcon`—  و `mask` مع `maskPattern` أو `maskOptions`. بشكل افتراضي، تقوم الصنف بإنشاء حقل مطلوب مع التسمية `Label` و نائب `placeholder`. مجموعة `label`, `required`—  و `placeholder` صراحة.

## الأصناف

| الدور | الأصناف |
|:--- |:--- |
| بلوك | `sf-input` |
| أجزاء | `sf-input-count`, `sf-input-count-said`, `sf-input-field`, `sf-input-hint`, `sf-input-hint-text-wrap`, `sf-input-label`, `sf-input-left`, `sf-input-message`, `sf-input-required`, `sf-input-right`, `sf-input-shortcut`, `sf-input-start`, `sf-input-text` |
| المعدّلات | `sf-input--bordered`, `sf-input--filled`, `sf-input--over`, `sf-input--plain`, `sf-input--radius-rounded`, `sf-input--radius-square` |
| الأحجام والأحجام | `sf-input--size-1`, `sf-input--size-1/2`, `sf-input--size-1/3`, `sf-input--size-2`, `sf-input--size-3` |

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

استخدم هذه المتغيرات المستقرة لتخصيص المكوّن. كما هو الحال مع السمات، تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير. يترك Framework هذه المتغيرات غير محددة. اضبطها على المكوّن (`.sf-input`) أو أي سلف. أنها تؤثر على مظهر الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تظل كل حالة مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:--- |:--- |:--- |
| `--sf-input-background-color` | ملء الحقل في بقية. التركيز، الخطأ، وحالات المعوقين استخدام التعبئة الخاصة بهم. | `var(--sf-transparent)`، يختلف حسب المظهر |
| `--sf-input-border-color` | الحدود الميدانية في الراحة. | `var(--sf-outline)`، يختلف حسب المظهر |
| `--sf-input-color` | لون النص المُدخل. | `inherit` |
| `--sf-input-radius` | نصف قطر زاوية الحقل | `var(--sf-radius--ui)` |
| `--sf-input-padding-inline` | الحشو المضمنة قبل وبعد المحتوى. | `calc(var(--sf-space-1) - var(--sf-px))`، يختلف حسب الحجم |
| `--sf-input-padding-block` | الحشو الميداني فوق وتحت المحتوى. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`، يختلف حسب الحجم |
| `--sf-input-invalid-border-color` | الحدود الميدانية في حالة الخطأ للمظهر الحدودي. | `var(--sf-error)` |

```css
.sf-input {
  --sf-input-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تضبطها والأجزاء المكوّنة تقرأها. يمكن أن تتغير أسمائهم وسلوكهم في أي إصدار، لذلك تجنب تعيينهم في رمز المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-input`). حيث لا يتم سرد أي افتراضي، فقط المُعدِّلات تحدد القيمة.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:--- |:--- |:--- |
| `--sf-input--inset` | `var(--sf-space-1)` | `--sf-input--value-inset`, `--sf-input-field--padding-inline-start`, `--sf-input-field--padding-inline-end`, `--sf-field-action--inset` |
| `--sf-input--line-radius` | `min(var(--sf-input--radius), var(--sf-ui-1--control-height) / 2)` | `--sf-input--value-inset` |
| `--sf-input--place-variant` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-input-placeholder--color` |
| `--sf-input--radius` | `var(--sf-input-radius, var(--sf-radius--ui))` | `--sf-input-field--border-end-end-radius`, `--sf-input-field--border-end-start-radius`, `--sf-input-field--border-start-end-radius`, `--sf-input-field--border-start-start-radius`, `--sf-input--line-radius` |
| `--sf-input--value-inset` | `calc(var(--sf-input--inset) + max(calc(var(--sf-px) * 0), var(--sf-input--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-input-field--padding-inline-start`, `--sf-input-field--padding-inline-end` |
| `--sf-input-field--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.error.sf-input--bordered .sf-input-field`: `var(--sf-transparent-for-focus)` | `background-color` |
| `--sf-input-field--border` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input .sf-input-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-input-field--line-color` |
| `--sf-input-field--border-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.error.sf-input--bordered .sf-input-field`: `var(--sf-input-invalid-border-color, var(--sf-error))` | `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-input-field--line-color` |
| `--sf-input-field--border-end-end-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-end-end-radius` |
| `--sf-input-field--border-end-start-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-end-start-radius` |
| `--sf-input-field--border-start-end-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-start-end-radius` |
| `--sf-input-field--border-start-start-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-start-start-radius` |
| `--sf-input-field--box-shadow` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input:has(input:not(:disabled):not(.disabled):focus) .sf-input-field`: `none` | `box-shadow` |
| `--sf-input-field--line-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input:not(.error).sf-input--filled:not(:has(input:disabled)) .sf-input-field`: `var(--sf-input-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-input-field--padding-bottom` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-block, calc(var(--sf-ui-1/3--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom` |
| `--sf-input-field--padding-inline-end` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-inline, var(--sf-ui-1/3--space-x))` | `padding-inline-end` |
| `--sf-input-field--padding-inline-start` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-inline, var(--sf-ui-1/3--space-x))` | `padding-inline-start` |
| `--sf-input-field--padding-top` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-block, calc(var(--sf-ui-1/3--space-y-tightness-default) - var(--sf-px)))` | `padding-top` |
| `--sf-input-hint--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input .sf-input-hint`: `transparent` | `background-color` |
| `--sf-input-hint-text-wrap--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input .sf-input-hint-text-wrap`: `transparent` | `background-color` |
| `--sf-input-hint-text-wrap--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--bordered .sf-input-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-hint-text-wrap--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-hint-text-wrap--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-hint-text-wrap--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-hint-text-wrap--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-input--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input .sf-input-field input`: `transparent` | `background-color` |
| `--sf-input-input--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--bordered input`: `var(--sf-on-surface)` | `color`, `caret-color` |
| `--sf-input-input--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 input`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-input--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 input`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-input--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 input`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-input--padding-inline-end` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 .sf-input-field input`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-end` |
| `--sf-input-input--padding-inline-start` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 .sf-input-field input`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-start` |
| `--sf-input-label--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input .sf-input-label`: `transparent` | `background-color` |
| `--sf-input-label--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input .sf-input-label`: `var(--sf-space-1/4)` | `margin-inline-start`, `gap` |
| `--sf-input-label--line` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 .sf-input-label`: `var(--sf-text-height-1/3)` | `height`, `block-size` |
| `--sf-input-left--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input .sf-input-left`: `transparent` | `background-color` |
| `--sf-input-placeholder--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input .sf-input-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-placeholder--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-placeholder--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-placeholder--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-required--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input .sf-input-required`: `var(--sf-on-surface)` | `color` |
| `--sf-input-required--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input .sf-input-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-required--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 .sf-input-required`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-required--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input .sf-input-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-required--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 .sf-input-required`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-right--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input .sf-input-right`: `transparent` | `background-color` |
| `--sf-input-right--padding-inline-end` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 .sf-input-right`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-end` |
| `--sf-input-right--padding-inline-start` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 .sf-input-right`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-start` |
| `--sf-input-text--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input .sf-input-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-text--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input .sf-input-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-text--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 .sf-input-field .sf-input-right .sf-input-text`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-text--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input .sf-input-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-text--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-input.sf-input--size-1/3 .sf-input-field .sf-input-right .sf-input-text`: `var(--sf-text-height-1/3)` | `line-height` |

## انظر أيضًا

- [حقل النصّ متعدّد الأسطر](/ar/components/forms/textarea/)
- [حقل الكمّية](/ar/components/forms/quantity/)
- [نص حقل عنصر ذكي](/ar/smart/forms/inputs/)
