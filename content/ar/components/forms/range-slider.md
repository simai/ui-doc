---
title: "شريط تمرير النطاق"
description: "حدّد قيمة واحدة أو طرفي نطاق بتحريك المقبضين على المقياس."
profile: reference
---

# شريط تمرير النطاق

:badge[sf-range-slider]{variant=outline scheme=on-surface size=1/2} :badge[1.10.0]{variant=outline scheme=on-surface size=1/2}

اسحب إبهامًا على طول المقياس لتحديد قيمة واحدة أو نقاط نهاية نطاق. استخدم شريط تمرير لإجراء تعديلات تقريبية مثل السعر أو الحجم أو المسافة ضمن حدود معروفة. إذا كانت الدقة مهمة، أضف [حقل كمية الكمية](/ar/components/forms/quantity/) أو [حقل نص](/ar/components/forms/inputs/) إلى جانبه.

## مثال

:::example {id="components/range-slider/overview" label="شريط التحكّم في مستوى الصوت" preview=sandbox log="sf-range-slider-start sf-range-slider-end sf-range-slider-change change" log_console=true log_open=false}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى من الترميز: `<div class="sf-range-slider">` فارغ مع إعدادات في سمات `data-*` واسم متاح لقارئات الشاشة. يجد البرنامج النصي أشرطة التمرير باستخدام `.sf-range-slider` ويبني المسار وملء والإبهام.

- `data-min` و `data-max` تعيين حدود المقياس (الافتراضي 0 و 100). تعيين `data-start` إلى القيمة الأولية، أو إلى اثنين من الأرقام الفاصلة الفاصلة لإبهامين.
- `data-step` يحدد الزيادة. بدونها، تتغير القيمة باستمرار.
- قدم الاسم الذي يمكن الوصول إليه باستخدام `aria-label` أو `aria-labelledby` على الكتلة. ينقل البرنامج النصي الاسم إلى الإبهام. بالنسبة للإبهامين، قم بتعيين `data-lower-label` و `data-upper-label`.
- يكتب البرنامج النصي القيمة الحالية إلى `data-value` على الكتلة.
- يقرأ شريط التمرير اتجاه الكتابة عند التهيئة. في التخطيطات من اليمين إلى اليسار، يكون الحد الأدنى على اليمين.

## الأشكال المتاحة

### قيمة واحدة أو نطاق

بدون `data-multiple`، يحتوي شريط التمرير على إبهام واحد. استخدم `data-multiple="true"` برقمين في `data-start` للحدود الدنيا والعليا. اضبط `data-margin` على الحد الأدنى للمسافة بين الإبهام.

:::example {id="components/range-slider/multiple" label="مقبض واحد ومقبضان"}
:::

### تسمية القيمة

ضع علامة مرئية أعلى شريط التمرير والقيمة الحالية في نهاية الصف نفسه، على سبيل المثال " —  5,000  —   —  20,000". استخدم `sf-range-slider-group` كمغلف الحقل. يحتوي صف `sf-range-slider-head` الخاص به على تسمية `sf-range-slider-name` وقيمة `sf-range-slider-output`، بعد [المنزلق الذكية](/ar/smart/forms/range-slider/). تربط السمة `data-labelledby` الإبهام مع هذه العلامة. إضافة وحدات مع `data-prefix` و `data-suffix`.

ضبط `data-label` للتحكم في تسمية قيمة الإبهام. مع `none` (افتراضي)، الإبهام ليس له تسمية. مع `tooltip`، يظهر تلميح أداة فوق الإبهام فقط أثناء السحب أو عندما يكون الإبهام لديه تركيز لوحة المفاتيح. يحتفظ خيار `text` القديم بتسمية أسفل الإبهام. تبقى التسميات ضمن المقياس وتندمج عندما يكون إبهامين قريبين من بعضهما البعض.

:::example {id="components/range-slider/labels" label="تسمية القيمة"}
:::

### موضع التسمية

اضبط `data-tooltip-position` لإظهار تلميح الأداة فوق الإبهام (`top`، الافتراضي) أو أسفله (`bottom`).

:::example {id="components/range-slider/label-position" label="موضع التسمية"}
:::

### تعبئة المسار

بالنسبة للإبهام الواحد، تمتد التعبئة من الحد الأدنى إلى الإبهام. استخدم `data-connect="upper"` لملء من الإبهام إلى الحد الأقصى لإعدادات مثل "على الأقل". بالنسبة للإبهامين، يمتد الملء المسافة بينهما.

:::example {id="components/range-slider/connect" label="تعبئة المسار"}
:::

### مقدار الخطوة والدقّة

اضبط الزيادة مع `data-step`، بما في ذلك الترميز الأسي مثل `1e-3`. تحدد الخطوة المنازل العشرية للعلامة. `data-precision` يغير الدقة المعروضة فقط. تتلقى الأحداث والتقنيات المساعدة القيمة الكاملة. تستخدم الأرقام لغة الصفحة ما لم تتجاوزها باستخدام `data-locale`. استخدم `data-grouping="false"` لحذف الآلاف من فواصل القيم مثل السنوات أو الرموز.

