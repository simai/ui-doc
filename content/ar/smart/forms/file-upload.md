---
title: "رفع الملفات"
description: "اختر الملفات أو أسقطها في المنطقة واعرض تقدّم رفع كل ملف وأخطاءه في القائمة."
---

# رفع الملفات

:badge[sf-file-upload]{variant=outline scheme=on-surface size=1/2} :badge[1.6.5]{variant=outline scheme=on-surface size=1/2}

يقبل عنصر التحكم في تحميل الملفات الملفات من منتقي النظام أو عن طريق السحب والإفلات. يسرد الملفات المحددة مع التقدم ونقل الدولة. يقوم التطبيق بتحميل الملفات والتحقق من صحتها.

لمعادل الصنف، انظر [رفع الملفات](/ar/components/forms/file-upload/). يبني عنصر `<sf-file-upload>` ترميزه من السمات.

## مثال

:::example {id="smart-components/file-upload/overview" label="النتيجة" preview=sandbox log="change sf-file-upload-attach sf-file-upload-attached sf-file-upload-detach sf-file-upload-rejected sf-file-upload-retry sf-file-upload-completed sf-file-upload-failed sf-file-upload-cancelled sf-file-upload-finished" log_console=true log_open=false}
:::

## بنية HTML

أعط المنطقة اسمًا يمكن الوصول إليه يصف الإجراء.

```html
<sf-file-upload aria-label="اختيار المستندات"></sf-file-upload>
```

لا يوفر الموجب وحده اسمًا يمكن الوصول إليه. قم دائمًا بتزويد `aria-label`. إذا تم حذف سمات النص، يعرض المكون الموجب بلغة الصفحة.

## الأشكال المتاحة

### الحجم

