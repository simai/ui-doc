---
title: "كتل مخصّصة"
description: "استخدم قالب حزمة تأليف الكتل ومولّدها وأداة التحقق لإنشاء نوع عقدة يعمل في الصفحات والتخطيطات إلى جانب أنواع SIMAI Framework."
---

# إنشاء كتلة مخصّصة

الكتلة عنصر يُدرجه مؤلف المحتوى في الصفحة من المحرّر، مثل عنوان أو بطاقة أو مجموعة أعمدة أو جدول. يمكنك توسيع كتالوج SIMAI Framework بكتل من تطويرك. تظهر كل كتلة في المحرّر إلى جانب الكتل المضمّنة، بخياراتها ومعاملاتها وبياناتها. يشرح هذا الدليل كيفية تطويرها.

تُقصد **بالكتلة** هنا عقدة من نوع Composition مخصّص تنشئه بحزمة تأليف الكتل. يمكن إدراجها في صفحة بالملف التعريفي `structured-content` أو في تخطيط بالملف `ui-layout`. يعرضها `SF.Composition.render` وتحرّرها الأدوات نفسها التي تتعامل مع الأنواع المضمّنة. ويستخدم دليل التخطيطات كلمة «كتلة» أيضًا للإشارة إلى قالب Recipe يُجمّع من عقد موجودة ولا يملك ملف تعريف مستقلًا. انظر [الكتلة في التخطيط](/ar/guide/layouts/building/block/).

تتكوّن الكتلة من أربعة أجزاء تستخدم تنسيقات SIMAI Framework القائمة:

- **ملف تعريف النوع** (`simai.composition.type-manifest`، الإصدار 1 من المخطط) يحدّد الاسم والبيانات والمعاملات والفتحات ودالة التصيير والموارد. انظر [ملف تعريف النوع](/ar/guide/layouts/reference/type-manifest/).
- **ملف تعريف المحرّر** (`simai.composition.editor-manifest`، الإصدار 1) يعرّف حقول نموذج المعاملات.
- **دالة التصيير** يسجّلها التطبيق المضيف لتحويل العقدة إلى HTML.
- **حالات اختبار المطابقة** (`simai.composition.structured-content-conformance-case`، الإصدار 1) تضم مستندات تحتوي على الكتلة ومخرجاتها المتوقعة.

ستجد في مجلد [`kits/block/`](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/kits/block) في مستودع SIMAI Framework قالب البداية والمولّد وأداة التحقق التي تشغّلها على كتلتك. يشير الرابط إلى مصدر الإصدار `ui-1ed6b6c9a040` المعتمد في هذا التوثيق. تقع الأدوات خارج مجلد المصدر `src/`، وتبقى خارج حزمة التوزيع ولا تغيّر إصدارات الوحدات.

أنشئت الكتلتان `sample.quote` و`sample.cards` بالكامل بهذه الأدوات. تعرض الأولى اقتباسًا واسم صاحبه، وتبيّن الثانية كيفية بناء كتلة لها بيانات وموضع في الكتالوج وخيارات ومعاملات تخطيط وفتحة مسمّاة وربط بالمضيف. مصدرهما في `src/core/kits/block/`. ويأتي المثالان كاملين في حزمة `@simai-studio/ui` تحت `distr/core/kits/block/sample-quote/` و`distr/core/kits/block/sample-cards/`. يمكن للمضيف تحميلهما من CDN، مثل `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/kits/block/sample-quote/type.json`.

## البدء السريع

```bash
node kits/block/new.mjs acme.price-card ../acme-blocks/price-card
node kits/block/check.mjs ../acme-blocks/price-card --update
node kits/block/check.mjs ../acme-blocks/price-card
```

ينشئ الأمر الأول الكتلة من القالب. عدّل بعده `type.json` و`editor.json` و`words.json` و`renderer.mjs` و`style.css` والملفات في `cases/`. يسجّل الأمر الثاني المخرجات الحالية للكتلة في حالات المطابقة. راجع الفروق الناتجة، ثم شغّل الأمر الثالث للتحقق.

تستخدم الأداة افتراضيًا ملفات `src/` في نسخة المستودع الحالية. لاختبار بناء آخر من SIMAI Framework، مرّر مساره عبر `--framework <directory>`، مثل `--framework ../ui/distr` لحزمة الإصدار. أضف `--json` للحصول على التقرير بصيغة JSON.

