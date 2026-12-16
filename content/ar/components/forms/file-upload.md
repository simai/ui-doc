---
title: "رفع الملفات"
description: "اختر ملفًا أو عدّة ملفات للرفع وتابع حالة كل ملف."
profile: reference
---

# رفع الملفات

:badge[sf-file-upload]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

يقبل عنصر التحكم في تحميل الملفات ملفًا واحدًا أو أكثر من خلال منتقي ملفات النظام أو السحب والإفلات. يسرد الملفات المحددة ويعرض تقدم التحميل. يرسل التطبيق الملفات في طلبه الخاص.

## مثال

:::example {id="components/file-upload/overview" label="منطقة رفع الصور" preview=sandbox log="sf-file-upload:select sf-file-upload:file-add sf-file-upload:remove sf-file-upload:retry sf-file-upload:file-error sf-file-upload:file-complete sf-file-upload:complete" log_console=true log_open=false}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. داخل `sf-file-upload`، ضع رمز `sf-featured-icon` و `sf-file-upload-bottom`. داخل `sf-file-upload-bottom`، ضع `sf-file-upload-block`، ثم `sf-file-upload-block-text` مع رابط `sf-file-upload-link`، وتلميح `sf-file-upload-text`. تتبع قائمة `sf-file-upload-files` فارغة المنطقة.

- استخدم `<div class="sf-file-upload">` مع صنف حجم لمنطقة الإسقاط. يجد البرنامج النصي مناطق باستخدام `.sf-file-upload`، ويحدد `role="button"` و `tabindex="0"`، ويضيف `<input type="file">` مخفي. يؤدي تنشيط المنطقة إلى فتح منتقي ملفات النظام.
- تمرر المنطقة `accept` و `multiple` (أو `data-accept` و `data-multiple`) إلى منتقي النظام. يقوم البرنامج النصي بفحص `accept` للملفات المحددة أو المنسدلة. يرفض أنواع الملفات غير المدعومة.
- استخدم سمات المنطقة لتعيين الحدود. `data-max-size` و `data-min-size` يحددان حدود حجم الملف الفردي بالبايتات. `data-max-files` يحد من عدد الملفات في القائمة (مع `multiple`)، و `data-max-total-size` يحد من الحجم المجمع بالبايتات. عند فشل التحقق، يستبعد البرنامج النصي الملف، ويعرض السبب أسفل المنطقة في `sf-file-upload-message` (`role="status"`)، ويرسل `sf-file-upload:reject`. التحقق من صحة الملفات على الخادم كذلك.
- يصبح نص المنطقة اسمه الذي يمكن الوصول إليه. أعط منطقة بدون نص `aria-label`.
- يملأ البرنامج النصي قائمة `sf-file-upload-files` بعناصر `sf-upload-progress` تحتوي على رمز نوع الملف واسمه وحجمه أو خط الحالة والأزرار. قم بتزويد العناصر باستخدام `SF.FileUpload.setItems` (انظر "JavaScript"). ضع القائمة مباشرة بعد المنطقة أو داخلها. للحصول على قائمة في مكان آخر على الصفحة، حدد محددها في `data-target`.

## الأشكال المتاحة

### الحجم

