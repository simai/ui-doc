---
title: "مجموعة الأزرار"
description: "اجمع الإجراءات المرتبطة في صفّ واحد، مع الحفاظ على اسم مستقل لكل زرّ."
profile: reference
---

# مجموعة الأزرار

:badge[sf-button-group]{variant=outline scheme=on-surface size=1/2} :badge[1.7.2]{variant=outline scheme=on-surface size=1/2}

مجموعة زر ينضم أزرار ذات الصلة في التحكم المدمجة. دمج الحدود المجاورة والزوايا الخارجية الاحتفاظ نصف قطر الزر. استخدامه للإجراءات ذات الصلة على نفس الكائن. لتحديد قيمة واحدة من عدة، استخدم [عنصر التحكم الذكي المجزأ](/ar/smart/actions/segmented/)، الذي يدعم أزرار أو مسار راحة مع مؤشر التحديد.

## مثال

:::example {id="components/button-group/overview" label="مجموعة الأزرار"}
:::

## بنية HTML

يستخدم المثال حاوية `<div class="sf-button-group">` مع `sf-button` [أزرار](/ar/components/actions/buttons/) كأطفال مباشرين.

- تنضم المجموعة إلى الأطفال المباشرين فقط. ينضم إلى أزرار أيقونة `sf-icon-button` بنفس طريقة الأزرار المسماة.
- امنح الحاوية اسمًا يمكن الوصول إليه باستخدام `aria-label` أو `aria-labelledby`. يضيف البرنامج النصي المكوّن دور `group` إذا لم يتم تعيين أي دور.
- يعين البرنامج النصي `segment-start` و `segment-middle` و `segment-end` وفقًا لترتيب الزر ويقوم بتحديثها عند إضافة الأزرار أو إزالتها. اترك هذه الأصناف إلى البرنامج النصي.
- استخدم مقاسًا واحدًا ونظام ألوان واحدًا في جميع أنحاء المجموعة. يشترك كل نمط في حدود خارجية رمادية رقيقة وخط تقسيم واحد عند كل انضمام. أنماط الزر تغير التعبئة فقط، لذلك يظهر حتى زر شفاف داخل مجموعة.
- للحصول على زر مع قائمة، استخدم [زر الانقسام](/ar/components/actions/buttons/#زرّ-مع-قائمة).

## الأشكال المتاحة

### الاتجاه

تشكل الأزرار صفًا افتراضيًا. اضبط `data-orientation="vertical"` على الحاوية لتتكدسها. تملأ الأزرار عرض المجموعة وتتشارك الحدود الخارجية، والتي تعمل بشكل جيد في شريط جانبي ضيق. يتعرف البرنامج النصي أيضًا على `aria-orientation="vertical"` وينسخ قيمته إلى `data-orientation`.

:::example {id="components/button-group/orientation" label="الاتجاه"}
:::

### أزرار الأيقونات

أزرار رمز المجموعة لإنشاء شريط أدوات التنسيق. تشترك الأزرار المجاورة في حدود واحدة، مع زوايا داخلية مربعة ونصف القطر الخارجي المعتاد. يمكنك مزج أزرار الرموز والأزرار المسماة من نفس الحجم.

:::example {id="components/button-group/icon-buttons" label="أزرار أيقونات في مجموعة"}
:::

### تجاوز المساحة المتاحة

عندما تتجاوز مجموعة عرض الحاوية، فإنها تتحول إلى عمود كامل العرض مع نفس المخطط المشترك والفواصل الفردية كمجموعة عمودية. يعود إلى صف عندما يكون هناك مساحة. لا تنتقل المجموعة أفقياً أبداً. يؤدي إعداد `data-orientation` إلى تعطيل إعادة التوجيه التلقائي.

للحفاظ على المجموعة في صف واحد، اضبط `overflow="more"`. أزرار التي لا تناسب الانتقال إلى الجزء النهائي أكثر ( — ) من نفس الحجم والأناقة. القائمة يظهر كل زر مخفي رمز واسم. تحديد عنصر ينشط الزر الأصلي. أزرار تتحرك بدءا من النهاية. استخدام `priority` للتحكم في النظام: `priority="1"` له الأولوية القصوى، وتتحرك الأرقام الأكبر عاجلاً. أزرار دون نقل السمة أولاً. زر مع `priority="pin"` لا يتحرك أبدا. الزر الأساسي والأزرار المضغوطة تبقى مرئية أيضا. يعين البرنامج النصي `sf-button-group-out` أزرار خفية تلقائيا.

:::example {id="components/button-group/overflow" label="تكديس البنود وقائمة «المزيد» في حاوية ضيّقة"}
:::

## الحالات

### زرّ مضغوط

زر مع `aria-pressed="true"` أو صنف `active` يجلس فوق جيرانها، لذلك يتم رسم حدودها على فواصل المجموعة. استخدم `aria-pressed` فقط للتبديل الذي يقوم بتبديل الإعداد الخاص به بشكل مستقل عن الأزرار الأخرى. يعد اختيار السمة استثناءً: يدير Framework `aria-pressed` لأزرار `sf-theme-button` مع `data-theme`، مما يشير إلى الوضع المحدد عند الضغط عليه. انظر [السمة](/ar/components/tools/theme/).

:::example {id="components/button-group/state-pressed" label="مجموعة أزرار تبديل"}
:::

### التركيز

عندما يقوم المستخدم بعلامات التبويب إلى زر، تظهر حلقة التركيز الخاصة به داخل حدوده الخاصة وفوق الحدود المشتركة. لا يمكن للقطاعات المجاورة قصها. النقر بالماوس لا يظهر الحلقة. يستخدم المثال صنف `focus-visible`، التي تتعامل معها CSS بنفس طريقة `:focus-visible`.

:::example {id="components/button-group/state-focus" label="زرّ داخل مجموعة عند التركيز عليه"}
:::

## إمكانية الوصول

- تخبر الحاوية المسماة مع دور `group` التقنيات المساعدة أن الأزرار مرتبطة.
- كل زر يبقى علامة تبويب منفصلة ويحتفظ بعمله الأصلي. المجموعة لا تعترض المطابع.
- للاختيار الفردي، توفر مجموعة زر Smart مجموعة `radiogroup` مع توقف علامة تبويب واحدة. احجز `toolbar` لشريط أدوات مع التنقل الكامل لمفتاح السهم.
- يحتفظ البرنامج النصي `aria-orientation` فقط للأدوار التي تدعمه (`toolbar` و `radiogroup` و `tablist` و `menu` و `listbox` و `tree`). يزيل السمة من `group`.
- الزوايا الخارجية والحدود جزء مرآة في تخطيطات من اليمين إلى اليسار.

## JavaScript

عند تحميل الصفحة، يجد البرنامج النصي عناصر `.sf-button-group`، ويحدد دورها وتوجهها وفئاتها، ويراقب التغييرات التي تطرأ على أطفالهم. يتم إدخال ترميز دعم وظيفتين لاحقًا.

- `SF.ButtonGroup.init(target)` يبدأ جميع المجموعات داخل `target` (الافتراضات إلى `document`) و `target` نفسها إذا كانت مجموعة.
- `SF.ButtonGroup.sync(group)` يعيد حساب الأدوار والتوجيه وفئات الشرائح لمجموعة واحدة مرة واحدة.

لا يصدر المكوّن أي أحداث. يصبح كائن `SF.ButtonGroup` متاحًا مع البرنامج النصي للمكون. يقوم Loader بتحميله عندما يجد `.sf-button-group`. يتوفر `SF.Loader` عندما يطلق `window` `sf-loader-init`. يستدعي `SF.Loader.ready('ButtonGroup', callback)` الوظيفة بمجرد تسجيل المكوّن.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ButtonGroup', () => {
  SF.ButtonGroup.init(document.querySelector('#toolbar-area'));
}));
```

## الأصناف

| الصنف | الأصناف |
|:---|:---|
| بلوك | `sf-button-group` |
| أجزاء | `sf-button-group-message`, `sf-button-group-message--size-1/2`, `sf-button-group-message--size-1/3`, `sf-button-group-message--size-2`, `sf-button-group-out` |
| المعدّلات | `sf-button-group--invalid` |

نفس ورقة الأنماط تحتوي على فئات المسار ل [عنصر الاختيار المقسّم](/ar/smart/actions/segmented/#ملاحظات-للمطوّرين). ال `sf-segmented` يقوم المكوّن بتعيين هذه الأصناف تلقائيًا: `sf-button-group--backdrop-color`, `sf-button-group--backdrop-media`, `sf-button-group--folded`, `sf-button-group--full-width`, `sf-button-group--on-surface`, `sf-button-group--plate-raised`, `sf-button-group--primary`, `sf-button-group--radius-default`, `sf-button-group--radius-rounded`, `sf-button-group--radius-square`, `sf-button-group--secondary`, `sf-button-group--segmented`, `sf-button-group--size-1/2`, `sf-button-group--size-1/3`, `sf-button-group--size-2`, `sf-button-group--size-3`, `sf-button-group-count`, `sf-button-group-icon-only`, `sf-button-group-label--hidden`, `sf-button-group-narrow`, `sf-button-group-plate`, `sf-button-group-segment`. مجموعات زر لا تحتاج إليها.

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات العامة لها أسماء مستقرة. إعادة تسمية أو إزالة واحدة يتبع نفس مجلة التغيير وعملية إشعار مسبق كسمة. Framework يتركها غير محددة، حتى تتمكن من تعيينها على المكوّن (`.sf-button-group`) أو سلف. أنها تتحكم في مظهر الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تبقى كل حالة مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-button-group-background-color` | ملء بقية المسار المجزأة. | `var(--sf-surface-container)`، يختلف حسب النمط |
| `--sf-button-group-padding` | الحشو حول المسار المجزأ والتباعد بين الأجزاء. يحافظ على زوايا مؤشر الاختيار متحدة المركز. | `var(--sf-a4)`، يختلف حسب النمط والحجم |
| `--sf-button-group-radius` | نصف قطر زوايا المسار. يستخدم افتراضيًا نصف قطر النظام نفسه المستخدم في الأزرار المجاورة. يُطرح الحشو الداخلي من نصف القطر لحساب نصف قطر زوايا المقطع ومؤشر التحديد، بحد أدنى قدره `a2` كي تظل الانحناءات متحدة المركز. إذا عُيّنت السمة `radius`، تكون لها الأولوية. | `var(--sf-button-radius, var(--sf-radius--ui))`، يختلف حسب النمط والحجم |
| `--sf-button-group-color` | يستريح التسمية ولون رمز من شريحة غير محددة. تحوم، الضغط، وحالات المعوقين الاحتفاظ الألوان الخاصة بهم. | `var(--sf-on-surface-container-variant)`، يختلف حسب النمط |
| `--sf-button-group-plate-background-color` | ملء المؤشر تحت الجزء المحدد. تحتفظ الدولة المعوقين ملء الخاصة بها. | `var(--sf-place--plate, light-dark(var(--sf-surface-raised), var(--sf-surface-container-active)))`، يختلف حسب النمط والمخطط |
| `--sf-button-group-plate-color` | التسمية، رمز، والعد اللون على مؤشر الجزء المحدد. | `var(--sf-place--on-plate, var(--sf-on-surface))`، يختلف حسب النمط والمخطط |
| `--sf-button-group-count-color` | عد اللون في جزء غير محدد. يستخدم العد المحدد لون محتوى المؤشر. | `currentColor`، يختلف حسب النمط |

