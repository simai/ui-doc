---
title: "رفع الملفات مع عرض التقدّم"
description: "اعرض تقدّم رفع كل ملف مع إعادة المحاولة عند الخطأ، واجمع الملفات الكثيرة في لوحة واحدة في زاوية الشاشة حتى يستطيع المستخدم متابعة عمله."
---

# رفع الملفات مع عرض التقدّم

عند إرفاق مستندات أو صور بخبر أو قسم ملفات أو محادثة أو بريد، اعرض تقدّم كل ملف وسبب رفضه وأتح إعادة محاولة ما تعذّر رفعه. إذا تجاوز العدد عشرة ملفات أو استغرق الرفع أكثر من ٣٠ ثانية، اجمع الصفوف في لوحة في زاوية الشاشة ليستطيع المستخدم متابعة عمله.

## مثال

اختر ما يحدث، أو أضف ملفاتك – وستتم معالجتها بشكل عشوائي. إذا كان لديك أكثر من عشر ملفات، أو ملف واحد يستغرق أكثر من 30 ثانية، فسيتم تجاهله.

:::example {id="recipes/file-upload-progress/overview" label="وثائق الأخبار" preview=sandbox log="sf-file-upload-rejected sf-file-upload-retry sf-file-upload-detach sf-progress-run-cancel sf-progress-run-minimize sf-progress-run-retry" log_console=true log_open=false}
:::

## متى تستخدم هذا النمط؟

| الحالة | التصميم المناسب |
|:---|:---|
| الملفات المرفقة على السجلات والرسائل والرسائل | هذا النمط |
| ملفات تصل إلى 10 ثوانٍ وتنزيلها أقل من 30 ثانية | في كل مكان، كل جزء له حصته. |
| ملفات تتجاوز 10 ثوان أو تحميل أكثر من 30 ثانية | يتم تقسيم الخطوط إلى لوحة واحدة في زاوية الشاشة |
| صورة واحدة من التسجيل | في حقل صورة واحدة |
| استيراد مع التفاهم على الخادم: الجدول، أرشيف الموقع | وصفة [عملية طويلة](/ar/recipes/progress/long-job/) |
| تحميل يذهب دون شخص، على سبيل المثال، المزامنة | مركز أو مركز إشعار |

## الحالات

:::example {id="recipes/file-upload-progress/states" label="الحالات" preview=sandbox}
:::

## على الهاتف

نقل الملفات على الهاتف لا يمكن القيام به إلا عن طريق السحب والإفلات، حيث يظل خيار "حدد الملفات". تتحول الشاشة في الزاوية إلى لوحة عرض تمتد على كامل عرض الهاتف. افتح مثالاً لعرضه كاملاً واختر عرض الهاتف.

:::example {id="recipes/file-upload-progress/phone" label="الهاتف" preview=sandbox}
:::

## الكثافة

في قسم الملفات في لوحة التحكم، عند تحديد كثافة عالية: `data-sf-density="compact"`، يقلل من المساحة، والصفوف، والشرائط المعروضة على الشاشة.

:::example {id="recipes/file-upload-progress/density" label="الكثافة" preview=sandbox}
:::

## صياغة النصوص

| الحالة | التصميم المناسب | تجنّب هذا |
|:---|:---|:---|
| لم يأت الرجل | "ميتا.زيب: مثل هذه الملفات لا يمكن - تناسب PDF، DOCX، XLSX، JPG، PNG" | نوع الملف غير الصحيح |
| كبيرة جدا | «فيديو.موف: 340 ميغابايت - أكثر من 20 ميغابايت» | ملف كبير جدا |
| سقطت | «الربط انقطع بنسبة 62 ٪» · «تكرار» | خطأ في التحميل (ERR_NETWORK) |
| نتيجة الحزمة | «تم تحميل 46 من 48.2 ملفات لم يتم تحميلها.» · «تكرار» | “مستعد للخطأ” |

## المكوّنات المستخدمة

| العنصر | المكوّن | الإعداد |
|:---|:---|:---|
| المنطقة مع إطار نقطي وشكل | [رفع الملفات](/ar/smart/forms/file-upload/) | `formats`, `accept`, `max-size`, `multiple` |
| صفحة الملف: علامة النوع، الاسم، الحجم، حصة | [رفع الملفات](/ar/smart/forms/file-upload/) | `items[]`: `state: 'process'`, `progress` |
| لم يأت - رسالة تحت الحقول؛ سقطت - خط مع السبب و "تكرار" | [رفع الملفات](/ar/smart/forms/file-upload/) | الحدث `sf-file-upload-rejected`؛ `state: 'error'`، `errorMessage`، `retryText` |
| حزمة في الزاوية: "N من M" ، لا يزال ، إلغاء ، إلغاء | [عملية طويلة](/ar/smart/feedback/progress-run/) | `look="notice"`، `total`، `value`، `remaining`، `cancelable`، `minimizable`؛ زاوية - مكان الصفحة |
| عندما تذهب إلى الزاوية | صفحة | أكثر من 10 ملفات أو تقييم أطول من 30 ثانية |
| إيداع في الرسالة - خاتم حصة في الاسم | [خاتم التقدم](/ar/smart/feedback/progress-ring/) | `size="1/3"`, `value`, `label` |
| نهاية الحزمة - قصيرة "ملفات تحميل" | [`SF.notify`](/ar/guide/functions/actions/notify/) | `status: 'success'`؛ النتيجة مع الأخطاء تبقى في لوحة إلى الصليب |

