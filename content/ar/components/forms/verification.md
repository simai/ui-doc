---
title: "رمز التحقّق"
description: "استقبل رمزًا لمرة واحدة في مواضع منفصلة مع دعم اللصق والتحقّق."
profile: reference
---

# رمز التحقّق

:badge[sf-verification]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

يقبل عنصر التحكم في رمز التحقق رمزًا لمرة واحدة من رسالة أو تطبيق ويعرض كل حرف في خليته الخاصة. يعمل الإدخال الأصلي الوحيد على الخلايا، لذا فإن الصق، وملء تلقائي للرسائل القصيرة، ومديري كلمات المرور، وقارئات الشاشة تعمل مع الكود بأكمله.

## مثال

:::example {id="components/verification/overview" label="رمز من ستة أرقام" preview=sandbox log="verification:complete" log_console=true log_open=false}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. داخل `div.sf-verification-form`، ضع علامة `label.sf-verification-form-label`، و `sf-verification` تحتوي على `input.sf-verification-input`، وتلميح `sf-verification-form-hint`.

- يحمل المجمع `sf-verification-form` صنف الحجم والإعدادات. اضبط `data-length` على عدد الأحرف (الافتراضي 6، الحد الأقصى 12) و `data-mode` على مجموعة الأحرف المقبولة. يجد البرنامج النصي عناصر التحكم باستخدام `.sf-verification-form`.
- `sf-verification` مع نفس حجم الصنف إطارات الخلايا. البرنامج النصي يضيف خلايا `sf-verification-cell` ويخفيها عن التقنيات المساعدة.
- `input.sf-verification-input` واحد مع `type="text"` يحمل الرمز بأكمله. إنه شفاف ويغطي الخلايا. يحدد البرنامج النصي `maxlength` بطول الكود ويضيف `autocomplete="one-time-code"`، وبالنسبة للرمز الرقمي، `inputmode="numeric"`، إذا كانت هذه السمات مفقودة.
- استخدم `label` مع `for` مشيرا إلى المدخلات `id`. ضع التلميح بجانب التسمية وربطه بالمدخلات باستخدام `aria-describedby`. تستخدم قارئات الشاشة التسمية كاسم وقراءة التلميح كوصف.
- التسمية والتلميح اختياريان. إذا حذفت التسمية، فقم بإعطاء الإدخال `aria-label`.
- `sf-verification-separator` هو مقسم قصير بين مجموعات الخلايا. ينتمي `sf-verification-form-wrap` إلى الترميز الأقدم مع إدخال واحد لكل خلية. لا يزال CSS يدعمه، لكن الترميز الجديد لا يحتاج إلى أي جزء.

## الأشكال المتاحة

### المظهر