```css
.sf-button-group {
  --sf-button-group-radius: 0;
}
```

### الأجزاء الداخلية

تحدد المُعدِّلات المتغيرات الداخلية المتبقية وتقرأها أجزاء المكوّن. يمكن أن تتغير أسماءها وتنفيذها في أي إصدار. تجنب تعيينها في مشروعك. تأتي الإعدادات الافتراضية من القواعد الأساسية (`.sf-button-group`). حيث لا يتم عرض أي افتراضي، فقط المُعدِّلات تحدد القيمة.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-button-group--count-gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button-group.sf-button-group--segmented`: `var(--sf-ui-1--text-space-x)` | `margin-inline-start` |
| `--sf-button-group--padding` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-padding, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-ui-1--space-y-tightness-low)))` | `--sf-button-group--plate-inner-radius`, `gap`, `padding`, `--sf-button-group--segment-padding-block`, `--sf-button-group--segment-padding-inline-start`, `--sf-button-group--segment-padding-inline-end` |
| `--sf-button-group--plate-fill` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button-group--segmented.sf-button-group--primary`: `var(--sf-button-group-plate-background-color, var(--sf-primary))` | `--sf-button--background-color`, `background-color` |
| `--sf-button-group--plate-inner-radius` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-button-group.sf-button-group--segmented`: `max(var(--sf-a2), calc(var(--sf-button-group--plate-radius) - var(--sf-button-group--padding)))` | `border-radius` |
| `--sf-button-group--plate-radius` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-radius, var(--sf-button-radius, var(--sf-radius--ui)))` | `--sf-button-group--radius`, `--sf-button-group--plate-inner-radius` |
| `--sf-button-group--plate-shadow` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button-group--segmented.sf-button-group--primary`: `none` | `--sf-button--box-shadow`, `box-shadow` |
| `--sf-button-group--plate-variant` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button-group--segmented.sf-button-group--plate-raised`: `var(--sf-on-surface-raised-variant)` | `--sf-on-surface-variant` |
| `--sf-button-group--radius` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group--plate-radius)` | `border-radius` |
| `--sf-button-group--segment-padding-block` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-top) - var(--sf-button-group--padding)))` | `padding-top`, `padding-bottom`, `padding-block`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-button-group--segment-padding-inline-end` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-end) - var(--sf-button-group--padding)))` | `padding-inline-end` |
| `--sf-button-group--segment-padding-inline-start` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-start) - var(--sf-button-group--padding)))` | `padding-inline-start` |
| `--sf-button-group--text-height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button-group.sf-button-group--segmented`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-button-group--text-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button-group.sf-button-group--segmented`: `var(--sf-text-size-1)` | `font-size` |

## انظر أيضًا

- [الأزرار](/ar/components/actions/buttons/)
- [عنصر التحكم الذكي المجزأ](/ar/smart/actions/segmented/)
