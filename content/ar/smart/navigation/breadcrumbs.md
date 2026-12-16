---
title: "مسار التنقّل"
description: "اعرض المسار من جذر الموقع إلى الصفحة الحالية واطوِ المستويات الوسطى في المسارات الطويلة."
---

# مسار التنقّل

:badge[sf-breadcrumbs]{variant=outline scheme=on-surface size=1/2} :badge[1.2.11]{variant=outline scheme=on-surface size=1/2}

فتات الخبز تظهر حيث صفحة تناسب في التسلسل الهرمي للموقع. أنها تصل إلى والديها وتنتهي مع اسم الصفحة الحالية. مسارات طويلة تنهار تلقائيا. توفير المسار كسلسلة أو بيانات منظمة. استخدام فتات الخبز تحت المستوى الثاني عندما يحتاج الناس إلى وسيلة للعودة إلى قسم.

لترميز ثابت دون JavaScript، استخدم [فتات الخبز المستندة إلى الطبقة](/ar/components/navigation/breadcrumbs/).

## مثال

:::example {id="smart-components/breadcrumbs/overview" label="المسار إلى المنتج" preview=sandbox log="sf-breadcrumbs-press" log_console=true log_open=false}
:::

## بنية HTML

اضبط المسار مع `items`.

```html
<sf-breadcrumbs aria-label="المسار إلى المنتج" items="الكتالوج::href=/catalog|المصابيح"></sf-breadcrumbs>
```

الاختزال عبارة عن سلسلة تحتوي على `|` بين العناصر والحقول المنفصلة بفواصل بعد `::`، كما هو الحال في `Catalog::href=/catalog|Lamps`. تشمل الحقول `href` و `icon` و `target` و `rel` و `aria-label` وعلم `disabled`. بدلاً من ذلك، قم بتمرير مجموعة JSON بنفس الحقول والنص في `label`، أو أضف أطفال `<sf-breadcrumbs-item>` بنفس السمات.

يمثل العنصر الأخير الصفحة الحالية. يتم عرضه كنص مع `aria-current="page"`. العناصر الأخرى مع `href` يتم عرضها كروابط. يتم عرض عنصر بدون URL كزر، ويعالج التطبيق حدث التنشيط الخاص به.

## الأشكال المتاحة

### الأيقونة

