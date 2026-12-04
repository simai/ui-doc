---
title: "قائمة السجلات"
description: "أنشئ قائمة للمواقع أو الطلبات أو المستخدمين في لوحة الإدارة، مع عدد السجلات والإجراء الأساسي في العنوان، وبحث وتصفية بحسب الحالة، وصفوف تفتح السجل."
---

# قائمة السجلات

تعرض هذه الشاشة الشائعة في لوحة الإدارة سجلات من نوع واحد، مثل المواقع أو الطلبات أو المستخدمين أو الرسائل. ضع العدد والإجراء الأساسي في العنوان، وتحتهما أدوات البحث والتصفية ثم الصفوف. يفتح الضغط على الصف السجل، وتتاح الإجراءات الأخرى من قائمة الصف.

## مثال

أدخل "مدونة" في مربع البحث أو اختر "بمشاكل". إذا لم تجد نتائج، سيظهر الشاشة فارغة مع زر "إظهار الكل". يتم فتح السطر بالضغط، والقائمة "⋯" موجودة على كل سطر.

:::example {id="recipes/resource-list/overview" label="المواقع" preview=sandbox log="sf-list-open sf-list-apply change" log_console=true log_open=false}
:::

## متى تستخدم هذا النمط؟

- هناك عدد كبير من السجلات من نفس النوع، والبحث يتم عن السجل المطلوب لفتحه.
- لكل سجل عنوان، بالإضافة إلى سطرين أقصر: اسم النطاق ونوعه، واسم المؤلف والتاريخ، والمبلغ والعميل.

تجنب استخدام القائمة عند مقارنة السجلات بناءً على عدة أعمدة، مثل المبالغ والتاريخ والأشخاص القريبين من بعضهم البعض؛ هذه هي الجدول [الجدول](/ar/sets/view/table/). استخدام قائمة تتكون من ثلاثة إلى خمسة سجلات دون البحث، هو [القائمة](/ar/smart/content/list/) في الملف، بدون عنوان للصفحة.

## الحالات

القائمة تمر عبر أربع حالات. لا توجد سجلات حتى الآن – حالة فارغة مع إجراء واحد "إنشاء". لم يتم العثور على أي سجلات – ما تم البحث عنه، وزر يعيد جميع السجلات. أثناء تحميل القائمة، تظهر حقول فارغة بدلاً من رمز الدوران. القائمة لم يتم تحميلها – رسالة خطأ مع زر "إعادة".

:::example {id="recipes/resource-list/states" label="الحالات" preview=sandbox}
:::

## على الهاتف

يظهر على الهاتف عنوان يعرض عدد السجلات، وعلامة "إنشاء". يملأ حقل البحث كامل السطر، بينما يظهر مفتاح التبديل أسفله بطول الشاشة. تبقى أسطر القائمة كما هي. افتح مثالاً كاملاً لشاشة الهاتف واختار عرض الهاتف.

:::example {id="recipes/resource-list/phone" label="الهاتف" preview=sandbox}
:::

## الكثافة

شاشة لوحة التحكم — بتصميم مُركّز ومُحكم: `data-sf-density="compact"` يتم وضع الحقول، والمفاتيح، والأزرار، والصفوف داخل مساحة صغيرة.

:::example {id="recipes/resource-list/density" label="الكثافة" preview=sandbox}
:::

## المكوّنات المستخدمة