`sf-file-upload--size-1/2`, `sf-file-upload--size-1`, `sf-file-upload--size-2` • [مرجع الصف](#الأصناف)

الأحجام الثلاثة هي `sf-file-upload--size-1/2` و `sf-file-upload--size-1` و `sf-file-upload--size-2`. ترث عناصر القائمة حجم المنطقة باستخدام `sf-upload-progress--size-*`. تطابق الحقول الأخرى في النموذج.

:::example {id="components/file-upload/sizes" label="أحجام منطقة الإفلات وبنود القائمة"}
:::

### محتوى منطقة الإفلات

بالنسبة للإجراء الأساسي للنموذج، استخدم منطقة كاملة مع رمز، ورابط يتبعه "أو اسحبهم هنا"، وتلميحًا يسرد الملفات المقبولة. في نموذج مضغوط، يكفي رابط `sf-file-upload-link` وحده. لا يزال بإمكان المستخدمين إسقاط الملفات على المنطقة.

:::example {id="components/file-upload/composition" label="منطقتا إفلات عادية ومصغّرة"}
:::

### ملف واحد أو عدّة ملفات

بدون `multiple`، يقبل المنتقى ملفًا واحدًا. يؤدي إسقاط عدة إلى تحديد الأول ويعرض رسالة حول الآخرين أسفل المنطقة. مع `multiple`، يتم رفض التحديدات الجديدة إلحاق القائمة والملفات المدرجة بالفعل كنسخ مكررة. إلغاء منتقي النظام يترك القائمة سليمة.

:::example {id="components/file-upload/selection" label="اختيار قيمة واحدة أو عدّة قيم"}
:::

## الحالات

يحدد التطبيق حالة عنصر قائمة مع `state` (انظر "JavaScript"). تتحكم سمة `disabled` الأصلية أو صنف في حالة المنطقة. يقوم المكوّن بتمرير المقابض تلقائيًا.

### محدّد

`sf-upload-progress--ready` • [مرجع الصف](#الأصناف)

يظهر الملف الذي تم اختياره حديثًا اسمه وحجمه وزر الإزالة، بدون شريط تقدم. يبقى في هذه الحالة حتى يبدأ التطبيق في التحميل وتعيين `process`.

:::example {id="components/file-upload/state-ready" label="الملف المختار"}
:::

### جارٍ الرفع

`sf-upload-progress--process` • [مرجع الصف](#الأصناف)

يشير `sf-upload-progress--process` إلى تحميل قيد التقدم. يظهر شريط تقدم أسفل الاسم، مع زر إزالة على اليمين.

:::example {id="components/file-upload/state-process" label="جارٍ رفع الملف"}
:::

### اكتمل الرفع

`sf-upload-progress--done` • [مرجع الصف](#الأصناف)

يشير `sf-upload-progress--done` إلى تحميل مكتمل. يظهر العنصر "84 كيلوبايت  —  تم تحميلها" أسفل الاسم، وعلامة الاختيار الملونة النجاح، وزر الإزالة. يختفي شريط التقدم. الوصول إلى 100 وحده لا يثبت النجاح. يحدد التطبيق `done` بعد تلقي استجابة الخادم.

:::example {id="components/file-upload/state-done" label="ملف اكتمل رفعه"}
:::

### خطأ

`sf-upload-progress--error` • [مرجع الصف](#الأصناف)

يشير `sf-upload-progress--error` إلى فشل التحميل. رمز الخطأ يحل محل رمز نوع الملف. أسفل اسم الملف، يظهر العنصر "فشل التحميل" والسبب. كما يعرض زر إزالة وزر إعادة المحاولة `sf-upload-progress-repeat`. قم بتعيين السبب في `errorMessage` والتسمية إعادة المحاولة في `retryText` (الافتراضي "إعادة المحاولة").

:::example {id="components/file-upload/state-error" label="خطأ في الرفع"}
:::

### معطّل

سمة `disabled` أو صنف `disabled` تعتم المنطقة وتمنع التحديد والسحب والإفلات. يزيل البرنامج النصي المنطقة من ترتيب التركيز ويعطل أزرار القائمة. يحتفظ التطبيق بالملفات المحددة بالفعل.

:::example {id="components/file-upload/state-disabled" label="منطقة إفلات معطّلة"}
:::

### التركيز

عندما يضغط المستخدم على علامة التبويب لتركيز المنطقة، يعطيها `:focus-visible` حلقة تركيز. المثال ينطبق على صنف `focus-visible` إلى المنطقة.

:::example {id="components/file-upload/state-focus" label="منطقة الإفلات عند التركيز عليها"}
:::

## إمكانية الوصول

- المنطقة عبارة عن زر. أدخل وافتح المساحة منتقي النظام. استخدم نص المنطقة لتسمية الإجراء، أو قم بتعيين `aria-label` على منطقة بدون نص.
- السحب والإفلات يكمل ملف المنتقى. تبقى جميع الإجراءات المتاحة من خلال المنتقى.
- ما لم يقدم المؤلف أسماء، يتضمن اسم زر الإزالة "إزالة" واسم الملف، ويتضمن اسم شريط التقدم اسم الملف. يتيح هذا لمستخدمي قارئ الشاشة تمييز الملفات.
- الدولة قبلت أنواع الملفات والحجم في تلميح المنطقة. وصف نتائج التحقق من الصحة في النص في عنصر القائمة.
- يمكنك أيضًا الإعلان عن رسائل التحديد أو الخطأ في منطقة بها `aria-live="polite"`، كما هو موضح في الأمثلة.

## JavaScript

يقوم المكوّن بإرسال أحداث الفقاعات على المنطقة لاختيار الملفات والإجراءات.

| الحدث | عندما يطلق النار | `detail` |
|:--- |:--- |:--- |
| `sf-file-upload:select` | تم اختيار الملفات أو إسقاطها. | `files` يحتوي على عناصر القائمة، `source` هو `input` أو `drop`، و`multiple` يشير إلى ما إذا كان التحديد المتعدد ممكنًا. |
| `sf-file-upload:file-add` | مرة واحدة لكل ملف محدد. | `item`, `index`, `items`, `source`, `multiple` |
| `sf-file-upload:remove` | قام المستخدم بتنشيط زر الإزالة. | `item`, `index`, `items` |
| `sf-file-upload:retry` | قام المستخدم بتنشيط زر إعادة المحاولة. | `item`, `index`, `items` |
| `sf-file-upload:file-error` | تم تغيير العنصر إلى `error`. | `item`, `index`, `items` |
| `sf-file-upload:file-complete` | تم تغيير العنصر إلى `done`. | `item`, `index`, `items` |
| `sf-file-upload:complete` | جميع العناصر موجودة في `done`. | `items` |
| `sf-file-upload:reject` | فشل التحقق من صحة الملف وتم استبعاده. | `files` يحتوي على كائنات `File` المرفوضة. `rejected` يحتوي على سجل واحد لكل ملف (`file`، `name`، `reason` تعيين إلى `type`، `empty`، `size`، `min-size`، `count`، `total`، أو `duplicate`، و `message` تحتوي على النص أدناه المنطقة). يتضمن الحدث أيضًا `accept` و `source`. |

يحتوي عنصر القائمة على `name` أو `fileSize` (نص الحجم) أو `progress` (0  —  100) أو `state` (`ready` أو `process` أو `done` أو `error`) أو `errorMessage` (سبب الخطأ في السطر الثاني للعنصر) أو `retryText` (علامة زر إعادة المحاولة) و `file` (الرقم المحدد `File`). إزالة عنصر يسقطه من القائمة. إعادة المحاولة ترجع إلى `process` مع عدم التقدم. طلب. إلغاء الطلب

تعيين `state` و `progress` على كل عنصر. بدونها، يعرض الترميز العنصر كما تم تحميله (`done`، تقدم 100)، بينما تعامله الأحداث كتحميل (`process`)، لذلك لا ينتج `sf-file-upload:file-complete` أبدًا. يتم تثبيت التقدم خارج 0  —  100 إلى هذا النطاق. يتم التعامل مع القيم غير الرقمية على أنها 0.

:::example {id="components/file-upload/actions" label="الإزالة"}
:::

استخدم `SF.FileUpload` لإدارة القائمة. مرر المنطقة أو أحد أطفالها على شكل `target`.

| وظيفة | السلوك |
|:--- |:--- |
| `SF.FileUpload.getItems(target)` | إرجاع عناصر القائمة. |
| `SF.FileUpload.setItems(target, items)` | يستبدل العناصر ويعيد رسم القائمة. |
| `SF.FileUpload.removeItem(target, index)` | إزالة عنصر وإرسال `sf-file-upload:remove`. |
| `SF.FileUpload.clear(target)` | مسح القائمة. |

لا يضيف المكوّن ملفات محددة إلى `FormData` الأصلي للنموذج. يقوم بمسح إدخال الملف المخفية بعد الاختيار، لذلك لا يحتوي تقديم النموذج القياسي على أي ملفات. يقرأ التطبيق كل `File` من حقل `file` الخاص بالصنف، إما من خلال `detail` في أحداث `sf-file-upload:select` و `sf-file-upload:file-add` أو عبر `SF.FileUpload.getItems(target)`. يقوم بتحميل الملفات في طلبه الخاص وتحديث العناصر باستخدام `setItems`.

```js
const upload = document.querySelector('.sf-file-upload');

upload.addEventListener('sf-file-upload:select', async (event) => {
  const items = event.detail.files;
  for (const [index, item] of items.entries()) {
    const response = await fetch('/upload', {method: 'POST', body: item.file});
    items[index] = {...item, progress: 100, state: response.ok ? 'done' : 'error', errorMessage: 'لم يستجب الخادم'};
    SF.FileUpload.setItems(upload, items);
  }
});
```

## الأصناف

**`sf-file-upload`**

| الدور | الأصناف |
|:--- |:--- |
| بلوك | `sf-file-upload` |
| أجزاء | `sf-file-upload-block`, `sf-file-upload-block-text`, `sf-file-upload-bottom`, `sf-file-upload-drag`, `sf-file-upload-error`, `sf-file-upload-error--size-1/2`, `sf-file-upload-error--size-2`, `sf-file-upload-files`, `sf-file-upload-item`, `sf-file-upload-label`, `sf-file-upload-label--size-1`, `sf-file-upload-label--size-1/2`, `sf-file-upload-label--size-1/3`, `sf-file-upload-label--size-2`, `sf-file-upload-label--size-3`, `sf-file-upload-link`, `sf-file-upload-message`, `sf-file-upload-status`, `sf-file-upload-text` |
| الأحجام والأحجام | `sf-file-upload--size-1`, `sf-file-upload--size-1/2`, `sf-file-upload--size-1/3`, `sf-file-upload--size-2`, `sf-file-upload--size-3` |

**`sf-upload-progress`**

| الدور | الأصناف |
|:--- |:--- |
| بلوك | `sf-upload-progress` |
| أجزاء | `sf-upload-progress-content`, `sf-upload-progress-left`, `sf-upload-progress-mark`, `sf-upload-progress-name`, `sf-upload-progress-repeat`, `sf-upload-progress-text`, `sf-upload-progress-top` |
| المعدّلات | `sf-upload-progress--done`, `sf-upload-progress--error`, `sf-upload-progress--process`, `sf-upload-progress--ready` |
| الأحجام والأحجام | `sf-upload-progress--size-1`, `sf-upload-progress--size-1/2`, `sf-upload-progress--size-2` |

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

استخدم هذه المتغيرات المستقرة لتخصيص المكوّن. كما هو الحال مع السمات، تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير. يترك Framework هذه المتغيرات غير محددة. اضبطها على المكوّن (`.sf-file-upload`) أو أي سلف. أنها تؤثر على مظهر الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تظل كل حالة مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:--- |:--- |:--- |
| `--sf-file-upload-background-color` | ملء المنطقة في بقية. تحوم، والتركيز، والسحب، والدول المعوقة تستخدم التعبئة الخاصة بها. | `var(--sf-transparent)` |
| `--sf-file-upload-border-color` | حدود المنطقة في الراحة. | `var(--sf-outline)` |
| `--sf-file-upload-radius` | دائرة نصف قطرها الزاوية الزاوية الفردية تجاوز الزاوية لا تزال الأسبقية. | `var(--sf-radius--surface)` |
| `--sf-file-upload-link-color` | لون النص الذي يفتح منتقي الملفات. | `var(--sf-primary)` |
| `--sf-file-upload-text-color` | لون النص بعد الرابط. | `var(--sf-on-surface-variant)` |
| `--sf-file-upload-dragged-over-background-color` | ملء المنطقة بينما يتم سحب الملفات فوقها. | `var(--sf-primary-state-select)` |
| `--sf-file-upload-dragged-over-border-color` | منطقة الحدود بينما يتم سحب الملفات فوقها. | `var(--sf-primary-outline)` |

```css
.sf-file-upload {
  --sf-file-upload-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تحددها والأجزاء المكوّنة تقرأها. يمكن أن تتغير أسمائهم وسلوكهم في أي إصدار، لذا تجنب تعيينهم في رمز المشروع. تأتي الإعدادات الافتراضية من قواعد الكتلة الأساسية (`.sf-file-upload`، `.sf-upload-progress`). حيث لا يتم سرد أي افتراضي، فقط المُعدِّلات تحدد القيمة.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:--- |:--- |:--- |
| `--sf-file-upload--background-color` | `var(--sf-file-upload-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-file-upload--border-color` | `var(--sf-file-upload-border-color, var(--sf-outline))` | `border-color` |
| `--sf-file-upload--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload--size-1`: `var(--sf-space-1/3)` | `gap` |
| `--sf-file-upload--padding-bottom` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload--size-1`: `var(--sf-space-1)` | `padding-bottom` |
| `--sf-file-upload--padding-inline-end` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload--size-1`: `var(--sf-space-3)` | `padding-inline-end` |
| `--sf-file-upload--padding-inline-start` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload--size-1`: `var(--sf-space-3)` | `padding-inline-start` |
| `--sf-file-upload--padding-top` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload--size-1`: `var(--sf-space-1)` | `padding-top` |
| `--sf-file-upload-block--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload .sf-file-upload-block`: `transparent` | `background-color` |
| `--sf-file-upload-block--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload .sf-file-upload-block`: `var(--sf-space-1/4)` | `gap` |
| `--sf-file-upload-block-text--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload .sf-file-upload-block-text`: `var(--sf-file-upload-text-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-file-upload-block-text--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload .sf-file-upload-block-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-block-text--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload--size-1 .sf-file-upload-block-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-block-text--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload .sf-file-upload-block-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-upload-block-text--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload--size-1 .sf-file-upload-block-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-upload-bottom--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload .sf-file-upload-bottom`: `transparent` | `background-color` |
| `--sf-file-upload-bottom--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload .sf-file-upload-bottom`: `var(--sf-space-1/4)` | `gap` |
| `--sf-file-upload-label--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload-label--size-1/3`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-file-upload-label--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload-label--size-1/3`: `var(--sf-text-height-1/3)` | `line-height`, `height`, `block-size` |
| `--sf-file-upload-link--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload .sf-file-upload-link`: `var(--sf-file-upload-link-color, var(--sf-primary))` | `color` |
| `--sf-file-upload-link--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload .sf-file-upload-link`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-link--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload--size-1 .sf-file-upload-link`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-link--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload .sf-file-upload-link`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-file-upload-link--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload--size-1 .sf-file-upload-link`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-upload-link--margin-bottom` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload .sf-file-upload-link`: `var(--sf-text--margin)` | `margin-bottom` |
| `--sf-file-upload-message--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload-message`: `var(--sf-error)` | `color` |
| `--sf-file-upload-message--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload-message`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-file-upload-message--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload-message`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-file-upload-text--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload .sf-file-upload-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-file-upload-text--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload .sf-file-upload-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-text--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload--size-1 .sf-file-upload-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-text--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload .sf-file-upload-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-upload-text--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-file-upload--size-1 .sf-file-upload-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-upload-progress--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress--size-1`: `var(--sf-space-1/2)` | `gap`, `--sf-upload-progress-top--gap` |
| `--sf-upload-progress-content--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress .sf-upload-progress-content`: `transparent` | `background-color` |
| `--sf-upload-progress-content--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress--size-1 .sf-upload-progress-content`: `var(--sf-space-1/4)` | `gap` |
| `--sf-upload-progress-left--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress .sf-upload-progress-left`: `transparent` | `background-color` |
| `--sf-upload-progress-name--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress .sf-upload-progress-name`: `var(--sf-on-surface)` | `color` |
| `--sf-upload-progress-name--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress .sf-upload-progress-name`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-name--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress--size-1 .sf-upload-progress-name`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-upload-progress-name--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress .sf-upload-progress-name`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-upload-progress-name--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress--size-1 .sf-upload-progress-name`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-upload-progress-repeat--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-on-surface)` | `color` |
| `--sf-upload-progress-repeat--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-repeat--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-upload-progress-repeat--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-upload-progress-repeat--inset` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress .sf-upload-progress-repeat`: `max(var(--sf-upload-progress-repeat--padding-inline), var(--sf-focus--width))` | `max-width`, `max-inline-size`, `margin-left`, `margin-right`, `margin-inline`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-upload-progress-repeat--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-upload-progress-repeat--padding-block` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-upload-progress-repeat--padding-inline` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-ui-1--space-x)` | `--sf-upload-progress-repeat--inset` |
| `--sf-upload-progress-repeat--radius` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress .sf-upload-progress-repeat`: `var(--sf-radius--ui)` | `border-radius` |
| `--sf-upload-progress-text--color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress--ready .sf-upload-progress-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-upload-progress-text--font-family` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress .sf-upload-progress-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-text--font-size` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress.sf-upload-progress--size-1 .sf-upload-progress-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-upload-progress-text--font-weight` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress .sf-upload-progress-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-upload-progress-text--line-height` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress.sf-upload-progress--size-1 .sf-upload-progress-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-upload-progress-top--background-color` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress .sf-upload-progress-top`: `transparent` | `background-color` |
| `--sf-upload-progress-top--gap` | غير محدد؛ المعدلات تعيين ذلك، على سبيل المثال `.sf-upload-progress.sf-upload-progress--process.sf-upload-progress--size-1/2 .sf-upload-progress-top`: `var(--sf-space-1/3)` | `gap` |

## انظر أيضًا

- [شريط التقدّم](/ar/components/feedback/progress-bar/)
- [تحميل الملف مكون ذكي](/ar/smart/forms/file-upload/)