## ملفات الكتلة

| الملف | التنسيق | المحتوى |
|:---|:---|:---|
| `type.json` | `simai.composition.type-manifest` v1 | الاسم والإصدار والفئة والوضع والملفات التعريفية و`data_schema` و`props_schema` والفتحات ودالة التصيير والموارد |
| `editor.json` | `simai.composition.editor-manifest` v1 | حقل لكل معامل |
| `words.json` | `simai.composition.editor-words` v1 | تسميات الحقول لكل لغة |
| `renderer.mjs` | وحدة ES | `export default ({node, slots, locale}) => html` |
| `style.css` | CSS | ورقة أنماط خاصة بالكتلة، تُعلَن ضمن مواردها |
| `cases/*.json` | `simai.composition.structured-content-conformance-case` v1 | المستند ومخرجات تصييره المتوقعة |

## نطاقات الأسماء

يتكوّن اسم النوع من جزأين أو أكثر بأحرف لاتينية صغيرة، مثل `<owner>.<name>`. يشير الجزء الأول إلى الجهة المالكة:

- `content.*` لأنواع المحتوى في SIMAI Framework. انظر [أنواع المحتوى](/ar/guide/layouts/content-and-data/content-types/).
- `layout.*` لأنواع التخطيط في SIMAI Framework.
- `smart.*` لمكوّنات SIMAI Framework الذكية المستخدمة في Composition.
- `<product>.*` للأنواع التي يملكها منتج آخر، مثل `acme.price-card` و`sample.quote`.

اختر نطاق منتجك واسمًا متاحًا. ترفض الأداة نطاقات SIMAI Framework المحجوزة (`type_namespace_reserved`) والأسماء المسجّلة مسبقًا (`type_taken`). يحدد النطاق مالك الاسم، بينما تحدد `category` (مثل `content` أو `layout`) و`profiles` مواضع استخدامه. فمثلًا، تقبل أي فتحة محتوى كتلة تحمل `category: "content"`. أدرج `structured-content` في `profiles`، وأضف `ui-layout` إذا جاز إدراج الكتلة في التخطيطات أيضًا.

## البيانات والمعاملات ونموذج التحرير

تمثّل العقدة استدعاءً للنوع: تحتوي `data` على المحتوى، وتضبط `props` المعاملات.

```json
{"id": "q", "type": "sample.quote", "data": {"author": "Ada Lovelace"}, "props": {"align": "center"},
 "slots": {"default": [{"id": "q1", "type": "content.paragraph", "data": {"content": [{"type": "text", "value": "..."}]}}]}}
```

عرّف `data_schema` و`props_schema` ككائنين مغلقين باستخدام `type: "object"` و`additionalProperties: false`. يقرأ مدقّق Composition الكلمات التالية: `type` و`const` و`enum` و`oneOf` و`minLength` و`maxLength` و`pattern` و`minimum` و`maximum` و`minItems` و`maxItems` و`uniqueItems` و`items` و`required` و`properties` و`additionalProperties: false`. ويستخدم `title` و`description` و`default` للتوضيح. يتجاهل مدقّق Composition الكلمات الأخرى مثل `format` و`$ref` و`anyOf`، وقد يسمح ذلك بمرور مستند قصد مؤلف المخطط رفضه. لذلك ترفض أداة الحزمة تلك الكلمات بالرمز `schema_keyword_unsupported`. وتظل المفاتيح المحظورة في تنسيق المستند، مثل `html` و`script` و`class` و`token` و`password`، محظورة في الكتلة أيضًا (`schema_key_forbidden`).

عندما يساوي المعامل قيمته الافتراضية، يُحذف من البيانات المحفوظة. تُعرّف القيمة الافتراضية في حقل ملف تعريف المحرّر، ويعرض المصيّر النتيجة نفسها عند غياب المفتاح.

### ملف تعريف المحرّر

عرّف حقلًا لكل معامل ولكل مفتاح بيانات إلزامي ذي قيمة مفردة. بذلك يستطيع النموذج إنشاء كتلة مكتملة اعتمادًا على ملف تعريف المحرّر وحده. ويشير `form_required_field_missing` إلى غياب حقل مطلوب.

