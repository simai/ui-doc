---
title: "حقل المحادثة"
description: "حقل كتابة الرسالة وإرفاق الملفات. يدعم الإرسال بمفتاح Enter، وعدّاد الأحرف، وعرض تقدّم رفع كل ملف أو سبب رفضه."
---

# حقل المحادثة

:badge[sf-chat-composer]{variant=outline scheme=on-surface size=1/2} :badge[1.3.1]{variant=outline scheme=on-surface size=1/2}

يتيح حقل المحادثة كتابة سؤال وإرفاق ملفات. يتمدّد حقل النص إلى ثمانية أسطر. اضغط Enter للإرسال أو Shift+Enter لإدراج سطر جديد. يتحقّق المكوّن من الملفات ويبلّغ التطبيق بما اختاره المستخدم. يتولّى التطبيق رفعها ويقرّر أيّها يقبل. استخدم الحقل عند تركيب واجهة المحادثة من مكوّنات منفصلة. نافذة المحادثة تتضمّنه بالفعل.

**مكوّن من مجموعة `chat`.** يأتي ضمن [SIMAI Chat](/ar/sets/chat/) (`simai/ui-chat` وحزمة npm ‏`@simai-studio/chat`) بترخيص [Pro](/ar/sets/licence/). تستخدم أمثلة الصفحة ومرجعها إصدار الحزمة المثبّت في الموقع. يشير الرقم في الشارة إلى إصدار المكوّن ضمن الحزمة. راجع [إصدار المجموعة](/ar/sets/chat/#إصدار-المجموعة) لبقية الإصدارات.

## مثال

:::example {id="smart-components/chat-composer/overview" label="حقل فارغ مع إمكانية إرفاق الملفات"}
:::

## الترميز

تحدّد السمات `maxlength` و`attachments` و`accept` و`max-files` و`max-bytes` حدود الحقل. يمرّر المضيف النص وشارات الملفات عبر الخصائص.

- يضبط `placeholder` النص النائب ويحدّد `maxlength` أقصى طول.
- يتيح `attachments` إرفاق الملفات. تسرد `accept` امتدادات الملفات مفصولة بفواصل، في حين تضبط `max-files` العدد و`max-bytes` الحجم الأقصى.
- تضبط سمة `value` النص الابتدائي. تقرأ الخاصية النص الحالي وتكتبه كما لو أُدخل من لوحة المفاتيح.
- تتضمّن `files` الشارات بالصّيغة `[{id, localId, name, bytes, progress, error}]`. يتراوح `progress` بين 0 و1 أثناء الرفع، ويحتوي `error` سبب رفض الخادم.

## الأشكال

### الملفات

أضف الملفات بالزر أو بالسحب والإفلات أو باللصق. يفحص الحقل الامتداد وفق `accept` والحجم وفق `max-bytes`. يخصم عدد الملفات المضافة بالفعل من الحدّ `max-files`. تظهر أسباب الرفض تحت الحقل وتنتقل الملفات المقبولة في حدث `attach`. تعرض الشارة اسم الملف وحجمه وتقدّم الرفع وزر «إزالة الملف». يظهر رفض الخادم في سطر ثانٍ.

:::example {id="smart-components/chat-composer/files" label="ملف جاهز وآخر قيد الرفع وملف مرفوض"}
:::

## الحالات

### انتظار الرد

عند ضبط `busy` يصبح زر «إرسال» زر «إيقاف الانتظار». إذا ضغطت Enter وفي الحقل نص، يُوضّح التلميح أسفله سبب تأجيل الإرسال. يعيد «إيقاف الانتظار» التركيز إلى الحقل.

:::example {id="smart-components/chat-composer/busy" label="جارٍ كتابة الرد"}
:::

### الإدخال معطّل

يمنع `disabled` الكتابة، مثلًا إلى أن يوافق المستخدم. يتعطّل زر الإرسال أيضًا إذا كان الحقل فارغًا أو كان ملف قيد الرفع أو تجاوز النص حدّ `maxlength`.

:::example {id="smart-components/chat-composer/disabled" label="حقل معطّل"}
:::

## الاستخدام

### الإضافة إلى الصفحة

```html
<sf-chat-composer maxlength="4000" attachments accept=".pdf,.docx" max-files="5" max-bytes="10485760"></sf-chat-composer>
```

### الإرسال ومسح الحقل

يتولّى المضيف رفع الملفات، ويستدعي `clear()` بعد قبول الرسالة. يعادل `setFiles(files)` ضبط خاصية `files`.

```js
const composer = document.querySelector('sf-chat-composer');
composer.addEventListener('sf-chat-composer-submit', async (event) => {
  event.preventDefault();
  if (await send(event.detail.text, event.detail.attachmentIds)) composer.clear();
});
composer.addEventListener('sf-chat-composer-attach', (event) => upload(event.detail.files));
composer.addEventListener('sf-chat-composer-detach', (event) => remove(event.detail.id));
composer.files = [{id: 'att_1', name: 'العقد.pdf', bytes: 48213}];
```

في المثال يحاكي المضيف الإرسال بعد مهلة قصيرة. يعرض الرسالة فوق الحقل ثم يستدعي `clear()`. ويحاكي رفع المرفقات ثم يعيدها في صورة شارات.

:::example {id="smart-components/chat-composer/send" label="الإرسال ومسح الحقل" preview=sandbox log="sf-chat-composer-submit sf-chat-composer-attach sf-chat-composer-detach" log_open=true}
:::

### عدّاد الأحرف

يظهر عدّاد الأحرف تحت الحقل عند بلوغ 80٪ من `maxlength`. إذا تجاوز النص الحدّ، يظهر إطار الحقل والعداد باللون الأحمر ويتعطّل الإرسال.

### المظهر

المتغيّرات المتاحة هي `--sf-chat-composer-background-color` و`--sf-chat-composer-border-color` و`--sf-chat-composer-hint-color` و`--sf-chat-composer-height`. تُرسم شارات الملفات بأصناف تبدأ بـ `sf-chat-attachment`.

## إمكانية الوصول

- دور الجذر هو `form`. الاسم الميسّر للحقل «الرسالة»، ويصفه عدّاد الأحرف. تعلن المنطقة الحيّة تجاوز الحدّ عند حدوثه.
- يُعلَن رفض الملف محليًا أو رفض الخادم في الشارة عبر `role="alert"`. التلميح تحت الحقل منطقة حيّة بأولوية هادئة.
- يظهر مؤشر التركيز حول صندوق الحقل عند التنقّل بلوحة المفاتيح. على شاشة اللمس يبلغ حجم الأزرار 44 بكسل ويختفي تلميح Enter.
- أثناء إدخال الأحرف عبر محرّر أسلوب الإدخال (IME)، لا يؤدّي Enter إلى إرسال الرسالة.

## مرجع API

يُنشأ هذا القسم من بيان المكوّن في حزمة `chat`، الإصدار `chat-1b76c55e12c8` المبني على Framework ‏`ui-22467e65a6a9`. يُحدّث القسم مع الإصدار. لتصحيح وصف، عدّل البيان.

لكل سمة خاصية مناظرة بالاسم نفسه بصيغة camelCase. تقابل `search-placeholder` الخاصية `searchPlaceholder`. تقابل السمة `template` الخاصية `templateName`.

| | |
|:---|:---|
| الوسم | `<sf-chat-composer>` |
| الوظيفة | حقل كتابة الرسالة وإرفاق الملفات. يرسل Enter الرسالة ويضيف Shift+Enter سطرًا. تظلّ عملية الإدخال عبر IME فعّالة. أثناء انتظار الرد يظهر زر «إيقاف الانتظار». يرفع التطبيق الملفات ويعيد شاراتها عبر `files`. |
| العقد | `smart.chat-composer` بالإصدار `1.3.1` |
| التوزيع | حزمة `chat` (`SF_BOOT_CONFIG.packages.chat`) |
| [دورة الحياة](/ar/guide/smart-components/quality/#استعداد-العنصر) | تجريبي. قد تتغيّر واجهة API بين الإصدارات. |
| [الجاهزية](/ar/guide/smart-components/quality/#استعداد-العنصر) | `host-required` |

### السمات

- `template` من النوع `string`. القيمة الافتراضية والمتاحة `default`، وهي اسم القالب المضمّن.
- `root-class` من النوع `string`، وفارغة افتراضيًا. تضيف أصناف CSS إلى العنصر المعروض.
- `root-style` من النوع `string`، وفارغة افتراضيًا. تضيف أنماطًا مثل `max-width: 20rem`.
- `placeholder` من النوع `string`. عند إغفالها يستخدم الحقل النص المضمّن «اطرح سؤالًا».
- `maxlength` من النوع `integer`. القيمة الافتراضية `4000` والحدّ الأدنى 1. تقابل `bootstrap.limits.message_chars`.
- `max-files` من النوع `integer`. القيمة الافتراضية `5` والحدّ الأدنى 1.
- `max-bytes` من النوع `integer`. القيمة الافتراضية `0` والحدّ الأدنى 0. تعني 0 تعطيل فحص الحجم.
- `accept` من النوع `string` وفارغة افتراضيًا. قائمة امتدادات مفصولة بفواصل مثل `.pdf,.docx`.
- `attachments` من النوع `boolean`. القيمة الافتراضية `false`. تسمح بإرفاق الملفات.
- `busy` من النوع `boolean`. القيمة الافتراضية `false`. عند انتظار الرد يظهر «إيقاف الانتظار» بدل «إرسال».
- `queue` من النوع `boolean`. القيمة الافتراضية `false`. أثناء انتظار الرد يمكن إرسال رسالة نصية يحتفظ بها التطبيق حتى ينتهي الرد. تظل الرسائل ذات المرفقات في الانتظار.
- `disabled` من النوع `boolean`. القيمة الافتراضية `false`. يمنع الإدخال، مثلًا قبل الموافقة.
- `no-stop` من النوع `boolean`. القيمة الافتراضية `false`. يخفي زر الإيقاف أثناء العمل إذا أتاح التطبيق الإيقاف في موضع آخر.
- `value` من النوع `string` وفارغة افتراضيًا. تحدّد السمة المسودة الابتدائية. تقرأ الخاصية الحقل، ويؤدّي إسناد نص إليها إلى تمدّد الحقل كما عند الكتابة.
- `files` مصفوفة `array` من كائنات `object`. القيمة الافتراضية `[]`. شارات الملفات كما يعرفها التطبيق. تُمرّر عبر الخاصية أو إجراء `set-files` أو كتلة بيانات JSON.

### الأساليب

- `setFiles(args: object)` يعيد `object`. يضبط شارات الملفات مثل الخاصية `files` (إجراء `set-files`).
- `clear()` يعيد `object`. يمسح الحقل والتنبيه (إجراء `clear`).
- `focus(options?: object)` يعيد `null`. ينقل التركيز من العنصر الأساسي إلى حقل الكتابة.

### الأحداث

تصدر الأحداث من العنصر نفسه وتصعد عبر DOM. يوضّح [مسرد الأسماء والمصطلحات المشتركة](/ar/guide/smart-components/names/) دلالة الأفعال في أسمائها. راجع [نموذج المكوّن، الواجهة الأساسية](/ar/guide/smart-components/model/#واجهة-قاعدة) للأحداث المشتركة.

- `sf-chat-composer-submit` يحمل في `detail` القيم `{ text: string, attachmentIds: array }`. يرسل النص بعد حذف المسافات من طرفيه ومعرّفات الملفات الجاهزة. أثناء انتظار الرد، يتطلّب الإرسال `queue` ورسالة نصية فقط. يؤدّي إلغاء الحدث إلى إبقاء التنبيه.
- `sf-chat-composer-stop` بلا حمولة. يصدر عند الضغط على «إيقاف الانتظار».
- `sf-chat-composer-attach` يحمل في `detail` القيم `{ files: array, rejected: array }` بعد اختيار الملفات أو سحبها أو لصقها. لكل ملف مرفوض سبب يتعلّق بالنوع أو الحجم أو العدد.
- `sf-chat-composer-detach` يحمل في `detail` القيم `{ id: any, name?: string }` عند الضغط على «إزالة الملف» في الشارة.
- `sf-chat-composer-retry` يحمل في `detail` القيم `{ id: any, name?: string }` عند الضغط على «إعادة المحاولة» على شارة ملف لم يُرفع. يعيد المضيف الرفع. يكون `id` معرّف الشارة أو `localId` عند غيابه.

### إمكانية الوصول

- الدور هو نموذج (`form`).
- يُضبط الاسم الميسّر داخليًا.
- المفاتيح هي `Enter` و`Shift+Enter` و`Tab`.
- يظهر عدّاد الأحرف عند بلوغ 80٪ من الحدّ ويصف الحقل المسمّى. تعلن المنطقة الحيّة تجاوز العتبة. يظهر رفض الملف بتنبيه `role=alert`. أثناء انتظار الرد، يوضّح Enter سبب عدم الإرسال، أو يوضح مع `queue` أن التطبيق سيرسل الرسالة بعد الرد. يعيد زرّ إيقاف الانتظار التركيز إلى الحقل.

### الترميز الأدنى

```html
<sf-chat-composer maxlength="4000" attachments accept=".pdf,.docx" max-files="5"></sf-chat-composer>
```

### المصدر

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-composer`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-composer/rule.js#name=cl-chat-composer`

## انظر أيضًا

- [رسالة المحادثة](/ar/sets/chat/chat-message/) لعرض رسالة واحدة ضمن موجز المحادثة.
- [نافذة المحادثة](/ar/sets/chat/chat-window/) لبناء النافذة الكاملة عبر منفذ المضيف.
- [الموجز](/ar/smart/content/list-feed/) لعرض الرسالة ضمن قائمة.
