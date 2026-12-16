---
title: "الأزرار"
description: "استخدم الزرّ لتنفيذ إجراء في الصفحة، مثل حفظ التغييرات أو إرسال نموذج أو تأكيد الاختيار."
profile: reference
---

# الأزرار

:badge[sf-button]{value=1.25.0 variant=outline scheme=on-surface size=1/2}

يقوم الزر بتشغيل إجراء على الصفحة الحالية، مثل حفظ التغييرات أو إرسال نموذج أو تأكيد تحديد. للتنقل، استخدم رابطًا. بالنسبة للإجراءات التي لا تحتوي على علامة مرئية، استخدم [زر أيقونة](/ar/components/actions/icon-buttons/).

## مثال

:::example {id="components/buttons/basic" label="زرّ أساسي"}
:::

## بنية HTML

ويبين المثال الأجزاء المطلوبة.

1. `<button>` الأصلي مع صنف كتلة `sf-button` وفئات للمظهر (`sf-button--default`)، ونظام الألوان (`sf-button--primary`)، والحجم (`sf-button--size-1`).
2. `<span class="sf-button-text-container">` تحتوي على التسمية المرئية.

- استخدم `type="button"` لتجنب إرسال النموذج غير المقصود. استخدم `type="submit"` لإجراء إرسال النموذج أو `type="reset"` لإعادة تعيينه.
- ضع أيقونة `<i class="sf-icon" aria-hidden="true">` قبل أو بعد حاوية التسميات.
- تخبر صنف `sf-button` Loader بتحميل CSS و JavaScript للمكون.

### اختيار العنصر

