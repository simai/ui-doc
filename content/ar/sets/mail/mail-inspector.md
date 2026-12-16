---
title: "لوحة خصائص الرسالة"
description: "عنوان وإجراءات ومسار وعلامات تبويب وأقسام وحقول يرسمها محرّر الرسائل من بيانات التطبيق."
---

# لوحة خصائص الرسالة

:badge[sf-mail-inspector]{variant=outline scheme=on-surface size=1/2} :badge[1.1.5]{variant=outline scheme=on-surface size=1/2}

تتيح لوحة الخصائص ضبط الكتلة المحدّدة عبر نموذج يتضمّن عنوانًا وإجراءات ومسار تنقّل وتبويبات وأقسامًا وحقول المحرّر. يقدّم التطبيق قيم الحقول وأخطاءها وتلميحاتها والنصوص النائبة بلغة المستخدم. ويتولّى أيضًا بيانات الرسالة والتخزين وقواعد العناوين والتحقّق. تبلغ اللوحة التطبيق بإجراءات المستخدم وتعرض النموذج المحدّث الذي يعيده. ضعها إلى يمين مساحة تحرير الرسالة.

**مكوّن من مجموعة `mail`.** يأتي ضمن [SIMAI Mail](/ar/sets/mail/) (`simai/ui-mail` وحزمة npm ‏`@simai-studio/mail`) بترخيص [Pro](/ar/sets/licence/). راجع [إصدار المجموعة](/ar/sets/mail/#إصدار-المجموعة) لمعرفة الإصدارات.

## مثال

:::example {id="smart-components/mail-inspector/overview" label="زر بجميع أنواع الحقول"}
:::

## الترميز

تتضمّن الشفرة وسم المكوّن وسماته. يمرّر البرنامج النصي البيانات عبر الخصائص بلغة المستخدم.

## الأشكال

### علامات تبويب الرسالة والحقول في الأولى

:::example {id="smart-components/mail-inspector/letter" label="علامات تبويب الرسالة والحقول في الأولى"}
:::

### عنصر في القائمة مع مسار إلى المستوى الأعلى

:::example {id="smart-components/mail-inspector/item" label="عنصر في القائمة مع مسار إلى المستوى الأعلى"}
:::

## السلوك

### البيانات

```js
panel.setAttribute('heading', 'زر');
panel.setAttribute('heading-icon', 'smart_button');
panel.setAttribute('form-key', 'b7');        // معرّف الكتلة صاحبة النموذج
panel.headActions = ['duplicate', 'delete']; // أو ['replace'] للترويسة والتذييل
panel.levels = [{text: 'زر'}, {text: 'متقدّم'}];
panel.notice = {text: 'تجد سبب تلقّي الرسالة ورابط إلغاء الاشتراك في إعدادات الرسالة.', action: 'فتح إعدادات الرسالة'};
panel.sections = [
  {key: 'button:content', title: 'المحتوى', fields: [
    {kind: 'text', path: '/text', label: 'النص', value: 'اقرأ المزيد', required: true},
    {kind: 'link', path: '/url', label: 'الرابط', value: 'htt', placeholder: 'https://', error: 'أدخل عنوانًا يبدأ بـ https://'},
  ]},
  {key: 'button:look', title: 'التنسيق', fields: [
    {kind: 'select', path: '/tone', label: 'النمط', value: '', options: [{value: '', text: '— بلا نمط —'}, {value: 'accent', text: 'بارز'}]},
  ]},
];
```

يمرّر المكوّن عنوان الحقل `path` في الأحداث كما هو. أعِد النموذج في مصفوفة جديدة حتى يتعرّف المكوّن إلى استجابة المضيف.

### الحقول

تتشارك الحقول الخصائص `kind` و`path` و`label` و`value` و`error` و`hint` و`placeholder` و`required` و`disabled`.

| `kind` | المكوّن أو الوظيفة | الخصائص الإضافية |
|:---|:---|:---|
| `text` | `sf-input` | `inputmode` و`inheritedValue` و`ariaLabel` |
| `multiline` | `sf-input-textarea`، يتّسع من سطرين إلى 12 سطرًا | `inheritedValue` و`ariaLabel` |
| `link` | `sf-input` للعناوين | مثل `text` |
| `number` | `sf-input` بلوحة مفاتيح رقمية | مثل `text`، مع `inputmode: 'decimal'` للأسعار |
| `select` | `sf-dropdown` | `options: [{value, text}]`. القيمة `value: ''` تعني غياب الاختيار. |
| `switch` | `sf-switch` | `value` قيمة منطقية. |
| `group` | حقول تحت تسمية واحدة، مثل السعر | `rows: [[حقل، حقل], [حقل]]`. يظهر حقلا الصف الواحد جنبًا إلى جنب. |
| `image` | `sf-input-image` | `value: {value, label, mime, size, href}` أو `null`، و`accept` و`emptyText` و`ariaLabel` و`choices: [{value, text}]` و`chooseLabel` و`choosePlaceholder` |
| `items` | قائمة تستخدم `sf-sortable` | `items: [{label, problem, fields}]` و`open` و`min` و`max` |

يظهر `hint` تحت الحقل ويمكن لقارئ الشاشة نطقه، بما في ذلك حين يوضّح قيمة موروثة من العلامة التجارية. مرّر قيمة الحقل الفارغ الموروثة في `inheritedValue`.

### النص الذي أدخله المستخدم

يحمل `change` النص كما أدخله المستخدم. إذا رفضه المضيف، أعاد `error` في تعريف الحقل. يحتفظ الحقل بالنص حتى إزالة الخطأ. تتجاوز إعادة العرض الحقل الذي يحتفظ بالتركيز، فيبقى موضع المؤشّر كما هو. عند مغادرة حقل بلا أخطاء، تظهر القيمة التي أرسلها المضيف. إذا احتفظ المضيف بمسودة بعد مغادرة النموذج، كما عند الانتقال إلى كتلة أخرى ثم العودة، أعاد المسودة في `value` مع `error`.

تحدّد `form-key` الكتلة صاحبة النموذج. عند تغيّرها يُعاد رسم النموذج ويزال الإدخال السابق، فلا تنتقل مثلًا مسودة `/title` من كتلة إلى أخرى.

### الأقسام

عند وجود قسم واحد تظهر حقوله مباشرةً. عند تعدّد الأقسام يتولّى المكوّن فتحها وإغلاقها ويصدر `toggle` ويحفظ مفاتيح الأقسام المغلقة في `closedSections`. يربط مفتاح مثل `button:look` حالة القسم بالأزرار التي تشترك فيه. يستطيع المضيف حفظ القائمة وإعادتها لاحقًا.

### علامات التبويب ولوحات المضيف

تحدّد `tabs: [{id, label, slot}]` علامات التبويب، وتحدّد `tab` المعروضة. يحدّث المكوّن `tab` عند اختيار المستخدم ويصدر حدثًا، ويمكن للمضيف اختيار علامة أخرى. تعرض علامة التبويب بلا `slot` النموذج (`sections`). تعرض علامة التبويب ذات `slot` لوحة من المضيف. مثلًا، يوفّر التطبيق محتوى «العلامة التجارية» و«الصور» و«الإصدارات».

```html
<sf-mail-inspector id="panel">
  <div slot="brand" class="brand-panel">…</div>
</sf-mail-inspector>
```

لاستبدال لوحة استخدم `panel.setSlot('brand', node)`.

### المسار ومفتاح Escape

يسرد `levels` المسار من الأعلى إلى الأسفل. يمثّل المستوى الأخير موضع المستخدم. يظهر المسار عند وجود مستويين أو أكثر. عند وجود مستوى واحد يظهر عنوانه. يطلب Escape المستوى الأعلى من الأخير. عندما يوجد مستوى واحد، تكون `index` هي `-1` للانتقال إلى ما فوقه، مثل الانتقال من كتلة إلى إعدادات الرسالة. عند غياب المستويات يتجاهل النموذج Escape. تتولّى القائمة أو القائمة المنبثقة أو النافذة المفتوحة أو عملية السحب التعامل معه أثناء استخدامها.

### الصورة

عند `attach` يحفظ المضيف الملف ويعيد `value` المحفوظة. إذا رفض الملف، أعاد `value` السابقة و`error` ليظهر الملف السابق مجددًا. عند محاولة إزالة صورة إلزامية يستعيد المكوّن الصورة ويشرح السبب دون إرسال حدث. يوضّح المكوّن أيضًا رفض التنسيق غير المدعوم. يصدر اختيار عنصر من `choices` حدث `change` بقيمته.

### الأحداث

| الحدث | وقت صدوره | `detail` |
|:---|:---|:---|
| `change` | تغيّر الحقل. يدلّ `typed` على الكتابة بلوحة المفاتيح. يصدر الحدث من المكوّن نفسه، وتحصر أحداث `input` و`change` الداخلية للحقول داخله. | `{path, value, typed}` |
| `sf-mail-inspector-attach` | اختيار ملف أو إفلاته على حقل الصورة | `{path, files}` |
| `sf-mail-inspector-detach` | إزالة صورة اختيارية | `{path}` |
| `sf-mail-inspector-toggle` | فتح قسم أو إغلاقه | `{key, open}` |
| `sf-mail-inspector-level` | النقر على مستوى في المسار أو الضغط على Escape | `{index}` |
| `sf-mail-inspector-tab` | اختيار علامة تبويب | `{id}` |
| `sf-mail-inspector-notice-action` | الضغط على زرّ التنبيه | `{}` |
| `sf-mail-inspector-duplicate` | اختيار «تكرار» عند العنوان | `{}` |
| `sf-mail-inspector-delete` | اختيار «حذف» عند العنوان | `{}` |
| `sf-mail-inspector-replace` | اختيار «تغيير الشكل…» عند العنوان | `{}` |
| `sf-mail-inspector-item-toggle` | فتح عنصر أو إغلاقه. يعيد المضيف `open`. | `{path, index, open}` |
| `sf-mail-inspector-item-add` | اختيار «إضافة عنصر» | `{path}` |
| `sf-mail-inspector-item-move` | السحب أو Alt مع الأسهم أو قائمة «⋯» | `{path, from, to}` |
| `sf-mail-inspector-item-duplicate` | «تكرار» في قائمة «⋯» | `{path, index}` |
| `sf-mail-inspector-item-delete` | «حذف» في قائمة «⋯» | `{path, index}` |

### الإجراءات

| الإجراء | الوظيفة | الاستجابة |
|:---|:---|:---|
| `duplicate` أو `delete` أو `replace` | يعادل زرّ الإجراء قرب العنوان | `applied` أو `refused unknown` |
| `level-up` | يعادل الضغط على Escape | `applied` أو `refused top` |
| `go-to-level {index}` | يعادل اختيار مستوى في المسار | `applied` أو `refused unknown` |
| `open-tab {id}` | يطلب فتح علامة تبويب | `applied` أو `refused unknown` |
| `toggle-section {key}` | يعادل النقر على عنوان القسم | `applied` أو `refused unknown` |
| `item-toggle {path, index}` | يطلب فتح عنصر أو إغلاقه | `applied` أو `refused unknown` |
| `item-add {path}` | يعادل «إضافة عنصر» | `applied` أو `refused unknown` أو `full` |
| `item-move {path, index, to}` أو `{path, index, by}` | يطلب نقل العنصر | `applied` أو `refused unknown` أو `unchanged` |
| `item-duplicate {path, index}` | يطلب نسخة من العنصر | `applied` أو `refused unknown` أو `full` |
| `item-delete {path, index}` | يطلب حذف العنصر | `applied` أو `refused unknown` أو `least` |
| `focus-item {path, index}` | ينقل التركيز إلى العنصر بعد إعادة العرض | `applied` أو `refused unknown` |

## إمكانية الوصول

عند التركيز على زر توسيع العنصر، يفتحه Enter أو مفتاح المسافة. ينقله Alt مع الأسهم، ويعلن سطر الحالة موضعه. يفتح Shift+F10 قائمة «⋯». ينتقل التركيز بعد إجراء على القائمة إلى العنصر المتغيّر عندما يعيد المضيف القائمة. اسم القائمة الميسّر «إجراءات العنصر: `<العنوان>`» لتمييز العناصر.

## المرجع

### السمات

| السمة | النوع | القيمة الافتراضية | القيم | الوظيفة |
|:---|:---|:---|:---|:---|
| `heading` | سلسلة نصية | فارغة | — | عنوان اللوحة بلغة المستخدم، يوضّح ما يحرّره. |
| `heading-icon` | سلسلة نصية | فارغة | — | الأيقونة قبل العنوان. |
| `form-key` | سلسلة نصية | فارغة | — | معرّف النموذج، مثل معرّف الكتلة. عند تغيّره يُعاد رسم النموذج ويزال الإدخال السابق. |
| `tab` | سلسلة نصية | فارغة | — | معرّف علامة التبويب المعروضة. الافتراضي هو الأولى. |
| `levels` | مصفوفة كائنات | `[]` | — | المستويات من الأعلى إلى الأسفل بصيغة `[{text}]`. يظهر المسار عند وجود مستويين أو أكثر. يطلب Escape المستوى الأعلى حتى عند وجود مستوى واحد. |
| `head-actions` | مصفوفة | `[]` | — | ترتيب الإجراءات قرب العنوان، من `duplicate` و`delete` و`replace`. |
| `notice` | كائن | `{}` | — | تنبيه أسفل العنوان بصيغة `{text, action}`. عند تحديد `action` يظهر زر بالتسمية المحدّدة ويصدر `notice-action`. |
| `tabs` | مصفوفة كائنات | `[]` | — | علامات تبويب بصيغة `{id, label, slot}`. تعرض العلامة لوحة المضيف من `slot` أو النموذج (`sections`) عند إغفاله. القيمة الفارغة تعرض النموذج بلا علامات تبويب. |
| `sections` | مصفوفة كائنات | `[]` | — | النموذج بصيغة `{key, title, fields}`. تظهر حقول القسم الوحيد مباشرةً. صيغة الحقل `{kind, path, label, value, error, hint, placeholder, required, disabled, ...}`. يوثّق `x-registry.contracts.field` كل نوع. |
| `closed-sections` | مصفوفة | `[]` | — | مفاتيح الأقسام التي أغلقها المستخدم. يحدّث المكوّن القائمة ويستطيع المضيف حفظها وإعادتها. يسري المفتاح المشترك على النموذجين. |

#### السمات المشتركة بين المكوّنات

| السمة | النوع | القيمة الافتراضية | القيم | الوظيفة |
|:---|:---|:---|:---|:---|
| `template` | سلسلة نصية | `default` | — | اسم قالب العرض. يشير `default` إلى القالب المضمّن. |
| `root-class` | سلسلة نصية | فارغة | — | أصناف CSS مخصّصة للعنصر المعروض. |
| `root-style` | سلسلة نصية | فارغة | — | أنماط مخصّصة للعنصر المعروض، مثل `max-width: 20rem`. |

لكل سمة خاصية مناظرة بالاسم نفسه بصيغة camelCase. تقابل `icon-start` الخاصية `iconStart`. تقابل السمة `template` الخاصية `templateName`.

### الأساليب

| الأسلوب | القيمة المرجعة | الوظيفة |
|:---|:---|:---|
| `duplicate()` | كائن | يعادل «تكرار». يعيد `refused unknown` إذا غاب الإجراء من `head-actions`. |
| `delete()` | كائن | يعادل «حذف». يعيد `refused unknown` إذا غاب الإجراء من `head-actions`. |
| `replace()` | كائن | يعادل «تغيير الشكل…». يعيد `refused unknown` إذا غاب الإجراء من `head-actions`. |
| `levelUp()` | كائن | يعادل Escape. يعيد `refused top` إذا غابت المستويات. |
| `goToLevel(args: object)` | كائن | يعادل اختيار مستوى في المسار. يعيد `refused unknown` لمستوى مجهول. |
| `openTab(args: object)` | كائن | يطلب فتح علامة تبويب كما يفعل النقر. يرسل `tab` ويعيد التطبيق العلامة. يعيد `refused unknown` عند غياب العلامة. |
| `toggleSection(args: object)` | كائن | يفتح القسم أو يغلقه كما يفعل النقر على عنوانه. يعيد `refused unknown` لقسم مجهول. |
| `itemToggle(args: object)` | كائن | يفتح العنصر أو يغلقه. يعيد `refused unknown` لعنصر مجهول. |
| `itemAdd(args: object)` | كائن | يعادل «إضافة عنصر». يعيد `refused unknown` أو `full` إذا امتلأت القائمة. |
| `itemMove(args: object)` | كائن | يطلب نقل عنصر إلى موضع محدّد أو بعدد من الخطوات. يعيد `refused unknown` أو `unchanged`. |
| `itemDuplicate(args: object)` | كائن | يعادل «تكرار» في قائمة «⋯». يعيد `refused unknown` أو `full`. |
| `itemDelete(args: object)` | كائن | يعادل «حذف» في قائمة «⋯». يعيد `refused unknown` أو `least` عند الحد الأدنى. |
| `focusItem(args: object)` | كائن | ينقل التركيز إلى زر توسيع العنصر بعد العرض. يعيد `refused unknown` عند إغفال `path`. |

### الأحداث

تصدر الأحداث من العنصر نفسه وتصعد عبر DOM. يوضّح [المسرد المشترك](/ar/guide/smart-components/names/) الأفعال المستخدمة في أسمائها. راجع [نموذج المكوّن](/ar/guide/smart-components/model/#واجهة-قاعدة) للأحداث المشتركة.

| الحدث | `detail` | وقت صدوره |
|:---|:---|:---|
| `change` | `{ path: string, value: string, typed: boolean }` | اعتماد قيمة جديدة للحقل. |
| `sf-mail-inspector-attach` | `{ path: string, files: array }` | طلب حفظ ملفات لهذا الحقل. |
| `sf-mail-inspector-detach` | `{ path: string }` | طلب إزالة صورة الحقل. |
| `sf-mail-inspector-toggle` | `{ key: any, open: boolean }` | فتح قسم أو إغلاقه. |
| `sf-mail-inspector-level` | `{ index: number }` | طلب الانتقال إلى مستوى في المسار. |
| `sf-mail-inspector-tab` | `{ id: any }` | اختيار علامة تبويب. |
| `sf-mail-inspector-notice-action` | كائن فارغ | الضغط على زر التنبيه. |
| `sf-mail-inspector-duplicate` | كائن فارغ | طلب نسخة مما يجري تحريره. |
| `sf-mail-inspector-delete` | كائن فارغ | طلب حذف ما يجري تحريره. |
| `sf-mail-inspector-replace` | كائن فارغ | طلب شكل آخر لما يجري تحريره. |
| `sf-mail-inspector-item-toggle` | `{ path: string, index: number, open: boolean }` | طلب فتح عنصر أو إغلاقه. |
| `sf-mail-inspector-item-add` | `{ path: string }` | طلب إضافة عنصر إلى القائمة. |
| `sf-mail-inspector-item-move` | `{ path: string, from: number, to: number }` | طلب نقل عنصر داخل القائمة. |
| `sf-mail-inspector-item-duplicate` | `{ path: string, index: number }` | طلب نسخة من عنصر. |
| `sf-mail-inspector-item-delete` | `{ path: string, index: number }` | طلب حذف عنصر. |

### معلومات المكوّن

| | |
|:---|:---|
| الوسم | `<sf-mail-inspector>`، العقد `smart.mail-inspector` بالإصدار `1.1.5` |
| التوزيع | حزمة `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [الجاهزية](/ar/guide/smart-components/quality/#استعداد-العنصر) | تجريبي. قد يتغيّر في الإصدارات التالية ويحتاج إلى تطبيق متصل عبر المنفذ. |
| إمكانية الوصول | الدور `form`، ويضبط المكوّن اسمه الميسّر. يدعم `Tab` و`Esc` و`Enter` ومفتاح المسافة و`Alt+ArrowUp` و`Alt+ArrowDown` و`Shift+F10`. |
| المصدر | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-inspector` |
| قاعدة الأصناف | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-inspector/rule.js#name=cl-mail-inspector` |
