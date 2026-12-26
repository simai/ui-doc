---
title: "دوال عرض الحقول حسب نوع الخاصية"
description: "استخدم SF.fieldRenderers لعرض خصائص السجل وتحريرها وتصفيةها حسب النوع، وعرض خلايا الجدول، والتعامل مع التغييرات من خلال المضيف."
---

# دوال عرض الحقول حسب نوع الخاصية

خاصية السجل مثل سلسلة أو رقم أو تاريخ أو اختيار أو مرجع سجل أو ملف أو لون له عرض تقديمي ثابت عبر بطاقات التسجيل وصفوف الجدول والفلاتر. يوفر `SF.fieldRenderers` وظائف العرض لكل نوع. يوفر مكوّن الاتصال أو الصفحة (المضيف) طلبات القيم والإجابات. لا يوجد لدى مقدمي العروض مخزن بيانات أو اتصال خادم خاص بهم.

> تصف هذه الصفحة الإصدار المستخدم لبناء هذا الموقع. بموجب المعيار، تستخدم خلية العرض فقط الترميز المستند إلى الصنف. يظهر عنصر ذكي فقط أثناء التحرير، وينتظر كتابة الخلية لـ `settle`. انظر [تحرير سجل في خلية](/ar/guide/smart-components/entries/#تحرير-سجل-في-خلية).

## العارضون المتوفرون

يدعم كل نوع من أنواع العقارات ما يصل إلى أربعة أوضاع:

- يعرض **العرض** قيمة للقراءة فقط على بطاقة قياسية.
- يوفر **التحرير** تحكمًا في النموذج لتغيير القيمة.
- يعرض **الخلية** قيمة في صف جدول.
- يوفر **عامل التصفية** عنصر تحكم للتصفية بواسطة هذا الخاصية.

يستخدم `<sf-view-table>` الخلايا ومرشحات الترشيح. تستخدم بطاقة السجل، `<sf-view-properties>`، عارضات العرض والتحرير. كلاهما ينتمي إلى مجموعة `view`. انظر [الجدول](/ar/sets/view/table/) و [بطاقة السجلّ](/ar/sets/view/properties/). يمكن للصفحة استدعاء نفس الوظائف مباشرة.

تتوفر أجهزة العرض في `window.SF.fieldRenderers`.

| عضو | الغرض |
|:---|:---|
| `renderViewField(field, value, host, options)` | اعرض القالب |
| `renderEditField(field, value, host, options)` | تحرير قالب |
| `renderCellField(field, value, host)` | محتوى خلية الجدول |
| `renderFilterField(field, host)` | قالب التحكم تصفية |
| `FILTER_RENDERERS` | وظائف التصفية مُفَوَّقة حسب نوع الخاصية واسم التحكم بالمرشح |
| `dateTime` | المساعدون في الوقت/التاريخ والوقت: `split`، `compose`، `normalizeTime`، `splitTime`، و`composeTime` |
| `registry` | أنواع الممتلكات مع قوالبها والمعلمات والأوضاع |

## عندما تكون العارضات متاحة

لا تحتوي مجموعة العارض على علامة لتشغيل التحميل من ترميز الصفحة. تقوم مجموعة `view` بتجميع نسخة مع كل من `<sf-view-table>` و `<sf-view>` و `<sf-view-properties>`. يوفر الإصدار أيضًا `smart/field-renderers/js/field-renderers.js` تحت مسار قاعدة المكوّن الذكي، `SF.Loader.smartPath`.

`SF.whenFieldRenderers()` ترجع وعداً يحل للمجموعة. إذا كانت المجموعة مفقودة، تقوم الدالة بتحميل الملف المستقل مرة واحدة، باستخدام لاحقة `.min.js` عند تمكين `SF.Loader.minified`. أيهما توفر الحزمة إرسالات مجموعة `sf-field-renderers-ready` على `document`، حل الوعد. هذا يعالج كل من تحميل البرنامج النصي والاستعداد:

```js
const set = await SF.whenFieldRenderers();
```

`SF.whenFieldRenderers` متوفر بعد بدء تشغيل Loader. يجب أن تكون البرامج النصية التي تعمل في وقت سابق هي `await SF.ready` أولاً.

ينتظر الوعد أيضًا سلاسل العارض في لغة الصفحة، حتى `SF_BOOT_CONFIG.languageWait` ميلي ثانية (800 افتراضيًا). حتى وصول تلك السلاسل، اكتب تسميات القالب في `registry` (بما في ذلك `label.ru`) وقم بإرجاع النص الإنجليزي. إذا قامت صفحتك بنسخ التسميات إلى ترميزها الخاص، فقم بالعرض بعد `await SF.whenFieldRenderers()` ثم العرض مرة أخرى إذا وصلت السلاسل لاحقًا. اشترك مع `SF.language.onChange(listener)` لتلقي كل تغيير في سلاسل الصفحة.

## واصف الحقل

الوسيطة الأولى هي كائن عادي، `field`. يستخدم العارض أول مفتاح نوع محدد بهذا الترتيب: `propertyType`، `type`، `dataType`. تقوم المرشحات بالتحقق من `filter.control` أولاً والعودة إلى البحث عن النص إذا لم يكن هناك نوع متاح.

| مفتاح | السلوك |
|:---|:---|
| `key` | اسم الحقل. يتلقى التحكم في النموذج `name="sf_field_<key>"` ويتلقى المرشح `sf_filter_<key>`. |
| `label` | يوفر `aria-label` أو `label` أو علامة اللون للتحكم في التحرير. |
| `template` | يختار قالب نوع محدد. الأرقام تدعم `stepper` و `scale` و `meter`. الاختيار الواحد يدعم `buttons`، الاختيار من متعدد يدعم `checklist` و `badges`، والملفات تدعم `image` و `image_card` و `image_list`. أحذفه لـ [قالب افتراضي](#أنواع-العقارات). |
| `templateParams` | تتضمن خيارات القالب `size` و `swatches` و `trueText` و `falseText` و `badge` و `language` الموضحة أدناه. |
| `options` | اختيارات مثل `{value, label}`. يحدد `color` الاختياري لون الشارة باستخدام مخطط إطار أو قيمة عرافة. يعود البحث إلى `filter.options`، ثم `constraints.options`. |
| `required` | يعيين الخاصية `required` للتحكم في التحرير للسلاسل والنصوص والأرقام والتواريخ والخيارات ومنتقي السجلات والرمز. يستخدم منطقي مطلوب مربع اختيار في نموذج مع زر حفظ ومفتاح للتغييرات الفورية (`apply: 'instant'`). لا يمكن مسح اللون المطلوب. |
| `readonly` | مع `true`، `renderEditField` إرجاع طريقة العرض لأي نوع. |
| `unit` | الوحدة المعروضة بعد رقم في وضع العرض. |
| `placeholder` | تلميح في سلسلة فارغة، نص، وحقول تسجيل وقوائم المنسدلة فارغة أحادية أو متعددة الاختيار. |
| `mask` | نمط لسلسلة بسيطة، مدعومة بمنفذ عرض قياسي 1.16.0. انظر `mask-pattern` في [المدخلات.](/ar/smart/forms/inputs/). تتجاهلها أنواع `phone` و `password`. |
| `nullable` | عندما `false`، سلسلة ملثمين مسح إرجاع `""`. |
| `templateParams.size` | خطوة الحجم لقالب الاختيار `buttons`: `1/2` أو `1` أو `2`. الافتراضيات لحجم اللوحة. |
| `searchPlaceholder` | ابحث عن تلميح في منتقي السجلات. |
| `multiple` | يسمح ملفات متعددة في حقل ملف. |
| `accept`, `formats`, `uploadText`, `uploadHint`, `uploadSupportingText` | ملف قطرة قيود المنطقة والنص. |
| `templateParams.swatches` | لوحة تستخدم لتحرير شاشات وخيارات التصفية. |
| `inheritedValue` | لون السمة لاستخدامه حتى يتم تحديد لون محلي. |
| `templateParams.trueText`, `templateParams.falseText` | نعم / لا تسميات لحقل منطقي. متوفر أيضًا كـ `labels.true` و `labels.false`. |
| `templateParams.badge` | ظهور شارة في طريقة عرض أو خلية. الافتراضيات إلى `tonal`. لخيارات الاختيار، يعرض `true` شارة ويعرض `false` نقطة ملونة. |
| `templateParams.language` | لغة الكود لـ `include`، مكشوفة مثل `data-language`. |
| `filter` | خيارات التصفية: `control`، `operators`، `defaultOperator`، `options`، و `searchable`. |

العضو الوحيد الذي يقرأه العارضون من `constraints` هو `constraints.options`.

## القيم حسب النوع

الوسيطة الثانية هي قيمة الحقل. يمكنك لف المقياس القياسي كـ `{value, text}`، حيث يحمل `value` البيانات و `text` هو التمثيل المنسق للمضيف المعروض في وضع العرض. يحتاج المقياس الرقمي إلى `value` الأساسي.

| النوع | القيمة |
|:---|:---|
| `string`, `text`, `include` | سلسلة |
| `email` | عنوان البريد الإلكتروني مثل `name@example.com`. تعرض المشاهدات والخلايا رابط `mailto:`. |
| `password` | `{set: true}` أو `{set: false}`. المضيف لا يورد كلمة المرور المخزنة. |
| `number` | عدد أو سلسلة عشرية مثل `"1500.50"`. يتوقع قالب `scale` 0 — 100 ويعرض قيمًا أخرى كنص. |
| `date` | `YYYY-MM-DD` أو سلسلة تاريخ/وقت. تحرير اليوم يحفظ الوقت. |
| `datetime` | تاريخ ووقت ISO 8601 مثل `2026-11-15T10:30:00`، مع ثوان اختيارية، ثواني كسور، ومنطقة زمنية. يقبل أيضا `YYYY-MM-DD` وحده. |
| `time` | الوقت من اليوم في شكل `hh:mm`، أو `hh:mm:ss` مع ثوان كسور اختيارية عندما يخزن المضيف ثواني. |
| `boolean` | `true` أو `false`. القيمة المفقودة تعني غير محدد. |
| `choice` | قيمة واحدة من `options` |
| `choices` | مصفوفة القيم من `options`. في خلية `badges`، قد يكون كل عنصر `{value, text}`. |
| `user` | `{value, label, avatarText, href}` |
| `record`, `relation` | `{value, label, href}`. تشمل `href` فقط لسجل يمكن للمستخدم فتح. |
| `lookup` | `{value, label}`، أو مجموعة من هذه الكائنات مع `multiple`. لا يوجد هدف الملاحة القيمة. |
| `file` | `{label, mime, href, size}` أو مجموعة من هذه الكائنات. يقبل `name` لـ `label` و `mimeType` لـ `mime`. تتطلب الخلايا `label`. |
| `color` | سلسلة الألوان مثل `#1d4ed8` |

العرض العرض أسماء للأشخاص والسجلات. العارضون لا حل معرفات للأسماء.

تتعامل مجموعة `view` (`sf-view-properties` و `sf-view-flow`) مع عرض وتحرير `money` و `percent` و `items` و `complex` و `ru.requisites`. يتعامل مقدمو الحقل فقط مع خلاياهم ومرشحاتهم. تأخذ الأموال `{amount, currency}` أو مجرد مبلغ إذا تم تحديد `currency`. تتضمن أمثلة القيم المنسقة " — 1,500.50" مقابل المال، "12.5٪" بالنسبة المئوية، و "3 صفوف" لعدد الصفوف. تصل المبالغ الخيطية كعدد.

## قيم الإرجاع

الدالة `renderViewField(field, value, host, options)` ترجع قالب Lit، أو `SF.nothing` عندما لا يكون هناك شيء للعرض، أو `null` عندما لا يكون للنوع طريقة عرض. الوسيطة `host` اختيارية.

`renderEditField(field, value, host, options)` ترجع قالب Lit، أو `null` إذا لم يكن للنوع محرر أو كان المضيف يفتقر إلى `setFieldValue`. بالنسبة إلى `readonly: true`، فإنه يعيد قالب العرض. يقوم منتقي السجلات (`user` و `record` و `relation`) بإرجاع `null` ما لم يقم المضيف بتزويد كل من `getFieldOptionsPage` و `loadFieldOptions`. كما أنه يعيد `null` إذا استجاب المضيف مع `status: 'unsupported'`.

استخدم `SF.render(template, container)` لعرض قالب في حاوية صفحة. يقوم `options.size` بتعيين خطوة حجم التحكم إلى `'1/2'` أو `'1'` الافتراضي. في طريقة العرض، فإنه يحدد `line` للشارات والروابط والأفاتار.

في طريقة عرض `choices`، تحصل كل قيمة على عرض `<sf-tag>` بما يكفي للنص. تلتف العلامات على الأسطر اللاحقة، لذلك تظل حتى مائة قيمة قابلة للقراءة في عمود ضيق. لا يمكن أن ينهار العرض قائمة طويلة. على بطاقة السجل، يعمل الحقل نفسه كزر لتحرير مجموعته، ولا يمكن أن يحتوي الزر على عنصر تحكم آخر.

يستخدم محرر `choices` قائمة منسدلة متعددة التحديد لما يصل إلى 12 خيارًا. في 13 أو أكثر، يستخدم مربعات الاختيار في عمودين عندما تسمح المساحة وواحد آخر. هذا يبقي التحديدات مرئية ويتجنب التمرير المتداخل. لتجاوز الافتراضي في أي طول قائمة، استخدم `template: 'checklist'` أو `template: 'dropdown'`.

ألف `datetime` محرر يستخدم واحد [منتقي التاريخ](/ar/smart/forms/datepicker/), `<sf-input-date mode="datetime">`، مع إدخال الوقت تحت التقويم. يقبل الإدخال مثل "11/15/2026 10:30"، يستخدم نفس حجم الحقول الأخرى، ويأخذ اسمه الذي يمكن الوصول إليه من تسمية الحقل. أ `time` محرر يستخدم نفس العنصر مع `mode="time"`، تظهر فقط إدخال الوقت (على سبيل المثال، "10:30"). مجموعة `min` و `max` إلى تواريخ ISO أو قيم التاريخ / الوقت لـ `datetime`أو، أو `hh:mm` من أجل `time`. مجموعة `step` إلى فاصل زمني دقيق من 1 إلى 60.

- حقل لم يمس يرسل شيئا.
- يحافظ تغيير اليوم على الوقت المخزن، بما في ذلك الثواني والمنطقة الزمنية. ويحافظ تغيير الوقت على المنطقة. ولا تحتوي القيمة الجديدة على منطقة وتمثل التوقيت المحلي للمضيف. وفي الوقت الحالي، يؤدي الاحتفاظ بنفس الدقيقة إلى إرجاع النص الأصلي. كما تحافظ دقيقة جديدة على تنسيق التخزين، مثل `hh:mm:00` عندما يخزن المضيف الثواني.
- مسح الحقل يرسل `null`. استعادة القيمة الأصلية يرسل `undefined`، مشيرا إلى أي تغيير.
- يقبل عنصر التحكم القيم الكاملة فقط. يتضمن اليوم دائمًا وقتًا. إذا تعذر تحليل النص المكتوب، يستعيد الحقل القيمة السابقة. القيم غير المكتملة لا تصل أبدًا إلى المضيف.

يمكن للمضيف الذي يقدم حقله الخاص استخدام نفس مساعدي `SF.fieldRenderers.dateTime`.

| وظيفة | السلوك |
|:---|:---|
| `split(value)` | إرجاع `{date, time, rest, zone, known}`. مع `known: false`، القيمة ليست تاريخًا / وقتًا. |
| `compose(stored, {date, time})` | إرجاع `{value}` للكتابة أو `{error}` مع `dateMissing` أو `dateInvalid` أو `timeMissing` أو `timeInvalid`. |
| `normalizeTime(text)` | إرجاع `hh:mm`، سلسلة فارغة للإدخال الفارغ، أو `null` لوقت غير صالح. |
| `splitTime(value)` | يُعرّف وقتًا من اليوم حيث يُعرّف `split` تاريخًا / وقتًا. |
| `composeTime(stored, text)` | إرجاع `{value}` للكتابة (`null` مسحه) أو `{error: 'timeInvalid'}`. |

```js
const {split, compose} = SF.fieldRenderers.dateTime;
const stored = split('2026-11-15T10:30:00+03:00');
compose(stored, {date: '2026-11-16', time: '10:30'});
// {value: '2026-11-16T10:30:00+03:00'}
compose(stored, {date: '2026-11-16', time: ''});
// {error: 'timeMissing'}
```

من أجل `password`المضيف يمر فقط `{set: true}` أو `{set: false}`قيمة مفقودة أو `null` يعني غير محدد. تظهر المشاهدات والخلايا وحقول القراءة فقط "تعيين" أو "غير محدد" فقط في لغة الصفحة. يبدأ المحرر بإدخال كلمة مرور فارغة (`autocomplete="new-password"`ينطبق زر الرؤية الخاص به على النص المكتوب حديثًا ويسمي الإجراء التالي، "إظهار كلمة المرور" أو "إخفاء كلمة المرور". عند تعيين كلمة مرور بالفعل، يوضح التلميح أن كتابة كلمة مرور جديدة تحل محلها. يتجاهل الحقل `required` في هذه الحالة. تركه فارغاً يبقي كلمة المرور الموجودة. مشغلات إدخال المستخدم فقط `setFieldValue`. حفظ حقل لم يمس لا يزيل ولا يعيد إرسال كلمة المرور. هذا الحقل لا يمكن إزالة كلمة مرور موجودة.

```js
const set = await SF.whenFieldRenderers();
const changes = {};
const host = {
  setFieldValue(field, value) {
    // undefined: أفرغ المستخدم الحقل، لذا يُحذَف المفتاح عند الحفظ.
    if (value === undefined) delete changes[field.key];
    else changes[field.key] = value;
  },
};
const field = {key: 'secret', label: 'كلمة مرور التخزين', propertyType: 'password'};
SF.render(set.renderEditField(field, {set: true}, host), document.querySelector('#secret'));
```

**خيوط ملثمة** سلسلة بسيطة مع `mask` يستخدم a [المدخلات](/ar/smart/forms/inputs/) مع هذا النمط. يتلقى المضيف النص المعروض، بما في ذلك القناع الحرفي. يرسل حقل فارغ `null`أو سلسلة فارغة مع `nullable: false`. لإدخال غير مكتمل، يمرر العارض النص والمكالمات المطبوعة `setFieldError` مع رسالة تطلب من المستخدم إكمال الحقل. يعرض الحقل الخطأ عند عدم وضوحه. إذا كان المضيف يفتقر `setFieldError`، يرسل العارض `undefined` حذف المفتاح من الحفظ. إكمال الإدخال يزيل الخطأ.

**الخيارات مع `buttons` قالب.** قائمة قصيرة مثل طريقة العرض أو المستوى أو نعم / لا / ربما يستخدم a [التحكم المجزأ](/ar/smart/actions/segmented/) مع زر واحد لكل خيار. علامة التبويب يدخل عنصر التحكم. مفاتيح الأسهم تتحرك وحدد، والفضاء أو إدخال يختار. قارئات الشاشة تحديده كمجموعة الراديو. أزرار التفاف في عرض ضيق، مع الاحتفاظ بنفس نوع التحكم في كل عرض. تعيين `size` إلى أن `1/2`, `1`أو، أو `2`أو يرث حجم اللوحة. يطابق المسار زرًا من نفس الحجم بحيث يتوافق مع الحقول المجاورة. تحديد خيار رقمي مثل `2` إرجاع رقم. تحديد زر نشط مرة أخرى يزيل حقل اختياري (`null`) ويترك حقلا مطلوبا محددا. تعرض المجموعة للقراءة فقط التحديد الحالي وتمنع التغييرات. حقل معطل يعطل المجموعة بأكملها.

يقوم `renderCellField(field, value, host)` بإرجاع تنسيق المحتوى نفسه الذي يمر به المضيف إلى الجدول: سلسلة أو كائن `{component: {type, props}}` أو مجموعة من هذه. اللون والرمز يعودان قوالب Lit. تخبر نتيجة `null` الجدول بعرض القيمة كما تم توفيرها. تستخدم عناصر الخلية `line` تعيين إلى `1/2` بحيث لا يؤدي التحجيم إلى زيادة ارتفاع الصف.

`renderFilterField(field, host)` ترجع قالب تحكم المرشح. `FILTER_RENDERERS` يعرض نفس الوظائف حسب نوع الخاصية واسم التحكم: `range` و `date-range` و `multi-select` و `single-select` و `entity-multi-select` و `entity-single-select`.

## المضيف والتغييرات

لا تصدر مجموعة العارض أي أحداث من تلقاء نفسها. يستمع المحرر إلى `change` على التحكم في النموذج، بالإضافة إلى `input` للسلاسل والنصوص والأرقام والرمز، ثم يتصل بـ `host.setFieldValue(field, value)`. يقوم المضيف بتخزين القيمة ويقرر متى يتم عرضها مرة أخرى.

| النوع | تم تمرير القيمة إلى `setFieldValue` |
|:---|:---|
| `string`, `text`, `include` | سلسلة. سلاسل ملثمين تشمل حرفي قناع مرئي. |
| `email` | إزالة العنوان مع المساحة البيضاء الرئيسية والمتتبعة. إذا كان العنوان يبدو غير صالح، يعرض الحقل خطأ يطلب عنوان بريد إلكتروني. المضيفون الذين لديهم `setFieldError` يتلقون الإدخال والخطأ. المضيفون الآخرون يتلقون `undefined`. |
| `password` | كلمة المرور المكتوبة حديثا، أو `undefined` عند مسح الإدخال. |
| `number` | الرقم، أو `null` عند مسحه. إذا كانت القيمة الأصلية سلسلة أو الحقل يعلن `precision`، فإنه يعيد سلسلة عشرية مثل `"1500.50"` ويرفض المنازل العشرية الزائدة. يقوم قالب `stepper` بإرجاع القيمة الرقمية لـ [حقل الكمية](/ar/smart/forms/quantity/) مع `step` و `min` و `max`. الأماكن العشرية تأتي من `precision`، ثم `step`، افتراضيًا إلى اثنين. لا يوجد أعداد صحيحة. |
| `date` | سلسلة تاريخ، مع الاحتفاظ بالوقت السابق لقيمة التاريخ/الوقت. |
| `datetime` | سلسلة التاريخ/الوقت ISO 8601، `null` عند مسحها، أو `undefined` عند استعادتها إلى القيمة الأصلية. |
| `time` | سلسلة زمنية، `null` عند مسحها، أو `undefined` عند استعادتها إلى القيمة الأصلية. |
| `boolean` | `true` أو `false`، بالإضافة إلى `null` لحقل اختياري. |
| `choice` | قيمة الخيار. يمكن للقالب `buttons` أيضًا إرسال `null` عند الضغط على الزر النشط مرة أخرى. |
| `choices` | مجموعة من القيم. |
| `user`, `record`, `relation` | سجل محدد كـ `{value, label}` أو `null`. |
| `lookup` | الخيار المحدد `{value, label}` أو `null`. مع `multiple`، صفيف. |
| `file` | الملفات المتبقية بعد الإزالة كصفيف أو ملف واحد أو `null`. بالنسبة إلى ملف واحد مع قالب `image`، يقوم [حقل الصورة](/ar/smart/forms/image-field/) بإرجاع كائن ملف يحتوي على `File` في `file` وURL في `href` أو `null` بعد الإزالة. |
| `color` | سلسلة الألوان. |

كل طريقة استضافة اختيارية تمكن قدرة محددة.

| طريقة المضيف | الغرض |
|:---|:---|
| `formatFieldValue(field, value)` | تنسيق مخصص في طرق العرض وفي خلايا التاريخ والرقم. إرجاع سلسلة أو لا شيء. |
| `getFieldText(key)` | تجاوز سلاسل التصيير مثل "نعم" و "إعادة المحاولة" و "تحميل المزيد". |
| `setFieldError(field, message)` | يبلغ عن خطأ في الحقل عرضه العارض، مثل سلسلة غير مكتملة ملثمة. رسالة `null` تمسح الخطأ. |
| `getFieldOptionsPage(field)` | يوفر صفحة منتقي سجل كما `{items, status, nextCursor}`. |
| `loadFieldOptions(field, {cursor, search})` | اطلب الصفحة التالية أو البحث. |
| `getFieldOptionSearch(field)`, `setFieldOptionSearch(field, text)` | اقرأ أو اكتب سلسلة البحث عن منتقي السجلات. |
| `startFieldUpload(field, items)`, `getFieldUploads(field)` | تحميلات التعامل. تتطلب منطقة التحميل كلا الطريقتين. |
| `retryFieldUpload(field, index)` | جاري إعادة تحميل ملف. |

يدير مضيف المرشّح حالة مربع حوار التصفية في الجدول. استخدم `getFilterControlValue(key)` و`patchTempFilterValue(key, {value, values, operator, currency})` لقراءة القيمة وتحديثها. تحتوي القائمة `values` على القيم الملصقة في شرط `in`. في حقول المبالغ التي تدعم عدة عملات، يحدد `currency` العملة. تتبع معرّفات المعاملات نمط `snake_case`، مثل `not_empty` و`last_days` و`next_days`. استخدم `getFilterOperatorLabel(operator)` للحصول على تسمية المعامل، و`getVisibleFilterOptions(field)` و`renderFilterOption(field, option)` لقائمة الخيارات، و`getFilterOptionSearch(key)` و`patchTempFilterOptionSearch(key, search)` للبحث في الخيارات، و`getEndpointFilterPage(field)` و`loadEndpointFilterPage(field, cursor, search)` لجلب الخيارات من الخادم. يحدّد `host.size` درجة حجم عناصر تحكم المرشّح.

## استدعاء العارضين

### قيمة للقراءة فقط

```js
const set = await SF.whenFieldRenderers();
const field = {key: 'weight', label: 'الوزن', propertyType: 'number', unit: 'kg'};
SF.render(set.renderViewField(field, 2.5), document.querySelector('#weight'));
```

### حقل قابل للتحرير

```js
const values = {title: 'SIMAI: المدفوعات'};
const host = {
  setFieldValue(field, value) {
    values[field.key] = value;
  },
};
const field = {key: 'title', label: 'العنوان', propertyType: 'string', required: true};
SF.render(set.renderEditField(field, values.title, host, {size: '1/2'}), document.querySelector('#title'));
```

### خلية الجدول

```js
const status = {key: 'status', propertyType: 'choice', options: [
  {value: 'live', label: 'منشور', color: 'success'},
]};
set.renderCellField(status, 'live');
// {component: {type: 'badge', props: {line: '1/2', text: 'منشور', appearance: 'tonal', scheme: 'success'}}}
```

### مثال للعرض، التحرير، وتقديم الخلية

تعرض الصفحة العارضين من خلال `SF.whenFieldRenderers()`، وتعرض أربعة حقول للقراءة فقط وحقلين قابلين للتحرير، ثم تعرض القيم التي تلقاها المضيف ومحتوى الخلية أدناه.

:::example {id="guide/field-renderers/overview" label="معاينة"}
:::

انظر [نوع العقار معرض الصور](/ar/guide/smart-components/property-types/) لكل نوع والقالب في وضع العرض والتحرير.

## أنواع العقارات

الجدول يأتي من سجل الإصدار، نفس القائمة المتاحة لصفحة من خلال `SF.fieldRenderers.registry`. توليده مع `node scripts/build-property-types-reference.mjs`. سوف تختلف التعديلات اليدوية عن الإصدار عند تشغيل الاختيار.

**العرض** و **التحرير** تشير إلى ما إذا كان النوع لديه عرض خاص به والتحكم في التعديل. تحت **الخلية** و **عامل التصفية**، "مخصص" يعني أن النوع يحتوي على وظيفة مخصصة. مع "نص"، تعرض الخلية القيمة كما تم توفيرها أو يستخدم المرشح البحث عن النص.

| النوع | الاسم | قوالب قوالب | معلمات | عرض | حرّر | خلية | فلتر |
|:---|:---|:---|:---|:---|:---|:---|:---|
| `string` | سلسلة | `input` — إدخال النص (افتراضي) | `placeholder`, `mask`, `nullable`, `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `phone` | الهاتف | `phone_input` — إدخال الهاتف مع رمز البلد (افتراضي) | `defaultCountry`, `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `password` | كلمة المرور | `input` — إدخال كلمة المرور (افتراضي) | `placeholder`, `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `url` | URL | `input` — URL المدخلات (الافتراضي) | `placeholder`, `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `email` | البريد الإلكتروني | `input` — إدخال البريد الإلكتروني (افتراضي) | `placeholder`, `autocomplete`, `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `link` | رابط مع نص | `link` — وصلة (افتراضي) | `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `ru.inn` | هوية دافع الضرائب الروسي | `input` — المدخلات الرقمية (الافتراضي) | `holder`, `placeholder`, `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `text` | نص | `textarea` — إدخال نص متعدد الأسطر (افتراضي) | `placeholder`, `required`, `readonly` | نعم | نعم | نص | مخصص |
| `html` | نص غني | محرر `editor` — (افتراضي) | `placeholder`, `required`, `readonly` | نعم | نعم | مخصص | نص |
| `number` | الرقم | `input` — عدد المدخلات (افتراضي)، `stepper` — ناقص وأزرار زائد، `scale` — مستوى مقياس، `meter` — كسر الحد | `decimals`, `unit`, `min`, `max`, `step`, `precision`, `low`, `high`, `optimum`, `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `date` | التاريخ | `datepicker` — تاريخ الإدخال مع التقويم (افتراضي) | `min`, `max`, `format`, `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `datetime` | التاريخ والوقت | `datepicker` — إدخال التاريخ والوقت (افتراضي) | `min`, `max`, `step`, `format`, `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `time` | الوقت | `timepicker` — إدخال الوقت (افتراضي) | `min`, `max`, `step`, `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `boolean` | بوليان | `switch` — التبديل (افتراضي)، `checkbox` — خانة الاختيار، `buttons` — نعم / لا أزرار | `trueText`, `falseText`, `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `choice` | خيار واحد | `dropdown` — المنسدلة (الافتراضي)، `buttons` — أزرار | `options`, `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `choices` | اختيار متعدد | `dropdown` — إسقاط (افتراضي)، `checklist` — خانات الاختيار، شارات `badges` — | `options`, `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `user` | المستخدم | `reference_picker` — منتقي الموظفين (افتراضي) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `record` | سجل | `reference_picker` — سجل منتقي (افتراضي) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `relation` | العلاقة مع | `reference_picker` — سجل منتقي (افتراضي) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `lookup` | بحث عن | `source_picker` — منتقي البحث (افتراضي) | `options`, `multiple`, `placeholder`, `searchPlaceholder`, `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `file` | ملف | `upload` — تحميل الملف (افتراضي), `image` — صورة, `image_card` — بطاقة الصورة, `image_list` — قائمة الصور | `accept`, `multiple`, `formats`, `uploadText`, `uploadSupportingText`, `uploadHint`, `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `color` | اللون | `color_picker` — منتقي اللون (افتراضي) | `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `include` | الشيفرة | `script` — الرمز (الافتراضي) | `required`, `readonly` | نعم | نعم | مخصص | نص |
| `money` | المال | `money_input` — المبلغ بالعملة (الافتراضي) | `currency`, `currencies`, `currencyDisplay`, `min`, `max`, `placeholder`, `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `percent` | النسبة المئوية | `input` — عدد المدخلات (افتراضي)، `stepper` — ناقص وأزرار زائد، `scale` — مستوى مقياس، `meter` — كسر الحد | `decimals`, `min`, `max`, `step`, `precision`, `placeholder`, `required`, `readonly` | نعم | نعم | مخصص | مخصص |
| `items` | صفوف | `rows` — جدول الصفوف (افتراضي) | `columns`, `minRows`, `maxRows`, `required`, `readonly` | لا | لا | مخصص | مخصص |
| `complex` | مركب | `parts` — أجزاء (افتراضي) | `parts`, `required`, `readonly` | لا | لا | نص | نص |
| `ru.requisites` | تفاصيل التسجيل | `requisites` — تفاصيل التسجيل كتلة (افتراضي) | `parts`, `required`, `readonly` | لا | لا | نص | نص |