```json
{"key": "align", "plane": "props", "target": "align", "property": {"type": "string", "version": 2},
 "constraints": {"min_length": 1, "max_length": 16}, "group": "basic", "visibility": "visible",
 "choices": ["start", "center"], "default": "start",
 "label_key": "sample.quote.align", "help_key": "sample.quote.align_help",
 "capability_hints": ["composition.props.align"], "permission_hints": ["composition.node.update"], "owner": "sample/quote"}
```

يربط `type_version` قائمة الحقول بإصدار محدد من النوع. يحدّد تعريف الخاصية `property` ووجود `choices` أحد أشكال الحقول المتاحة:

| نوع الحقل | `property` | `choices` | ما يظهر في النموذج |
|:---|:---|:---|:---|
| اختيار | `string` إصدار 1 أو 2 | مطلوبة | قائمة خيارات |
| عدد صحيح | `integer` إصدار 1 | غائبة؛ يلزم `min` و`max` | حقل رقمي |
| نص | `string` إصدار 2 | غائبة؛ يلزم `max_length` بحد أقصى 2000 | حقل نصي |
| تبديل | `boolean` إصدار 1 | غائبة | مفتاح تبديل؛ تُحذف القيمة `false` عند الحفظ |

للحقل مفتاحان اختياريان:

- `property.format: "media"`: في الحقل عنوان يستطيع المضيف ملأه من
  مخزنه: يعطي الرفع مرجعًا `media:<id>`. العنوان العادي في هذا الحقل صحيح
  أيضًا. هكذا أُعلن `src` لدى `content.figure` و`content.media` و`href` لدى
  `content.file`.
- `each: "column"`: القيمة لكل عمود في الجدول: مصفوفة فيها إدخال لكل عمود من
  الحقل الجدولي في الكتلة، وكل إدخال من نوع الحقل. لا يمكن ذلك إلا للاختيار
  والعدد الصحيح (وإلا `editor_each_kind`)، ويجب أن يكون الحقل الجدولي بجواره
  لا أن يكون هو الحقل نفسه (`editor_each_no_table`). يُعدَّل هذا الحقل مع
  الجدول: ليس له حقل نموذج احتياطي. وتُقبل القيمة الواحدة بدل المصفوفة وتُقرأ
  على أنها هذه القيمة لكل عمود.

عيّن `owner` على مالك الكتلة بصيغة `<product>/<name>`. وتعود الحقول المضمّنة إلى `simai/framework`؛ تشير `editor_owner_foreign` إلى مالك غير صحيح. يستخدم ملف التعريف مفاتيح ترجمة للتسميات. يوفّر `words.json` لكل لغة قيم `label_key` و`help_key`، وقيمة `<label_key>.<choice>` لكل خيار. يسجّلها المضيف بالطريقة نفسها التي يسجّل بها كلمات أي مكوّن. يعرض المثال تسجيل الكلمات الروسية المتوفرة في ملف الكتلة:

```js
SF.language.register('sample.quote', 'ru', words.words.ru);
```

تبني الأداة نموذجًا لكل عقدة من نوع الكتلة في حالات المطابقة، باستدعاء `projectEditorFields` ثم `renderFieldFallback` لكل حقل. وتجرّب في المستند كل خيار متاح، ووضعي مفتاح التبديل، وأصغر عدد صحيح وأكبره. يجب أن يظل المستند صالحًا بعد كل تعيين. يكشف `form_value_breaks_document` مثلًا عن خيار يعرضه النموذج ويرفضه مخطط النوع.

## تسجيل دالة التصيير

يشير `renderer: {"kind": "registered", "name": "sample.quote"}` إلى أن المضيف يوفّر دالة التصيير. أضف النوع إلى الأنواع المضمّنة وسجّل الدالة بالاسم المعلن:

```js
import type from './sample-quote/type.json' with {type: 'json'};
import drawQuote from './sample-quote/renderer.mjs';

const registry = SF.Composition.extendRegistry([type], {[type.renderer.name]: drawQuote});
const {html, assets, diagnostics} = await SF.Composition.render(document, {registry});
```

يحتفظ `extendRegistry` بأنواع SIMAI Framework المضمّنة. أما `createRegistry(list)` فيتعامل مع القائمة المعطاة بوصفها السجل الكامل. انظر [النوع المخصّص](/ar/guide/layouts/reference/custom-type/). ويمكن تنفيذ الاستدعاء نفسه على الخادم: دالة التصيير وحدة عادية، وبيئة Composition متاحة في Node عبر `core/js/composition/index.mjs` في حزمة التوزيع.

