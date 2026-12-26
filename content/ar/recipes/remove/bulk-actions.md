---
title: "تحديد الصفوف وتنفيذ إجراءات جماعية"
description: "عند تحديد صفوف متعددة اعرض عددها وإجراءاتها مكان شريط الأدوات. اكتفِ بثلاث أيقونات لكل صف واطلب التأكيد قبل إجراء يتعذّر التراجع عنه."
---

# تحديد الصفوف وتنفيذ إجراءات جماعية

يحدد المستخدم صفوفًا في قائمة أو جدول أو بريد لتطبيق إجراء واحد، مثل النشر أو إلغاء النشر أو الحذف. عند تحديد أول صف، استبدل شريط الأدوات بعدد العناصر المحددة والإجراءات المتاحة. ضع داخل كل صف حتى ثلاث أيقونات شائعة، واجمع البقية في «⋯». اطلب التأكيد بزر أحمر ممتلئ عندما يصعب التراجع، ثم اعرض النتيجة مثل «حُذفت ثلاثة أخبار» مع إجراء للتراجع.

## مثال

حدد خبرين أو ثلاثة: ستظهر سطر "تم تحديد N" فوق الجدول. "إلغاء النشر" قابل للتراجع وبدون سؤال، "حذف" سيطلب تأكيدًا، وبعد الإجابة، سيظهر "إلغاء".

:::example {id="recipes/bulk-actions/overview" label="الأخبار" preview=sandbox log="sf-view-table-select sf-confirm-answer sf-modal-closed" log_console=true log_open=false}
:::

الجدول هو عنصر [الجدول](/ar/sets/view/table/) في مجموعة Pro. يقوم هذا العنصر بجمع الصفحة بناءً على حدث الاختيار.

## متى تستخدم هذا النمط؟

| الحالة | التصميم المناسب |
|:---|:---|
| نفس الشيء يفعله مع العديد من التسجيلات: نشر، نقل، حذف | خطوط و خطوط "مختارة N" |
| تسجيلات كثيرة واختيارها البحث أو الفلتر | "اختر كل شيء" في قبعة الجدول |
| خط واحد أو ثلاثة أفعال متكررة | علامات في الخط، والباقي في " |
| عمل واحد و دائما مع الجميع: "تطهير السلة" | الزر فوق القائمة دون خيار |
| اختيار هو إجابة النموذج: إلى من إرسال | خيار الخيارات وليس الجدول |
| الشخصية والبديلة: مظهرك، فلترك | لا تسأل، فقط "العودة" - [الحذف](/ar/recipes/remove/delete/) |

## الحالات

:::example {id="recipes/bulk-actions/states" label="الحالات" preview=sandbox}
:::

## على الهاتف

في الهاتف، يظهر فقط قائمة. يمكن الاختيار عن طريق الضغط على أيقونة أو الضغط المطول؛ وسيظهر النص "تم تحديد N" فوق القائمة، بينما ستنتقل الإجراءات تحتها. السؤال يتم عن طريق نافذة. افتح مثالاً كاملاً على الشاشة واختر عرض الهاتف.

:::example {id="recipes/bulk-actions/phone" label="الهاتف" preview=sandbox}
:::

## الكثافة

الجداول في لوحة التحكم — بتركيز مضغوط: `data-sf-density="compact"` يقلل من العلامات، والأيقونات، والخانة الاختيارية على مستوى واحد.

:::example {id="recipes/bulk-actions/density" label="الكثافة" preview=sandbox}
:::

## صياغة النصوص

| الموضع | التصميم المناسب | تجنّب هذا |
|:---|:---|:---|
| خطوط الاختيار | «الخيار 3» · «إلغاء الخيار» | 3 عناصر مكتوبة » |
| سؤال | «3 أخبار » | “هل أنت متأكد؟” |
| عواقب | "سوف يختفي من الموقع والبحث، ويمكن إرجاع 30 يوما من السلة". | “العمل لا رجعة فيه!” |
| الزر | «إلغاء 3 أخبار» / «إلغاء» | “نعم” / “لا” |
| بعد | «مزج 3 أخبار» · «إلغاء» | “تم العملية بنجاح” |

## المكوّنات المستخدمة

