---
title: "العرض الشجري"
description: "اعرض هيكل الأقسام أو المجلّدات في شجرة بفروع قابلة للتوسيع والطيّ."
profile: reference
---

# العرض الشجري

:badge[sf-tree]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

تعرض الشجرة تسلسلًا هرميًا للمجلدات أو الأقسام أو الأصناف. يمكن للمستخدمين توسيع وانهيار الفروع. استخدم [القائمة](/ar/components/navigation/menu/) للتنقل في الموقع باستخدام القوائم الفرعية. عادة ما يكون [قائمة](/ar/smart/content/list-item/) كافياً لمستويين.

## مثال

:::example {id="components/tree/overview" label="شجرة الملفات"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. يحتوي جذر `sf-tree` على عقد `sf-tree-item`. كل عقدة تحمل صف `sf-tree-item-container`، وبالنسبة لفرع، `sf-tree-group` من الأطفال.

- إعطاء جذر `sf-tree` `aria-label`. يقوم الجذر والعقد بترتيب محتوياتها في أعمدة، مع 4 بكسل بين الصفوف وبين الفرع ومجموعته. يحدد البرنامج النصي دور `tree`.
- كل `sf-tree-item` هو طفل مباشر للجذر أو مجموعة. يستخدم صف `sf-tree-item-container` الخاص به `flex items-cross-center` ويحتوي على تبديل، رمز نوع `sf-tree-node-icon`، وتسمية `sf-tree-item-name`.
- أطفال عش في `sf-tree-group` داخل الوالدين. توفر المجموعة المسافة البادئة و `role="group"`. مجموعات العقد النصية وضعت مباشرة داخل أحد الوالدين.
- ابدأ كل صف فرع باستخدام `sf-icon-button` أو `sf-tree-chevron` يحتوي على `chevron_right` أو `keyboard_arrow_down`. استخدم `sf-tree-toggle-spacer` في هذا الموضع للحصول على ورقة.
- يمكن أن يكون التسمية رابط `<a href>`. الضغط على Enter على العقدة ثم يتبع الرابط.

### عقدة شجرية

تحتوي عقدة `sf-tree-item` على صف يحتوي على تبديل الفرع وأيقونة وتسمية. في الفرع، يتبع `sf-tree-group` من الأطفال الصف مباشرة. استخدم العقد داخل جذر `sf-tree`، والذي يوفر التوسع والأدوار ودعم لوحة المفاتيح.

وتشمل سمات العقدة `open` لفرع موسع، و`data-value` لقيمة الحدث، و`data-open-icon` و`data-closed-icon` للرموز الموسعة والمنهارة (الافتراضي `folder_open` و`folder`)، و`aria-disabled="true"` لعقدة معاقة.

:::example {id="components/tree-item/overview" label="فرع وعقدة طرفية"}
:::

#### أيقونة العقدة

ضع رمز النوع `sf-icon sf-tree-node-icon` بين التبديل والتسمية. استخدم مجلدًا لفرع ورمز صفحة أو ملف أو صورة لورقة، حسب الاقتضاء. يستخدم الرمز لونًا صامتًا ويرث لون التسمية عند التمرير أو في صف محدد. لتغيير لونه، قم بتعيين `--sf-tree-item-icon-color` (انظر [المتغيّرات](#المتغيّرات)). في شجرة بدون رموز نوع، فقط شيفرون يسبق التسمية.

:::example {id="components/tree-item/icon" label="عقد ذات أيقونات"}
:::

#### تسمية تؤدّي إلى رابط

إذا أدت عقدة إلى صفحة، استخدم `<a class="sf-tree-item-name">` للتسمية. أدخل على العقدة يتبع الرابط. تعيين `tabindex="-1"` على الرابط لإبقائها خارج ترتيب `Tab` لأن العقدة نفسها يتلقى التركيز.

:::example {id="components/tree-item/link" label="تسميات تؤدّي إلى روابط"}
:::

## الأشكال المتاحة

### توسيع الفرع وطيّه

يضع النص البرمجي شيفرون `keyboard_arrow_down` لفرع مفتوح أو شيفرون `chevron_right` لفرع مغلق في `sf-icon-button` أو `sf-tree-chevron`. النقر إما يوسع أو ينهار الفرع. النقر في مكان آخر في الصف يركز عليه. في شجرة دون تحديد، هذا أيضا يوسع الفرع أو يفتح الورقة. يقوم البرنامج النصي بتبديل رمز الفرع بين `folder_open` و `folder`. استخدم مربع الاختيار [شجرة مكون الذكية](/ar/smart/navigation/tree/).

:::example {id="components/tree/toggle" label="زرّ وسهم"}
:::

### الحجم

`sf-tree--size-1/2`, `sf-tree--size-2` • [المرجع](#الأصناف)

يتبع صف الشجرة مقياس حجم التحكم. يستخدم كل من ارتفاع الصف والأعمدة والشيفرون والأيقونات ونص التسمية نفس الحجم. الحجم 1 هو الافتراضي (صف 40 بكسل، 36 بكسل على الهواتف). استخدم `sf-tree--size-1/2` للوحة ضيقة أو `sf-tree--size-2` لصف أكبر. كل مستوى بادئة بعمود شيفرون واحد بالإضافة إلى الفجوة، ووضع رمز الطفل تحت التسمية الأم.

:::example {id="components/tree/sizes" label="المقاسات 1/2 و1 و2"}
:::

### عرض شجري ثابت

`sf-tree--static` • [المرجع](#الأصناف)

استخدم `sf-tree--static` لوصف بنية في النص، مثل ملفات المشروع أو أقسام الوثائق. يستخدم قائمة `ul` / `li` لمجموعات `sf-tree-group` بدون شيفرون أو إجراءات نقر أو توقف علامة التبويب أو تسليط الضوء عليها. تستخدم الصفوف ارتفاعات خط النص العادية والتسميات أحادية الخط. `sf-tree-item-note` التالية التسمية يلتف أدناه في صفوف ضيقة. البرنامج النصي يتخطى الأشجار الثابتة.

:::example {id="components/tree/static" label="بنية المشروع"}
:::

### محاذاة العقد الطرفية

على ورقة، يحتفظ `sf-tree-toggle-spacer` بمساحة التبديل ويربط تسميات الأوراق مع تسميات الفروع. إذا لم يتم توسيع العقدة، فقم بتعيين `data-sf-tree-flat="true"` على الجذر لإزالة هذه المسافات البادئة.

:::example {id="components/tree/alignment" label="محاذاة العقد الطرفية"}
:::

## الحالات

Hover يسلط الضوء فقط على الصف الموجود أسفل المؤشر مع `--sf-surface-container-hover`. يحافظ صف الأصل على الخلفية الخاصة به.

### موسَّع

تكشف الصنف أو السمة `open` على عقدة عن مجموعتها. يحافظ البرنامج النصي على المزامنة، ويضبط `aria-expanded` على الفروع، ويحدّث رمز التبديل. يزيل `open` من الأوراق.

:::example {id="components/tree/states" label="فروع مطويّة وموسّعة"}
:::

### محدّد

تعيين `data-selection` على الجذر لتمكين التحديد. استخدم `single` لعقدة واحدة أو `multiple` لعدة عدة. في وضع متعددة يتلقى الجذر `aria-multiselectable`. اضغط على مساحة أو انقر فوق صف لتحديده. تتلقى العقدة المحددة `aria-selected="true"`، وصنف `active`، وملء أولي ناعم (`--sf-primary-container`). تحوم اللون المحدد بخطوة واحدة. بدون `data-selection`، ينشط الفضاء العقدة، تمامًا كما ينشط ورقة.

:::example {id="components/tree/state-selected" label="العقدة المحدّدة"}
:::

### الصفحة الحالية

لتصفح الصفحة، ضع علامة على الصفحة الحالية بـ `aria-current="page"`. يتلقى صفها ملءًا أوليًا ونصًا شبه بولد. يستخدم شيفرون وأيقونة لون التسمية. يحتوي سلف منهار للصفحة الحالية على تسمية شبه بولد بدون التعبئة، مما يجعل الموقع الحالي مرئيًا حتى داخل فرع مغلق.

:::example {id="components/tree/current" label="الصفحة الحالية والفرع المطويّ الذي يحتويها"}
:::

### معطّل

`aria-disabled="true"` يعتم عقدة ويكبت تحوم تسليط الضوء. أدخل لا ينشط ورقة معطل.

:::example {id="components/tree/state-disabled" label="عقدة معطّلة"}
:::

### التركيز

تتلقى العقدة المركزة حلقة `:focus-visible` داخلية. المثال يستخدم صنف `focus-visible`، التي أنماط المكوّن مثل الطبقة الزائفة.

:::example {id="components/tree/state-focus" label="العقدة عند التركيز عليها"}
:::

## إمكانية الوصول

يحدد البرنامج النصي `role="tree"` على الجذر، و `role="treeitem"` على العقد، و `role="group"` على المجموعات، و `aria-expanded` على الفروع. عقدة واحدة تبقى في ترتيب التبويب. توفير `aria-label` أو `aria-labelledby` على الجذر.

انتقل لأعلى ولأسفل إلى العقدة المرئية المجاورة. الانتقال إلى المنزل والنهاية إلى الأول والأخير. اليمين يوسع فرع أو ينتقل إلى أول طفل إذا كان مفتوحا. اليسار ينهار فرع أو ينتقل إلى والده. أدخل يوسع فرع أو ينشط ورقة. الفضاء يختار عقدة. تركز الحروف المطبوعة عقدة تبدأ تسمية تلك الأحرف.

يوفر التبديل مؤشرًا مكافئًا لمفاتيح الأسهم. `aria-expanded` العقدة يتصل بالفعل حالته. إعطاء تبديل `tabindex="-1"` و `aria-hidden="true"` لتجنب توقف علامة تبويب إضافية والتسميات المكررة في اسم العقدة يمكن الوصول إليها.

## JavaScript

يتم تحميل البرنامج النصي تلقائيًا لكل `.sf-tree`، بما في ذلك الأشجار المضافة لاحقًا. إنه يتخطى الجذور داخل المكوّن الذكي `<sf-tree>`.

| وظيفة | السلوك |
|:---|:---|
| `SF.Tree.init(target)` | تهيئة الأشجار في `target`. |
| `SF.Tree.sync(root)` | يقوم بتحديث الأدوار والمجموعات والرموز بعد تغييرات الترميز. |
| `SF.Tree.open(item)`, `SF.Tree.close(item)`, `SF.Tree.toggle(item)` | توسيع أو انهيار أو تبديل فرع. كل إرجاع `false` لورقة. |

فقاعة الأحداث ولها نفس الأسماء مثل تلك الخاصة بالمكون الذكي `<sf-tree>`:

| الحدث | الهدف والزناد | `event.detail` |
|:---|:---|:---|
| `sf-tree-toggle` | العقدة: فرع يتوسع أو ينهار. | `id`, `open`, `value` |
| `sf-tree-open` | العقدة: أدخل على ورقة لا يكون ملصقها رابطًا. | `id`, `value` |
| `sf-tree-select` | الجذر: تغييرات الاختيار. | `ids`, `id`, `selected` |

`id` و `value` تأتي من سمة العقدة `data-value`. `detail` يحمل البيانات فقط. استخدم `event.target` للعقدة. بالنسبة إلى `sf-tree-select`، يكون الهدف هو الجذر، لذا ابحث عن العقدة بواسطة `id`. تمكين التحديد مع تعيين `data-selection` إلى `single` أو `multiple`.

يسجل المكوّن صنف `Tree`. يتوفر `SF.Loader` عندما يتلقى `window` `sf-loader-init`. يتصل `SF.Loader.ready('Tree', callback)` بـ `callback` عند تحميل البرنامج النصي.

في المثال، الأزرار توسع وتنهار فرع من الكود. الضغط على Enter على إرسال ملف `sf-tree-open`، وتعرض الصفحة اسم الملف.

:::example {id="components/tree/open" label="التحكّم في الشجرة برمجيًا" preview=sandbox log="sf-tree-toggle sf-tree-open" log_open=true}
:::

## الأصناف

**`sf-tree`**

| العنصر | الأصناف |
|:---|:---|
| بلوك | `sf-tree` |
| أجزاء | `sf-tree-check`, `sf-tree-chevron`, `sf-tree-group`, `sf-tree-node-icon`, `sf-tree-toggle-spacer` |
| المعدّلات | `sf-tree--static` |
| الأحجام والأحجام | `sf-tree--size-1/2`, `sf-tree--size-2` |

**`sf-tree-item`**

| العنصر | الأصناف |
|:---|:---|
| بلوك | `sf-tree-item` |
| أجزاء | `sf-tree-item-container`, `sf-tree-item-name`, `sf-tree-item-note`, `sf-tree-item-retry`, `sf-tree-item-spinner` |
| المعدّلات | `sf-tree-item--error`, `sf-tree-item--hidden`, `sf-tree-item--holds-current`, `sf-tree-item--loading`, `sf-tree-item--mark`, `sf-tree-item--more` |

تأتي قوائم الأصناف والمتغيرات من ورقة أنماط الإصدار ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات العامة لها أسماء مستقرة. تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير، تمامًا كما هو الحال بالنسبة للسمة. يتركها Framework غير محدد، حتى تتمكن من تعيينها على المكوّن (`sf-tree-item, .sf-tree-item`) أو أي سلف. يتحكمون في مظهر الراحة. تحوم، والتركيز، والضغط، والمعاقين، وأنماط الخطأ الأسبقية بحيث تظل تلك الحالات مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-tree-item-gap` | الفجوة بين شيفرون, مربع الاختيار, رمز, واسم. الخطوة المسافة البادئة شجرة sf يتبع هذه الفجوة. | `var(--sf-space-1\/2)` |
| `--sf-tree-item-name-color` | لون الاسم خارج شجرة. داخل شجرة، يرث الاسم لون صفه. | `var(--sf-primary)` |
| `--sf-tree-item-icon-color` | شيفرون ولون الأيقونة. | `var(--sf-on-surface-variant)` |
| `--sf-tree-item-drop-background-color` | خلفية عقدة مستهدفة من قطرة. | `var(--sf-primary-container)` |
| `--sf-tree-item-drop-outline-color` | حلقة منقوشة على عقدة مستهدفة من قطرة. | `var(--sf-primary)` |

```css
sf-tree-item, .sf-tree-item {
  --sf-tree-item-gap: var(--sf-space-1\/2);
}
```

هذه المتغيرات العامة لها أسماء مستقرة. تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير، تمامًا كما هو الحال بالنسبة للسمة. يتركها Framework غير محدد، حتى تتمكن من تعيينها على المكوّن (`sf-tree, .sf-tree`) أو أي سلف. يتحكمون في مظهر الراحة. تحوم، والتركيز، والضغط، والمعاقين، وأنماط الخطأ الأسبقية بحيث تظل تلك الحالات مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-tree-gap` | الفجوة بين الصفوف (4 بكسل، كما في عمود القائمة). | `var(--sf-space-1\/4)` |
| `--sf-tree-padding-inline` | الحشو مضمنة على جانبي الصفوف. | `var(--sf-space-1)` |
| `--sf-tree-indent` | المسافة البادئة لكل مستوى. افتراضيًا، يضع عرض العمود الأول بالإضافة إلى فجوة الصف العمود الأول للطفل أسفل العمود الثاني للوالدين. | `calc(var(--sf-icon-size-3) + var(--sf-tree-item-gap))` |
| `--sf-tree-radius` | نصف قطر زاوية الصف | `var(--sf-radius--ui)` |
| `--sf-tree-color` | صف لون النص. | `var(--sf-on-surface)` |
| `--sf-tree-selected-background-color` | صفّ مختار أو حاليّ تعبئة. | `var(--sf-primary-container)` |

```css
sf-tree, .sf-tree {
  --sf-tree-radius: 0;
}
```

### التنفيذ

المتغيرات المتبقية داخلية. المُعدِّلات تحددها والأجزاء المكوّنة تقرأها. تجنب تعيينها في أنماط المشروع لأن أسماءها وسلوكها يمكن أن تتغير في أي إصدار. تأتي الإعدادات الافتراضية من القاعدة الأساسية (`.sf-tree`، `.sf-tree-item`). فقط المُعدِّلات تحدد المتغيرات دون الافتراضيات.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:---|:---|:---|
| `--sf-tree--code-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-tree--column` | `var(--sf-icon-size-3)` | `--sf-tree--indent`, `padding-top`, `padding-bottom`, `padding-block`, `flex`, `width`, `inline-size`, `height`, `block-size`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height`, `font-size`, `--sf-loader-svg-width`, `--sf-loader-svg-height` |
| `--sf-tree--indent` | `var(--sf-tree-indent, var(--sf-tree-item--nested-padding-inline-start, calc(var(--sf-tree--column) + var(--sf-tree--part-gap))))` | `margin-inline-start`, `padding-inline-start` |
| `--sf-tree--inset` | `var(--sf-space-1)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-tree--part-gap` | `var(--sf-tree-item-gap, var(--sf-space-1/2))` | `--sf-tree--indent`, `-moz-column-gap`, `column-gap` |
| `--sf-tree--row` | `var(--sf-ui-1--control-height)` | `min-height`, `min-block-size`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-tree--text-height` | `var(--sf-text-height-1)` | `line-height`, `min-height`, `min-block-size`, `--sf-icon--height` |
| `--sf-tree--text-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-tree-item-icon--color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-tree:not(.sf-tree--static) .sf-tree-item:not([aria-disabled=true]):not([aria-current=page]):not(.active):not([aria-selected=true]) > .sf-tree-item-container:hover`: `currentColor` | — |

## انظر أيضًا

- [القائمة](/ar/components/navigation/menu/)
- [شجرة مكون الذكية](/ar/smart/navigation/tree/)