تتلقى الدالة `{node, slots, locale, context, manifest, resolvedBindings}` وتعيد سلسلة نصية أو وعدًا يُحلّ إلى سلسلة:

- `node` هي العقدة كما حُفظت في المستند بعد التحقق منها. تعامل معها للقراءة فقط؛ ترصد الأداة أي تعديل لها في كل استدعاء (`renderer_mutates_node`).
- يحتوي `slots.<name>` على HTML للعقد الأبناء بعد تصيير كل منها بدالتها. أما `slots.<name>List` فيوفّر سلسلة مستقلة لكل عقدة ابن. يجب إدراج كل فتحة معلنة في النوع داخل HTML الناتج (`renderer_slot_dropped`).
- `locale` هي لغة المستند، وقيمتها الافتراضية `en`.
- ضع `data-sf-composition-id="<node-id>"` مرة واحدة على العنصر الخارجي (`renderer_node_id_missing`). تستخدمه محررات التخطيط والنص وميزة السحب والإفلات للعثور على العقدة في الصفحة المعروضة.

إذا لم تُسجّل دالة التصيير فلا يظهر شيء في موضع الكتلة، ويعيد `render` التشخيص `renderer_unavailable` في `node:<id>`. تبدأ الأداة بهذه الحالة كي تكشف مبكرًا اسمًا تستخدمه دالة مضمّنة (`renderer_name_taken`). ولكتلة مبنية على مكوّن ويب استخدم `"kind": "custom-element"` وضع اسم وسم العنصر في `name`. يظهر العنصر بمعاملاته في السمات ويُدرَج في قائمة `hydration` ضمن نتيجة `render`. يحمّل المضيف شيفرة العنصر ضمن الموارد.

## الفتحات والتنسيق المضمّن للنص

حدّد للفتحة عدد الأبناء المقبول والأنواع التي يمكن إدراجها. انظر [الفتحات والترتيب](/ar/guide/layouts/building/slots/).

```json
"slots": {"default": {"min": 1, "max": 20, "types": ["content.paragraph"]}}
```

تسرد `types` الأنواع المقبولة، وتتيح `categories` قبول فئة كاملة من `content` أو `layout` أو `smart`. يُرفض النوع أو الفئة غير المسموح بهما عبر `slot_child_type_forbidden` و`slot_child_category_forbidden`، ويُرفض العدد الخارج عن `min` و`max` عبر `slot_cardinality`. لا تعلن الكتلة الطرفية التي لا تضم أبناء أي فتحات.

ضع النص المنسّق الذي يتضمن توكيدًا أو روابط داخل الفتحة في عقد `content.paragraph` أو أنواع محتوى أخرى. يدعم نموذج النص المضمّن في SIMAI Framework مقاطع تحمل `strong` أو `em` أو `code`، وروابط على المقاطع، ومكوّنات مضمّنة. انظر [النص المنظّم](/ar/guide/layouts/content-and-data/structured-text/). تخضع كل وصلة لسياسة عناوين المستند، ويرمّز مصيّر الفقرة قيمتها عند إدراجها في HTML. ويمكن للمحرّرات تعديل النص في مكانه وتحديد كل فقرة عبر `data-sf-composition-id`. بهذه الطريقة يحفظ `sample.quote` نص الاقتباس في الفتحة واسم صاحبه كقيمة بيانات بسيطة.

عند الحاجة إلى نص منسّق داخل بيانات الكتلة نفسها، يمكن استخدام مخطط النص المضمّن لنوع `content.paragraph` عبر `BUILTIN_TYPE_MANIFESTS.find(({type}) => type === 'content.paragraph').data_schema.properties.content`. يطبّق المدقّق سياسة العناوين على أنواع SIMAI Framework بحسب أسمائها. لذلك تتولى دالة تصيير النوع المخصّص التحقق من روابط بياناته وعناوينها. تختبر الأداة حقول النص المضمّن وكل حقل نصي تسمح به المخططات بعنوان من نوع `javascript:`، وترفض المخرجات التي تعرضه كرابط.

## الموارد والمعاينة الآمنة