## إمكانية الوصول

- منطقة — زر لتحديد الملفات مع تسمية وأنواع ملفات؛ الضغط على Enter أو المسافة يفتح عملية الاختيار.
- يتم قراءة الاسم، الحجم، والنسب معًا؛ والنسب هي شريط التقدم بقيمة محددة.
- خطأ في الخط - نصك؛ "تكرار" - زر اسم الملف.
- لوحة الزاوية لا تحتفظ بالتركيز؛ يتم إعلان النهاية برسالة "تم تحميل 48 ملفًا".
- مسار لوحة المفاتيح: المنطقة → الصفوف (حذف، تكرار) → الشريط في الزاوية (قبول، إلغاء).

## طريقة التنفيذ

- السبب يكمن في سطر الملف. "banner.jpg: انقطاع الاتصال بنسبة 62%" و "إعادة" بجانبه، وليس رسالة عامة "خطأ في التحميل".
- تتجاوز كمية كبيرة من البيانات قدرة الشخص على التعامل معها. أكثر من عشر ملفات أو أكثر من 30 ثانية - شاشة واحدة في الزاوية، وليس 48 سطرًا في شكل صف.
- النجاح سريع، بينما الأخطاء قد تصل إلى درجة كبيرة. بمجرد ظهور رسالة "تم تحميل الملفات"، فإن النتائج التي تحتوي على أخطاء تنتظر حتى يتم قراءتها.

## تعليمات لمساعد الذكاء الاصطناعي

```html
<!-- نمط SIMAI Framework «رفع الملفات مع عرض التقدّم»، الإصدار ui-1ed6b6c9a040.
القواعد:
1. استخدم sf-file-upload multiple مع formats وaccept وmax-size. مثّل الصفوف بعناصر items[] بالحقول {id, name, fileSize, state: process|done|error, progress, errorMessage, retryText: 'إعادة المحاولة'}.
2. يتولى uploader الخاص بالصفحة أو الخادم الرفع. حدّد السبب في errorMessage، مثل «انقطع الاتصال عند 62٪»، وأعد محاولة الملف عند sf-file-upload-retry.
3. لأكثر من 10 ملفات أو مدة تقديرية تتجاوز 30 ثانية، اجمع الدفعة في sf-progress-run look="notice" في زاوية الشاشة بدل رسم الصفوف. استخدم total وvalue وremaining وcancelable وminimizable. عند الاكتمال الجزئي اضبط run-state="partial" وresult-text وerrors وretryable.
4. للنجاح الكامل اعرض SF.notify({status: 'success', title: 'تم رفع الملفات'}).
5. لمرفق داخل رسالة استخدم sf-progress-ring size="1/3" إلى جوار اسم الملف. -->
<sf-file-upload id="files" multiple max-size="20971520" link-text="اختر الملفات" text="أو اسحبها إلى هنا"
  formats="PDF, DOCX, XLSX, JPG أو PNG, حتى 20 ميغابايت" accept=".pdf,.docx,.xlsx,.jpg,.jpeg,.png"></sf-file-upload>
<div class="upload-corner" hidden><sf-progress-run look="notice" label="رفع الصور" unit="ملفات" cancelable minimizable></sf-progress-run></div>
<script type="module">
  const files = document.querySelector('#files');
  const toCorner = (list) => list.length > 10 || list.reduce((sum, file) => sum + file.size, 0) / speed() > 30;
  files.uploader = async (file, {signal, onProgress}) => {
    const answer = await upload('/api/files', file, {signal, onProgress});
    return {value: answer.id, href: answer.url};
  };
  files.addEventListener('sf-file-upload-finished', () => SF.notify({status: 'success', title: 'تم رفع الملفات'}));
</script>
```

## مواضع الاستخدام

- تسجيل و قسم "الملفات" في ليرينا.
- الرسالة في الدردشة SIMAI Pro - خاتم عند الاستثمار.
- إدخال الرسالة في البريد.

## ملاحظات التنفيذ

لا يتم تقويم سطر الملفات تلقائيًا إلى الزاوية: هذه الطريقة تعمل كما في المثال.

## مواضيع ذات صلة

- [رفع الملفات](/ar/smart/forms/file-upload/) - المكون
- [عملية طويلة](/ar/recipes/progress/long-job/) - الاستيراد والعمل على الخادم
- [العرض الأول للصفحة](/ar/recipes/progress/first-paint/)
