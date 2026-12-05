---
title: "علامات التبويب"
description: "بدّل بين لوحات المحتوى باستخدام علامات التبويب ولوحة المفاتيح."
profile: reference
---

# علامات التبويب

:badge[sf-tabs]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

تظهر الألسنة أحد الأقسام العديدة ذات الصلة في مكانها. حافظ على المقاطع القصيرة والجماعية التي تصف نفس الكائن. لعملية ذات مراحل مرتبة، استخدم [خطوات](/ar/components/navigation/step/).

## مثال

:::example {id="components/tabs/overview" label="علامات تبويب مسطّرة"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. داخل `sf-tabs`، يحمل `sf-tabs-top-container` قائمة علامات التبويب `sf-tabs-top`. شقيقها `sf-tabs-main-container` يحمل لوحات `sf-tabs-main-tab`.

- تطبيق `flex flex-col` على جذر `sf-tabs`. تحدد معدّلات الجذر المتغير والحجم.
- يستخدم `sf-tabs-top-container` الأداة المساعدة `flex` ويرسم الخط أسفل علامات التبويب.
- `sf-tabs-top` تعطي `flex` فائدة و`aria-label`. ضع علامات التبويب مباشرة داخله.
- كل علامة تبويب هي `sf-button` (أو `sf-icon-button`) مع متغير الزر، والمخطط، والحجم، عادة `sf-button--default sf-button--primary sf-button--size-1`. ضع التسمية في `sf-button-text-container`. يوفر متغير علامة التبويب الألوان، وترتب علامة التبويب رمزها وعلامتها الخاصة دون `flex items-cross-center` على الزر.
- لوحات في `sf-tabs-main-container` تتوافق مع علامات التبويب في ترتيب المصدر. توفير واحد `sf-tabs-main-tab` لكل علامة تبويب.
- صف اللسان لا يلتف ولا يتدحرج. الألسنة التي لا تناسب الانتقال إلى زر "المزيد (ن)" في النهاية. يبقى اللسان المحدد مرئياً ويبقى ترتيب الألسنة كما هو.

## الأشكال المتاحة

### المظهر

`sf-tabs--underline`, `sf-tabs--pills` • [المرجع](#الأصناف)

تحتوي علامات التبويب على متغيرين. يقوم متغير الإسناد الافتراضي (صراحة `sf-tabs--underline`) بوضع علامات تبويب نصية جنبًا إلى جنب ويؤكد التسمية المحددة لعرض النص الخاص به. استخدمه لأقسام الصفحة أو البطاقة. يترك المتغير `sf-tabs--pills` 4 بكسل بين علامات التبويب. تستخدم حبوب منع الحمل المحددة ملء أولي ناعم (`--sf-primary-container`). تحتوي الحبوب الأخرى على نص عادي، ولا حدود، وتسليط الضوء على التمرير. استخدام حبوب منع الحمل للمرشحات أو اختيار الفترة.

تصبح التسمية المحددة شبه من دون تغيير العرض، لذلك تظل علامات التبويب المجاورة في مكانها.

:::example {id="components/tabs/appearance" label="مظهر مسطّر وآخر بشكل كبسولة"}
:::

### الحجم

`sf-tabs--size-1-2`, `sf-tabs--size-1`, `sf-tabs--size-2` • [المرجع](#الأصناف)

أحجام علامة التبويب تتبع مقياس الزر. يحدد معدل الجذر حجم الخط والحشو وتباعد الأيقونة. امنح كل زر علامة تبويب حجم المطابقة (`sf-button--size-1/2` أو `sf-button--size-1` أو `sf-button--size-2`). علامة تبويب مقاس 1 هي 40 بكسل، مثل زر مقاس 1.

:::example {id="components/tabs/sizes" label="ثلاثة أحجام"}
:::

### الاتجاه

`sf-tabs--vertical` • [المرجع](#الأصناف)

تشكل الألسنة صفاً فوق الألواح بشكل افتراضي. استخدم `sf-tabs--vertical` لوضعها في عمود بجانب اللوحة، على سبيل المثال في الإعدادات مع العديد من الأقسام. قم بتطبيق `flex flex-row` على الجذر و `flex flex-col` على القائمة. لأعلى ولأسفل ثم انتقل بين الألسنة.

:::example {id="components/tabs/orientation" label="اتجاه علامات التبويب"}
:::

### علامات تبويب بأيقونات فقط

استخدم `sf-icon-button` لعلامات التبويب التي تحتوي على أيقونة فقط في شريط أدوات مضغوط. امنح كل زر `aria-label` وإخفاء رمزه باستخدام `aria-hidden="true"`.

:::example {id="components/tabs/icons" label="علامات تبويب بأيقونات فقط"}
:::

## الحالات

### محدّد

تتلقى علامة التبويب المحددة ولوحة `selected`. تتلقى اللوحات الأخرى `hidden`. اضبط علامة التبويب الأولية مع علامة تبويب `data-active-index` على أساس الصفر على الجذر أو `selected` على علامة تبويب. وإلا يتم فتح علامة التبويب الأولى. يحافظ البرنامج النصي على مزامنة `data-active-index`، وتغيير علامات التبويب تبديل السمة.

:::example {id="components/tabs/state-selected" label="علامة التبويب الثانية محدّدة"}
:::

### معطّل

قم بتعيين `disabled` على الزر، أو أضف صنف `disabled`، أو استخدم `aria-disabled="true"` لمنع التحديد. النقرات ومفتاح السهم التنقل تخطي علامة التبويب تعطيل.

:::example {id="components/tabs/disabled" label="علامة تبويب معطّلة"}
:::

### التركيز

تستخدم علامة التبويب المركزة حلقة `:focus-visible` للزر. يستخدم المثال صنف `focus-visible`، التي يقوم الزر بتصميمها مثل الصنف الزائفة.

:::example {id="components/tabs/state-focus" label="علامة التبويب عند التركيز عليها"}
:::

## الاستخدام

### الأسماء السابقة

الأسماء السابقة تبقى متاحة حتى 2027-01-01. يظهر استخدامها في `SF.deprecations`.

| السابق | الحالي |
|:---|:---|
| `sf-tabs` بدون تعديل: أزرار مملوءة | أزيل المتغير. بدون معدّل، تستخدم علامات التبويب تسطيرًا. |
| `sf-tabs--full` | تشترك علامات التبويب المبطّنة بالخط بالتساوي، كل منها على الأقل واسع مثل علامتها. |
| `sf-tab` مع أجزاء `nav > ul > li` و `sf-tab-inactive` / `sf-tab-active` | `sf-tabs` مع أزرار في `sf-tabs-top` |
| `data-active` على جذر `sf-tab` | `data-active-index` على الجذر أو `selected` على علامة تبويب |
| `SF.Tab` | `SF.Tabs.init()` و `SF.Tabs.activate()` |
| فعالية `sf:tab-change` | لا يوجد أي تغيير في علامات التبويب المستندة إلى الصنف. لاحظ `data-active-index` أو استخدم `<sf-tabs>` مع حدث `sf-tabs-change` الخاص به. |

الصفحة السابقة ذات التبويب الواحد تحوّل إلى هنا.

## إمكانية الوصول

يعين البرنامج النصي الأدوار والعلاقات تلقائيًا:

- `sf-tabs-top` يتلقى `role="tablist"` و `aria-orientation` (`vertical` ل `sf-tabs--vertical`). إذا كانت القائمة تفتقر إلى `aria-label`، فإنه يأخذ التسمية من الجذر.
- تتلقى الألسنة `role="tab"` و `aria-selected` و `aria-controls` واسم متاح لقارئات الشاشة من التسمية. تتلقى اللوحات `role="tabpanel"` و `aria-labelledby` و `tabindex="0"`.
- يبقى فقط علامة التبويب المحددة في ترتيب علامة التبويب.

اليسار واليمين (أعلى وأسفل لعلامات التبويب العمودية) حدد وافتح علامة التبويب المجاورة المتاحة. عكس التنقل الأفقي في تخطيطات من اليمين إلى اليسار. الصفحة الرئيسية والنهاية حدد علامات التبويب الأولى والأخيرة. أدخل وشغل المساحة الزر. امنح كل مجموعة `aria-label` الخاص بها.

## JavaScript

يتم تحميل البرنامج النصي تلقائيًا لكل `.sf-tabs`، بما في ذلك الحالات المضافة لاحقًا. يلاحظ علامات التبويب واللوحات حتى تتمكن من إضافة أزواج دون إعادة التهيئة. إنه يتخطى الجذور التي يقدمها المكوّن الذكي `<sf-tabs>`. فقط المكوّن الذكي يرسل حدث `sf-tabs-change`.

:::example {id="components/tabs/dynamic" label="إضافة علامة تبويب"}
:::

يفتح `SF.Tabs.activate(root, index)` علامة تبويب حسب الفهرس. يقوم `SF.Tabs.init(target)` بتهيئة الجذور داخل `target` ويغير الترميز. يسجل المكوّن صنف `Tabs`. يتوفر `SF.Loader` بحلول الوقت الذي يتلقى فيه `window` `sf-loader-init`. يتصل `SF.Loader.ready('Tabs', callback)` بـ `callback` عند تحميل البرنامج النصي.

:::example {id="components/tabs/activate" label="تفعيل علامة تبويب برمجيًا" preview=sandbox}
:::

## الأصناف

| العنصر | الأصناف |
|:---|:---|
| بلوك | `sf-tabs` |
| أجزاء | `sf-tabs-count`, `sf-tabs-errors`, `sf-tabs-icon-only`, `sf-tabs-main-container`, `sf-tabs-more`, `sf-tabs-more-errors`, `sf-tabs-name`, `sf-tabs-overflowed`, `sf-tabs-said`, `sf-tabs-settings`, `sf-tabs-settings-handle`, `sf-tabs-settings-label`, `sf-tabs-settings-list`, `sf-tabs-settings-pin`, `sf-tabs-settings-row`, `sf-tabs-squeezed`, `sf-tabs-top`, `sf-tabs-top-container`, `sf-tabs-top-container--tools` |
| المعدّلات | `sf-tabs--edge-fade`, `sf-tabs--overflow-more`, `sf-tabs--overflow-wrap`, `sf-tabs--pills`, `sf-tabs--sticky`, `sf-tabs--underline`, `sf-tabs--vertical` |
| الأحجام والأحجام | `sf-tabs--size-1`, `sf-tabs--size-1-2`, `sf-tabs--size-2` |

تأتي قوائم الأصناف والمتغيرات من ورقة أنماط الإصدار ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات العامة لها أسماء مستقرة. تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير، تمامًا كما هو الحال بالنسبة للسمة. يتركها Framework غير محدد، حتى تتمكن من تعيينها على المكوّن (`.sf-tabs`) أو أي سلف. يتحكمون في مظهر الراحة. تحوم، والتركيز، والضغط، والمعاقين، وأنماط الخطأ الأسبقية بحيث تظل تلك الحالات مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-tabs-color` | يستريح النص ولون الأيقونة في متغيرات `underline` و `full`. علامة التبويب المحددة لها لونها الخاص. | `var(--sf-on-surface-variant)` (يختلف حسب المتغير) |
| `--sf-tabs-indicator-color` | لون تحتي لعلامة التبويب المحددة في متغير `underline`. | `var(--sf-primary)` (يختلف حسب المتغير) |
| `--sf-tabs-indicator-width` | تحت سمك تحت التسمية المحددة في البديل تسطير. يبقى ارتفاع علامة التبويب نفسه. | `calc(var(--sf-px) * 2)` (يختلف حسب المتغير والحجم) |
| `--sf-tabs-border-color` | لون المقسم أسفل صف اللسان. `pills` و `full` والمتغيرات الرأسية تحذف المقسم. | `var(--sf-outline-variant)` (يختلف حسب المتغير) |
| `--sf-tabs-border-width` | سمك المقسم أسفل صف اللسان. الصف `underline` يجلس على المقسم. | `var(--sf-px)` (يختلف حسب المتغير) |
| `--sf-tabs-gap` | التباعد بين علامات التبويب. علامات التبويب تحتها علامة التبويب الجلوس دافق، واستخدام حبوب منع الحمل --sf-space-1، وعلامات التبويب العمودية استخدام --sf-space-1/4. | `var(--sf-space-0)` (يختلف حسب المتغير والحجم) |
| `--sf-tabs-padding-inline` | الحشو مضمنة من علامات التبويب تسطير والرأسي. التسمية لا يوجد لديه الحشو، وبالتالي فإن تسطير مباريات عرض النص لها. يستخدم تحت الحشو زر لحجم علامة التبويب (--sf-ui-N-- الفضاء-x، حيث N هو الحجم). ما لم تشترك علامات التبويب في الصف بالتساوي (صالح)، علامة التبويب الأولى لا يوجد لديه الحشو الرائدة والأخيرة لا يوجد لديه الحشو زائدة. الاستخدامات العمودية -sf-space-1، مثل العمود. | `var(--sf-ui-1--space-x)` (يختلف حسب المتغير والحجم) |
| `--sf-tabs-sticky-top` | أعلى تعويض صف علامة تبويب لزجة. اضبطه على ارتفاع الرأس الثابت فوق الصف. | `var(--sf-0)` |

```css
.sf-tabs {
  --sf-tabs-color: var(--sf-on-surface-variant);
}
```

### التنفيذ

المتغيرات المتبقية داخلية. المُعدِّلات تحددها والأجزاء المكوّنة تقرأها. تجنب تعيينها في أنماط المشروع لأن أسماءها وسلوكها يمكن أن تتغير في أي إصدار. الافتراضات تأتي من القاعدة الأساسية (`.sf-tabs`). فقط المُعدِّلات تحدد المتغيرات دون التخلف.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:---|:---|:---|
| `--sf-tabs--bar-pad` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs, .sf-tabs:has(> .sf-tabs-top-container.sf-bar)):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `calc(var(--sf-ui-1--space-y-tightness-default) + var(--sf-bar--gap, var(--sf-space-1/3)))` | `--sf-button--padding-top`, `--sf-button--padding-bottom`, `--sf-icon-button--padding-top`, `--sf-icon-button--padding-bottom` |
| `--sf-tabs--fade` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-space-2)` | `--sf-tabs--fade-start`, `--sf-tabs--fade-end`, `mask-image`, `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--fade-end` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-right`, `--sf-tabs--fade-left` |
| `--sf-tabs--fade-left` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-start)` | `mask-image` |
| `--sf-tabs--fade-right` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-end)` | `mask-image` |
| `--sf-tabs--fade-start` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--focus-ink` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tabs-top .sf-button`: `var(--sf-on-surface)` | `--sf-focus--color` |
| `--sf-tabs--icon-gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tabs.sf-tabs--size-1-2:is(.sf-tabs--underline, .sf-tabs--vertical, :not(.sf-tabs--pills)) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-ui-1/2--text-space-x)` | `-moz-column-gap`, `column-gap` |
| `--sf-tabs--icon-line` | غير محدد. مجموعة من قبل المعدلات مثل `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))).sf-tabs--size-1-2 > .sf-tabs-top-container > .sf-tabs-top .sf-icon-button`: `var(--sf-text-height-1/2)` | `width`, `inline-size` |
| `--sf-tabs--line-drop` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tabs:is(.sf-tabs--underline, :not(.sf-tabs--pills):not(.sf-tabs--vertical)) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-button--padding-bottom)` | `bottom`, `inset-block-end` |
| `--sf-tabs--narrow` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tabs-top-container > .sf-tabs-top`: `1` | — |
| `--sf-tabs--padding-inline` | غير محدد. مجموعة من قبل المعدلات مثل `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-tabs-padding-inline, var(--sf-ui-1--space-x))` | `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `flex` |
| `--sf-tabs-top--gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tabs.sf-tabs--full > .sf-tabs-top-container > .sf-tabs-top`: `0` | `gap` |
| `--sf-tabs-top--margin` | غير محدد. مجموعة من قبل المعدلات مثل `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top`: `0 0 calc(var(--sf-tabs-border-width, var(--sf-tabs--border-width, var(--sf-px))) * -1) 0` | `margin` |
| `--sf-tabs-top-container--border-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tabs--pills > .sf-tabs-top-container`: `transparent` | `border-color` |
| `--sf-tabs-top-container--border-width` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tabs--pills > .sf-tabs-top-container`: `0` | `border-width` |
| `--sf-tabs-top-container--padding-bottom` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-bottom` |
| `--sf-tabs-top-container--padding-inline-end` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-end` |
| `--sf-tabs-top-container--padding-inline-start` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-start` |
| `--sf-tabs-top-container--padding-top` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-top` |

## انظر أيضًا

- [الخطوات](/ar/components/navigation/step/)
- [الألسنة مكون ذكي](/ar/smart/navigation/tabs/)