تسرد `assets` ما تحتاج إليه الكتلة بعد تصييرها، إضافة إلى HTML. استخدم أسماء موارد SIMAI Framework نفسها التي تستخدمها الأنواع المضمّنة، مثل `component/alerts` و`utility/table-frame`، وضع ورقة الأنماط الخاصة بالكتلة في نطاقها مثل `sample/quote`. يعيد `render` موارد المستند كله، فيحمّل المضيف العناصر المدرجة فيه فقط. فمثلًا لا تُحمّل أنماط الاقتباس في صفحة تخلو منه. استخدم متغيرات SIMAI Framework العامة، مثل `--sf-primary` و`--sf-on-surface` و`--sf-space-*`، لتتكيّف الأنماط مع السمة والوضع الداكن.

يُستخدم HTML نفسه في معاينة المحرّر وفي صفحة القارئ، ولذلك تطبق دالة التصيير الضوابط الآتية:

- ترمّز المحارف الخاصة في كل قيمة (`& < > " '`).
- تتحقق من كل عنوان وفق سياسة المستند التي تسمح بالعناوين النسبية ومعرّفات الأجزاء والبروتوكولات `http:` و`https:` و`mailto:` و`tel:`.
- تستبعد عناصر `script` و`style` و`iframe` و`object` و`embed` و`form` و`base` و`meta` و`link` و`template`، وسمات `on*`، وأي قيمة في `style` تؤدي إلى تحميل مورد أو تنفيذ شيفرة.

لإضافة سلوك مثل عرض شرائح أو عدّاد، استخدم عنصرًا مخصّصًا يحمّله المضيف ضمن الموارد. تفحص الأداة مخرجات كل حالة مطابقة، ثم تفحصها مع قيم اختبار غير موثوقة في كل حقل نصي أو حقل عنوان أو نص مضمّن. تشمل رموز التشخيص `output_element_forbidden` و`output_event_handler` و`output_unsafe_url` و`output_unsafe_style`.

## الإصدارات

يحدّد `version` في `type.json` إصدار الكتلة، ويجب أن يطابقه `type_version` في `editor.json` تمامًا (`editor_type_registration_mismatch`). يخزّن المستند اسم النوع وحده. لذلك ينبغي أن تظل المستندات المحفوظة صالحة وأن تحتفظ بالمظهر نفسه مع كل إصدار لاحق يحمل الاسم نفسه. اتبع قواعد إصدارات حزمة المطابقة. انظر [الإصدارات والبصمات](/ar/guide/layouts/reference/versions/).

- **patch** لإصلاح دالة التصيير مع بقاء HTML لجميع حالات المطابقة كما هو، أو إضافة حالة مطابقة، أو تصحيح النصوص.
- **minor** لإضافة مفتاح بيانات أو معامل اختياري، أو إضافة خيار، أو رفع حد `max` لفتحة. يجب أن تستمر حالات المطابقة السابقة في النجاح كما هي.
- **major** لتغيير يرفض مستندًا محفوظًا أو يغيّر طريقة عرضه، مثل حذف مفتاح أو إعادة تسميته أو إضافة مفتاح إلزامي أو حذف خيار أو تغيير HTML لحالة موجودة. للاحتفاظ باسم النوع على المضيف ترحيل مستنداته أولًا. أو استخدم اسم نوع جديدًا واحتفظ بالقديم مسجّلًا ما دامت هناك مستندات تشير إليه.

تشير `case_html_mismatch` إلى اختلاف في HTML. إذا كان التغيير مقصودًا فحدّث الحالات عبر `--update` وارفع الإصدار. وإلا فأصلح دالة التصيير.

## التعامل مع نوع مجهول دون تغيير محتواه

عندما يواجه المضيف نوعًا لا يعرفه، يطبّق القواعد الآتية:

- يبلّغ `validate` عن `type_unknown` عند العقدة ويعدّ المستند غير صالح. لا ينتج `render` أي HTML، منعًا لعرض صفحة ناقصة.
- يعرض محرّر المحتوى السابق `sf-editor-content` العقدة المجهولة كعنصر نائب يحمل اسم النوع. يحفظ بياناتها وفتحاتها بايتًا ببايت، ولا يسمح إلا بنقلها أو حذفها كاملة. يتعامل محرّر النص مع العنصر المضمّن غير المعروف بالمثل. انظر [محرّر المحتوى](/ar/pro/editor/editor-content/).
- يتلقى المضيف تشخيصًا واضحًا عند التحقق، وتبقى بيانات النوع المجهول محفوظة.