`separator-icon`, `home-label`, `home-icon` • [مرجع السمة](#السمات)

استخدم `icon` لإضافة رمز إلى عنصر. اضبط `separator-icon` لتغيير فاصل `chevron_right` الافتراضي. استخدم `home-label` و `home-icon` للعنصر الأول عندما يفتقر إلى التسمية الخاصة به.

:::example {id="smart-components/breadcrumbs/icons" label="الأيقونة"}
:::

### المسارات الطويلة

`max-items`  —  الافتراضي `0`  —  [مرجع السمة](#السمات)

إذا لم يتسع المسار على سطر واحد، فإن العناصر الوسطى تنهار إلى إهليلجية (...). تظل العناصر الأولى والأخيرة مرئية. عند الضغط عليها، تتضمن الإهليلية العناصر المخفية في `item.hiddenItems`. اضبط `max-items` إلى 3 أو أكبر حتى تنهار المسارات التي تتجاوز هذا العدد. الافتراضي، `0`، لا يحدد حدًا للعد.

:::example {id="smart-components/breadcrumbs/long-path" label="مسار طويل"}
:::

### الصفحة الحالية

`current`  —  الافتراضي `last`  —  [مرجع السمة](#السمات)

مع `current="last"`، يمثل آخر فتات الخبز الصفحة الحالية ويعرض كنص. استخدم `current="none"` لتعقب الروابط الأم فوق عنوان يسمي الصفحة الحالية. كل فتات خبز به URL يبقى رابطًا. هذا هو الافتراضي في رأس `sf-header-page`.

:::example {id="smart-components/breadcrumbs/current" label="الصفحة الحالية وروابط الأقسام الأصلية فوق العنوان"}
:::

### الأقسام الشقيقة

`siblings` • [مرجع السمة](#السمات)

تمكين `siblings` لإظهار زر السهم بعد فتات الخبز. يفتح الزر قائمة أقسام على نفس المستوى، بحيث يمكن للمستخدمين الانتقال من المقالي المقلية إلى الصحون دون العودة إلى الكتالوج. قم بتزويد أشقاء العنصر كقائمة من كائنات `{label, href}` في حقل `siblings` الخاص به. العناصر بدون الأشقاء ليس لها زر سهم.

:::example {id="smart-components/breadcrumbs/siblings" label="قائمة الأقسام الشقيقة"}
:::

## الحالات

### بند معطّل

قم بتعيين علم العنصر `disabled` لجعله غير متاح.

:::example {id="smart-components/breadcrumbs/state-disabled" label="بند معطّل"}
:::

## السلوك

### تفعيل بند

تفعيل عنصر ينبعث من حدث `sf-breadcrumbs-press` القابل للإلغاء. يحتوي `event.detail` على `item` (بما في ذلك `label` و `href` و `value` و `ellipsis` و حقول أخرى) و `index` (موضعه بين العناصر المرئية) و `items` (جميع العناصر المرئية). يحتوي عنصر الإلصاق على `ellipsis: true` و `hiddenItems`. يمرر مساعد `onItemClick(handler)` `(item, detail, event)` إلى المعالج.

`event.preventDefault()` يلغي توسيع الشص فقط. عنصر مع `href` لا يزال يتبع الرابط الخاص به.

في تطبيق صفحة واحدة، أعط العنصر `value` وأحذف `href`. يتم عرض العنصر كزر وتتعامل الصفحة مع التنقل.

```js
const crumbs = document.querySelector('sf-breadcrumbs');
crumbs.onItemClick((item) => {
  if (item.href || item.ellipsis) return;
  router.navigate(item.value);
});
```

في المثال، يحتوي كل عنصر على `value` ولا يحتوي على `href`. يعرض موجه صفحة صغيرة القسم المحدد دون إعادة التحميل.

:::example {id="smart-components/breadcrumbs/router" label="التنقّل من دون إعادة تحميل" preview=sandbox log="sf-breadcrumbs-press" log_open=false}
:::

## إمكانية الوصول

- الجذر هو معلم `nav` مسمى. يتم ترجمة اسمها الافتراضي ("Breadcrumb" باللغة الإنجليزية). إذا كانت الصفحة تحتوي على عدة مسارات، فامنح كل منها `aria-label` متميزًا.
- يتم ترجمة الاسم الافتراضي الذي يمكن الوصول إليه لزر ellipsis ("إظهار فتات الخبز المخفية" باللغة الإنجليزية). استخدم `expand-label` لتجاوزه.
- الروابط وزر الإلصاق هي محطات توقف عادية في `Tab`. الصفحة الحالية خارج ترتيب علامة التبويب وعلامة مع `aria-current="page"`.
- يتم إخفاء الفواصل والرموز من التقنيات المساعدة. أعط عنصرًا رمزًا فقط اسمًا مع حقل `aria-label` الخاص به.

## المرجع

### السمات

| السمة | النوع | افتراضي | القيم | الوصف |
|:---|:---|:---|:---|:---|
| `current` | string | `last` | `last`, `none` | أي فتات هو الصفحة. آخر: الفتات الذي يقول الحالي، وإلا فإن الفتات الأخير، ما لم يكن يقول الحالي: false. none: مسار الآباء فوق عنوان الصفحة، كل فتات مع عنوان رابط. في فتحة مسار صفحة رأس sf، لا يوجد افتراضي. |
| `siblings` | boolean | false | — | قدم أشقاء الفتات (items[].siblings) كقائمة من زر بعد ذلك. إيقاف افتراضيا. |
| `separator-icon` | string | `chevron_right` | — | — |
| `home-icon` | string | `home` | — | — |
| `home-label` | string | فارغ | — | — |
| `item-class` | string | فارغ | — | — |
| `link-class` | string | فارغ | — | — |
| `current-class` | string | فارغ | — | — |
| `separator-class` | string | فارغ | — | — |
| `container-class` | string | فارغ | — | — |
| `expand-label` | string | — | — | فارغ: نص لغة الصفحة ("إظهار فتات الخبز المخفية" باللغة الإنجليزية). |
| `expand-on-ellipsis` | boolean | true | — | إذا كانت الصحافة على “...” يفتح فتات المخفية كقائمة بجانبه. خاطئ: الصفحة يعالج sf-breadcrumbs-press نفسها. |
| `max-items` | عدد صحيح | `0` | 0 أو أكبر | سقف على الفتات هو مبين (3 أو أكثر): بداية، "..." والنهاية. 0، الافتراضي: لا سقف؛ الطيات درب فقط عندما لا يكون هناك مجال لسطر واحد. |
| `aria-label` | string | فارغ | — | فارغ: نص لغة الصفحة ("Breadcrumb" باللغة الإنجليزية). |
| `items` | array | `[]` | — | — |

#### ما تشترك فيه جميع المكوّنات

| السمة | النوع | افتراضي | القيم | الوصف |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | اسم قالب العرض. يختار `default` القالب المضمّن. |
| `root-class` | string | فارغ | — | أصناف CSS تُضاف إلى العنصر الجذري الذي يعرضه المكوّن. |
| `root-style` | string | فارغ | — | تنسيقات CSS تُضبط مباشرةً على العنصر الجذري، بما فيها الخصائص المخصّصة. |

تقابل كلّ سمة خاصية على العنصر بصيغة camelCase. على سبيل المثال، تقابل السمة `icon-start` الخاصية `iconStart`، وتقابل السمة `template` الخاصية `templateName`.

### الدوالّ

| الدالة | القيمة المعادة | الوصف |
|:---|:---|:---|
| `getCapturedItems()` | مجموعة من الكائنات | يقرأ الأطفال sf-breadcrumbs-item القبض عليها في الكائنات البند عادي (تسمية، href، رمز، الحالية، النشطة، المعوقين، ellipsis، الهدف، rel، itemClass، containerClass، أريالابيل، القيمة، hiddenItems). |
| `getDisplayItems(items?: array)` | مجموعة من الكائنات | إرجاع العناصر كما هي: ما لم تكن الإلصاق مفتوحة، يتم استبدال الفتات التي تطوى - بواسطة الحد الأقصى للعناصر والغرفة - بعنصر واحد من الإلصاق يحملها ؛ كل عنصر يتم إعادة فهرسته وعلى الأكثر واحد هو الحالي. |
| `setState(nextState?: object)` | object | يكتب كل مفتاح كسمة مضيف (حالة الجمل إلى حالة الكباب): المصفوفات مثل JSON، صحيح كسمة فارغة، false / null / undefined إزالته. إرجاع العنصر. |
| `onItemClick(handler: function, options?: object\|boolean)` | object | يضيف مستمع لـ sf-breadcrumbs-press؛ يتلقى المعالج (العنصر، التفاصيل، الحدث). إرجاع العنصر. |

### الأحداث

تُطلق الأحداث على العنصر وتصعد عبر شجرة DOM. تتبع أسماؤها [المفردات المشتركة](/ar/guide/smart-components/names/). راجع [الواجهة الأساسية](/ar/guide/smart-components/model/#واجهة-قاعدة) للاطّلاع على الأحداث الموروثة.

| الحدث | `detail` | متى يُطلق |
|:---|:---|:---|
| `sf-breadcrumbs-press` | `{ item: object, index: number, items: array }` | — |

### عن المكوّن

| | |
|:---|:---|
| الوسم | `<sf-breadcrumbs>`، عقد `smart.breadcrumbs` الإصدار `1.2.11` |
| التوزيعة | إصدار SIMAI Framework `ui-22467e65a6a9` |
| [الجاهزية](/ar/guide/smart-components/quality/#استعداد-العنصر) | تجريبي. للمكوّن سيناريو موثّق ومختبَر، وما زال التحقّق من استخدامه داخل منتج قائم مطلوبًا. قد يتغيّر في الإصدارات اللاحقة. |
| قبل تحميل الشيفرة | الخادم يحتفظ بمساحة مع هيكل عظمي خط (`data-sf-skeleton="line"`). انظر [المساحة المحجوزة قبل تحميل الكود](/ar/guide/smart-components/first-paint/#المساحة-المحجوزة-قبل-تحميل-الكود). |
| إمكانية الوصول | معلم التنقّل. قم بتزويد علامة أو `aria-label`. استخدم `Tab` للتنقل، و `Enter` على الروابط، و `Enter` أو `Space` على زر الإلصاق. |
| المصدر | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/breadcrumbs` |
| قاعدة الصنف | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-breadcrumbs` |

## انظر أيضًا

- [الخطوات](/ar/smart/navigation/steps/) يظهر مراحل عملية متسلسلة.
- [العرض الشجري](/ar/smart/navigation/tree/) يظهر التسلسل الهرمي بأكمله في وقت واحد.
- [فتات الخبز المستندة إلى فئتها](/ar/components/navigation/breadcrumbs/) يجعل نفس المسار مع الترميز الثابت.
- وصفات: [صدفة المشرف](/ar/recipes/navigate/admin-frame/)، [بطاقة تسجيل](/ar/recipes/edit/record-card/)، [قائمة السجلات](/ar/recipes/find/resource-list/)