| المهمة | العنصر |
|:---|:---|
| تشغيل إجراء على الصفحة الحالية | `<button>` مع `sf-button` |
| انتقل إلى صفحة أو قسم | وصلة `<a href>`. لنمط الارتباط كزر، استخدم فئات وأجزاء `sf-button` ([مثال](/ar/guide/components/surfaces-and-accessibility/#إمكانية-الوصول-إلى-المكوّن)). |
| أظهر أيقونة للإجراء فقط | [زر أيقونة](/ar/components/actions/icon-buttons/) مع اسم متاح لقارئات الشاشة |
| تبديل واحد إعداد | زر تبديل مع `aria-pressed` |

حافظ على روابط التنقل كروابط عند تصميمها كأزرار. يحافظ العنصر الصحيح على لوحة المفاتيح المتوقعة والمتصفح وسلوك التقنيات المساعدة.

## الأشكال المتاحة

اختر قيمة واحدة لكل جانب مستقل من الزر: المظهر، مخطط الألوان، الحجم، الرموز، الكثافة، نصف القطر، وموقع القطعة.

### المظهر

الاستخدام `sf-button--{style}` لضبط التركيز. استخدام `default` للعمل الرئيسي، عادة مرة واحدة لكل شاشة. استخدام `tonal` لإجراء ثانوي مهم مع ملء لينة. استخدام `outline` في المحايد `on-surface` مخطط لإجراء ثانوي بارز مثل التصدير أو الفلاتر أو الرجوع. استخدم التركيز الأدنى `ghost` في صف جدول أو بطاقة أو بجانب نص. استخدم دائمًا `ghost on-surface` للإلغاء. احتياطي `outline primary` للدعوة الثانوية للعمل فوق أضعاف على موقع على شبكة الانترنت. استخدام `surface` على خلفيات ملونة أو عبر الصور. ملء والحدود استخدام خطوات شفافة من [مقياس محايد](/ar/guide/colour/palettes/)لذلك يعمل نفس الترميز في كلا السمتين وعلى أي خلفية.

:::example {id="components/buttons/variants" label="أنماط الأزرار"}
:::

### مخطّط الألوان

استخدم `sf-button--{scheme}` لتحديد لون. اختر `primary` لإجراء لهجة، و `on-surface` لإجراء محايد، و `danger` لإجراء لا رجعة فيه أو خطير مثل حذف. يستخدم الخطر لون الخطأ الأحمر. فقط `outline danger` لديه مخطط ملون. المخططات الأخرى المبينة تشترك في حدود رمادية. كل نمط يدعم أيضا `secondary`.

:::example {id="components/buttons/schemes" label="توليفات المظهر ومخطّط الألوان"}
:::

للحصول على زر تركيز منخفض بجانب حقل أو في رأس لوحة، ادمج `sf-button--on-surface sf-button--on-surface-variant`. يتبع الملء والحدود والدول `on-surface`، بينما يستخدم النص والرمز `--sf-on-surface-variant`. يحتفظ متغير `default` بلونه الأمامي العكسي.

اللوحة الثانوية قريبة من المحايدة، لذلك تبدو `tonal secondary` رمادية مثل `tonal on-surface`. للحصول على زر ملون ناعم، استخدم `tonal primary`.

### زرّ مع قائمة

زرّ a إجراء مع a سهم يفتح بديل أداء الإيطالية ال `<span class="sf-button-split">` يحتوي المجمع على `.sf-button` للعمل وساحة `.sf-icon-button` من نفس الحجم مع `expand_more` رمز. إعطاء السهم `aria-haspopup="menu"`, `aria-expanded`و، و `aria-label`. اثنين من الضوابط التي تعمل باللمس، مع زوايا الداخلية مربع و 1 فاصل بكسل. استخدام `default primary` بالنسبة للمتغير الرئيسي أو `outline on-surface` لعمل منتظم. الجمع بين `sf-button-split--full-width` مع زر كامل العرض لملء الصف. ما يعادل المكوّن الذكي هو `<sf-button menu split>`.

:::example {id="components/buttons/split" label="زرّ مقسّم إلى إجراءين"}
:::

### الحجم

الأحجام `1/3` و `1/2` و `1` و `2` و `3` ارتفاع المقياس والحشو والنص والرموز معًا. الحجم `1` هو المعيار للنماذج وأشرطة الأدوات. تطابق حجم الحقول في نفس الصف.

:::example {id="components/buttons/sizes" label="أحجام الأزرار"}
:::

### الأيقونات

ضع الرموز قبل التسمية، بعد ذلك، أو على كلا الجانبين. HTML يحدد ترتيبها. مقياس الأيقونات مع الزر. إعطاء الرموز الزخرفية `aria-hidden="true"`.

:::example {id="components/buttons/icons" label="أيقونات داخل الأزرار"}
:::

### الارتفاع

تجاوز الارتفاع لمحاذاة زر مع عناصر التحكم المجاورة أو إعطائه مزيدًا من التركيز مع الحفاظ على النص والرموز بحجمها الأصلي. أضف صنف ارتفاع إلى جانب `sf-button--size-*`. بدون صنف ارتفاع، يستخدم الزر الارتفاع القياسي لحجمه.

:::example {id="components/buttons/height" label="ارتفاع الزرّ"}
:::

| الصنف | الارتفاع مع `sf-button--size-1` | متى تستخدمه |
|:---|:---|:---|
| `sf-button--height-low` | 32 | جداول وأشرطة أدوات كثيفة |
| لا صنف الارتفاع | 40 | معظم السياقات |
| `sf-button--height-high` | 48 | عمل مستقل كبير |
| `sf-button--height-highest` | 56 | أكبر عمل مستقل |

كل ارتفاع يتوافق مع خطوة على زر [حجم الحجم مقياس](/ar/guide/size-and-type/size-ladder/). زيادة الحشو الجانبي مع الارتفاع للحفاظ على المسافة بين الحافة والأيقون. في منطقة مدمجة (`data-sf-density="compact"`)، يتحول كل ارتفاع إلى أسفل خطوة واحدة. تتجاوز متغيرات `--sf-button-padding-block` و `--sf-button-padding-inline` صنف الارتفاع.

### نصف قطر الزوايا

تستخدم الأزرار دائرة نصف قطرها التحكم الدلالي (`radius-ui`). استخدم `radius-square` للزوايا المربعة أو `radius-rounded` للنهايات المستديرة بالكامل. تنطبق صنف `radius-default` القديمة على نصف قطر التحكم `--sf-radius--ui` نفسه. فئات `radius-*` الأخرى ليس لها أي تأثير. لا ينطبق المتغير `--sf-button-radius` في قسم المتغيرات على `sf-icon-button`. بالنسبة إلى زر رمز مربع، قم بتطبيق `radius-square` على كل زر.

:::example {id="components/buttons/radius" label="استدارة زوايا الزرّ"}
:::

### المقاطع

تجمع فئات `segment-start` و`segment-middle` و`segment-end` الأزرار المجاورة في عنصر تحكم واحد مع زوايا داخلية مربعة وحدود مشتركة واحدة. أضف `role="group"` واسمًا يمكن الوصول إليه إلى المجموعة. يمكن أن يكون كل مقطع تبديلًا مستقلًا باستخدام `outline` ومخطط `on-surface` و`aria-pressed`. للاختيار الفردي، مثل طريقة العرض أو الفترة أو السمة، استخدم [`sf-segmented`](/ar/smart/actions/segmented/).

:::example {id="components/buttons/segments" label="أزرار مقسّمة"}
:::

## الحالات

يستجيب الزر للمرور والضغط تلقائيًا. يتحكم الترميز في حالاته الأخرى. فئات الدولة فقط تغيير المظهر. يجب أن يقوم التطبيق بتعيينها قبل بدء الطلب وإزالتها بعد ذلك وإعلان النتيجة.

### التركيز

يظهر النقر على زر إلى زر حلقة `:focus-visible`. النقر بالماوس لا يفعل ذلك. يستخدم المثال صنف `focus-visible`، التي يتعامل معها المكوّن CSS بنفس طريقة `:focus-visible`.

:::example {id="components/buttons/state-focus" label="أزرار عند التركيز عليها"}
:::

### مضغوط

تبديل مع تسمية مستقرة يعرض حالتها من خلال `aria-pressed="true"` أو `"false"`. إذا تغيرت التسمية للتعبير عن الحالة ("إضافة إلى المفضلة"  —  "في المفضلة")، حذف `aria-pressed` والاستخدام `sf-button--pressed` لنفس المظهر. كل من السمة والصنف محفوظة للمفاتيح باستخدام `outline` أو `ghost` والمحايد `on-surface` مخطط (المقرر C211). شغل, نغمي, والأزرار الأولية تنفيذ الإجراءات. ال `active` صنف تمثل الصحافة لحظة أو البند الحالي.

:::example {id="components/buttons/state-active" label="أزرار التبديل"}
:::

### معطّل

تعطي السمة الأصلية `disabled` جميع أنماط الأزرار مظهرًا رماديًا وتمنع التركيز والتنشيط. تقوم صنف `disabled` فقط بقمع تأثيرات التحويم والضغط والتركيز، باستثناء `sf-button--surface`، حيث تطبق أيضًا التصميم المعطل. في حد ذاته، لا يغير `aria-disabled="true"` التصميم أو يمنع التنشيط.

:::example {id="components/buttons/state-disabled" label="أزرار معطّلة"}
:::

### جارٍ التحميل

اجمع بين `loading sf-button-state-loading` و `disabled` و `aria-busy="true"` الأصليين لمنع التنشيط المتكرر. يأخذ كل متغير مظهره المعطل ويظهر حجم [الدوارة](/ar/components/feedback/spinner/) ليتناسب مع رمزه.

- على زر المسمى مع رمز، الدوار يحل محل الرمز الرئيسي أو، إذا غاب، واحد زائدة.
- على زر بدون رمز، يراكب الدوار التسمية. يبقى التسمية في مكانه ويصبح شفافًا، مع الحفاظ على عرض الزر.
- في [زر أيقونة](/ar/components/actions/icon-buttons/)، يحل الدوار محل الرمز.

يبقى التسمية في الترميز كاسم متاح لقارئات الشاشة للزر، ويشير `aria-busy="true"` إلى العمل قيد التقدم. يستخدم الدوار لون التسمية المعطل. تعيين `--sf-loader--color` على الزر أو سلف لتجاوزه. يستخدم [الدوارة](/ar/components/feedback/spinner/) قوسًا. عندما يطلب النظام حركة مخفضة، فإنه يظهر حلقة كاملة عند 32٪ من التعتيم.

:::example {id="components/buttons/state-loading" label="أزرار أثناء التحميل"}
:::

في كل حجم، يعرض المثال زرًا مُعلّمًا به رمز، وزرًا للنص فقط بجانب نظيره الخمول (كلاهما يحتفظ بنفس العرض)، وزرًا للرمز فقط.

:::example {id="components/buttons/loading-sizes" label="التحميل في كل المقاسات"}
:::

يقوم منشئ `Buttons` بتمرير الدوار تلقائيًا. في الترميز المخصص، ضع الدوار في موضع الرمز. للحصول على زر النص فقط، ضع الدوار قبل التسمية واعطه `sf-button-spinner--overlay`.

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1 loading sf-button-state-loading" disabled aria-busy="true">
  <span class="sf-loader-container sf-loader--infinite sf-button-spinner sf-button-spinner--overlay" data-infinite="true" aria-hidden="true"></span>
  <span class="sf-button-text-container">حفظ</span>
</button>
```

يقوم معدل `sf-button--loading` في قائمة الصنف بإزالة التعبئة فقط من `sf-button--default` مع `sf-button--primary` أو `sf-button--danger`. لا يجعل الدوار. استخدم `loading sf-button-state-loading` لحالة التحميل.

## إمكانية الوصول

- قم بتسمية النتيجة في التسمية، مثل "حفظ" بدلاً من "نعم".
- امنح الأزرار غير الموسومة اسماً يمكن الوصول إليه من خلال `aria-label`. انظر [أزرار الأيقونات](/ar/components/actions/icon-buttons/).
- استخدم `aria-pressed` للتبديل ووصلة `<a>` للملاحة.
- استخدم `disabled` الأصلي لتعطيل الزر. اللون أو صنف وحدها غير كافية.
- أثناء التحميل، قم بتعيين `aria-busy="true"` واحتفظ بالتسمية. يجب ألا يكون الدوار هو المؤشر الوحيد للنشاط. تظل التسمية الموجودة أسفلها الاسم الذي يمكن الوصول إليه.
- بعد إجراء غير متزامن، قم بالإبلاغ عن النتيجة بجوار الزر أو في منطقة الحالة.
- ويندوز وضع التباين العالي ينطبق نفس التعبئة لجميع الأزرار. أزرار مملوءة ونغمي رسم حدود 1 بكسل داخل ارتفاع زر لتمييزها عن الأزرار المبينة.
- التباعد المنطقي وحواف القطعة مرآة في تخطيطات من اليمين إلى اليسار (`dir="rtl"`). استخدم الأدوات المساعدة على الحاوية لتغليف أو تمديد الأزرار على الشاشات الضيقة. لا يحتوي المكوّن على معدّلات عرض عرض منفذ العرض.

## JavaScript

يقوم المكوّن بتسجيل صنف `Buttons`، التي تبني زرًا من معلماتها. يتوفر `SF.Loader` عندما تطلق `window` حرائق `sf-loader-init`. يمر `SF.Loader.ready('Buttons', callback)` الصنف إلى رد الاتصال على الفور إذا تم تسجيلها بالفعل، أو بمجرد اكتمال التسجيل.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Buttons', (Buttons) => {
  const button = new Buttons({
    param: {text: 'حفظ', type: 'default', scheme: 'primary', size: '1', icon: 'save'},
    attrs: {type: 'submit'},
  });
  document.querySelector('#actions').append(button.render());
}));
```

| المعلمة في `param` | افتراضي | الغرض |
|:---|:---|:---|
| `text` | فارغ | التسمية |
| `type` | `default` | المظهر: `default`، `tonal`، `outline`، `surface`، أو `ghost` |
| `scheme` | `primary` | مخطّط الألوان |
| `size` | `1` | الحجم |
| `icon`, `iconPosition` | —, `start` | الرمز والموقع (`start` أو `end`) |
| `iconLeft`, `iconRight` | — | الرموز الصريحة قبل وبعد التسمية |
| `height` | `default` | الارتفاع: `low`، `default`، `high`، أو `highest`. يضيف `sf-button--height-{value}`. |
| `radius` | — | إضافة صنف `radius-{value}`. |
| `loading` | `false` | تعيينات `loading` و `aria-busy="true"` و `disabled` وينتج الدوار. |
| `disabled` | `false` | مجموعات `disabled` الأصلي. |

يتلقى `<button>` السمات في `attrs`. إذا حذف `attrs` `type`، فسيحصل الزر على `type="button"`.

## الأصناف

| الصنف | الأصناف |
|:---|:---|
| بلوك | `sf-button` |
| أجزاء | `sf-button-shortcut`, `sf-button-spinner`, `sf-button-spinner--overlay`, `sf-button-split`, `sf-button-split--full-width`, `sf-button-state-loading`, `sf-button-text-container` |
| المعدّلات | `sf-button--danger`, `sf-button--default`, `sf-button--full-width`, `sf-button--ghost`, `sf-button--height-high`, `sf-button--height-highest`, `sf-button--height-low`, `sf-button--hyphens`, `sf-button--loading`, `sf-button--on-surface`, `sf-button--outline`, `sf-button--plain`, `sf-button--pressed`, `sf-button--primary`, `sf-button--tonal`, `sf-button--truncate` |
| الأحجام والأحجام | `sf-button--size-1`, `sf-button--size-1/2`, `sf-button--size-1/3`, `sf-button--size-2`, `sf-button--size-3` |

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات العامة لها أسماء مستقرة. إعادة تسمية أو إزالة واحدة يتبع نفس مجلة التغيير وعملية إشعار مسبق كسمة. Framework يتركها غير محددة، حتى تتمكن من تعيينها على المكوّن (`.sf-button`) أو سلف. أنها تتحكم في مظهر الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تبقى كل حالة مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-button-background-color` | ملء يستريح. تحوم، الضغط، والدول المعوقين استخدام التعبئة الخاصة بهم. | `var(--sf-primary)`، يختلف حسب النمط والمخطط |
| `--sf-button-color` | يستريح لون التسمية. | `var(--sf-on-primary)`، يختلف حسب النمط والمخطط |
| `--sf-button-border-color` | لون الحدود الباقي. مرئي عندما يتجاوز عرض الحدود الصفر. | `transparent`، يختلف حسب النمط والمخطط |
| `--sf-button-border-width` | عرض الحدود من جميع الجوانب (`var(--sf-px)` للنمط المبين). | `0`، يختلف حسب النمط |
| `--sf-button-radius` | نصف قطر الزاوية | `var(--sf-radius--ui)` |
| `--sf-button-padding-inline` | الحشو قبل وبعد المحتوى على المحور المضمن. | `var(--sf-ui-1--space-x)`، يختلف حسب الحجم |
| `--sf-button-padding-block` | الحشو فوق وتحت المحتوى. | `var(--sf-ui-1--space-y-tightness-default)`، يختلف حسب الحجم والتباعد |
| `--sf-button-max-width` | العرض الأقصى قبل `overflow="truncate"` يضيف إشارة. السمة `max-width` لها الأسبقية، ويظل عرض الحاوية هو الحد الأعلى. | `100%` |
| `--sf-button-pressed-background-color` | املأ للتبديل في حالته (`pressed`، `aria-pressed="true"`). تحوم، اضغط، وأنماط تعطيل الأسبقية. | `var(--sf-primary-container)` |
| `--sf-button-pressed-color` | تسمية ولون رمز تبديل في حالته. | `var(--sf-on-primary-container)` |

```css
.sf-button {
  --sf-button-radius: 0;
}
```

### الأجزاء الداخلية

تحدد المُعدِّلات المتغيرات الداخلية المتبقية وتقرأها أجزاء المكوّن. يمكن أن تتغير أسماءها وتنفيذها في أي إصدار. تجنب تعيينها في مشروعك. تأتي الإعدادات الافتراضية من القواعد الأساسية (`.sf-button`). حيث لا يتم عرض أي افتراضي، فقط المُعدِّلات تحدد القيمة.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-button--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button.sf-button--default.sf-button--primary`: `var(--sf-button-background-color, var(--sf-primary))` | `background-color` |
| `--sf-button--border-bottom-left-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button.segment-middle`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-button--border-bottom-right-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button.segment-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-button--border-bottom-width` | `var(--sf-button-border-width, 0)` | `padding-bottom`, `border-bottom-width` |
| `--sf-button--border-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button.sf-button--outline.sf-button--primary`: `var(--sf-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-button--border-inline-end-width` | `var(--sf-button-border-width, 0)` | `padding-inline-end`, `border-inline-end-width`, `--sf-button--padding-inline-end` |
| `--sf-button--border-inline-start-width` | `var(--sf-button-border-width, 0)` | `padding-inline-start`, `border-inline-start-width`, `--sf-button--padding-inline-start` |
| `--sf-button--border-style` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button--outline`: `solid` | `border-style` |
| `--sf-button--border-top-left-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button.segment-middle`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-button--border-top-right-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button.segment-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-button--border-top-width` | `var(--sf-button-border-width, 0)` | `padding-top`, `border-top-width` |
| `--sf-button--border-width` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button--outline`: `var(--sf-px)` | `border-width` |
| `--sf-button--focus-ink` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button.sf-button--default.sf-button--primary`: `var(--sf-on-primary)` | `--sf-button--focus-inset` |
| `--sf-button--focus-inset` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-button--focus-ink, transparent)` | `box-shadow` |
| `--sf-button--join-ink` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button.sf-button--default.sf-button--primary`: `var(--sf-button-color, var(--sf-on-primary))` | `border-inline-end-color` |
| `--sf-button--on-place-ink` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button.sf-button--default:is(.sf-button--on-surface, .sf-button--secondary, .sf-button--surface:where(:not(.sf-button--danger):not(.sf-button--error)))`: `color-mix(in srgb, var(--sf-on-primary), var(--sf-place--ink) 0%)` | `--sf-button-text-container--color`, `--sf-icon--color`, `--sf-button--join-ink`, `--sf-button--focus-ink` |
| `--sf-button--padding-bottom` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button--size-1`: `var(--sf-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-bottom`, `--sf-button--padding-inline-end` |
| `--sf-button--padding-inline-end` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button--size-1`: `var(--sf-button-padding-inline, var(--sf-ui-1--space-x))` | `padding-inline-end`, `min-width`, `min-inline-size` |
| `--sf-button--padding-inline-start` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button--size-1`: `var(--sf-button-padding-inline, var(--sf-ui-1--space-x))` | `padding-inline-start`, `min-width`, `min-inline-size` |
| `--sf-button--padding-top` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button--size-1`: `var(--sf-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-top`, `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end` |
| `--sf-button--radius` | `var(--sf-button-radius, var(--sf-radius--ui))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-button-spinner--size` | `var(--sf-icon-size-3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-button-text-container--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button .sf-button-text-container`: `transparent` | `background-color` |
| `--sf-button-text-container--color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut, .sf-button-spinner)`: `var(--sf-button-color, var(--sf-on-primary))` | `color` |
| `--sf-button-text-container--font-family` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary .sf-button-text-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-button-text-container--font-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut)`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-button-text-container--font-weight` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary .sf-button-text-container`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-button-text-container--line-height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut)`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-button-text-container--padding-inline-end` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button.sf-button--size-1 .sf-button-text-container`: `var(--sf-ui-1--text-space-x)` | `padding-inline-end` |
| `--sf-button-text-container--padding-inline-start` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-button.sf-button--size-1 .sf-button-text-container`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start` |

## انظر أيضًا

- [أزرار الأيقونات](/ar/components/actions/icon-buttons/)
- [مجموعة الأزرار](/ar/components/actions/button-group/)
- [أزرار مكون الذكية](/ar/smart/actions/buttons/)