`sf-verification--filled` • [مرجع الصف](#الأصناف)

افتراضيا، كل خلية لها حدود. تعيين `sf-verification--filled` على `sf-verification` لاستخدام ملء نغمي بدلا من ذلك. في حين أن الحقل لديه تركيز، والخلايا استخدام خلفية السطح والحدود. في كلا الخيارين، الخلية للحرف التالي يستخدم اللون الأساسي.

:::example {id="components/verification/styles" label="خلايا بحدود وأخرى بتعبئة"}
:::

### الحجم

`sf-verification--size-1/3`, `sf-verification--size-1/2`, `sf-verification--size-1`, `sf-verification--size-2`, `sf-verification--size-3` • [مرجع الصف](#الأصناف)

اختر أحد الأحجام الخمسة من `sf-verification--size-1/3` إلى `sf-verification--size-3` على الإطار، مع مطابقة `sf-verification-form--size-*` على المجمع. تتطابق ارتفاعات الخلايا مع الأزرار والحقول بنفس الحجم: 28 و 32 و 40 و 48 و 56 بكسل أو 24 و 28 و 36 و 44 و 52 بكسل على الهواتف. تحجيم موازين الخلايا ونصها معا. تطابق الحقول الأخرى في النموذج.

:::example {id="components/verification/sizes" label="أحجام حقل رمز التحقّق"}
:::

### الأحرف

يقبل `data-mode="numeric"` (الافتراضي) الأرقام فقط. يقبل `data-mode="alphanumeric"` الحروف والأرقام اللاتينية. أي قيمة أخرى تقبل جميع الأحرف باستثناء المسافات. يقوم البرنامج النصي بتصفية الأحرف أثناء الكتابة واللصق.

يدعم [إدخال رمز الذكية](/ar/smart/forms/code-input/) أبجدية مخصصة تستبعد الأحرف المربكة بسهولة مثل 0 و O و 1 و I وتحويل الأحرف الكبيرة وتجميعها مثل 3  —  3. استخدم سمات `charset` و `uppercase` و `groups`.

:::example {id="components/verification/modes" label="الأحرف"}
:::

### الطول

`data-length` يحدد عدد الخلايا والحد للإدخال. إذا تم حذفه، يستخدم عنصر التحكم `maxlength` الإدخال. إذا كان كلاهما مفقودين، يكون الافتراضي ستة أحرف.

:::example {id="components/verification/length" label="رمزان من أربعة وستة أحرف"}
:::

## الحالات

تحكم المدخلات الأصلية في التركيز والحالة المعطلة. تشير صنف المجمع إلى وجود خطأ. يقوم المكوّن بتمرير المقابض تلقائيًا.

### خطأ

تعطي صنف المجمع `error` الخلايا وتلميح لون الخطأ. قم بتوصيل رسالة الخطأ بالمدخل باستخدام `aria-describedby`. يتلقى الإدخال `aria-invalid="true"`. بمجرد أن يبدأ المستخدم في إدخال الرمز مرة أخرى، يقوم البرنامج النصي بمسح كل من الصنف و `aria-invalid`.

:::example {id="components/verification/state-error" label="رمز غير صالح"}
:::

### معطّل

السمة `disabled` الأصلية تُخفّف الخلايا. لا يمكن أن يتلقى الحقل التركيز ويتم حذفه من إرسال النموذج.

:::example {id="components/verification/state-disabled" label="حقل رمز معطّل"}
:::

### التركيز

التركيز يسلط الضوء على الخلية التي سوف تتلقى الحرف التالي. النقر أو الضغط على علامة التبويب ينتج نفس نمط التركيز، كما هو الحال في حقول النص. A 2 حدود بكسل في لون التركيز يجلس داخل الخلية دون تغيير حجمها أو إضافة حلقة خارجية. انقر فوق حقل المثال أو اضغط على علامة التبويب لتركيزه.

:::example {id="components/verification/state-focus" label="حقل الرمز عند التركيز عليه"}
:::

## إمكانية الوصول

- مدخل واحد يحمل الرمز، لذلك قارئات الشاشة تقرأ القيمة بأكملها. يتم إخفاء الخلايا الفردية من التقنيات المساعدة.
- `autocomplete="one-time-code"` يتيح للهاتف ملء رمز تلقائي من رسالة. يملأ اللصق أيضًا الرمز بالكامل.
- تعمل أرقام الكود دائمًا من اليسار إلى اليمين، بما في ذلك في التخطيطات من اليمين إلى اليسار.
- استخدم التلميح لإخبار المستخدم بعدد الأحرف التي يجب إدخالها ومكان العثور على الشيفرة. وصف الأخطاء في النص.
- في وضع الألوان القسري، تستخدم الخلايا والتركيز الحدودي ألوان النظام.

## JavaScript

إدخال الحرف النهائي يرسل حدث الفقاعات `verification:complete` على المجمع. `detail.value` يحتوي على الرمز. يقرر التطبيق ما إذا كان سيتم تقديم النموذج.

:::example {id="components/verification/complete" label="التحقّق من الرمز" preview=sandbox log="verification:complete" log_open=true}
:::

`SF.Verification` يعرض ثلاث وظائف. تمرير المجمع أو أي عنصر داخله كما `target`.

| وظيفة | السلوك |
|:--- |:--- |
| `SF.Verification.getValue(target)` | إرجاع الرمز المدخل الذي تمت تصفيته وفقًا لـ `data-mode`. |
| `SF.Verification.setValue(target, value)` | يعيّن الكود، ويعيد رسم الخلايا، ويعيد `true`. يرسل `verification:complete` للحصول على رمز كامل. |
| `SF.Verification.initAll(root)` | تهيئة حقول التعليمات البرمجية داخل `root`. يقوم البرنامج النصي بتهيئة حقول التعليمات البرمجية الجديدة على الصفحة تلقائيًا. |

## الأصناف

**`sf-verification`**

| الدور | الأصناف |
|:--- |:--- |
| بلوك | `sf-verification` |
| أجزاء | `sf-verification-cell`, `sf-verification-cells`, `sf-verification-input`, `sf-verification-separator` |
| المعدّلات | `sf-verification--filled` |
| الأحجام والأحجام | `sf-verification--size-1`, `sf-verification--size-1/2`, `sf-verification--size-1/3`, `sf-verification--size-2`, `sf-verification--size-3` |

**`sf-verification-form`**

| الدور | الأصناف |
|:--- |:--- |
| بلوك | `sf-verification-form` |
| أجزاء | `sf-verification-form-hint`, `sf-verification-form-label`, `sf-verification-form-wrap` |
| المعدّلات | `sf-verification-form--filled` |
| الأحجام والأحجام | `sf-verification-form--size-1`, `sf-verification-form--size-1/2`, `sf-verification-form--size-1/3`, `sf-verification-form--size-2`, `sf-verification-form--size-3` |

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

استخدم هذه المتغيرات المستقرة لتخصيص المكوّن. كما هو الحال مع السمات، تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير. يترك Framework هذه المتغيرات غير محددة. اضبطها على المكوّن (`.sf-verification`) أو أي سلف. أنها تؤثر على مظهر الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تظل كل حالة مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:--- |:--- |:--- |
| `--sf-verification-background-color` | ملء الخلايا في بقية: خلفية سطحية للخلايا المحصورة أو ملء نغمي للخلايا المملوءة. الخلايا المركزة المملوءة، وحالات الخطأ، والحقول المعطلة تستخدم التعبئة الخاصة بها. | `var(--sf-transparent)`، يختلف حسب المظهر |
| `--sf-verification-border-color` | حدود الخلية في بقية. تحوم, الحالي, خطأ, والدول المعوقين استخدام حدودها الخاصة. الخلايا شغل ليس لديها حدود يستريح. | `var(--sf-outline)` |
| `--sf-verification-border-width` | عرض حدود الخلية. | `var(--sf-px)` |
| `--sf-verification-radius` | نصف قطر الزاوية من الخلايا والتركيز الدائري حولها. | `var(--sf-radius--ui)` |
| `--sf-verification-color` | لون الحرف. خطأ وحالات تعطيل استخدام الألوان الخاصة بهم. | `var(--sf-on-surface)` |
| `--sf-verification-cell-size` | عرض الخلية وارتفاعها. إذا تم تعيين هذه القيمة، تنطبق على كل حجم. | `var(--sf-ui-1--control-height)`، يختلف حسب الحجم |
| `--sf-verification-gap` | التباعد بين الخلايا. | `var(--sf-space-1/3)` |
| `--sf-verification-invalid-border-color` | حدود الخلية لخطأ رمز. | `var(--sf-error)` |

```css
.sf-verification {
  --sf-verification-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تحددها والأجزاء المكوّنة تقرأها. يمكن أن تتغير أسمائهم وسلوكهم في أي إصدار، لذا تجنب تعيينهم في رمز المشروع. تأتي الإعدادات الافتراضية من قواعد الكتلة الأساسية (`.sf-verification`، `.sf-verification-form`). حيث لا يتم سرد أي افتراضي، فقط المُعدِّلات تحدد القيمة.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:--- |:--- |:--- |
| `--sf-verification--border-width` | `var(--sf-verification-border-width, var(--sf-px))` | `border-width` |
| `--sf-verification--cell-size` | `var(--sf-verification-cell-size, var(--sf-ui-1--control-height))` | `flex`, `min-width`, `min-inline-size`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-verification--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-verification--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-verification--gap` | `var(--sf-verification-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-verification--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-verification--size-1/2`: `var(--sf-text-height-1/2)` | `line-height`, `height`, `block-size` |
| `--sf-verification--radius` | `var(--sf-verification-radius, var(--sf-radius--ui))` | `border-radius` |

## انظر أيضًا

- [الحقول النصية](/ar/components/forms/inputs/)