| العنصر | المكوّن | الإعداد |
|:---|:---|:---|
| العنوان والطريق والعدد | [عنوان الصفحة](/ar/smart/composite/page-header/) | `heading`، `count`؛ الطريق - [قطعة الخبز](/ar/smart/navigation/breadcrumbs/) في الفراولة `path` |
| العمل الرئيسي | [الزر](/ar/smart/actions/buttons/) | في الفلاش `actions`، نظرة افتراضية: ملء اللون الرئيسي، واحد على الشاشة |
| العمل الثاني | [الزر](/ar/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"` |
| بحث | [حقل نصي](/ar/smart/forms/inputs/) | `input-type="search"`, `icon-start="search"`, `aria-label` |
| اختيار | [محدد مقسّم](/ar/smart/actions/segmented/) | مسار مع لافتة، نموذجان أو ثلاثة أقصر مع `count`: على الهاتف، يجب أن تتناسب هذه الخيارات في سطر واحد. |
| الصفوف | [القائمة](/ar/smart/content/list/) | الخطوط من خلال النص: `text`، `supporting`، `icon`، `badge` فقط في السجلات مع مشكلة؛ قائمة الخطوط - `actions` |
| لا يوجد شيء | [حالة فارغة](/ar/smart/feedback/empty-state/) | في الفاتحة `empty` القائمة, `kind="nothing-found"`, عمل واحد "إظهار كل شيء" |

يتم تجميع شاشة لوحة التحكم بضيق شديد: `data-sf-density="compact"` عن طريق تحريك جميع العناصر درجة واحدة للأسفل من جذر الشاشة ([الكثافة](/ar/guide/size-and-type/density/)).

## إمكانية الوصول

- حقل البحث بعنوان «بحث في المواقع»; والنتيجة هي: «تم العثور على 3 مواقع».
- المقطع "كل / مع المشاكل" - مجموعة من المقطع، أسطوانات ←.
- السطر هو نقطة توقف واحدة. `Tab`: `Enter` يفتح التسجيل، قائمة "⋯" - هي زر منفصل باسم "تفاعلات مع الموقع".
- مشكلة بيج هي النص وليس فقط اللون: "شهادة" ، "لا نسخ".
- مسار لوحة المفاتيح: مسار الصفحة → "تصدير" → "إنشاء موقع" → البحث → تبديل → سطور.

## طريقة التنفيذ

:::example {id="recipes/resource-list/do-dont" label="طريقة التنفيذ"}
:::

- "عمل واحد مكتمل. الزر "إنشاء" هو الزر الأساسي الملون الوحيد؛ وأزرار "تصدير" و "استيراد" تحمل إطارات.  زران مكتملان متجاوران يناقشان، مما يؤدي إلى فقدان الإجراء الرئيسي."
- البايث – يظهر فقط مع المشكلة. سجل لا يحتوي على أي علامة، ما لم يكن السجل مرتبطًا بسجل توقف أو سجل حيث انتهت صلاحية الشهادة أو عدم وجود نسخة. "يعمل" باللون الأخضر في كل سطر – يشير إلى ضوضاء لا تكشف عن المشكلة.
- تظهر السطورة تلقائيًا. عند الضغط على السطورة، يتم فتح التسجيل؛ ولا توجد أزرار "فتح" في السطورة. الإجراءات موجودة في القائمة "⋯"، وهي أيضًا تحتوي على إجراءات خطيرة.

## تعليمات لمساعد الذكاء الاصطناعي

انسخ الكتلة بأكملها: فهي تتضمن تنسيق الشاشة والقواعد التي يتم تطبيقها عليها.

```html
<!-- نمط SIMAI Framework «قائمة السجلات»، الإصدار ui-1ed6b6c9a040.
القواعد:
1. ضع data-sf-density="compact" على جذر شاشة الإدارة.
2. في sf-header-page اجعل heading نوع السجلات وcount عددها، وأضف sf-breadcrumbs في slot="path".
3. ضع في slot="actions" زرًا أساسيًا ممتلئًا بالنمط الافتراضي، واجعل الأزرار الأخرى appearance="outline" scheme="on-surface".
4. ابنِ البحث بواسطة sf-input input-type="search" icon-start="search" root-class="flex-1 min-w-0" وaria-label. للتصفية استخدم sf-segmented بخيارين أو ثلاثة، مع count وعناوين قصيرة تناسب صفًا واحدًا على الهاتف.
5. اعرض الصفوف باستخدام sf-list. اجعل text الاسم وsupporting سطرًا يجمع النطاق والنوع. اعرض badge {text, tone} من كلمة أو كلمتين فقط للسجل الذي يحتاج إلى انتباه.
6. عند sf-list-open افتح السجل مباشرة دون زر «فتح» داخل الصف. اجمع الإجراءات الأخرى في list.actions.
7. للنتيجة الفارغة استخدم sf-empty-state slot="empty" kind="nothing-found" مع إجراء واحد لاستعادة عرض الجميع.
8. عند الحذف طبّق التأكيد المبيّن في نمط «الحذف». -->
<div class="flex flex-col gap-3" data-sf-density="compact">
  <sf-header-page heading="المواقع" count="9">
    <sf-breadcrumbs slot="path" aria-label="مسار الصفحة" items='[{"label":"الاستضافة","href":"/hosting/"},{"label":"المواقع"}]'></sf-breadcrumbs>
    <sf-button slot="actions" appearance="outline" scheme="on-surface" icon-start="download" text="تصدير"></sf-button>
    <sf-button slot="actions" icon-start="add" text="إنشاء موقع"></sf-button>
  </sf-header-page>
  <div class="flex flex-col md:flex-row gap-2 md:items-cross-center">
    <sf-input root-class="flex-1 min-w-0" input-type="search" icon-start="search" placeholder="الاسم أو النطاق" aria-label="البحث في المواقع"></sf-input>
    <sf-segmented aria-label="المواقع المعروضة" value="all" items='[{"value":"all","label":"الكل","count":9},{"value":"problems","label":"تحتاج إلى انتباه","count":4}]'></sf-segmented>
  </div>
  <sf-list id="sites" label="المواقع">
    <sf-empty-state slot="empty" kind="nothing-found" size="1/2" text="عدّل عبارة البحث أو اعرض جميع المواقع."></sf-empty-state>
  </sf-list>
</div>
<script type="module">
  const list = document.querySelector('#sites');
  await customElements.whenDefined('sf-list');
  list.actions = [{id: 'visit', text: 'فتح الموقع', icon: 'open_in_new'}];
  list.setItems({items: [
    {id: 's1', text: 'متجر «نسيم الشمال»', supporting: 'northwind.example · المتجر', icon: 'storefront'},
    {id: 's3', text: 'مدونة السفر', supporting: 'travel.example · مدونة', icon: 'article', badge: {text: 'الشهادة', tone: 'warning'}},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => { location.href = `/sites/${event.detail.id}/`; });
</script>
```

## مواضيع ذات صلة

- [بطاقة السجل](/ar/recipes/edit/record-card/) ما يفتح الخط
- [قائمة فارغة](/ar/recipes/progress/empty-state/) - الشاشة الأولى عندما لا توجد تسجيلات
- [عرض عوامل التصفية في لوحة جانبية](/ar/recipes/find/filter-drawer/) - عندما يكون اختيار علامة واحدة قليلا
- [الحذف](/ar/recipes/remove/delete/)
