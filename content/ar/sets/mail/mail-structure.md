---
title: "بنية الرسالة"
description: "يعرض المكوّن إعدادات الرسالة وكتلها بالترتيب، ويتيح طلب إضافة كتلة. يتولّى التطبيق تعديل الرسالة."
---

# بنية الرسالة

:badge[sf-mail-structure]{variant=outline scheme=on-surface size=1/2} :badge[1.1.2]{variant=outline scheme=on-surface size=1/2}

تعرض لوحة البنية إعدادات الرسالة وصفًا لكل كتلة حسب ترتيبها في الرسالة وأداة لإضافة الكتل. تبلّغ اللوحة التطبيق بما طلبه المستخدم. يحدّث التطبيق الرسالة ويعيد الصفوف بعد التعديل. ضع اللوحة في العمود الأيسر من المحرّر إلى جانب المكتبة.

**مكوّن من مجموعة `mail`.** يأتي ضمن [SIMAI Mail](/ar/sets/mail/) (`simai/ui-mail` وحزمة npm ‏`@simai-studio/mail`) بترخيص [Pro](/ar/sets/licence/). راجع [إصدار المجموعة](/ar/sets/mail/#إصدار-المجموعة) لمعرفة إصدارات المكوّنات.

## مثال

:::example {id="smart-components/mail-structure/overview" label="كتلة العنوان محدّدة"}
:::

## الترميز

تتضمّن الشفرة الوسم والسمات. يمرّر البرنامج النصي البيانات عبر الخصائص، على أن تكون التسميات بلغة المستخدم.

## الأشكال

### إعدادات الرسالة محدّدة

:::example {id="smart-components/mail-structure/settings" label="إعدادات الرسالة محدّدة"}
:::

## الحالات

### رسالة بلا كتل محتوى

:::example {id="smart-components/mail-structure/empty" label="رسالة بلا كتل محتوى"}
:::

## السلوك

### البيانات

```js
structure.rows = [
  {id: 'b1', title: 'الترويسة · الشعار', icon: 'image', family: 'header'},
  {id: 'b2', title: 'العنوان', summary: 'نشرة الخريف', icon: 'title'},
  {id: 'b5', title: 'التذييل · بسيط', icon: 'view_agenda', family: 'footer'},
];
structure.setAttribute('selected', 'b2');
structure.inserterItems = [{type: 'heading', label: 'الأساسيات'}, {value: 'text', label: 'نص', icon: 'notes'}];
```

تشير قيمة `selected` الفارغة إلى تحديد إعدادات الرسالة. تظهر نقاط الإدراج بين الصفوف عند تمرير عناصر في `inserterItems`.

### الترويسة والتذييل

يثبّت `family` الصف ويظهر رمز دبّوس مكان مقبض السحب. يُرفض نقل الصف المثبّت أو نسخه أو حذفه بنتيجة `refused pinned`، ويظهر السبب في سطر الحالة. إذا استهدف السحب أو الإدراج موضعًا قبل الترويسة أو بعد التذييل، يشير `index` في الحدث إلى أقرب موضع مسموح. إذا لم توجد كتل أخرى، تظهر بطاقة «أضف الكتلة الأولى» قبل التذييل وتحلّ محل صف «إضافة كتلة».

### الأحداث

| الحدث | وقت صدوره | `detail` |
|:---|:---|:---|
| `sf-mail-structure-select` | تحديد صف أو إعدادات الرسالة. يشير `id` الفارغ إلى الإعدادات، ويشير `keyboard` إلى التحديد من لوحة المفاتيح. | `{id, keyboard}` |
| `sf-mail-structure-move` | السحب أو Alt مع الأسهم أو قائمة «⋯» | `{id, index}` |
| `sf-mail-structure-insert` | اختيار نقطة إدراج بين الصفوف | `{type, index}` |
| `sf-mail-structure-add` | «إضافة كتلة». يختار المضيف الموضع. | `{}` |
| `sf-mail-structure-duplicate` | «تكرار» في قائمة «⋯» | `{id}` |
| `sf-mail-structure-delete` | «حذف» في قائمة «⋯» أو مفتاح Delete | `{ids: [id], id}` |
| `sf-mail-structure-replace` | «تغيير الشكل…» في قائمة الترويسة أو التذييل | `{family}` |

### الإجراءات

| الإجراء | الوظيفة | الاستجابة |
|:---|:---|:---|
| `select {id}` | يحدّد الصف | `applied` أو `refused unknown` |
| `move {id, index}` أو `{id, by}` | يطلب نقل الكتلة | `applied` أو `refused unknown` أو `pinned` أو `unchanged` |
| `insert {type, index}` | يطلب إدراج كتلة | `applied` أو `refused unknown` |
| `add` | يطلب إضافة كتلة | `applied` |
| `duplicate {id}` | يطلب نسخ الكتلة | `applied` أو `refused unknown` أو `pinned` |
| `delete {id}` | يطلب حذف الكتلة | `applied` أو `refused unknown` أو `pinned` |
| `replace {id}` | يطلب شكلًا آخر لموضع مثبّت | `applied` أو `refused unknown` أو `not-pinned` |

## إمكانية الوصول

يأتي صف الإعدادات أولًا ثم القائمة. داخل القائمة ينتقل Tab إلى الصف المحدّد. تنتقل الأسهم وHome وEnd بين الصفوف، ويحدّد Enter أو مفتاح المسافة الصف، وينقله Alt مع الأسهم، ويحذفه Delete. يفتح Shift+F10 قائمة «⋯». اسمها الميسّر «إجراءات الكتلة: `<العنوان>`» لتمييز الصفوف. يُميّز الصف المحدّد باللون وبالسمة `aria-current`.

## المرجع

### السمات

| السمة | النوع | القيمة الافتراضية | القيم | الوظيفة |
|:---|:---|:---|:---|:---|
| `selected` | سلسلة نصية | فارغة | — | الكتلة المحدّدة. عند إغفال القيمة تكون إعدادات الرسالة محدّدة. |
| `rows` | مصفوفة كائنات | `[]` | — | صف لكل كتلة بحسب ترتيبها: `{id, title, summary, icon, family}`. يشير `family` إلى موضع ثابت يظهر في كل رسالة، مثل `header` أو `footer`. تبقى بقية الكتل بين المواضع المثبّتة. |
| `inserter-items` | مصفوفة كائنات | `[]` | — | أنواع الكتل التي تعرضها نقاط الإدراج وفق صيغة `sf-sortable`: ‏`{value, label, icon, caption, keywords}` و`{type: 'heading', label}`. تخفي المصفوفة الفارغة نقاط الإدراج. |

#### السمات المشتركة بين المكوّنات

| السمة | النوع | القيمة الافتراضية | القيم | الوظيفة |
|:---|:---|:---|:---|:---|
| `template` | سلسلة نصية | `default` | — | اسم قالب العرض. يشير `default` إلى القالب المضمّن. |
| `root-class` | سلسلة نصية | فارغة | — | أصناف CSS مخصّصة للعنصر المعروض. |
| `root-style` | سلسلة نصية | فارغة | — | أنماط مخصّصة للعنصر المعروض. |

لكل سمة خاصية مناظرة بالاسم نفسه بصيغة camelCase. تقابل `icon-start` الخاصية `iconStart`. تقابل السمة `template` الخاصية `templateName`.

### الأساليب

| الأسلوب | القيمة المرجعة | الوظيفة |
|:---|:---|:---|
| `select(id: any)` | كائن | يحدّد الكتلة، ويحدّد إعدادات الرسالة عند إغفال `id`. يعيد `refused unknown` إذا لم يجد الكتلة. |
| `move(id: any, index: number, by: number)` | كائن | ينقل الكتلة إلى `index` أو بمقدار `by` خطوات بين المواضع المثبّتة. يعيد `refused pinned` للصف المثبّت، أو `unchanged` إذا ظلّت الكتلة في موضعها. |
| `insert(type: any, index: number)` | كائن | يطلب إدراج كتلة عبر نقطة الإدراج. يعيد `refused unknown` للنوع غير المتاح. |
| `add()` | كائن | يطلب كتلة مثل زر «إضافة كتلة». |
| `duplicate(id: any)` | كائن | يطلب نسخ كتلة. يعيد `refused pinned` للصف المثبّت. |
| `delete(id: any)` | كائن | يطلب حذف الكتلة بإرسال `delete`. يعيد `refused pinned` للصف المثبّت. |
| `replace(id: any)` | كائن | يطلب شكلًا آخر لموضع مثبّت. يعيد `refused not-pinned` للكتلة العادية. |

### الأحداث

تصدر الأحداث من العنصر نفسه وتصعد عبر شجرة DOM. يوضّح [المسرد المشترك](/ar/guide/smart-components/names/) الأفعال المستخدمة في أسمائها. راجع [نموذج المكوّن](/ar/guide/smart-components/model/#واجهة-قاعدة) للأحداث المشتركة.

| الحدث | `detail` | وقت صدوره |
|:---|:---|:---|
| `sf-mail-structure-select` | `{ id: any, keyboard?: boolean }` | تحديد الكتلة. يشير `id` الفارغ إلى إعدادات الرسالة. |
| `sf-mail-structure-move` | `{ id: any, index: number }` | طلب نقل الكتلة إلى الموضع المحدّد. |
| `sf-mail-structure-insert` | `{ type: any, index: number }` | طلب إضافة كتلة من النوع المحدّد في الموضع المحدّد. |
| `sf-mail-structure-add` | كائن فارغ | طلب إضافة كتلة. يختار التطبيق الموضع. |
| `sf-mail-structure-duplicate` | `{ id: any }` | طلب نسخ الكتلة. |
| `sf-mail-structure-delete` | `{ ids: array, id: any }` | طلب حذف الكتلة. |
| `sf-mail-structure-replace` | `{ family: any }` | طلب شكل آخر للموضع. |

### معلومات المكوّن

| | |
|:---|:---|
| الوسم | `<sf-mail-structure>`، العقد `smart.mail-structure` بالإصدار `1.1.2` |
| التوزيع | حزمة `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [الجاهزية](/ar/guide/smart-components/quality/#استعداد-العنصر) | تجريبي. قد يتغيّر في الإصدارات التالية ويحتاج إلى تطبيق متصل عبر المنفذ. |
| إمكانية الوصول | يُقرأ كقائمة ويضبط المكوّن اسمه الميسّر. يدعم `Tab` و`Enter` ومفتاح المسافة و`↑` و`↓` و`Home` و`End` و`Alt+ArrowUp` و`Alt+ArrowDown` و`Delete` و`Shift+F10`. |
| المصدر | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-structure` |
| قاعدة الأصناف | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-structure/rule.js#name=cl-mail-structure` |
