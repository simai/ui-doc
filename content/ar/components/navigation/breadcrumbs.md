---
title: "مسار التنقّل"
description: "أظهر موقع الصفحة الحالية ضمن تسلسل الأقسام وأتح الانتقال إلى الصفحات الأعلى."
profile: reference
---

# مسار التنقّل

:badge[sf-breadcrumbs]{variant=outline scheme=on-surface size=1/2} :badge[1.3.7]{variant=outline scheme=on-surface size=1/2}

تتبع فتات الخبز المسار من الصفحة الرئيسية إلى الصفحة الحالية وتسمح للمستخدمين بالقفز إلى أي مستوى أصلي. وهي تكمل [القائمة](/ar/components/navigation/menu/) من خلال إظهار التسلسل الهرمي للموقع بشكل مستقل عن سجل تصفح المستخدم.

## مثال

:::example {id="components/breadcrumbs/overview" label="المسار إلى الصفحة الحالية"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. للحصول على نموذج القائمة، انظر [القائمة](#القائمة). الأجزاء هي:

1. جذر `<nav class="sf-breadcrumbs flex items-cross-center">` مع `aria-label`. لا تحتوي الكتلة على قيمة CSS `display`. توفر الأداة المساعدة `flex` التخطيط، وتتعامل الكتلة مع التفاف وتباعد.
2. يجب أن يكون كل `sf-breadcrumbs-item` ابنًا مباشرًا للجذر حتى ينهار البرنامج النصي. استخدم `<a>` مع `sf-breadcrumbs-item--link` للأسلاف و `<span>` مع `aria-current="page"` للصفحة الحالية.
3. يحتوي كل عنصر على `sf-breadcrumbs-item-container` مع التسمية والرمز. تقوم أدوات المساعدة `flex items-cross-center` بمواءمتها في صف واحد.
4. بين العناصر، استخدم `sf-breadcrumbs-item--separator` مع رمز `chevron_right` و `aria-hidden="true"`.

## الأشكال المتاحة

### القائمة

الترميز القياسي هو قائمة، `nav.sf-breadcrumbs > ol > li`، مع واحد `li` لكل فتات خبز. ضع الفاصل قبل التسمية داخل كل `li` باستثناء الأول. يمكن لقارئ الشاشة بعد ذلك الإعلان عن "قائمة، عناصر 3". تدعم الأنماط والسيناريو أيضًا الترميز المسطح الموضح أعلاه. لف كل ملصق في `<span>` داخل `sf-breadcrumbs-item-container`. يلف البرنامج النصي النص العاري تلقائيًا. القائمة لا تحتاج إلى أدوات تخطيط.

:::example {id="components/breadcrumbs/list" label="المسار على شكل قائمة"}
:::

### فوق عنوان الصفحة

فوق عنوان الصفحة، اعرض مستويات الأصل فقط. العنوان يسمي الصفحة الحالية بالفعل.

:::example {id="components/breadcrumbs/above-heading" label="مستويات المسار فوق العنوان"}
:::

### مظهر العنصر

`sf-breadcrumbs-item--link` • [المرجع](#الأصناف)

تستخدم الروابط (`sf-breadcrumbs-item--link`) نصًا رماديًا صامتًا والتبديل إلى لون النص الأساسي عند التمرير. استخدم عنصرًا بدون المعدل لمستوى لا يحتوي على صفحة خاصة به. يبدو كنص عادي صامت. تستخدم الصفحة الحالية، التي تحمل علامة `aria-current="page"`، لون النص الأساسي والوزن المتوسط. يظهر `sf-breadcrumbs-item--separator` بين العناصر، وليس في بداية السطر، والمرايا في تخطيطات من اليمين إلى اليسار.

:::example {id="components/breadcrumbs/items" label="مظهر العنصر"}
:::

### الأيقونة

ضع الأيقونة قبل العلامة داخل `sf-breadcrumbs-item-container`. ارتفاعها يطابق ارتفاع خط العنصر. يتطلب رابط المنزل الذي يظهر رمز `home` فقط `aria-label`.

:::example {id="components/breadcrumbs/icon" label="الأيقونة"}
:::

### المسارات الطويلة

في أي عرض، يحتل المسار سطرًا واحدًا ولا ينهار إلا عندما تنفد المساحة. تنهار العناصر الوسطى في زر الإلصاق أولاً، تليها فتات الخبز الأول. تظل الصفحة الأم والحالية مرئية، مع وجود عنصرين على الأقل خلف الإلصاق. إذا ظل أقل من ثلاثة أحرف من التسمية مرئيًا، ينهار الوالد أيضًا. يبقى المسار الذي يناسب سليمًا حتى على الهاتف.

تعيين `data-max-items="4"` للحد من عدد العناصر. افتراضيا لا يوجد حد. استخدام `data-expand-label` لتسمية زر الإلص (الافتراضي يعني "إظهار فتات الخبز المخفية"). الضغط على الزر يفتح قائمة من العناصر المخفية. يقوم Framework بتحميل [قائمة السياق](/ar/components/navigation/context-menu/) في المرة الأولى التي ينهار فيها المسار. على صفحة بدون Loader أو القائمة، يتوسع المسار في مكانه وينتقل التركيز إلى أول كسرة خبز تم الكشف عنها.

:::example {id="components/breadcrumbs/long-path" label="طيّ الجزء الأوسط من المسار"}
:::

### التسميات الطويلة

تأخذ الصفحة الحالية العرض المتبقي وتلتف عند حدود الكلمات. يتقلص الأجداد ويقتطعون مع الإلصاق. تظهر تلميحة الأداة تسمية السلف الكاملة. على الشاشات الأضيق من 60rem، يبقى المسار على سطر واحد. إذا كانت العناصر المنهارة لا تزال تترك مساحة صغيرة جدًا، كلما طالت التسميتان المتبقيتان أولاً.

:::example {id="components/breadcrumbs/long-labels" label="التسميات الطويلة"}
:::

## الحالات

عند التمرير أو الضغط، يعطي المكوّن الرابط وأيقونته لون النص الأساسي، `--sf-on-surface`.

### التركيز

عندما يقوم المستخدم بعلامات التبويب إلى ارتباط، يضيف `:focus-visible` حلقة تركيز. المثال يستخدم صنف `focus-visible`، التي يقوم المكوّن بتصميمها مثل الصنف الزائفة.

:::example {id="components/breadcrumbs/state-focus" label="الرابط عند التركيز عليه"}
:::

## إمكانية الوصول

- استخدم جذر `<nav>` مع `aria-label` مترجم، مثل "Breadcrumbs"، لتضمينه بين معالم الصفحة.
- استخدم الروابط الأصلية للأسلاف. علّم الصفحة الحالية بـ `aria-current="page"` على النص العادي.
- امنح روابط الأيقونة فقط `aria-label`. إخفاء الرموز الزخرفية والفواصل مع `aria-hidden="true"`.
- الـ ellipsis هو `<button>` أصلي مع `aria-expanded="false"`. تعيين اسمها في لغة الصفحة مع `data-expand-label`.
- علامة التبويب يتبع ترتيب المسار. العنصر يوفر حلقة التركيز.

## JavaScript

يتم تحميل البرنامج النصي للمكون تلقائيًا ويعالج كل مثيل `.sf-breadcrumbs`، بما في ذلك تلك التي تمت إضافتها لاحقًا. ينهار المسارات الطويلة ويعيد حساب عند إضافة العناصر أو إزالتها أو عند تغيير `data-max-items` أو `data-expand-label`. هذه التغييرات تنهار مسار موسع مرة أخرى.

الضغط على ellipsis يرسل فقاعة، قابل للإلغاء `sf-breadcrumb-click` الحدث على الجذر. لها `detail` يحتوي على `root`, `index` (`'ellipsis'`), `items` (فتات الخبز باستثناء الفواصل)، `originalEvent`—  و `item` مع `label`, `ellipsis: true`—  و `hiddenItems` (فتات الخبز المخفية). دعوة `preventDefault()` للحفاظ على المسار انهار، على سبيل المثال لإظهار مستويات خفية في قائمة مخصصة.

:::example {id="components/breadcrumbs/hidden-items" label="المستويات المخفيّة" preview=sandbox log="sf-breadcrumb-click" log_open=true}
:::

## الأصناف

| العنصر | الأصناف |
|:---|:---|
| بلوك | `sf-breadcrumbs` |
| أجزاء | `sf-breadcrumbs-item`, `sf-breadcrumbs-item--link`, `sf-breadcrumbs-item--separator`, `sf-breadcrumbs-item-container` |

تأتي قوائم الأصناف والمتغيرات من ورقة أنماط الإصدار ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات العامة لها أسماء مستقرة. تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير، تمامًا كما هو الحال بالنسبة للسمة. يتركها Framework غير محدد، حتى تتمكن من تعيينها على المكوّن (`.sf-breadcrumbs`) أو أي سلف. يتحكمون في مظهر الراحة. تحوم، والتركيز، والضغط، والمعاقين، وأنماط الخطأ الأسبقية بحيث تظل تلك الحالات مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-breadcrumbs-gap` | التباعد بين فتات الخبز والفواصل. | `var(--sf-space-1/3)` |
| `--sf-breadcrumbs-color` | لون فتات الخبز الذي ليس رابطًا ولا الصفحة الحالية. | `var(--sf-on-surface-variant)` |
| `--sf-breadcrumbs-link-color` | لون الراحة من وصلة فتة الخبز (رمادي). | `var(--sf-on-surface-variant)` |
| `--sf-breadcrumbs-link-hover-color` | لون رابط Breadcrumb على تحوم أو الصحافة. | `var(--sf-on-surface)` |
| `--sf-breadcrumbs-current-color` | لون الصفحة الحالية فتات الخبز. | `var(--sf-on-surface)` |
| `--sf-breadcrumbs-separator-color` | لون رمز الفاصل. | `var(--sf-on-surface-variant)` |

```css
.sf-breadcrumbs {
  --sf-breadcrumbs-gap: var(--sf-space-1/3);
}
```

### التنفيذ

المتغيرات المتبقية داخلية. المُعدِّلات تحددها والأجزاء المكوّنة تقرأها. تجنب تعيينها في أنماط المشروع لأن أسماءها وسلوكها يمكن أن تتغير في أي إصدار. الافتراضات تأتي من القاعدة الأساسية (`.sf-breadcrumbs`). فقط المُعدِّلات تحدد المتغيرات دون التخلف.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:---|:---|:---|
| `--sf-breadcrumbs--target` | `var(--sf-ui-1/3--control-height)` | `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-breadcrumbs--text-height` | `var(--sf-text-height-1)` | `--sf-breadcrumbs-item-container--line-height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-breadcrumbs--text-size` | `var(--sf-text-size-1)` | `--sf-breadcrumbs-item-container--font-size` |
| `--sf-breadcrumbs-item--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-breadcrumbs-item`: `transparent` | `background-color` |
| `--sf-breadcrumbs-item--box-shadow` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-breadcrumbs-item`: `none` | `box-shadow` |
| `--sf-breadcrumbs-item-container--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `transparent` | `background-color` |
| `--sf-breadcrumbs-item-container--color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-breadcrumbs-item-container--font-family` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-breadcrumbs-item-container--font-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs--text-size, var(--sf-text-size-1/2))` | `font-size` |
| `--sf-breadcrumbs-item-container--font-weight` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-breadcrumbs-item-container--gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-space-1/4)` | `gap` |
| `--sf-breadcrumbs-item-container--line-height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs--text-height, var(--sf-text-height-1/2))` | `line-height` |

## انظر أيضًا

- [القائمة](/ar/components/navigation/menu/)
- [الرابط](/ar/components/navigation/link/)
- [Breadcrumbs مكون الذكية](/ar/smart/navigation/breadcrumbs/)