:::example {id="components/range-slider/precision" label="مقدار الخطوة والدقّة"}
:::

### التحكّم بلوحة المفاتيح

افتراضيا، يمكن أن يتلقى الإبهام التركيز. مفاتيح الأسهم تتحرك خطوة واحدة، والمنزل والنهاية نقله إلى الحدود. صفحة أعلى، صفحة أسفل، والتحول مع مفتاح السهم نقله بعشر خطوات أو بواسطة `data-page-step`. استخدام `data-keyboard="false"` لإزالة الإبهام من ترتيب التركيز فقط إذا كان التطبيق يوفر طريقة أخرى لإدخال نفس القيمة عن طريق لوحة المفاتيح، مثل حقل مجاور.

:::example {id="components/range-slider/keyboard" label="مقبض مع التحكّم بلوحة المفاتيح ومن دونه"}
:::

### علامات الخطوات

يضيف `data-ticks="true"` نقطة في كل خطوة عندما يكون المقياس على الأكثر عشرين خطوة. هذه العلامات الزخرفية مخفية عن التقنيات المساعدة.

:::example {id="components/range-slider/ticks" label="علامات الخطوات"}
:::

## الحالات

تتحكم السمة الموجودة على الكتلة في حالة تعطيل. يعالج المكوّن التركيز والسحب والمحوّر.

### معطّل

السمة `disabled` أو صنف `disabled` على الكتلة تعتم المسار والإبهام. تتلقى الإبهام `aria-disabled="true"` وتترك ترتيب التركيز. يقرأ البرنامج النصي هذه الحالة عند التهيئة. لتغييرها لاحقًا، أعد تهيئة شريط التمرير باستخدام `SF.RangeSlider.unbind` و `SF.RangeSlider.bind`.

:::example {id="components/range-slider/state-disabled" label="أشرطة تمرير معطّلة"}
:::

### للقراءة فقط

اضبط السمة `readonly` أو صنف `readonly` أو `data-readonly="true"` على الكتلة للحفاظ على تركيز الإبهام مع منع التغييرات عن طريق الماوس أو لوحة المفاتيح. تتلقى الإبهام `aria-readonly="true"`.

:::example {id="components/range-slider/state-readonly" label="للقراءة فقط"}
:::

### التركيز

عندما يضغط المستخدم على لسان لتركيز الإبهام، يعطيه `:focus-visible` حلقة تركيز. لأن المكوّن يولد الإبهام، يضيف نصًا صغيرًا في المثال صنف `focus-visible` إليه.

:::example {id="components/range-slider/state-focus" label="المقبض عند التركيز عليه"}
:::

## إمكانية الوصول

- كل إبهام هو `role="slider"` مع `aria-valuemin` و `aria-valuemax` و `aria-valuenow` و `aria-valuetext` بما في ذلك البادئة واللاحقة. بالنسبة للإبهامين، تمثل حدود كل إبهام الإبهام للإبهام الآخر و `data-margin`.
- امنح شريط التمرير اسمًا يمكن الوصول إليه مع `aria-label` أو `aria-labelledby` على الكتلة. لاثنان من الإبهام، استخدم `data-lower-label` و `data-upper-label`.
- مفاتيح الأسهم تغيير القيمة بخطوة واحدة. عكس الأسهم اليسار واليمين في تخطيطات من اليمين إلى اليسار. الصفحة الرئيسية ونهاية نقل الإبهام إلى حد.
- توفير حقل مجاور للإدخال الدقيق.
- مع `prefers-reduced-motion`، تتحرك الإبهام دون رسوم متحركة. في وضع الألوان القسري، يستخدم المسار والإبهام ألوان النظام.

## JavaScript

يرسل شريط التمرير أحداث الفقاعات على كتلته. `detail` يحتوي على `value` (عدد أو صفيف رقمين)، `values` (دائما صفيف)، `handle` (مؤشر الإبهام)، و `component` (الكتلة).

| الحدث | عندما يطلق النار |
|:--- |:--- |
| `sf-range-slider-start` | الإبهام يبدأ بالتحرك |
| `sf-range-slider-update` | تتغير القيمة أثناء تحرك الإبهام. |
| `sf-range-slider-end` | الحركة تنتهي. |
| `sf-range-slider-set`, `sf-range-slider-change` | يتم تعيين القيمة. |
| `change` | المستخدم يحدد القيمة. `setValue` لا يرسل هذا الحدث. |

في المثال، تقوم الصفحة بتصفية المشاريع حسب الميزانية عندما يقوم المستخدم بإصدار الإبهام.

:::example {id="components/range-slider/change" label="مرشّح الميزانية" preview=sandbox log="change sf-range-slider-end" log_open=false}
:::

استخدم `SF.RangeSlider` للتحكم في شريط التمرير من الكود.