| العنصر | المكوّن | الإعداد |
|:---|:---|:---|
| أضف تعليق حول "اختر كل شيء" في القبعة | [الجدول](/ar/sets/view/table/) | إختيار إدخال؛ حدث `sf-view-table-select` مع `ids` |
| الخط "مختار N" في مكان لوحة | صفحة | وفقا `sf-view-table-select`: عدد، "إلغاء الاختيار"، العمل من خلال 8 |
| إجراءات الاختيار - أزرار مع الإطار؛ خطير آخر | [الزر](/ar/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"`؛ “إزالة” – `status="danger"` |
| في صف واحد، وحتى ثلاثة علامات، والباقي في " | [الجدول](/ar/sets/view/table/) | `quick-actions`, `row-actions-visible="always"` |
| سؤال: "إزالة" مملوءة ، "إلغاء" هادئة ، التركيز على "إلغاء" | [نافذة](/ar/smart/overlays/modal/) و[تأكيد الإجراء](/ar/smart/actions/confirm/) | `sf-modal size="question" initial-focus="safe"`، داخل `sf-confirm status="danger" destructive appearance="window"` |
| بعد — “إزالة N” مع “إلغاء” | [`SF.notify`](/ar/guide/functions/actions/notify/) | `action: {label: 'إلغاء'}` |

## إمكانية الوصول

- الجدول - واحد توقف Tab: ↑ ↓ على الخطوط، الفجوة يلاحظ الخط، Shift+F10 أو مفتاح القائمة يفتح قائمة الخطوط.
- يُقرأ علامة الصف باسم "اختر "بيع الخريف"".
- عدد المختارين: "مختار 3"
- السؤال: التركيز على "إلغاء"، وضغط "Enter" أو مسافة لا يزيلان، و "Esc" ينهي العملية؛ بعد الإجابة، يعود التركيز إلى زر الإجراء.

## طريقة التنفيذ

- الإجراءات المتمثلة في الاختيار، مع إطار غير مملوء. الزر الرئيسي على الشاشة واحد، وهو مُعزز؛ بينما زر "حذف" يظهر مع إطار بلون تحذيري وموقع في الأسفل.
- السؤال يطرح ما سيتم الحذف. "حذف 3 أخبار؟" و "حذف 3 أخبار" على الزر، وليس "هل أنت متأكد؟" و "نعم".
- بعد الإجراء، يتم إلغاء التحديد. تختفي عبارة "تم تحديد N"، وتعود اللوحة.

## تعليمات لمساعد الذكاء الاصطناعي

```html
<!-- نمط SIMAI Framework «تحديد الصفوف وتنفيذ إجراءات جماعية»، الإصدار ui-1ed6b6c9a040.
القواعد:
1. استخدم مكوّن Pro بالإعدادات sf-view-table toolbar="false" quick-actions="edit,view" row-actions-visible="always". تتولى الصفحة رسم صف التحديد، لذا اترك bulkActions دون تعيين.
2. راقب sf-view-table-select واقرأ detail.ids. إذا كان ids.length > 0 فاستبدل شريط الأدوات بصف يعرض العدد وزر «إلغاء التحديد» بنمط ghost on-surface. افصل الإجراءات بمسافة 8، واستخدم outline on-surface للإجراءات العادية ثم outline status="danger" لزر «حذف» في النهاية.
3. نفّذ الإجراءات القابلة للعكس، مثل إلغاء النشر، مباشرة وأظهر SF.notify مع «تراجع».
4. للحذف افتح sf-modal size="question" initial-focus="safe" مع sf-confirm status="danger" destructive appearance="window". اذكر في question عدد الأخبار المراد حذفها، وفي consequence ما سيفقده المستخدم وإمكانية استعادته، وسمِّ accept-text بدقة.
5. بعد الحذف اعرض SF.notify({status: 'neutral', icon: 'delete', title: 'حُذفت الأخبار المحددة', action: {label: 'تراجع'}}) مع عدد الأخبار في العنوان. أزِل التحديد عبر clearSelection. -->
<div id="selection-bar" class="flex flex-wrap items-cross-center gap-1" hidden>
  <div class="flex items-cross-center gap-1/3"><span id="selected-count" class="weight-medium" aria-live="polite"></span><sf-button appearance="ghost" scheme="on-surface" text="إلغاء التحديد"></sf-button></div>
  <div class="flex flex-wrap gap-1/3">
    <sf-button appearance="outline" scheme="on-surface" text="نشر"></sf-button>
    <sf-button appearance="outline" scheme="on-surface" status="danger" icon-start="delete" text="حذف"></sf-button>
  </div>
</div>
<sf-view-table id="news" toolbar="false" quick-actions="edit,view" row-actions-visible="always"></sf-view-table>
<script type="module">
  const table = document.querySelector('#news');
  table.addEventListener('sf-view-table-select', (event) => {
    const ids = event.detail?.ids ?? [];
    document.querySelector('#selection-bar').hidden = !ids.length;
    document.querySelector('#selected-count').textContent = `العناصر المحددة ${ids.length}`;
  });
</script>
```

## مواضع الاستخدام

- قائمة السجلات في Larena: الأخبار والمنتجات والصفحات.
- اللوحة SIMAI Pro.
- الرسالة في البريد - الأرشيف، قراءة، حذف.

## ملاحظات التنفيذ

تجمع الصفحة النص "تم الاختيار - N"، كما في المثال. لا تحدد الجدول إجراءات الاختيار الخاصة به؛ بل يتم تمثيلها بثلاثة أزرار مغلفة.

## مواضيع ذات صلة

- [شريط الأدوات أعلى القائمة](/ar/recipes/find/list-toolbar/)
- [الحذف](/ar/recipes/remove/delete/)
- [اختيار طريقة عرض الرسالة](/ar/recipes/notify/which-message/)
- [الجدول](/ar/sets/view/table/), [تأكيد الإجراء](/ar/smart/actions/confirm/)
