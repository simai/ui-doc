---
title: "شريط التقدّم"
description: "اعرض تقدّم المهمة بشريط أفقي مع قيمة أو من دونها."
profile: reference
---

# شريط التقدّم

:badge[sf-progress-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

يظهر شريط التقدم مقدار اكتمال العملية على مقياس من 0 إلى 100 في المائة. استخدم [الدوارة](/ar/components/feedback/spinner/) لعملية بدون نسبة مئوية معروفة أو [مقياس التقدم](/ar/components/feedback/progress-scale/) لتقسيم التقدم إلى مراحل.

## مثال

:::example {id="components/progress-bar/basic" label="التقدّم مع القيمة جهة اليمين"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. داخل `sf-progress-bar`، ضع مسار `sf-progress-bar-main` الذي يحتوي على تعبئة `sf-progress-bar-progress`.

- تعيين `data-value` إلى رقم من 0 إلى 100. يقوم البرنامج النصي المكوّن بتعيين عرض التعبئة وسمات إمكانية الوصول. بدون البرنامج النصي، يظل الشريط فارغًا.
- الكتلة والمسار يشغلان عرض الصف الكامل. يقلل الرقم الموجود على اليمين من عرض المسار حسب المساحة التي يحتاجها الرقم بالضبط.
- عند تعيين موضع قيمة، يكتب البرنامج النصي النسبة المئوية إلى `sf-progress-bar-text`. اترك الرقم خارج الترميز.
- جميع الحانات تستخدم نفس المسار المحايد ملء مع نهايات مستديرة في كل سمك.
- استخدم `data-meter="true"` لعرض كمية محدودة (`role="meter"`)، مثل مساحة التخزين أو الحصة المستخدمة. المجموع معروف دائمًا بالمتر، لذلك لا يكون لـ `data-indeterminate` أي تأثير عند `data-meter="true"`.
- تعيين اسم الشريط مع `data-label`. استخدم `data-value-text` لاستبدال الرقم في إعلان قارئ الشاشة، على سبيل المثال "3 من 5 ملفات".

## الأشكال المتاحة

### الحالة

الحالة يحدد لون التعبئة. بدون سمة الحالة، يستخدم ملء لون السمة الأساسي. تقبل السمة `data-tone` `neutral` (الرمادي، كما في النقاط والشارات)، `info`، `success`، `warning`، و `error`. يطبق البرنامج النصي صنف `sf-progress-bar--<status>` المقابلة ويزيل الآخرين. اضبط السمة لتغيير الحالة.

:::example {id="components/progress-bar/status" label="حالات شريط التقدّم"}
:::

### الحجم

`sf-progress-bar--size-1/3`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1` • [مرجع الفصل](#الأصناف)

الخطوات الخمس، `sf-progress-bar--size-1/3`، `sf-progress-bar--size-1/2`، `sf-progress-bar--size-1`، `sf-progress-bar--size-2`، و`sf-progress-bar--size-3`، تغيير سمك المسار وحجم الخط الرقم. دون صنف حجم البرنامج النصي ينطبق الخطوة `1`.

:::example {id="components/progress-bar/sizes" label="أحجام شريط التقدّم"}
:::

### موضع القيمة

استخدم `data-position` لوضع النص. مع `top`، يظهر الاسم والرقم في نهايتين متعاكستين من الصف فوق الشريط. مع `inline-end`، يظهر الرقم بعد المسار. مع `none`، يظهر الشريط فقط. النص يجلس دائما خارج المسار. أظهر الرقم عندما تكون القيمة الدقيقة مهمة.

:::example {id="components/progress-bar/position" label="موضع القيمة"}
:::

## الحالات

### مقدار العمل غير معروف

`sf-progress-bar--indeterminate` • [مرجع الفصل](#الأصناف)

في حين أن المبلغ الإجمالي للعمل غير معروف، قم بتعيين `data-indeterminate="true"`. ينطبق البرنامج النصي على `sf-progress-bar--indeterminate`، يتحرك جزء التعبئة على طول المسار، ويظل الرقم مخفيًا. بمجرد معرفة المجموع، أزل السمة وقم بتعيين `data-value`. يملأ نفس الشريط الآن بهذه القيمة. مع تمكين الحركة المخفضة، يبقى الجزء ثابتًا.

:::example {id="components/progress-bar/indeterminate" label="مقدار العمل غير معروف"}
:::

### حالة الإيقاف المؤقّت

`sf-progress-bar--paused` • [مرجع الفصل](#الأصناف)

تعيين `data-paused="true"` عند توقف العمل. ينطبق البرنامج النصي `sf-progress-bar--paused` ويجمد الجزء المتحرك على شريط غير محدد. يستخدم شريط مؤقت لون التحذير ما لم تنطبق حالة أكثر شدة (تحتفظ `error` بلون الخطأ). يعلن قارئ الشاشة "35٪، متوقف مؤقتًا" بدون `data-value-text` مخصص. أضف نصًا مجاورًا يشرح سبب توقف العمل وكيفية استئنافه.

:::example {id="components/progress-bar/paused" label="عملية متوقّفة مؤقّتًا"}
:::

## إمكانية الوصول

- يقوم البرنامج النصي بتعيين `role="progressbar"` و `aria-valuemin="0"` و `aria-valuemax="100"` و `aria-valuenow` على الكتلة ويبقيها متزامنة مع القيمة.
- قدم اسمًا باستخدام `data-label` (على سبيل المثال، "تقرير التحميل") أو رابطًا إلى ملصق مرئي مع `aria-labelledby`. بدون اسم، تعلن قارئات الشاشة عن رقم فقط، مما يجعل من الصعب التمييز بين أشرطة متعددة.
- عندما تكون النسبة المئوية غير واضحة، قم بتعيين `data-value-text`. يستخدم البرنامج النصي لـ `aria-valuetext`.
- إعطاء المنطقة التي تنتظر العملية `aria-busy="true"` حتى اكتمال العملية.

## JavaScript

على تحميل الصفحة البرنامج النصي يجد كتل `.sf-progress-bar` ويجعلها من سماتها. لتحديث شريط المقدمة، استدعاء `SF.ProgressBar.setState(element, state)`. الحقول `value`، `status`، `textPosition`، `size`، `label`، `valueText`، `indeterminate`، `paused`، و `meter` تتوافق مع السمات. `SF.ProgressBar.getState(element)` يعود قيم الحقل الحالي. كلا الوظيفتين قبول كتلة أو أحد أحفاده.

:::example {id="components/progress-bar/update" label="تغيير القيمة برمجيًا"}
:::

```js
const bar = document.querySelector('#upload-progress');
SF.ProgressBar.setState(bar, {value: 100, status: 'success'});
```

يسجل المكوّن صنف `ProgressBar` التي تبني شريطًا من المعلمات. يتوفر `SF.Loader` بحلول الوقت الذي يشتعل فيه حدث `sf-loader-init` على `window`. يمر `SF.Loader.ready('ProgressBar', callback)` الصنف إلى رد الاتصال بمجرد تسجيله.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ProgressBar', (ProgressBar) => {
  const bar = new ProgressBar({
    param: {value: 40, size: '1', textPosition: 'inline-end', label: 'جارٍ تحميل التقرير'},
  });
  document.querySelector('#report').append(bar.render());
}));
```

المعلمات: `value`، `size` (`1/3`، `1/2`، `1`، `2`، `3`، `textPosition`، `status`، `label`، `valueText`، `indeterminate`، `paused`، و`meter`. المكوّن لا يرسل أي أحداث.

## الأصناف

| الدور | الأصناف |
|:---|:---|
| بلوك | `sf-progress-bar` |
| أجزاء | `sf-progress-bar-head`, `sf-progress-bar-label`, `sf-progress-bar-main`, `sf-progress-bar-progress`, `sf-progress-bar-text` |
| المعدّلات | `sf-progress-bar--error`, `sf-progress-bar--indeterminate`, `sf-progress-bar--info`, `sf-progress-bar--inline`, `sf-progress-bar--neutral`, `sf-progress-bar--paused`, `sf-progress-bar--success`, `sf-progress-bar--warning` |
| الأحجام والأحجام | `sf-progress-bar--size-1`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1/3`, `sf-progress-bar--size-2`, `sf-progress-bar--size-3` |

هذه الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

استخدم هذه المتغيرات لتخصيص المكوّن. مثل السمات، تكون أسمائهم مستقرة. تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير. يترك Framework هذه المتغيرات غير محددة، بحيث يمكنك تعيينها على المكوّن نفسه (`.sf-progress-bar`) أو أي سلف. أنها نمط حالة الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تظل تلك الحالات مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-progress-bar-fill-color` | املأ اللون. عند إلغاء الضبط، يستخدم الملء لون السمة الأساسي أو لون الحالة الحالية. | `var(--sf-primary)` (يختلف حسب الحالة) |
| `--sf-progress-bar-track-color` | المسار تحت ملء. | `var(--sf-surface-container)` |
| `--sf-progress-bar-height` | سمك المسار. | `var(--sf-a8)` (يختلف حسب الحجم) |
| `--sf-progress-bar-radius` | زوايا المسار وملء. | `var(--sf-radius-circle)` |
| `--sf-progress-bar-color` | نسبة مئوية مرئية. | `var(--sf-on-surface-variant)` |
| `--sf-progress-bar-gap` | الفجوة بين المسار والنسبة المئوية. | `var(--sf-space-1/3)` (يختلف حسب الحجم) |
| `--sf-progress-bar-track-size` | عرض المسار الجوهري في التخطيط المضمن (64 عند إلغاء تعيين). يجلس الرقم بجانب المسار. | `var(--sf-d6)` (يختلف حسب التخطيط المضمن) |

```css
.sf-progress-bar {
  --sf-progress-bar-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تضبطها والأجزاء المكوّنة تقرأها. قد تتغير أسماءها وتنفيذها في أي إصدار، لذلك تجنب تعيينها في أنماط المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-progress-bar`). حيث لا يتم سرد أي افتراضي، فقط المُعدِّلات تحدد المتغير.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:---|:---|:---|
| `--sf-progress-bar--font-size` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-progress-bar.sf-progress-bar--size-1`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-progress-bar--gap` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-progress-bar--size-1`: `var(--sf-progress-bar-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-progress-bar--line-height` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-progress-bar.sf-progress-bar--size-1`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-progress-bar--track-size` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-progress-bar.sf-progress-bar--inline`: `var(--sf-d6)` | `width` |
| `--sf-progress-bar-main--background-color` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-progress-bar .sf-progress-bar-main`: `var(--sf-progress-bar-track-color, var(--sf-surface-container))` | `background-color` |
| `--sf-progress-bar-main--border-radius` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-progress-bar .sf-progress-bar-main`: `var(--sf-progress-bar-radius, var(--sf-radius-circle))` | `border-radius` |
| `--sf-progress-bar-main--height` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-progress-bar--size-1 .sf-progress-bar-main`: `var(--sf-a8)` | `height` |
| `--sf-progress-bar-progress--background-color` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-progress-bar .sf-progress-bar-progress`: `var(--sf-progress-bar-fill-color, var(--sf-primary))` | `background-color` |
| `--sf-progress-bar-progress--border-radius` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-progress-bar .sf-progress-bar-progress`: `var(--sf-progress-bar-radius, var(--sf-radius-circle))` | `border-radius` |

## انظر أيضًا

- [مقياس التقدّم](/ar/components/feedback/progress-scale/)
- [مؤشّر الانتظار الدوّار](/ar/components/feedback/spinner/)
- [تقدم شريط مكون الذكية](/ar/smart/feedback/progress-bar/)
