---
title: "مقاطع الواجهة"
description: "جزء الواجهة هو مكوّن ذكي مركب في منطقة صفحة محددة. واصفها يعلن عن مناطقه ومنافذه ومتطلبات الوصول ومفاتيح URL والميزانية."
---

# مقاطع الواجهة

بناء صفحة التطبيق من **شظايا**، مثل قائمة الملفات أو شجرة المجلد أو عداد الإشعارات أو بطاقة التسجيل. كل جزء هو مكوّن ذكي مركب يوضع في منطقة صفحة محددة مثل `content`. يتصل مع التطبيق من خلال منفذ مضيف واحد بالضبط ومع المكوّنات المجاورة من خلال منافذ التكوين المنشورة. جزء واجهة له غرض مختلف عن صفحة، قالب، جانب الخادم يتضمن سلوكه الخاص، أو [جزء وصفة](/ar/guide/layouts/building/recipe-templates-and-variants/#المصطلحات-وصفة)، وهو جزء قابل لإعادة الاستخدام من خطة البناء. معيار واجهة جزء هو [`simai.interface-fragment`](/ar/guide/standards/map/#مقطع-الواجهة-simai-interface-fragment) 1.0.2.

## كيف تتواصل الشظايا

تعمل الأجزاء بشكل مستقل:

- لا تستدعي أي جزء أبداً أساليب جزء آخر، أو تصل إلى المنفذ المضيف لها، أو تبحث عنه في DOM.
- يرسل الجزء القيم من خلال مخرجاته المنشورة ويتلقى القيم من خلال مدخلاته المعلنة.
- الصفحة تحدد `layout.scope`. شظاياها بمثابة نقاط النهاية، والصفحة تعلن الطرق بين موانئها.
- ويربط كل مسار نقطتين طرفيتين قائمتين مع مطابقة [أنواع القيمة](/ar/guide/layouts/reference/value-types/).

تحدد القيمة الموجهة ما تم تغييره وأين. تقوم الشظايا المستقبلة بتحميل بياناتها الخاصة. على سبيل المثال، تنبعث قائمة الملفات `files-moved` مع معرفات الملفات ومعلومات المجلد. تتلقى شجرة المجلد القيمة وتعيد تحميل المجلدات ذات الصلة من خلال المنفذ المضيف الخاص بها، باستخدام أذوناتها الخاصة. تصل التأثيرات التي يبلغ عنها التطبيق إلى أجزاء من خلال نفس آلية التوجيه عبر [مضيف الصفحة](#مضيف-الصفحة).

```json
{
  "id": "files-page",
  "type": "layout.scope",
  "props": {"routes": [
    {"id": "moved-to-tree",
     "from": {"endpoint": "files", "port": "moved"},
     "to": {"endpoint": "folders", "port": "moved"}}
  ]}
}
```

## مضيف الصفحة

في رد المنفذ، يمكن للتطبيق الإبلاغ **الآثار** (`effects`) واصفا ما تغير أيضا نتيجة لنية. نقل الملفات, على سبيل المثال, يمكن أن تؤثر على قائمة الملفات, شجرة المجلد, والعداد. ال `<sf-page-host>` عنصر ينشر هذه الآثار. وهو `layout.scope` نقطة النهاية مع المخرجات فقط، واحدة لكل نوع قيمة صفحة. يستخدم كل مخرج اسم النوع غير المقلوب: `record-changed`, `record-removed`, `collection-changed`, `files-moved`, `counter`, `navigation`أو، أو `preference-changed`. طرق الصفحة تسليم الآثار إلى شظايا.

```html
<sf-composition-scope data-sf-routes='[{"id": "files-refresh",
    "from": {"endpoint": "host", "port": "collection-changed", "value": "collection-changed.v1"},
    "to": {"endpoint": "files", "port": "changed", "value": "collection-changed"}}]'>
  <sf-page-host data-sf-endpoint="host"></sf-page-host>
  <sf-fragment data-sf-fragment="shop.file-list">
    <shop-file-list data-sf-endpoint="files"></shop-file-list>
  </sf-fragment>
</sf-composition-scope>
```

يوضح المثال الترميز الذي عادة ما يقوم الخادم بإظهاره من مستند التكوين. `<sf-page-host>` مخفي وليس لديه مدخلات. يستخدم كل طرف من المسار نوع الإملاء المعلن من قبل هذا المنفذ. تستخدم مخرجات المضيف تسميات قديمة مثل `collection-changed.v1`، بينما تعلن قائمة الملفات الاسم غير المنعكس. يحدد كلا الاسمين [نفس النوع](/ar/guide/layouts/reference/value-types/#اسم-النوع)، وبالتالي فإن المسار صالح.

التأثيرات هي قائمة بمداخل `{type, value}`. استخدم اسم النوع غير المُعاد إصداره، مثل `record-changed`. حتى 1 ديسمبر 2026، يتم قبول التسمية القديمة `record-changed.v1` أيضًا وخرائط لنفس الإخراج. اتصل بـ `SF.Composition.publishEffects(effects, {origin})` لنشر القائمة. تعثر الوظيفة على المضيف في `sf-composition-scope` الذي يحتوي على `origin`، وعادة ما يكون الجزء الذي تلقى الاستجابة. إذا حذفت `origin` أو يقع خارج النطاق، تستخدم الوظيفة المضيف الوحيد للصفحة.

```js
const answer = await host.raise('files.move', payload, {signal});
const {published, refused} = SF.Composition.publishEffects(answer.effects ?? [], {origin: fileList});
```

يقوم المضيف بالتحقق من صحة كل تأثير مقابل نوعه. يرفض القيم غير الصالحة والأنواع غير المنشورة أثناء نشر التأثيرات الأخرى. الدالة ترجع `{published, refused}`. ال `published` تحتوي القائمة على الأنواع المنشورة. كل `refused` يحتوي المدخل `{type, reason}`. وتشمل الأسباب `type_not_published`, `value_invalid` (مع `message`)، و `no_page_host` إذا لم يتم العثور على مضيف فريد. المضيف يبلغ عن الرفض في `sf-page-host-refused` الحدث مع `detail: {refused}`. العنصر نفسه يكشف أيضا `publish(effects)`.

## وصف الشظايا

تنشر كل جزء وصف JSON **** مع `"schema": "simai.interface-fragment.v1"`. يعلن كل شيء تبادل جزء أو يتطلب.

```json
{
  "schema": "simai.interface-fragment.v1",
  "id": "shop.order-list",
  "element": "shop-order-list",
  "regions": ["content"],
  "port": {"standard": "simai.composite-host-port", "version": "1.0.4"},
  "outputs": {
    "changed": {"value": "record-changed", "summary": "تم تحديث الطلب في القائمة."}
  },
  "inputs": {
    "removed": {"value": "record-removed", "summary": "إزالة الطلب من القائمة."}
  },
  "operation": "orders.read",
  "url_state": ["status", "page"],
  "budget": {"kb": 40, "first_answer_ms": 300}
}
```

| الحقل | المعنى | القاعدة |
|:---|:---|:---|
| `schema` | معرّف التنسيق | `simai.interface-fragment.v1` أو `simai.interface-fragment` مع `"schema_version": 1` |
| `id` | اسم القطعة | على الأقل مقطعين منفصلين باستخدام الأحرف اللاتينية الصغيرة والأرقام والواصلات، مثل `shop.order-list` |
| `element` | علامة العنصر | اسم عنصر مخصص يحتوي على واصلة، مثل `shop-order-list` |
| `regions` | مناطق الصفحة التي تقبل هذه القطعة | من واحد إلى ثمانية أسماء فريدة. يبدأ كل منها بحرف صغير متبوعًا بما يصل إلى 31 حرفًا أو رقمًا أو واصلة صغيرة. |
| `port` | معيار منفذ المضيف والإصدار | `{standard, version}` مع نسخة كاملة مثل `1.0.4` |
| `outputs` | منافذ الإخراج | حتى 16 منفذاً. تعلن كل منها عن نوع `value` مدعوم باستخدام اسمها غير المُعاد إصداره (مثل `record-changed`) أو حتى 1 ديسمبر 2026، التسمية القديمة (`record-changed.v1`). يمكن أن تحتوي `summary` على ما يصل إلى 1000 حرف. |
| `inputs` | منافذ الإدخال | نفس القواعد مثل `outputs` |
| `operation` | عملية الوصول المطلوبة لعرض جزء | حرف صغير متبوعًا بـ 127 حرفًا صغيرًا أو أرقامًا أو فترات أو علامات أو قولون أو واصلات |
| `url_state` | مفاتيح URL التي تملكها الشظية | ما يصل إلى 16 مفتاحًا فريدًا. يبدأ كل منها بحرف صغير متبوعًا بما يصل إلى 63 حرفًا صغيرًا أو أرقامًا أو علامات سفلية أو واصلة. |
| `budget` | حدود الموارد ووقت الاستجابة | `kb` هو الحجم بالكيلوبايت خارج القاعدة المشتركة، من 0 إلى 2048. `first_answer_ms` هو الوقت المناسب للاستجابة الأولى في ميلي ثانية، من 0 إلى 10000. |

كل حقل في الجدول مطلوب. الحقول الإضافية غير صالحة. يقبل كل منفذ إدخال أو إخراج `value` و `summary` فقط.

## تحقق من صحة واصف

`SF.Composition.checkFragmentDescriptor(descriptor)` ترجع قائمة من المشاكل. القائمة الفارغة تعني أن الواصف صالح. تحافظ الدالة على الإدخال دون تصحيح القيم أو إجبارها. تتوفر نفس الوظيفة في `distr/core/js/composition/index.mjs`، لذلك تطبق اختبارات الحزم والصفحات والاختبارات نفس القواعد. يتوفر معرف التنسيق كما `SF.Composition.FRAGMENT_DESCRIPTOR_SCHEMA`. يشحن الإصدار 1.2.0 من المخطط في توزيع `ui` في `distr/core/contracts/interface-fragment.v1.schema.json`.

```js
SF.Composition.checkFragmentDescriptor(descriptor); // []

SF.Composition.checkFragmentDescriptor({
  ...descriptor,
  regions: [],
  inputs: {removed: {value: 'files.v9', summary: 'إزالة الطلب.'}},
  script: 'init.js'
});
// [
//   'script: undeclared',
//   'regions: one to eight region names',
//   'inputs.removed: unknown value type files.v9'
// ]
```

تحقق الحزمة من صحة كل واصف قبل الإصدار. يمكن وضع الأجزاء التي تحتوي على واصف صالح فقط على الصفحة.

## حدود الشظايا

لف كل جزء في `<sf-fragment>`. يعزل **الحدّ الفاصل** فشل جزء حتى يتمكن بقية الصفحة من الاستمرار في العمل:

```html
<sf-fragment data-sf-fragment="shop.order-list" load-timeout="10000">
  <shop-order-list data-sf-endpoint="orders"></shop-order-list>
</sf-fragment>
```

تستبدل الحدود الشظية الموجودة في مكانها بحالة خطأ (`<sf-empty-state kind="error">` مع زر إعادة المحاولة) في حالة حدوث أي من الشرطين:

- يفشل المكوّن الذكي داخل الحدود أثناء التقديم. ينبعث المكوّن `sf-component-error` مع `detail: {phase, message, element}`، ويضبط `data-sf-error`، ويسجل الخطأ في وحدة التحكم.
- العنصر المخصص الأول داخل الحدود، والذي يمثل جزء، لا يزال غير محدد بعد `load-timeout` ميلي ثانية (10000 افتراضيا).

إزالة جزء فشل قطع طرقها والمستمعين. أجزاء أخرى وطرقها تواصل العمل. الحدود يحدد `data-sf-fragment-state="error"` وتنبعث `sf-fragment-error` مع `detail: {fragment, phase, message}`. هنا `fragment` هو قيمة `data-sf-fragment` و `phase` هو `render` أو `load`. إعادة محاولة ترميز جزء الأصلي، يعيد تشغيل جزء، ويصدر `sf-fragment-retry` مع `detail: {fragment}`. عنوان الخطأ يستخدم لغة الصفحة.

## الحالاتة والوصول وعناوين URL

- **خمس حالات.** مثل المكوّنات الذكية الأخرى، يدعم جزء التحميل، المأهولة بالسكان، فارغة، لا وصول، وحالات الخطأ. أثناء التحميل، يعرض [الهيكل المؤقّت](/ar/guide/smart-components/first-paint/#الهيكل-المؤقّت) في منطقته.
- **عزل الأعطال.** إذا فشل جزء في التحميل أو التصيير، يعرض [الحدود](#حدود-الشظايا) خطأ وإجراء إعادة المحاولة في مكانه.
- **فحص الوصول قبل وضع المكوّن.** إذا كان المستخدم يفتقر إلى الإذن المذكور في `operation`، احذف الجزء أو أظهر حالة عدم الوصول إليه. إخفاء عناصر التحكم للإجراءات التي سيرفضها المضيف.
- **حفظ الحالة في عنوان URL.** تخزين قابلة للمشاركة أو قابلة للاسترداد، مثل المجلد الحالي أو الفلتر أو السجل المحدد، تحت المفاتيح في `url_state`. ينتمي كل مفتاح إلى جزء واحد على الصفحة.
- **ترك منطقة.** عندما يحل [الملاحة في المنطقة](/ar/guide/layouts/building/region-navigation/) محل منطقة، فإن الأجزاء الصادرة منها تقطع وتطلق مساراتها ومستمعيها ومؤقتاتها.

## الميزانيات والإصدارات

تقيس فحصات الحزمة كل جزء مقابل الميزانية في واصفها. تجاوز الميزانية يفشل الاختيار. تقوم المنطقة بتحميل الموارد التي تتطلبها شظاياها وتعيد استخدام الموارد الموجودة بالفعل على الصفحة.

يتبع الواصف قواعد إصدار المنفذ. يمكن للإصدار الثانوي إضافة مدخلات أو مدخلات أو مفاتيح URL اختيارية. تتطلب إزالة واحد أو إعادة تسميته أو تغيير نوع القيمة إصدارًا رئيسيًا جديدًا.

## انظر أيضًا

- يصف [المكوّنات المركّبة في التخطيط](/ar/guide/layouts/building/composite-smart-component/) كيف يعمل المكوّن المركب كنوع تخطيط.
- [أنواع القيم في المسارات](/ar/guide/layouts/reference/value-types/) قوائم أنواع الدعم وقواعد الرفض.
- يشرح [التنقّل بين مناطق الصفحة](/ar/guide/layouts/building/region-navigation/) كيفية استبدال منطقة المحتوى دون تحميل الصفحة بالكامل.
- يغطي [بيانات الخادم](/ar/guide/smart-components/data/) المنفذ المضيف للشظية.
- يسرد [واجهة معيار جزء واجهة](/ar/guide/standards/map/#مقطع-الواجهة-simai-interface-fragment) متطلبات `simai.interface-fragment`.
