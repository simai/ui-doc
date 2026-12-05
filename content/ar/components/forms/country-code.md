---
title: "رمز الاتصال الدولي"
description: "اختر بلدًا لرقم الهاتف واعرض رمز الاتصال وتنسيق الرقم المناسبين."
profile: reference
---

# رمز الاتصال الدولي

:badge[sf-country-code]{variant=outline scheme=on-surface size=1/2} :badge[1.13.2]{variant=outline scheme=on-surface size=1/2}

يقبل حقل رمز الاتصال بالبلد رقم هاتف برمز الاتصال الدولي الخاص به. يحدد العلم البلد، وتتيح القائمة للمستخدم تغييره، ويقوم قناع اختياري بتنسيق الرقم لذلك البلد. إذا كان النموذج يقبل أرقامًا من بلد معروف واحد فقط، فإن [حقل نص](/ar/components/forms/inputs/) المقنع يكفي.

## مثال

:::example {id="components/country-code/overview" label="رقم هاتف مع اختيار البلد"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. داخل `label.sf-country-code`، ضع علامة `sf-country-code-label`، وإطار `sf-country-code-field` الذي يحتوي على زر البلد `sf-country-code-left` و `<input type="tel">`، وتلميح `sf-country-code-hint`.

- استخدم `<label class="sf-country-code">` مع صنف الحجم والمرافق `flex flex-col`. ضع سمات التكوين `data-*` على هذا المجمع. يجد البرنامج النصي الحقول باستخدام `.sf-country-code`.
- استخدم `sf-country-code-left` مع سهم `sf-country-code-flag-icon` فارغ وسهم `<i class="sf-icon sf-country-code-caret">arrow_drop_down</i>` لمحدد البلد. يرسم البرنامج النصي العلم ويعطي الزر دور `button` واسمًا يمكن الوصول إليه.
- يحمل `<input type="tel">` الأصلي رقم الهاتف بما في ذلك رمز الاتصال الخاص به، إلى جانب `name` و `required`. يشارك في `FormData`، والتحقق من الصحة، وإعادة تعيين النموذج. يحتفظ البرنامج النصي برمز الاتصال في مكانه حسب أنواع المستخدم.
- يبني البرنامج النصي قائمة `sf-country-code-list` من دليل يضم 243 دولة. تستخدم الأسماء اللغة التي تم تعيينها بواسطة `data-locale` أو لغة الصفحة.
- اضبط البلد الأولي مع `data-iso2` باستخدام رمز ISO 3166-1 مثل `RU`. اضبط `data-max-items` على عدد البلدان لإظهارها من الدليل.

## الأشكال المتاحة

### اختيار البلد

`sf-country-code--fixed-dial-code` • [مرجع الصف](#الأصناف)

مع `data-multi-country="true"` (الافتراضي)، يؤدي النقر فوق العلم إلى فتح قائمة البلد. يقوم `data-multi-country="false"` بإصلاح البلد باستخدام `data-iso2` أو `data-dial-code`. يزيل البرنامج النصي السهم، ويضيف `sf-country-code--fixed-dial-code` إلى المجمع، ويجعل العلم غير تفاعلي. استخدم بلدًا ثابتًا عندما يقبل النموذج الأرقام من ذلك البلد فقط.

:::example {id="components/country-code/modes" label="اختيار البلد"}
:::

إذا لم يتطابق الرمز المدخل مع أي بلد، يضيف البرنامج النصي `sf-country-code--unknown` إلى المجمع. يحل إطار فارغ محل العلم، ويحدد زر البلد الكود على أنه غير معروف.

### الحجم

`sf-country-code--size-1/3`, `sf-country-code--size-1/2`, `sf-country-code--size-1`, `sf-country-code--size-2`, `sf-country-code--size-3` • [مرجع الصف](#الأصناف)

الأحجام الخمسة، من `sf-country-code--size-1/3` إلى `sf-country-code--size-3`، تطابق حقول النص. الحقل طويل مثل زر من نفس الحجم. يقوم التحجيم بقياس التسمية والإطار والعلم والقائمة معًا.

:::example {id="components/country-code/sizes" label="أحجام حقل رمز الاتصال الدولي"}
:::

### قناع الإدخال

بدون قناع، يبقى الرقم كما تم إدخاله. يقوم `data-use-mask="true"` بتنسيقه باستخدام قناع البلد المحدد. تغيير البلدان يغير القناع ويحافظ على الجزء المدخل من الرقم. يضع `data-mask-style="brackets"` رمز الناقل أو المنطقة بين قوسين. لاستخدام قناع مخصص لكل بلد، قم بتعيين `data-mask-pattern` مع `data-use-country-masks="false"`.

:::example {id="components/country-code/masks" label="حقل من دون قناع وقناع بحسب البلد"}
:::

### تخصيص قائمة البلدان

للحد من الخيارات، ضع قائمة مخصصة داخل المجمع: `sf-country-code-list` تحتوي على `sf-country-code-items` مع عناصر `sf-country-code-item`. امنح كل عنصر `data-iso2` و `data-code` واختيارًا قناع `data-mask-pattern`. النص المرئي هو اسمها الذي يمكن الوصول إليه. في قناع، `0` يمثل رقمًا. استخدم الأصفار لأرقام رمز الاتصال أيضًا، كما هو الحال في الدليل. يملأ القناع كل صفر بالرقم التالي من القيمة. تحدد القائمة الخيارات ولكنها لا تفعل ذلك.

:::example {id="components/country-code/countries" label="قائمة تضمّ بلدين"}
:::

## الحالات

المدخلات الأصلية تتحكم في حالات التعطيل والتركيز. تشير صنف المجمع `error` إلى وجود خطأ. يضيف البرنامج النصي `open` عند فتح القائمة. يقوم العنصر بتمرير المقابض تلقائيًا.

### القائمة المفتوحة

انقر فوق العلم أو اضغط Enter أو Space أو مفتاح سهم على زر البلد لفتح القائمة. يتلقى المجمع `open`. حدد بلدًا أو اضغط على Escape أو انقر خارج الحقل أو انقل التركيز بعيدًا لإغلاقه. في المثال، يفتح البرنامج النصي القائمة بالنقر فوق زر البلد.

:::example {id="components/country-code/state-open" label="قائمة بلدان مفتوحة"}
:::

### معطّل

السمة `disabled` الأصلية تعتم الإطار والعلم والنص. يضيف البرنامج النصي `disabled` إلى المجمع ويعطل زر البلد.

:::example {id="components/country-code/state-disabled" label="حقل معطّل"}
:::

### خطأ

تعطي صنف المجمع `error` الإطار والخط `sf-country-code-hint` أسفله لون الخطأ. يصبح التلميح رسالة الخطأ. اربطها بالمدخل باستخدام `aria-describedby` وقم بتعيين `aria-invalid="true"` على الإدخال.

:::example {id="components/country-code/state-error" label="رقم غير صالح"}
:::

### التركيز

النقر أو الضغط على علامة التبويب يعطي نفس إشارة التركيز كمجال نص: حدود 2 بكسل مرسومة داخل الحقل بلون التركيز. يحتوي زر البلد وعناصر القائمة على حدود تركيز لوحة المفاتيح الخاصة بها. انقر فوق حقل المثال أو اضغط على علامة التبويب لتركيزها.

:::example {id="components/country-code/state-focus" label="الحقل عند التركيز عليه"}
:::

## إمكانية الوصول

- زر البلد هو `role="button"` مع `aria-haspopup="listbox"`، `aria-expanded`، واسم متاح لقارئات الشاشة يحدد البلد المحدد، مثل "الدولة: كندا". القائمة هي `role="listbox"` وكل عنصر هو `role="option"` مع `aria-selected`.
- مفاتيح الأسهم, الصفحة الرئيسية, ونهاية نقل التركيز من خلال القائمة. اكتب الحروف للعثور على بلد بالاسم. أدخل أو الفضاء يختار ذلك. الهروب يغلق القائمة ويعيد التركيز على الزر.
- إعطاء حقل تسمية مرئية. يربط البرنامج النصي التسمية وتلميح إلى الإدخال.
- حقل مطلوب يحتوي فقط على رمز الاتصال بالدولة غير مكتمل. يقوم البرنامج النصي بتعيين رسالة التحقق من الصحة حتى يتضمن الرقم أرقامًا بعد رمز الاتصال.
- يتم إخفاء النجمة والسهم من التقنيات المساعدة.

## JavaScript

يؤدي تحديد بلد ما إلى تغيير قيمة الحقل وإرسال أحداث `input` و `change` على المدخلات. إعادة تعيين النموذج يعيد الرقم الأولي والبلد ويغلق القائمة دون أحداث إضافية.

:::example {id="components/country-code/form" label="داخل نموذج" preview=sandbox log="input change" log_console=true log_open=false}
:::

استخدم `SF.CountryCode.setState(target, state)` لتحديث الحقل. مرر المجمع أو أحد أطفاله على شكل `target`. تشمل حقول الدولة `value` و `disabled` و `open` و `iso2` أو `dialCode` لتحديد بلد. تغيير `value` أو إرسال البلد `input` و `change`.

:::example {id="components/country-code/set-state" label="تعيين البلد برمجيًا" preview=sandbox log="change" log_open=true}
:::

يسجل المكوّن صنف `CountryCode`. يتوفر `SF.Loader` عند إطلاق `sf-loader-init` على `window`. بمجرد تسجيل الصنف، يمر `SF.Loader.ready('CountryCode', callback)` إلى معاودة الاتصال.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('CountryCode', (CountryCode) => {
  const field = new CountryCode({
    param: {label: 'Phone', name: 'phone', iso2: 'RU', useMask: true, placeholder: ''},
  });
  document.querySelector('#contacts').append(field.render());
}));
```

وتشمل المعلمات `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `required`, `disabled`, `open`, `locale`, `iso2`, `dialCode`, `multiCountry`, `useMask`, `useCountryMasks`, `maskPattern`, `maskStyle` (`native` أو `brackets`), `showCode`, `maxItems`, `countries` (قائمة مخصصة مع `iso2`, `dialCode`, `maskPattern`—  و `label`)، و `flagBase`. لوازم الطبقة `Label` كما التسمية الافتراضية وعنصر نائب تنسيق ل  —  7. تعيين على حد سواء صراحة.

## الأصناف

| الدور | الأصناف |
|:--- |:--- |
| بلوك | `sf-country-code` |
| أجزاء | `sf-country-code-caret`, `sf-country-code-empty`, `sf-country-code-field`, `sf-country-code-flag`, `sf-country-code-flag-icon`, `sf-country-code-group`, `sf-country-code-hint`, `sf-country-code-item`, `sf-country-code-items`, `sf-country-code-label`, `sf-country-code-left`, `sf-country-code-list`, `sf-country-code-required`, `sf-country-code-search`, `sf-country-code-text` |
| المعدّلات | `sf-country-code--fixed-dial-code`, `sf-country-code--unknown` |
| الأحجام والأحجام | `sf-country-code--size-1`, `sf-country-code--size-1/2`, `sf-country-code--size-1/3`, `sf-country-code--size-2`, `sf-country-code--size-3` |

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

استخدم هذه المتغيرات المستقرة لتخصيص المكوّن. كما هو الحال مع السمات، تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير. يترك Framework هذه المتغيرات غير محددة. اضبطها على المكوّن (`.sf-country-code`) أو أي سلف. أنها تؤثر على مظهر الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تظل كل حالة مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:--- |:--- |:--- |
| `--sf-country-code-background-color` | ملء الحقل في بقية. | `var(--sf-transparent)` |
| `--sf-country-code-border-color` | الحدود الميدانية في بقية. تحوم, التركيز, خطأ, والدول المعوقين استخدام حدودها الخاصة. | `var(--sf-outline)` |
| `--sf-country-code-radius` | نصف قطر زاوية الحقل | `var(--sf-ui-radius-default)` |
| `--sf-country-code-color` | لون رقم الهاتف في بقية. دولة المعوقين يستخدم لونه الخاص. | `var(--sf-on-surface)` |
| `--sf-country-code-list-background-color` | املأ قائمة البلد المفتوحة. | `var(--sf-surface-popup)` |

```css
.sf-country-code {
  --sf-country-code-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تضبطها والأجزاء المكوّنة تقرأها. يمكن أن تتغير أسمائهم وسلوكهم في أي إصدار، لذلك تجنب تعيينهم في رمز المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-country-code`). حيث لا يتم سرد أي افتراضي، فقط المُعدِّلات تحدد القيمة.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:--- |:--- |:--- |
| `--sf-country-code--flag-height` | `var(--sf-space-1)` | `--sf-country-code-flag-icon--height`, `--sf-country-code-flag-icon--width`, `--sf-icon--width`, `--sf-country-code-flag--height`, `--sf-country-code-flag--width` |
| `--sf-country-code--inset` | `var(--sf-space-1)` | `--sf-country-code-field--padding-inline-end`, `--sf-country-code-field--padding-inline-start`, `--sf-country-code--flag-height`, `padding-inline`, `--sf-country-code-item--padding-inline-start`, `--sf-country-code-item--padding-inline-end` |
| `--sf-country-code-field--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-country-code-field--border` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color` |
| `--sf-country-code-field--border-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-border-color, var(--sf-outline))` | `border-color` |
| `--sf-country-code-field--border-end-end-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-end-end-radius` |
| `--sf-country-code-field--border-end-start-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-end-start-radius` |
| `--sf-country-code-field--border-start-end-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-start-end-radius` |
| `--sf-country-code-field--border-start-start-radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-start-start-radius` |
| `--sf-country-code-field--padding-bottom` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` | `padding-bottom` |
| `--sf-country-code-field--padding-inline-end` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-country-code--inset) - var(--sf-px))` | `padding-inline-end` |
| `--sf-country-code-field--padding-inline-start` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-country-code--inset) - var(--sf-px))` | `padding-inline-start` |
| `--sf-country-code-field--padding-top` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` | `padding-top` |
| `--sf-country-code-flag--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-flag`: `transparent` | `background-color` |
| `--sf-country-code-flag--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-size-3)` | `font-size` |
| `--sf-country-code-flag--height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-height-1/3)` | `height` |
| `--sf-country-code-flag--width` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-size-3)` | `width` |
| `--sf-country-code-flag-icon--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-flag-icon`: `transparent` | `background-color` |
| `--sf-country-code-flag-icon--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `var(--sf-text-size-6)` | `font-size` |
| `--sf-country-code-flag-icon--height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `var(--sf-country-code--flag-height)` | `height` |
| `--sf-country-code-flag-icon--opacity` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code:has(input:disabled) .sf-country-code-flag-icon`: `var(--sf-opacity-60)` | `opacity` |
| `--sf-country-code-flag-icon--width` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `calc(var(--sf-country-code--flag-height) * 1.4)` | `width` |
| `--sf-country-code-hint--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-hint`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-country-code-hint--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-hint`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-hint--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 .sf-country-code-hint`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-hint--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-hint`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-hint--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 .sf-country-code-hint`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-country-code-input--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-field input`: `transparent` | `background-color` |
| `--sf-country-code-input--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code input`: `var(--sf-country-code-color, var(--sf-on-surface))` | `color`, `caret-color` |
| `--sf-country-code-input--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-input--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-input--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-input--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-country-code-input--padding-inline-end` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 input`: `calc(var(--sf-px) * 0)` | `padding-inline-end` |
| `--sf-country-code-input--padding-inline-start` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-space-1/4)` | `padding-inline-start` |
| `--sf-country-code-item--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-item`: `transparent` | `background-color`, `--sf-surface-place-fill` |
| `--sf-country-code-item--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-item`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-item--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-item--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-item--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-item--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-item`: `var(--sf-space-1/3)` | `gap` |
| `--sf-country-code-item--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text-height-1)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--height` |
| `--sf-country-code-item--padding-bottom` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-bottom` |
| `--sf-country-code-item--padding-inline-end` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-inline-end` |
| `--sf-country-code-item--padding-inline-start` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-inline-start` |
| `--sf-country-code-item--padding-top` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-top` |
| `--sf-country-code-label--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-label`: `transparent` | `background-color` |
| `--sf-country-code-label--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-country-code-left--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-left`: `transparent` | `background-color` |
| `--sf-country-code-list--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.open .sf-country-code-list`: `var(--sf-country-code-list-background-color, var(--sf-surface-popup))` | `background-color` |
| `--sf-country-code-list--box-shadow` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.open .sf-country-code-list`: `var(--sf-shadow-overlay)` | `box-shadow` |
| `--sf-country-code-list--padding-bottom` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-bottom` |
| `--sf-country-code-list--padding-inline-end` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-inline-end`, `--sf-country-code-item--padding-inline-end` |
| `--sf-country-code-list--padding-inline-start` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-inline-start`, `padding-inline`, `--sf-country-code-item--padding-inline-start` |
| `--sf-country-code-list--padding-top` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-top` |
| `--sf-country-code-placeholder--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-country-code-placeholder--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-placeholder--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code--size-1 .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-placeholder--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code--size-1 .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-country-code-required--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-required`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-required--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-required--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 .sf-country-code-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-required--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-required--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 .sf-country-code-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-country-code-row--block-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1/2`: `var(--sf-ui-1/2--control-height)` | `height`, `block-size`, `max-height`, `max-block-size` |
| `--sf-country-code-text--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-text`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-text--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-text--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 .sf-country-code-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-text--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code .sf-country-code-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-text--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-country-code.sf-country-code--size-1 .sf-country-code-text`: `var(--sf-text-height-1/2)` | `line-height` |

## انظر أيضًا

- [الحقول النصية](/ar/components/forms/inputs/)
- [العَلَم](/ar/components/content/flag/)
- [رمز الاتصال البلد مكون الذكية](/ar/smart/forms/country-code/)