`size`  —  الافتراضي `1`  —  [المرجع](#السمات)

تعيين `size` إلى `1/2` أو `1` أو `2`. المنطقة وصفوف الملفات مقياس معا.

:::example {id="components/file-upload/smart-sizes" label="المقاسات 1/2 و1 و2"}
:::

### محتوى منطقة الإفلات

`link-text`, `text`, `supporting-text` • [المرجع](#السمات)

`link-text` يوفر نص الرابط، مثل "اختيار ملف". `text` لوازم الكلمات **بعد** الرابط، مثل "أو اسحبه هنا". `text` وحده لا يحل محل `link-text`: جملة كاملة ستظهر هناك إلى جانب نص الرابط. `supporting-text` هو السطر أسفل موجه. عند حذف، يعرض المكون `formats`. بدون `formats`واكتب قائمة من `accept`. مع أي منهما، فإنه يحذف خط التنسيقات لأنه لا يمكن أن يستنتج الملفات المقبولة. `icon` يغير رمز المنطقة. الافتراضي المحايد هو `upload_file`.

:::example {id="smart-components/file-upload/composition" label="محتوى منطقة الإفلات"}
:::

### ملف واحد أو عدّة ملفات

`accept`, `multiple` • [المرجع](#السمات)

تحدد السمة `accept` أنواع الملفات المقبولة في نافذة الاختيار وعند إفلات الملفات. يبلّغ الحدث `sf-file-upload-rejected` عن الملفات المرفوضة. تحقّق أيضًا من حجم الملف ومحتواه في التطبيق وعلى الخادم. عند تفعيل `multiple` تُضاف الملفات الجديدة إلى القائمة وتُتجاوز التكرارات. في وضع الملف الواحد يحل الملف المقبول الجديد محل السابق.

:::example {id="components/file-upload/smart-selection" label="PDF وWord"}
:::

### الحدود

`max-files`, `max-size`, `max-total-size`, `required` • [المرجع](#السمات)

`max-files` يحدد الحد الأقصى لعدد الملفات، `max-size` الحد الأقصى للحجم الفردي، و`max-total-size` الحد الأقصى للحجم الإجمالي. الأحجام بالبايتات، مع `0` بمعنى غير محدود. يتم حذف الملفات المرفوضة ويظهر السبب أسفل الحقل. `required` يمنع الإرسال بدون ملف، مع رسالة مثل "إضافة ملف" أو، مع `multiple`، "إضافة ملف واحد على الأقل". ضع الحدود في نص الحقل قبل اختيار المستخدمين للملفات.

:::example {id="smart-components/file-upload/limits" label="ثلاثة ملفات كحدّ أقصى، حجم كلّ منها ٥ ميغابايت" log="sf-file-upload-rejected" log_open=false}
:::

### التنسيق

يضيف `root-class` أدوات مساعدة السطح والتباعد ونصف القطر SIMAI Framework إلى المنطقة دون أنماط مخصصة.

:::example {id="components/file-upload/smart-customization" label="التنسيق"}
:::

## الحالات

يقوم التطبيق بتعيين `state` لكل عنصر من عناصر القائمة من خلال `setItems()`.

### جارٍ الرفع

`state: 'process'` يظهر شريط التقدم. يعرض `progress` من 0 إلى 100 كما هو مزود.

:::example {id="smart-components/file-upload/state-process" label="جارٍ رفع الملف"}
:::

### اكتمل الرفع

`state: 'done'` يظهر علامة الاختيار الانتهاء.

:::example {id="smart-components/file-upload/state-done" label="ملف اكتمل رفعه"}
:::

### خطأ

`state: 'error'` يظهر السبب على خطه الملون بالخطأ، باستخدام "فشل التحميل" و `errorMessage`. يتضمن اسم زر إعادة المحاولة اسم الملف.

:::example {id="smart-components/file-upload/state-error" label="خطأ في الرفع"}
:::

### معطّل

`disabled` • [المرجع](#السمات)

`disabled` يعطل المنتقى ويسحب ويسقط، ويزيل المنطقة من ترتيب `Tab`، ويعطل أزرار الصف مع الحفاظ على القائمة.

:::example {id="components/file-upload/smart-disabled" label="منطقة إفلات معطّلة"}
:::

## السلوك

### النقل وحالات الملف

إرساليات اختيار المستخدم `sf-file-upload-attach` مع `event.detail.files`قائمة من البنود، و `event.detail.source`، الذي هو `input` أو من أجل الناخب أو `drop` لإسقاط. يحتوي كل عنصر على المحدد `File` كائن بوصة `file`، نص الصف في `name` و `fileSize`, `progress` من 0 إلى 100، و `state` (`process`, `done`أو، أو `error`). `getItems()` إرجاع القائمة الحالية. الأصل `change` فقاعات الحدث فقط لمنتقي النظام. الاستماع ل `sf-file-upload-attach` لتغطية كلا المسارين الاختيار.

يتم تحديث التطبيق مع `setItems()`. للحصول على خطأ، قم بتعيين `state: 'error'` واذكر السبب في `errorMessage`. الانتقال إلى `done` يرسل `sf-file-upload-completed`، والانتقال إلى `error` يرسل `sf-file-upload-failed`. عندما تصل جميع الملفات إلى `done`، حرائق `sf-file-upload-finished`. يتم اشتقاق الأحداث من خلال المقارنة مع القائمة السابقة، لذلك قم بتمرير كائنات جديدة إلى `setItems()` بدلاً من تحور الكائنات السابقة.

:::example {id="components/file-upload/smart-states" label="ثلاث عمليات رفع قيد التنفيذ"}
:::

### بند القائمة

كل عنصر في القائمة هو كائن عادي. يقوم `getItems()` بإرجاع هذه الكائنات، ويقبلها `setItems()`، ويتضمن كل حدث العنصر في `event.detail.item`، و `index`، والقائمة الكاملة في `items`. يبني المكون العناصر بهذا الشكل من تحديدات المستخدم ويحتفظ بكائن `File` على كل منها.

| مفتاح | القيمة |
|:--- |:--- |
| `id` | معرف العنصر المستقر عبر مكالمات `setItems()`. يتيح للمكون اكتشاف التحولات وإرسال `sf-file-upload-failed` و `sf-file-upload-completed` و `sf-file-upload-finished`. بالنسبة للملف المحدد، يكون هذا هو `<name>-<size>-<lastModified>`. بدون `id`، يحدد المكون العنصر حسب ملفه أو بالاسم والموضع. |
| `name` (أو `fileName`) | اسم الملف في الصف. إذا لم يتم توفير أي اسم، يعرض الصف `File`. |
| `fileSize` (أو `sizeText`) | تنسيق الحجم مثل "348 كيلوبايت" لعنصر لا يحتوي على `File` ولا حجم بايت في `size`. يقوم الصف بتنسيق قيم البايت من `File` أو `size` باستخدام لغة الصفحة والوحدات. |
| `progress` | من 0 إلى 100. يتم الاحتفاظ بالكسور ويتم تثبيت القيم خارج النطاق. `null` يعني أن الكسر غير معروف، لذلك يعمل الشريط بدون رقم. الوصول إلى 100 لا ينقل العنصر إلى `done`. |
| `state` (أو `status`) | `ready` يعني اختيار ولكن لم يتم تحميلها، مع عدم وجود شريط. `process` يظهر شريط التقدم، `done` علامة الإنجاز، و`error` سبب الخطأ وزر إعادة المحاولة. تبدأ الملفات المحددة أو المنسدلة في `ready`. التطبيق أو `uploader` ينقلهم إلى `process`. |
| `errorMessage` (أو `error`) | سبب فشل عنصر في `error`. يظهر على خطه الملون بالخطأ بعد "فشل التحميل". |
| `retryText` | إعادة محاولة تسمية زر لصف المستندة إلى صنف. يستخدم الصف الذكي "إعادة المحاولة" واسم الملف. |
| `icon` | أيقونة صف قائم على الصنف. الصف الذكي يحصل على رمز نوع الملف من `sf-file-preview`. |
| `imageUrl` | معاينة لأي ملف، مثل صورة مصغرة أو إطار فيديو أو صفحة PDF. توفر الصور المحددة معاينات خاصة بها حتى بدون هذا الحقل. |
| `stored` | `true` يعني أن الملف قد تم حفظه بالفعل. إزالته يحذف الملف المحفوظ، وبالتالي فإن زر حذف، المسمى للملف، يطلب تأكيد. |
| `href` | URL من الملف الذي تم تحميله (`done`). يصبح الاسم رابطًا ويقدم الصف تنزيلًا. |
| `file` | كائن `File` ليتم تحميل التطبيق. المكون لا يقرأ محتوياته. |

قم بتعيين `state` و `progress` بشكل صريح على كل عنصر تم تمريره إلى `setItems()`. يعالج التطبيق النقل والتقدم والتحقق من جانب الخادم وتحديث `progress` و `state` من خلال `setItems()` أثناء طلبه الخاص.

### الإزالة وإعادة المحاولة

أزرار صف الملف إزالة عنصر من القائمة أو إعادة محاولة نقل فشل. يقوم المكون بإرسال `sf-file-upload-detach` و `sf-file-upload-retry` مع `detail.item` و `detail.index` و `detail.items`. إعادة المحاولة ترجع الملف إلى `process` بدون تقدم. يلغي التطبيق أو يعيد الطلب الفعلي. يقوم `removeItem({index})` و `clear()` بإزالة الملفات برمجياً دون إرسال الأحداث.

### الاشتراك قبل التسجيل

تتوفر طرق `onFileAdd()` وغيرها من طرق `on…()` بعد تسجيل العنصر في Loader. يدعوهم على `<sf-file-upload>` غير مسجلة يلقي `… is not a function`. يعمل أي من الطرق التالية:

```js
// 1. الحدث يصعد من العنصر ولا يحتاج إلى استدعاء دالة.
upload.addEventListener('sf-file-upload-attached', (event) => add(event.detail.item));

// 2. انتظر تسجيل المكوّن ثم استدعِ الدوالّ.
await customElements.whenDefined('sf-file-upload');
upload.onFileAdd((event) => add(event.detail.item));
```

حرائق `sf-file-upload-attached` لكل ملف تمت إضافته وحرائق `sf-file-upload-attach` مرة واحدة للاختيار بأكمله. أحداث الطريقة المقابلة هي `sf-file-upload-attached` و `sf-file-upload-failed` و `sf-file-upload-completed` و `sf-file-upload-detach` و `sf-file-upload-retry` و `sf-file-upload-finished`.

### رفع الملفات

يضيف الحقل الذي يحمل السمة `name` إدخالًا لكل ملف إلى `FormData` النموذج تحت الاسم نفسه. تكون القيمة كائن `File` للملف المحلي أو معرّفًا للملف المحفوظ. لا يُرسل الحقل المعطّل أو غير المسمّى أي إدخال. لتحميل الملف فور اختياره، عيّن الدالة `uploader`. يفترض المثال أن الخادم يعيد استجابة JSON تحتوي على الحقل `id`.

```js
const upload = document.querySelector('sf-file-upload');
await customElements.whenDefined('sf-file-upload');
upload.uploader = async (file, {signal}) => {
  const body = new FormData();
  body.append('file', file);
  const response = await fetch('/api/files', {method: 'POST', body, signal});
  if (!response.ok) throw new Error('رفض الخادم الملف');
  const {id} = await response.json();
  return {value: id};
};
```

### الاستيراد داخل المتصفّح دون خادم

يتم حفظ الملفات في IndexedDB. يعرض المكون التحديد والتحقق من الصحة والحفظ وإعادة المحاولة بعد حدوث خطأ لكل ملف.

```js
const upload = document.querySelector('sf-file-upload');
const items = new Map(); // id → العنصر

upload.addEventListener('sf-file-upload-attached', async (event) => {
  const item = {...event.detail.item};
  items.set(item.id, item);
  await store(item);
});

upload.addEventListener('sf-file-upload-retry', (event) => {
  const item = items.get(event.detail.item.id);
  if (item) store({...item, state: 'process', progress: 0});
});

async function store(item) {
  const next = {...item, state: 'process', progress: 10};
  items.set(item.id, next);
  upload.setItems([...items.values()]); // يتحرّك الشريط
  try {
    if (item.file.size > 5 * 1024 * 1024) throw new Error('الملف يتجاوز 5 ميغابايت');
    await put(item.id, item.file); // تسجيل في IndexedDB
    items.set(item.id, {...next, state: 'done', progress: 100});
  } catch (error) {
    items.set(item.id, {...next, state: 'error', errorMessage: error.message});
  }
  upload.setItems([...items.values()]);
}
```

يظهر السبب في `errorMessage` أسفل اسم الملف، ويقوم زر إعادة المحاولة بتسمية الملف. يمكن للمستخدمين قراءة الخطأ واختيار إعادة المحاولة لتحميل نفس الملف مرة أخرى.

لا يحتوي إطار التوثيق على وصول إلى IndexedDB، لذلك يحتفظ `put()` بالملفات في الذاكرة. الباقي يعمل مثل الرمز أعلاه. قم بتشغيل "التخزين الكامل"، وحدد ملفًا، وقم بإيقاف تشغيل المفتاح، واختر إعادة المحاولة.

:::example {id="smart-components/file-upload/browser-import" label="الاستيراد دون خادم" preview=sandbox log="sf-file-upload-attached sf-file-upload-retry sf-file-upload-detach" log_open=true}
:::

## إمكانية الوصول

- المنطقة عبارة عن زر مع توقف `Tab` واحد. يفتح `Enter` أو `Space` منتقي النظام. قم بتزويد `aria-label` يصف الإجراء، مثل "اختيار المستندات". لا يحدد الموجب وحده المنطقة.
- إزالة وإعادة المحاولة هي أزرار أصلية مع أسماء فردية يمكن الوصول إليها. يتم تعطيلها عند تعطيل المكون.
- يوفر منتقي النظام نفس الاختيار بواسطة لوحة المفاتيح مثل السحب والإفلات.
- أعلن عن اكتمال النص، على سبيل المثال في منطقة بها `aria-live`. لم يتم الإعلان عن تغيير رمز الصف.

## المرجع

### السمات

| السمة | النوع | افتراضي | القيم | السلوك |
|:--- |:--- |:--- |:--- |:--- |
| `name` | string | فارغ | — | اسم النموذج الذي يتم إرسال الملفات تحته: إدخال واحد لكل ملف - ملف أحد الملفات المختارة، معرف (قيمة) مخزنة للملف المرسل. |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | الخطوة من سلم الميدان، كما sf المدخلات (1/3، 1/2، 1، 2، 3): كلمات المنطقة على نص الحجم، الحشو والفجوة من سلم الفضاء، التسمية، علامة مساعدة وخط الملفات تركت خطوة أدناه. صف ملف يحتفظ الأسرة ملف الأحجام الثلاثة (1/2 تحت 1/3، 2 تحت 3). |
| `label` | string | فارغ | — | التسمية المرئية فوق المنطقة، حجم نص واحد أسفل نص المنطقة. تسمي المنطقة ما لم تزود الصفحة `aria-label`. مع `required`، يعرض التسمية علامة نجمية بلونها الخاص. فارغة يحذف صف التسمية. |
| `help` | string | فارغ | — | نص المساعدة الاختياري الذي تظهره علامة مساعدة اختيارية بعد التسمية. يتطابق حجمها مع التسمية، وخطوة واحدة أسفل نص المنطقة، ويحافظ صف التسمية على ارتفاعه. تمت تسمية العلامة على موضوعها، مثل "المزيد حول &lt;label>". تم حذفها بدون نص مساعدة أو تسمية. |
| `icon` | string | `upload_file` | — | — |
| `link-text` | string | — | — | فارغ: نص لغة الصفحة ("انقر للتحميل" باللغة الإنجليزية). |
| `text` | string | — | — | — |
| `formats` | string | فارغ | — | سطر التنسيقات هو موضّح تحت الإجراء. عندما لا يكون set هو مشتق من قبول و فارغ عندما لا يكون أي منهما معطى: لا أسماء مكون تنسيقات لا يعرفها. |
| `supporting-text` | string | فارغ | — | دعم الخط؛ يعود إلى التنسيقات. |
| `accept` | string | فارغ | — | — |
| `multiple` | boolean | false | — | — |
| `max-size` | number | `0` | — | أكبر ملف في البايتات؛ 0 مقابل لا شيء. لم تتم إضافة ملف أكبر ويقال تحت المنطقة (حجم السبب). |
| `min-size` | number | `0` | — | أصغر ملف في البايتات؛ 0 لا شيء (السبب الحد الأدنى للحجم). لا يتم إضافة ملف فارغ (السبب فارغ). |
| `max-files` | number | `0` | — | كم عدد الملفات التي تسردها منطقة متعددة على الأكثر ؛ 0 للا شيء (عد السبب). منطقة واحدة تحتفظ بواحد وتستبدله. |
| `max-total-size` | number | `0` | — | الملفات المدرجة معا في بايت؛ 0 لا شيء (السبب الإجمالي). |
| `disabled` | boolean | false | — | — |
| `required` | boolean | false | — | يتطلب ملف قبل الإرسال. يشير المتصفح إلى المنطقة التي تحتوي على رسالة القيمة المفقودة "إضافة ملف" أو "إضافة ملف واحد على الأقل" للاختيار المتعدد. |
| `invalid` | boolean | false | — | الحالة غير الصالحة المعروضة: الحافة المتقطعة لمنطقة السقوط في دور الخطأ. |
| `error-message` | string | فارغ | — | توضح الرسالة سبب الخطأ أسفل عنصر التحكم بلون الخطأ، كما في بقية حقول العائلة (`sf-input` و`sf-input-choice`). وهي ترتبط بعنصر التحكم الأصلي بوصفها وصفًا له. تظهر فقط عند ضبط `invalid`. |
| `aria-label` | string | فارغ | — | — |
| `items` | قائمة | `[]` | — | الملفات وتحميلاتها: خيار أو قائمة إسقاط يسرد كل ملف جاهز (مختار، لم يتم إرساله) ؛ المضيف، أو رافع التحميل، ينقلها إلى العملية مع التقدم 0-100، ثم يتم القيام به أو خطأ. كل إدخال في العملية هو دفق |
| `uploader` | object | `null` | — | نقل الصفحة، خاصية: وظيفة assync (ملف،  — إشارة، onProgress، item — ) تجيب على القيمة المخزنة ( — value، href —  أو معرف). مع ذلك، يرسل المكون كل ملف مدرج (جاهز، أو مكرر) ويحرك الصف نفسه: العملية مع المشاركة فيتقارير التقدم (تم، المجموع)، تم القيام به بالقيمة، الخطأ في رسالة الخطأ الملقى والسبب. إزالة |
| `value` | قائمة | `[]` | — | الملفات التي يحصل عليها النموذج، في شكل صورة إدخال sf:  —  label، mime، size، file —  لملف مختار مرسل مع النموذج،  — value، label، mime، size، href —  لواحد مخزن. مكتوب، يسرد الملفات المخزنة كصفوف تم القيام بها ؛ تأخذ السمة القائمة كـ JSON أو عناوين مفصولة بفواصل. |

#### المشترَك بين المكوّنات

| السمة | النوع | افتراضي | القيم | السلوك |
|:--- |:--- |:--- |:--- |:--- |
| `template` | string | `default` | — | اسم قالب العرض. يختار `default` القالب المضمّن. |
| `root-class` | string | فارغ | — | أصناف CSS تُضاف إلى العنصر الجذري الذي يعرضه المكوّن. |
| `root-style` | string | فارغ | — | تنسيقات CSS تُضبط مباشرةً على العنصر الجذري، بما فيها الخصائص المخصّصة. |

تقابل كلّ سمة خاصية على العنصر بصيغة camelCase. على سبيل المثال، تقابل السمة `icon-start` الخاصية `iconStart`، وتقابل السمة `template` الخاصية `templateName`.

### الدوالّ

| الدالة | القيمة المعادة | السلوك |
|:--- |:--- |:--- |
| `removeItem(args: object)` | object | احذف العنصر في هذا الفهرس من القائمة؛ الفهرس خارج القائمة لا يفعل شيئا. إرجاع العنصر. |
| `clear()` | object | أفرغ القائمة، وارجع العنصر |
| `getItems()` | مجموعة من الكائنات | الملفات المدرجة ككائنات عنصر. |
| `setItems(items: array)` | object | استبدل القائمة بهذه العناصر (الاسم، حجم الملف، الحالة، التقدم، الخطأرسالة). إرجاع العنصر. |
| `setState(state: object)` | object | تطبيق عدة مدخلات في وقت واحد (الحجم، رمز، linkText، النص، الأشكال، دعمText، قبول، متعددة، تعطيل، العناصر). إرجاع العنصر. |
| `onFileAdd(handler: function, options?: object)` | object | استمع إلى ملف sf-file-upload-attached؛ المعالج يتلقى الحدث. إرجاع العنصر. |
| `onFileError(handler: function, options?: object)` | object | استمع إلى ملف sf-file-upload-failed ؛ معالج يتلقى الحدث. إرجاع العنصر. |
| `onFileComplete(handler: function, options?: object)` | object | استمع إلى ملف sf-file-upload-complete; معالج يتلقى الحدث. إرجاع العنصر. |
| `onFileRemove(handler: function, options?: object)` | object | استمع إلى sf-file-upload-detach؛ المعالج يتلقى الحدث. إرجاع العنصر. |
| `onFileRetry(handler: function, options?: object)` | object | استمع إلى sf-file-upload-retry؛ يتلقى المعالج الحدث. إرجاع العنصر. |
| `onComplete(handler: function, options?: object)` | object | استمع إلى ملف sf-file-upload-finished ؛ معالج يتلقى الحدث. إرجاع العنصر. |

### الأحداث

تُطلق الأحداث على العنصر وتصعد عبر شجرة DOM. تتبع أسماؤها [المفردات المشتركة](/ar/guide/smart-components/names/). راجع [الواجهة الأساسية](/ar/guide/smart-components/model/#واجهة-قاعدة) للاطّلاع على الأحداث الموروثة.

| الحدث | `detail` | متى يُطلق |
|:--- |:--- |:--- |
| `change` | `{ files: array, source: "input" \| "drop" }` | تم اختيار الملفات: الحدث الأصلي من إدخال الملف الداخلي لاختيار، و CustomEvent من المنطقة لإسقاط (ملفات التفاصيل و "إسقاط المصدر")، لذلك يسمع النموذج كلاهما. |
| `sf-file-upload-attach` | `{ files: array, source: "input" \| "drop", multiple: boolean }` | تم اختيار الملفات للتحميل. |
| `sf-file-upload-attached` | `{ id: any, item: object, index: number, items: array, source: string, multiple: boolean }` | دخل ملف إلى القائمة. |
| `sf-file-upload-detach` | `{ id: any, item: object, index: number, items: array, action: "remove" \| "delete" }` | تم حذف ملف من القائمة. |
| `sf-file-upload-rejected` | `{ files: array, rejected: array, accept: string, source: string }` | ملفات خيار أو قطرة تركت، كل مع سببه ورسالته: نوع لا تسمي قائمة القبول (على اختيار كما في قطرة)، ملف ثان على منطقة واحدة، ملف مدرج بالفعل. تظهر نفس الكلمات تحت المنطقة. يحمل حدث `sf-file-upload:reject` القديم نفس التفاصيل حتى 2026-12-01. |
| `sf-file-upload-retry` | `{ id: any, item: object, index: number, items: array }` | تمت إعادة محاكمة ملف فاشل: عاد الصف إلى العملية مع التقدم صفر (يعمل الشريط بدون رقم) حتى يبلغ النقل عن مشاركته ؛ يرسل رافع الملف مرة أخرى، صفحة دون إجابة واحدة على هذا الحدث. يحمل حدث `sf-file-upload:retry` القديم نفس التفاصيل حتى 2026-12-01. |
| `sf-file-upload-begun` | `{ id: any, item: object }` | عملية إدخال تم إدخالها - تم اختيارها أو إسقاطها أو إعادة تجربتها: بدأ تدفق التحميل. |
| `sf-file-upload-chunk` | `{ id: any, done: number, total: number, item: object }` | نقل المضيف تقدم الإدخال أثناء العملية:  — id، تم، الإجمالي —  مع إجمالي 100. |
| `sf-file-upload-completed` | `{ id: any, item: object, index: number, items: array }` | انتهى تحميل الملف. |
| `sf-file-upload-failed` | `{ id: any, item: object, index: number, items: array, reason: string, message: string }` | فشل ملف. |
| `sf-file-upload-cancelled` | `{ id: any, item: object }` | إدخال اليسار أثناء العملية - إزالتها من قبل الشخص أو المضيف: انتهى تيارها دون الانتهاء. |
| `sf-file-upload-finished` | `{ items: array }` | كل ملف انتهى. |

### تفاصيل المكوّن

|  |  |
|:--- |:--- |
| الوسم | `<sf-file-upload>`، عقد `smart.file-upload` الإصدار `1.6.5` |
| التوزيعة | إصدار SIMAI Framework `ui-da57c86bfa12` |
| [الجاهزية](/ar/guide/smart-components/quality/#استعداد-العنصر) | تجريبي. للمكوّن سيناريو موثّق ومختبَر، وما زال التحقّق من استخدامه داخل منتج قائم مطلوبًا. قد يتغيّر في الإصدارات اللاحقة. |
| قبل تحميل الشيفرة | يحتفظ الهيكل العظمي للكتلة بمساحة المكون أثناء تحميل الكود. يكتب الخادم `data-sf-skeleton="block"`. انظر [المساحة المحجوزة قبل تحميل الكود](/ar/guide/smart-components/first-paint/#المساحة-المحجوزة-قبل-تحميل-الكود). |
| إمكانية الوصول | أعلن كزر. تقديم تسمية أو `aria-label`. دعم لوحة المفاتيح: `Tab` و `Enter` و `Space`. |
| المصدر | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/file-upload` |
| قاعدة الصنف | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-file-upload` |

## انظر أيضًا

- [حقل الصورة](/ar/smart/forms/image-field/) لصورة واحدة مع صورة مصغرة.
- [تحميل الملف المستند إلى الصنف](/ar/components/forms/file-upload/) لنفس المنطقة في الترميز الثابت.
- وصفة: [تحميل الملف مع التقدم](/ar/recipes/progress/file-upload-progress/)