| وظيفة | السلوك |
|:--- |:--- |
| `SF.RangeSlider.getValue(root)` | ترجع القيمة كعدد أو صفيف من رقمين. |
| `SF.RangeSlider.setValue(root, value)` | تعيين القيمة من رقم أو صفيف أو سلسلة مثل `"20,80"`. |
| `SF.RangeSlider.bind(root)` | يعيد تهيئة شريط التمرير، على سبيل المثال بعد `unbind`، وإعادته. |
| `SF.RangeSlider.unbind(root)` | افصل شريط التمرير وامسح الترميز. |

## الأصناف

| الدور | الأصناف |
|:--- |:--- |
| بلوك | `sf-range-slider` |
| أجزاء | `sf-range-slider-base`, `sf-range-slider-field`, `sf-range-slider-field-box`, `sf-range-slider-field-dash`, `sf-range-slider-field-input`, `sf-range-slider-field-ruler`, `sf-range-slider-field-unit`, `sf-range-slider-field-word`, `sf-range-slider-group`, `sf-range-slider-group--field`, `sf-range-slider-group--size-1`, `sf-range-slider-group--size-1/2`, `sf-range-slider-group--size-2`, `sf-range-slider-handle`, `sf-range-slider-handle--dragging`, `sf-range-slider-handle-lower`, `sf-range-slider-handle-upper`, `sf-range-slider-head`, `sf-range-slider-hint`, `sf-range-slider-label`, `sf-range-slider-labels`, `sf-range-slider-labels--bottom`, `sf-range-slider-labels--merged`, `sf-range-slider-labels--top`, `sf-range-slider-line`, `sf-range-slider-name`, `sf-range-slider-name-unit`, `sf-range-slider-origin`, `sf-range-slider-output`, `sf-range-slider-progress`, `sf-range-slider-progress-line`, `sf-range-slider-scale`, `sf-range-slider-scale-mark`, `sf-range-slider-scale-mark--end`, `sf-range-slider-scale-mark--start`, `sf-range-slider-tick`, `sf-range-slider-ticks`, `sf-range-slider-touch-area`, `sf-range-slider-track`, `sf-range-slider-track-column`, `sf-range-slider-visual` |
| الأحجام والأحجام | `sf-range-slider--size-1`, `sf-range-slider--size-1/2`, `sf-range-slider--size-2` |

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

استخدم هذه المتغيرات المستقرة لتخصيص المكوّن. كما هو الحال مع السمات، تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير. يترك Framework هذه المتغيرات غير محددة. اضبطها على المكوّن (`.sf-range-slider`) أو أي سلف. أنها تؤثر على مظهر الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تظل كل حالة مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:--- |:--- |:--- |
| `--sf-range-slider-track-color` | املأ خارج الجزء المحدد من المسار. | `var(--sf-outline)` |
| `--sf-range-slider-fill-color` | املأ الجزء المحدد من المسار. | `var(--sf-primary)` |
| `--sf-range-slider-handle-color` | دائرة الإبهام في بقية. يستخدم الإبهام المعوقين لونه الخاص. | `var(--sf-primary)` |
| `--sf-range-slider-handle-inner-color` | مركز الإبهام المجوف. اترك غير محدد لدائرة صلبة، أو قم بتعيين لون للمركز. | `transparent` |
| `--sf-range-slider-value-color` | لون القيمة المعروضة كنص أو في تلميحة أداة. | `var(--sf-on-surface)` |

```css
.sf-range-slider {
  --sf-range-slider-track-color: var(--sf-outline);
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تضبطها والأجزاء المكوّنة تقرأها. يمكن أن تتغير أسمائهم وسلوكهم في أي إصدار، لذلك تجنب تعيينهم في رمز المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-range-slider`). حيث لا يتم سرد أي افتراضي، فقط المُعدِّلات تحدد القيمة.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:--- |:--- |:--- |
| `--sf-range-slider--hit` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-range-slider .sf-range-slider-touch-area`: `max(var(--sf-range-slider--row, var(--sf-ui-1--control-height)), var(--sf-ui-2--control-height))` | `top`, `bottom`, `inset-block`, `left`, `right`, `inset-inline` |
| `--sf-range-slider--label-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-range-slider-group--size-1/2`: `var(--sf-text-height-1/3)` | `line-height`, `height`, `block-size` |
| `--sf-range-slider--label-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-range-slider-group--size-1/2`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-range-slider--row` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-range-slider-group--size-1/2`: `var(--sf-ui-1/2--control-height)` | `min-height`, `min-block-size`, `--sf-range-slider--hit`, `height`, `block-size` |
| `--sf-range-slider--space-x` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-range-slider-group--size-1/2`: `var(--sf-ui-1/2--space-x)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-range-slider--text-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-range-slider-group--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-range-slider--text-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-range-slider-group--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |

## انظر أيضًا

- [نطاق المنزلق الذكية مكون ذكي](/ar/smart/forms/range-slider/)
