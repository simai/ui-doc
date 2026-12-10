---
title: "القائمة"
description: "اجمع روابط التنقّل في قائمة مع أقسام وقوائم فرعية."
profile: reference
---

# القائمة

:badge[sf-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.10.8]{variant=outline scheme=on-surface size=1/2}

تؤدي القائمة إلى أقسام موقع أو منطقة معينة أو حساب مستخدم. يمكنها توسيع مجموعات الأقسام المتداخلة. يدعم نفس المكوّن شريطًا جانبيًا رأسيًا ورأسًا أفقيًا وشجرة مستندات. استخدم [قائمة السياق](/ar/components/navigation/context-menu/) للإجراءات على كائن محدد. يبني [قائمة المكوّنات الذكية](/ar/smart/navigation/menu/) القوائم من البيانات ويتتبع الصفحة الحالية والحالات الفرعية. يتخطى البرنامج النصي المستند إلى فئته الترميز الذي تم إنشاؤه بواسطة المكوّن الذكي.

## مثال

:::example {id="components/menu/overview" label="قائمة عمودية"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات: قائمة `<ul class="sf-menu">` في `<nav>` مع `aria-label`، تحتوي على عناصر `<li class="sf-menu-item">`.

- يحتوي العنصر العادي على رابط `<a class="sf-menu-element">`.
- يحتوي الفرع على `<ul class="sf-menu">` متداخل ونص التسمية مباشرة في `<li>`. يحول البرنامج النصي التسمية إلى زر تبديل `sf-menu-element` مع شيفرون، ويضيف `aria-expanded` و `aria-controls`، ويخفي القائمة الفرعية المنهارة. كل قائمة فرعية لديها `id` فريدة من نوعها المشار إليها من قبل تبديل `aria-controls` لها.
- عند التهيئة، يصبح الارتباط مع الأقسام الفرعية (`<a class="sf-menu-element" href>` وقائمة متداخلة) رابطًا وزر شيفرون منفصل. ينتقل الرابط إلى الصفحة ويوسع الزر الفرع.
- يلف البرنامج النصي التسمية في `sf-menu-element-wrap` و `sf-menu-element-text` ويعين مستواه من `sf-menu-element--level-1` إلى `--level-4`. يمكنك حذف تلك الأصناف من المصدر.
- تتضمن سمات العنصر `icon="name"` لأيقونة رائدة، و `trailing-icon="name"` لتحل محل شيفرون الفرع، و `text="Text"` لتوفير ملصق عندما لا يظهر أي شيء في الترميز.
- يقوم Loader بتحميل القائمة حسب صنف `sf-menu` مع الرموز وأزرار الأيقونات. اضبط الحالة في الترميز. لا يعرض المكوّن أي طرق أو أحداث عامة.

## الأشكال المتاحة

### المظهر

`sf-menu--horizontal`, `sf-menu--documentation-tree` • [المرجع](#الأصناف)

القائمة الافتراضية عمودية وتناسب شريطًا جانبيًا أو كتالوجًا أو صفحة إعدادات. تستخدم الصفوف تصميم التنقل (`sf-menu--navigation`بدون حدود، 4 فجوات بكسل، وصفحة حالية مميزة. يتوفر الافتراضي السابق (حدود 1 بكسل حول كل صف، وفجوات 8 بكسل، ولا يوجد مؤشر صفحة حالي) كـ `sf-menu--framed` حتى 2027-01-01. ال Loader يسجل استخدامه في `SF.deprecations`. مجموعة `sf-menu--horizontal` فقط على قائمة الجذر لترتيب أقسام رأس المستوى الأعلى في صف واحد. استخدم `sf-menu--documentation-tree` لشجرة وثائق مدمجة بلا حدود مع المسافة البادئة لكل مستوى.

:::example {id="components/menu/layouts" label="قائمة عمودية وأخرى أفقية"}
:::

### التنقّل في الترويسة

`sf-menu--navigation`, `sf-menu--horizontal` • [المرجع](#الأصناف)

تطبيق `sf-menu--navigation` إلى قائمة الجذر لأقسام الموقع على غرار رأس. الصفوف ليس لها حدود أو ملء في بقية. يستخدم تحوم `--sf-surface-state-select` (نفس ملء 8٪ مثل القوائم والقوائم الأخرى)، واستخدامات الضغط `--sf-surface-state-active`. القائمة الفرعية المفتوحة تحدد فرعها دون تعبئة. الصفحة الحالية (`aria-current="page"` أو `"true"` على عنصر أو رابط) يستخدم تمييز التنقل: `--sf-primary-container-active` (20٪ في السمات الخفيفة، 32٪ في الظلام)، `--sf-on-primary-container` للنص والرمز، وتسمية متوسطة الوزن. تحوم يحافظ على هذا تسليط الضوء. الارتفاع، الحشو، والخط تطابق صف القائمة العادية. يعمل مع أو بدون `sf-menu--horizontal`. في وضع الألوان القسري، تحتوي الصفحة الحالية على حدود.

يبقى صف القسم على سطر واحد. إذا لم يكن مناسبًا على شاشة ضيقة، فاستخدم غلاف التمرير الأفقي (`overflow-x-auto`)، كما في المثال، أو انقل الأقسام إلى قائمة الرأس.

:::example {id="components/menu/navigation" label="أقسام الموقع في الترويسة"}
:::

### القوائم الفرعية الأفقية

تفتح القائمة الفرعية الأولى لأسفل، وتفتح القوائم الفرعية الأعمق على الجانب. العناصر داخل كل لوحة عمودية. يشير شيفرون المستوى الأول لأسفل عند الإغلاق وأعلى عند الفتح. تظهر الفروع الأعمق دائمًا  — ، حتى عندما تفتح القائمة الفرعية إلى الجانب الآخر لتناسب منفذ العرض. تتحول اللوحات بعيدًا عن حافة الشاشة إذا لزم الأمر. تحتوي اللوحة على دائرة نصف قطرها 8 بكسل (`--sf-radius--surface`ويجلس 4 بكسل أسفل صفه أو 4 بكسل بجانب اللوحة الأم. يبدأ نص الصف 16 بكسل من حافة اللوحة (12 بكسل عند الكثافة المدمجة وعلى الهواتف). مع الماوس، يفتح الصف بعد 300 مللي ثانية من التمرير ويغلق 500 مللي ثانية بعد أن يترك المؤشر كلا من الصف واللوحة. على التهيئة، `a.sf-menu-element[href]` مع قائمة متداخلة يصبح رابط التنقل وزر قائمة فرعية منفصلة. كل قائمة فرعية لديها معرف خاص بها (`<menu>--submenu-1-2`، باستخدام المواقف من الجذر)، ولكل منها `aria-controls` تشير إلى لوحة لها. فتح قسم المستوى الأعلى يغلق جاره. النقر خارج يغلق الفرع المفتوح. الجانبين المنطقي عكس اتجاه الافتتاح في تخطيطات من اليمين إلى اليسار. العناصر الأفقية البقاء على سطر واحد. على شاشات ضيقة، تظهر نفس العناصر في القائمة العمودية داخل درج.

:::example {id="components/menu/horizontal" label="قائمة أفقية"}
:::

### مستويات التداخل

كل قائمة فرعية هي قائمة `sf-menu` متداخلة. يميز البرنامج النصي أربعة مستويات وأنماط مستويات أعمق مثل المستوى الرابع. تقسيم الهياكل الأعمق إلى قوائم أو صفحات منفصلة.

:::example {id="components/menu/nesting" label="أربعة مستويات من القائمة"}
:::

### الأيقونات

يضيف `icon` رمزًا قبل تسمية العنصر أو الفرع. يستبدل `trailing-icon` شيفرون الفرع برمز مخصص.

:::example {id="components/menu/icons" label="الأيقونات"}
:::

### الكثافة

عند الكثافة المدمجة (`data-sf-density="compact"` على منطقة أو `<html>`)، تنكمش الصفوف من 40 بكسل إلى 32 بكسل وتستخدم نص 14/20. تغير الكثافة المدمجة مقاييس الصف. لإظهار عمود الأيقونة فقط، استخدم `sf-menu--rail` (أدناه).

:::example {id="components/menu/density" label="كثافة عادية ومصغّرة"}
:::

### العدّادات والمسارات

`sf-menu--rail` • [المرجع](#الأصناف)

ضع `.sf-badge` مع `data-count` داخل `sf-menu-element-wrap`، بعد `sf-menu-element-text`. يجلس العداد في نهاية الصف، ويظهر `99+` فوق العتبة، ويختبئ في `0`. يصبح إعلانه جزءًا من اسم الرابط، مثل "Inbox، 3 غير مقروء".

ضع `sf-menu--rail` على قائمة الجذر لعمود ضيق من أقسام المستوى الأعلى. فقط الرمز أو الصورة الرمزية مرئية. يبقى النص المخفي جزءًا من اسم الرابط الذي يمكن الوصول إليه. ينتقل العداد إلى الزاوية العلوية للرمز، مثل حجم `1` [شارة الراسية](/ar/components/feedback/badges/#شارة-مثبّتة-بعنصر)، مع حلقة. فروع السكك الحديدية تبقى انهارت. كما يقوم [قائمة المشرف](/ar/sets/admin/admin-menu/) المدمج بنقل عداد عنصر إلى رمزه.

:::example {id="components/menu/compact" label="العدّادات والمسارات"}
:::

### مجموعات الأقسام

`sf-menu-item--group`, `sf-menu-group-heading`, `sf-menu-group-label` • [صفوف](#الأصناف)

تضع المجموعة عنوانًا أعلى عناصر المستوى الأعلى الخاصة بها، كما هو الحال في التنقل في الموقع أو الشريط الجانبي لإعدادات. استخدم هذا الترميز:

```html
<li class="sf-menu-item sf-menu-item--group">
  <span class="sf-menu-group-heading" id="group-site">
    <span class="sf-menu-group-label">الموقع</span>
  </span>
  <ul class="sf-menu" aria-labelledby="group-site">
    <li class="sf-menu-item">…</li>
  </ul>
</li>
```

عناصر المجموعة تتماشى مع صفوف المستوى الأعلى الأخرى بدون المسافة البادئة. يتطابق نص العنوان مع تسميات الصف. في العمود، يطابق العنوان ارتفاع الصفوف وحجم الخط والوزن ولكنه يستخدم لونًا صامتًا (`--sf-on-surface-variant`). فجوة صغيرة تفصل المجموعات. بالنسبة لمجموعة قابلة للطي، استخدم أ `<button class="sf-menu-group-heading">` مع `aria-expanded`. يحصل على ملء خفيف تحوم وحلقة التركيز القياسية. اختياري `.sf-dot` يذهب مؤشر الحالة في نهاية صف قبل العداد، مع نص قارئ الشاشة في مكان مجاور مخفي بصريًا `.sf-menu-element-status`.

يعالج البرنامج النصي القائم على القائمة في فئته عنصرًا يحتوي على قائمة متداخلة كفرع. لإنشاء مجموعات وانهيارها من البيانات، استخدم [قائمة المكوّنات الذكية](/ar/smart/navigation/menu/#مجموعات-الأقسام). توفر هذه الأصناف تصميمها.

:::example {id="components/menu/groups" label="مجموعات مبنيّة بالأصناف"}
:::

## الحالات

### العنصر الحالي

`sf-menu--documentation-tree`, `sf-menu--navigation`, `sf-menu-element--holds-current` • [المرجع](#الأصناف)

امنح رابط الصفحة الحالي `aria-current="page"`. في `sf-menu--documentation-tree` و `sf-menu--navigation`، يتلقى العنصر تمييز التنقل (`--sf-primary-container-active`) وتسمية متوسطة الوزن. تستخدم القوائم الرأسية والأفقية بدون تلك المعدلات السمة الخاصة بقراء الشاشة دون تمييز مرئي.

فرع انهار يحتوي على الصفحة الحالية يتلقى تسمية متوسطة الوزن. القائمة تجد الصفحة الحالية في ترميز الفرع أو، إذا كانت القائمة غائبة، من خلال `sf-menu-element--holds-current`. مع وجود `sf-menu--bordered` في قائمة الجذر (حدود `--sf-outline-variant` رقيقة مع نصف قطر الزاوية السطحية)، يمتد خط 2 بكسل `--sf-primary` على طول الحدود لارتفاع هذا الصف. يبقى شيفرون محايدًا ويشير إلى مستوى متداخل. في السكك الحديدية، يتلقى العنصر الحالي نفس العنصر. في السكة، يتلقى العنصر الحالي الضوء.

في القائمة الأفقية، يحتوي قسم المستوى الأعلى الذي يحتوي على الصفحة الحالية أو يحتوي عليها على علامة متوسطة الوزن وخط 2 بكسل عبر الحافة السفلية للعنصر بأكمله، مثل علامة تبويب على حدود الرأس. ضع `sf-menu--indicator-fill` في قائمة الجذر لاستخدام تمييز التنقل بدلاً من ذلك، على سبيل المثال في رأس بدون حدود سفلية. يستخدم الفرع المفتوح خلفية اختيار محايدة. ضمن لوحات القوائم الفرعية، يحتوي كل صف على طول المسار الحالي على وزن متوسط

يدعم عمود التنقل في الموقع أو التوثيق ما يصل إلى أربعة مستويات.

في المثال الأوسط، تقع الصفحة الحالية، "Pumps"، داخل فرع "Catalog" المنهار. الخط على حدود العمود يشير إلى موقعه.

:::example {id="components/menu/state-current" label="العنصر الحالي"}
:::

### الفروع الموسَّعة والمعطّلة

أضف `open` إلى فرع لتوسيع القائمة الفرعية عند التحميل. ثم يقوم البرنامج النصي بتبديله. تمنع سمة أو صنف `disabled` التوسع وتخفت التسمية. أحذف الروابط غير المتوفرة من التنقل عندما يكون ذلك ممكنًا.

:::example {id="components/menu/states" label="فروع موسّعة وأخرى معطّلة"}
:::

## إمكانية الوصول

- لف القائمة في `<nav>` باستخدام `aria-label` أو `aria-labelledby`. احتفظ بقائمة أصلية واربط الدلالات وحذف `role="menu"`.
- تبديل الفرع هو زر مع `aria-expanded` و `aria-controls`. البرنامج النصي يبقيهم محدثة.
- قم بتمييز الصفحة الحالية باستخدام `aria-current="page"`.

| مفتاح | النتيجة |
|:---|:---|
| `Enter` أو `Space` على فرع | يفتح أو يغلق القائمة الفرعية |
| `Escape` في قائمة أفقية | يغلق الفرع الحالي ويعيد التركيز إلى زره |
| `Tab` | يتحرك من خلال الروابط والفروع بالترتيب |

## الأصناف

| العنصر | الأصناف |
|:---|:---|
| بلوك | `sf-menu` |
| أجزاء | `sf-menu-element`, `sf-menu-element--holds-current`, `sf-menu-element--level-1`, `sf-menu-element--level-2`, `sf-menu-element--level-3`, `sf-menu-element--level-4`, `sf-menu-element-external`, `sf-menu-element-icon`, `sf-menu-element-status`, `sf-menu-element-text`, `sf-menu-element-wrap`, `sf-menu-group-heading`, `sf-menu-group-label`, `sf-menu-item`, `sf-menu-item--group`, `sf-menu-item--has-submenu`, `sf-menu-region`, `sf-menu-region-column`, `sf-menu-region-columns`, `sf-menu-region-foot`, `sf-menu-region-head`, `sf-menu-region-link`, `sf-menu-region-list`, `sf-menu-region-list--small`, `sf-menu-region-small` |
| المعدّلات | `sf-menu--documentation-tree`, `sf-menu--horizontal`, `sf-menu--rail` |

تأتي قوائم الأصناف والمتغيرات من ورقة أنماط الإصدار ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات العامة لها أسماء مستقرة. تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير، تمامًا كما هو الحال بالنسبة للسمة. يتركها Framework غير محدد، حتى تتمكن من تعيينها على المكوّن (`.sf-menu`) أو أي سلف. يتحكمون في مظهر الراحة. تحوم، والتركيز، والضغط، والمعاقين، وأنماط الخطأ الأسبقية بحيث تظل تلك الحالات مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-menu-background-color` | خلفية خلف القائمة بأكملها. شفاف افتراضيا. | `transparent` |
| `--sf-menu-gap` | المسافة بين صفوف القوائم. تستخدم شجرة التوثيق فجوة أصغر. | `var(--sf-space-1/3)` (يختلف حسب المتغير) |
| `--sf-menu-item-color` | نص الصف الباقي ولون الأيقونة. الصفوف المعطلة تستخدم لونًا منفصلاً. | `var(--sf-on-surface)` |
| `--sf-menu-item-background-color` | ملء الصف الباقي. تستخدم الفروع الممددة والموسعة حشواتها الخاصة. | `var(--sf-transparent)` |
| `--sf-menu-item-border-color` | لون الحدود الصف يستريح رقيقة. فروع تحوم وتوسيع استخدام الألوان الخاصة بهم. | `var(--sf-surface-container)` |
| `--sf-menu-item-radius` | نصف قطر زاوية الصف | `var(--sf-radius--ui)` |
| `--sf-menu-submenu-background-color` | أفقي ملء لوحة فرعية لوحة ومكافحة مخطط اللون داخل اللوحة. | `var(--sf-surface-popup)` (يختلف حسب الاتجاه) |
| `--sf-menu-submenu-border-color` | لون لوحة القوائم الفرعية الأفقية. | `var(--sf-outline-variant)` (يختلف حسب الاتجاه) |
| `--sf-menu-submenu-radius` | أفقية الفرعية لوحة دائرة نصف قطرها الزاوية. | `var(--sf-radius--surface)` (يختلف حسب الاتجاه) |
| `--sf-menu-sticky-top` | أعلى تعويض لقائمة لزجة (`sticky`). تعيينه على ارتفاع رأس ثابت فوقه. | `0` |

```css
.sf-menu {
  --sf-menu-item-radius: 0;
}
```

### التنفيذ

المتغيرات المتبقية داخلية. المُعدِّلات تحددها والأجزاء المكوّنة تقرأها. تجنب تعيينها في أنماط المشروع لأن أسماءها وسلوكها يمكن أن تتغير في أي إصدار. الافتراضات تأتي من القاعدة الأساسية (`.sf-menu`). فقط المُعدِّلات تحدد المتغيرات دون التخلف.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:---|:---|:---|
| `--sf-menu--border-width` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-px)` | `border-width`, `--sf-menu--line-border`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu)))`: `var(--sf-menu-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-menu--inset` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--padding, calc(var(--sf-space-1/4) - var(--sf-px)))` | `padding-top`, `padding-bottom`, `padding-block`, `padding-inline`, `padding-inline-end`, `inset-inline-start`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--inset-block` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--padding, var(--sf-space-1/4))` | `padding-top`, `padding-bottom`, `padding-block`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--line-border` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu)`: `var(--sf-menu--border-width, var(--sf-px))` | `inset-inline-start` |
| `--sf-menu--radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--radius, var(--sf-menu-submenu-radius, var(--sf-radius--surface)))` | `border-radius`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--row-padding` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))):not(.sf-menu--horizontal)`: `var(--sf-space-1/2)` | `--sf-menu-element--padding-inline-start`, `--sf-menu-element--padding-inline-end`, `padding-inline` |
| `--sf-menu--split-end` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu-element > button.sf-icon-button`: `min(var(--sf-menu--split-grow) / 2, var(--sf-menu-element--padding-right, var(--sf-menu-element--padding-inline-end, var(--sf-space-1))))` | `margin-inline-start`, `margin-inline-end`, `padding-inline-end`, `margin-inline` |
| `--sf-menu--split-grow` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu-element > button.sf-icon-button`: `calc(var(--sf-menu--split-plate) - var(--sf-menu-element--line-height, var(--sf-text-height-1)))` | `--sf-menu--split-end`, `margin-inline-start` |
| `--sf-menu--split-plate` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu-element > button.sf-icon-button`: `var(--sf-ui-1--control-height)` | `--sf-menu--split-grow`, `min-width`, `min-inline-size`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-menu--split-toggle` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu.sf-menu:not(.sf-menu--horizontal):not(.sf-menu--horizontal .sf-menu) > .sf-menu-item > .sf-menu-element > a.sf-menu-element-wrap + button.sf-icon-button`: `calc(var(--sf-menu-element--line-height, var(--sf-text-height-1)) + var(--sf-menu-element--padding-top, var(--sf-menu-element--padding-block, calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-menu-element--border-width)))) + var(--sf-menu-element--padding-bottom, var(--sf-menu-element--padding-block, calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-menu-element--border-width)))) + 2 * var(--sf-menu--wrap-padding-block, calc(var(--sf-px) * 0)) + 2 * var(--sf-menu-element--border-width, var(--sf-px)))` | `margin-left`, `margin-right`, `min-width`, `min-inline-size`, `margin-inline` |
| `--sf-menu--step-1` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu-item:has(> .sf-menu-element--level-1)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--step-2` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu-item:has(> .sf-menu-element--level-2)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--step-3` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu-item:has(> .sf-menu-element--level-3)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--wrap-padding-block` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc((var(--sf-ui-1--control-height) - var(--sf-menu-element--line-height, var(--sf-text-height-1))) / 2)` | `padding-top`, `padding-bottom`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu--wrap-padding-inline` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `var(--sf-space-1/2)` | `padding-inline`, `padding-inline-start` |
| `--sf-menu-element--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu-element`: `var(--sf-menu-item-background-color, var(--sf-transparent))` | `background-color`, `--sf-surface-place-fill` |
| `--sf-menu-element--border-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu-element`: `var(--sf-menu-item-border-color, var(--sf-surface-container))` | `border-color` |
| `--sf-menu-element--border-width` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu-element`: `var(--sf-px)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-end`, `padding-inline-start`, `border-top-width`, `border-block-start-width`, `border-bottom-width`, `border-block-end-width`, `border-inline-start-width`, `border-inline-end-width`, `margin-top`, `margin-block-start`, `margin-bottom`, `margin-block-end`, `height`, `block-size`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu-element`: `var(--sf-menu-item-color, var(--sf-on-surface))` | `--sf-icon--color`, `color` |
| `--sf-menu-element--font-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-small`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-menu-element--font-weight` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-head`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-menu-element--gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu-element`: `var(--sf-space-1/3)` | `gap`, `margin-inline-start` |
| `--sf-menu-element--line-height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-small`: `var(--sf-text-height-1/2)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `height`, `block-size`, `--sf-menu--split-grow`, `margin-top`, `margin-bottom`, `margin-block`, `--sf-menu-element--padding-right`, `--sf-menu--wrap-padding-block`, `margin-left`, `margin-right`, `--sf-menu--split-toggle`, `margin-inline` |
| `--sf-menu-element--padding-block` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-link`: `calc((var(--sf-ui-1/2--control-height) - var(--sf-text-height-1)) / 2)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `margin-top`, `margin-block-start`, `margin-bottom`, `margin-block-end`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--padding-bottom` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc(var(--sf-px) * 0)` | `padding-bottom`, `padding-block-end`, `margin-bottom`, `margin-block-end`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--padding-inline-end` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu.sf-menu--horizontal .sf-menu .sf-menu-element`: `var(--sf-space-1/2)` | `padding-inline-end`, `--sf-menu--split-end`, `padding-inline` |
| `--sf-menu-element--padding-inline-start` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu-element--level-1`: `var(--sf-menu--row-padding, var(--sf-space-1))` | `padding-inline-start`, `margin-inline-start` |
| `--sf-menu-element--padding-right` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc((var(--sf-ui-1--control-height) - var(--sf-menu-element--line-height, var(--sf-text-height-1))) / 2)` | `padding-inline-end`, `--sf-menu--split-end` |
| `--sf-menu-element--padding-top` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc(var(--sf-px) * 0)` | `padding-top`, `padding-block-start`, `margin-top`, `margin-block-start`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu-element`: `var(--sf-menu-item-radius, var(--sf-radius--ui))` | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-menu-group-heading--border-width` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu-group-heading`: `var(--sf-px)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-menu-item--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu .sf-menu-item`: `transparent` | `background-color` |
| `--sf-menu-item--gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu .sf-menu-item`: `var(--sf-space-1/3)` | `gap` |
| `--sf-menu-path--block-end` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu) > .sf-menu-item:last-child > .sf-menu-element`: `max(calc(var(--sf-px) * 0), calc(var(--sf-menu--radius, calc(var(--sf-px) * 0)) - var(--sf-menu--inset-block, var(--sf-menu--inset, calc(var(--sf-px) * 0))) - var(--sf-menu--border-width, var(--sf-px))))` | `bottom`, `inset-block` |
| `--sf-menu-path--block-start` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu) > .sf-menu-item:first-child > .sf-menu-element`: `max(calc(var(--sf-px) * 0), calc(var(--sf-menu--radius-block-start, var(--sf-menu--radius, calc(var(--sf-px) * 0))) - var(--sf-menu--inset-block, var(--sf-menu--inset, calc(var(--sf-px) * 0))) - var(--sf-menu--border-width, var(--sf-px))))` | `top`, `inset-block` |

## انظر أيضًا

- [قائمة السياق](/ar/components/navigation/context-menu/)
- [مسار التنقّل](/ar/components/navigation/breadcrumbs/)
- [القائمة مكون الذكية](/ar/smart/navigation/menu/)
- [قائمة المشرف مكون ذكي](/ar/sets/admin/admin-menu/)