لهذا يمكن فتح مستند على مضيف لا يملك الكتلة وحفظه مجددًا دون تغيير بياناتها. تختبر الأداة هذا السلوك في بيئة التشغيل: يجب أن يرفض المضيف الذي لا يملك الكتلة مستند المثال كاملًا (`unknown_not_refused`، `unknown_drawn`). ويُرفض النوع المجهول داخل إحدى فتحات الكتلة بالطريقة نفسها مع الاحتفاظ به كما ورد (`unknown_child_accepted`، `unknown_child_drawn`، `unknown_child_changed`). كذلك يجب أن يحافظ المصيّر على كل عقدة بايتًا ببايت (`renderer_mutates_node`).

## القالب والمولّد

ينسخ `node kits/block/new.mjs <product>.<name> <directory>` القالب `kits/block/template/`، الذي يحمل اسم `product.block-name`، إلى مجلد جديد. ويستبدل الاسم في جميع صوره: اسم النوع والمصيّر، ومفاتيح التسميات، ومالك الحقول واسم المورد (`<product>/<name>`) وأسماء الأصناف. يرفض المولّد نطاق أسماء SIMAI Framework (`block_namespace_reserved`) ويتوقف إذا كان مجلد الوجهة غير فارغ (`block_folder_not_empty`). بعد ذلك عدّل المخططات والحقول والنصوص وHTML، وأضف حالات المطابقة وشغّل أداة التحقق حتى تجتاز الكتلة جميع الفحوص.

## التحقق

يشغّل `node kits/block/check.mjs <block-directory>` خمس مجموعات فحص في بيئة Composition الخاصة بـ SIMAI Framework:

| المجموعة | ما تتحقق منه |
|:---|:---|
| `manifest` | مطابقة `type.json` للمخطط المنشور، وصحة نطاق الاسم والمخططات المغلقة وكلماتها المدعومة، والتحقق من `editor.json` عبر `validateEditorManifest` ومن أشكال الحقول |
| `renderer` | تصدير دالة من `renderer.mjs`، وعدم عرض النوع قبل التسجيل، ثم ظهوره بعد التسجيل مع `id` وفتحات الكتلة |
| `form` | وجود حقل لكل قيمة مفردة إلزامية، وبناء النموذج لكل عقدة اختبار، وبقاء المستند صالحًا لكل قيمة يقترحها النموذج، وتوافر نصوص الحقول |
| `output` | مطابقة كل حالة لعقد حزمة المطابقة من حيث `valid` وHTML والتشخيصات والموارد، وسلامة المخرجات مع بيانات المثال ومع القيم غير الموثوقة |
| `unknown` | الحفاظ على النوع المجهول وفق القواعد السابقة |

إذا تعذر تنفيذ مجموعة فحوص، تعرض الأداة `SKIP` مع السبب ولا تجتاز الكتلة الفحص. أما `WARN` فيشير إلى تحسين مطلوب، مثل معامل بلا حقل أو خيار لا تغطيه الأمثلة أو كلمة ناقصة أو غياب مثال على بيانات ينبغي أن ترفضها الكتلة.

```text
SIMAI Framework block check: sample.quote 1.1.0 (src/core/kits/block/sample-quote)
  PASS  manifest  the type and editor manifests are valid
  PASS  renderer  the renderer is registered and draws the block
  PASS  form      the parameter form builds from the editor manifest
  PASS  output    JSON to HTML gives the expected output, and the output is safe
  PASS  unknown   an unknown type stays safe, the block is kept byte for byte
BLOCK_CHECK_PASS sample.quote@1.1.0 groups=5 cases=7 warnings=0
```

رمز الخروج 0 للنجاح، و1 لفشل الفحص، و2 لتعذّر تشغيله. تشغّل اختبارات الحزمة في `tests/block-author-kit.test.mjs` الأداة على المثال والقالب ونسخ من المثال أُدخلت عليها أخطاء عمدًا.

## مواضيع ذات صلة

- [النوع المخصّص](/ar/guide/layouts/reference/custom-type/) — تسجيل النوع ودالة تصييره.
- [ملف تعريف النوع](/ar/guide/layouts/reference/type-manifest/) — حقول `simai.composition.type-manifest`.
- [التشخيصات](/ar/guide/layouts/reference/diagnostics/) — قراءة رموز أخطاء المستند.
- [حزمة تأليف الكتل على GitHub](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/kits/block) — القالب والمولّد وأداة التحقق.
- [أمثلة الكتل على GitHub](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/src/core/kits/block) — `sample.quote` و`sample.cards`.
