---
title: "عرض عوامل التصفية في لوحة جانبية"
description: "صفِّ القائمة بعدة معايير باستخدام زر «تصفية» ولوحة جانبية تضم مربعات وخيارات. أظهر عدد النتائج في زر التطبيق والفلاتر المختارة كوسوم فوق القائمة."
---

# عرض عوامل التصفية في لوحة جانبية

اجمع عوامل التصفية في لوحة جانبية عند وجود عدة معايير، مثل الحالة والشحن والمسؤول. اترك القائمة مرئية بجوارها، واكتب في زر التطبيق عدد السجلات التي ستظهر. اعرض المعايير المختارة كوسوم فوق القائمة يستطيع المستخدم إزالتها بضغطه واحدة.

## مثال

اضغط على "خيارات"، وحدد "مدفوع" و "بالشحن"، أو أدخل سعر "إلى"، وسيُحسب عدد الطلبات. اضغط على "عرض" لتطبيق الفلاتر وإغلاق القائمة. النوافذ فوق القائمة ستقوم بإزالة العلامات بشكل فردي.

:::example {id="recipes/filter-drawer/overview" label="الطلبات" preview=sandbox log="sf-tag-close sf-drawer-opened sf-drawer-closed" log_console=true log_open=false}
:::

## متى تستخدم هذا النمط؟

- علامات لاختيار ثلاثة أو أكثر، وتجمع بينهما.
- القائمة طويلة، والفلاتر لا تتغير كل دقيقة.

علامة واحدة تحمل قيمتين أو ثلاث – وهي علامة [محدد مقسّم](/ar/smart/actions/segmented/) فوق القائمة، كما في [قائمة السجلات](/ar/recipes/find/resource-list/). عملية الاختيار التي يحتفظ بها الشخص ويختارها مرة أخرى – هي الشكل المحفوظ في [الجدول](/ar/sets/view/table/).

## الحالات

تظهر المرشحات بوضوح حتى بدون الشاشة: زر "مرشحات" ووسوم الشروط، ويمكن إزالة كل منها. إذا لم يتم العثور على أي شيء بناءً على المرشحات، يتم عرض حالة فارغة مع زر "إعادة تعيين المرشحات". أثناء تحديث القائمة، يكون زر "تطبيق" محجوزًا.

:::example {id="recipes/filter-drawer/states" label="الحالات" preview=sandbox}
:::

## على الهاتف

يوجد زر "فلترة" على الهاتف، وهو عبارة عن أيقونة بجانب البحث، وتظهر الشاشة المنزلقة من الأسفل لتغطي كامل عرض الشاشة. يتم عرض العلامات التي تم اختيارها أسفل مربع البحث.

:::example {id="recipes/filter-drawer/phone" label="الهاتف" preview=sandbox}
:::

## الكثافة

خيارات التصفية في لوحة التحكم: بتركيز مضغوط: `data-sf-density="compact"` تقوم بإلغاء تحديد المربعات، والمفاتيح، والأزرار التي تتحكم في المستويات.

:::example {id="recipes/filter-drawer/density" label="الكثافة" preview=sandbox}
:::

## المكوّنات المستخدمة

| العنصر | المكوّن | الإعداد |
|:---|:---|:---|
| بحث | [حقل نصي](/ar/smart/forms/inputs/) | `input-type="search"`, `icon-start="search"`, `aria-label` |
| زر “Filters” | [الزر](/ar/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"` `icon-start="filter_list"`، `data-drawer="toggle"`، `aria-controls` - `id` لوحات |
| لوحة | [لوحة جانبية](/ar/smart/overlays/drawer/) | `modal="false"` `placement="inline-end"` `size="1/2"`, `heading="عوامل التصفية"` |
| علامة من عدة | [مربع اختيار](/ar/smart/forms/checkbox/) | في `fieldset` مع `legend` |
| علامة من واحد | [أزرار اختيار](/ar/smart/forms/radio/) | في `fieldset`، النسخة الأولى هي "أي" |
| السعر “من – إلى” | [سلايدر نطاق](/ar/smart/forms/range-slider/) | `field`، `label="السعر, ر.س."`، في كتلة `measure-narrow`: اثنين من الحقول "من" و "إلى" تحت مسافة الطريق وفي لوحة في جميع أنحاء شاشة الهاتف، وحدة - في التوقيع؛ `lower-label`، `upper-label` |
| ردود لوحة | [الزر](/ar/smart/actions/buttons/) | "إظهار N أوامر" - نوع الافتراضية، يتم إعادة حساب العدد عند كل اختيار؛ "إلقاء" - `appearance="ghost"` `scheme="on-surface"` |
| عوامل التصفية المحددة | [تجي](/ar/smart/content/tags/) | `kind="default"`§`closable`، `close-label` مع الاسم؛ وراءهم "إلقاء كل شيء" `appearance="ghost"``size="1/2"` |
| لم يصل شيء | [حالة فارغة](/ar/smart/feedback/empty-state/) | في الفاتحة `empty` القائمة, `kind="nothing-found"`, عمل "إلقاء الفلاتر" |

## إمكانية الوصول

- أعلن في زر «عوامل التصفية» أنه يفتح لوحة جانبية (`aria-controls`)، وأضف عدد الشروط المختارة، مثل «عوامل التصفية، شرطان محددان».
- ستارة — حوار بعنوان «مرشحات»؛ `Escape` تغلقها وتعيد التركيز إلى الزر.
- المجموعات الشروط - `fieldset` مع `legend`.
- كلا الحرفين السعر والحقول تسمى: "سعر من"، "سعر إلى".
- تم إزالة العلامة والشروط عن طريق الضغط على زر بعنوان "إزالة: تم الدفع". يتم عرض عدد الطلبات التي تم العثور عليها بعد التطبيق.

## طريقة التنفيذ

:::example {id="recipes/filter-drawer/do-dont" label="طريقة التنفيذ"}
:::

- تم اختيار العناصر المرئية. المرشحات النشطة حاليًا معروضة كعلامات فوق القائمة. بدونها، لا يفهم الشخص سبب قلة عدد السجلات.
- زر "عرض 3 طلبات" يوضح ما سيحدث بعد الضغط، بينما "لا يوجد طلبات" يشير إلى أنه لا داعي للضغط. "تطبيق" يفتح تلقائيًا قائمة فارغة.
- * الإجابات ليست متساوية. * "إظهار" هو الرئيسي، "إلقاء" هو هادئ.
- اللوحة لا تخفي القائمة. اللوحة ليست علامة (`modal="false"`): القائمة مرئية بجانبها، وليس خلف ستار.

## تعليمات لمساعد الذكاء الاصطناعي

```html
<!-- نمط SIMAI Framework «عرض عوامل التصفية في لوحة جانبية»، الإصدار ui-1ed6b6c9a040.
القواعد:
1. استخدم sf-drawer modal="false" placement="inline-end" size="1/2" heading="عوامل التصفية". اربطه بزر sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" data-drawer="toggle" عبر aria-controls ومعرّف اللوحة.
2. لعدة قيم اعرض sf-checkbox داخل fieldset مع legend. لقيمة واحدة اعرض sf-radio ضمن fieldset واجعل «أي قيمة» الخيار الأول.
3. في نهاية اللوحة اعرض «عرض النتائج» مع عددها بالنمط الافتراضي، وحدّث العدد عند كل اختيار. عند الصفر اكتب «لا توجد نتائج». استخدم appearance="ghost" scheme="on-surface" لزر «إعادة ضبط».
4. اعرض المرشحات المطبّقة فوق القائمة عبر sf-tag kind="default" closable مع close-label، ثم sf-button appearance="ghost" scheme="on-surface" size="1/2" بعنوان «إعادة ضبط الكل». أخفِ الصف عند عدم وجود مرشحات.
5. إذا لم تطابق المرشحات أي سجل استخدم sf-empty-state slot="empty" kind="nothing-found" مع «إعادة ضبط عوامل التصفية».
6. قد تنقل اللوحة محتواها: ابحث عن الحقول عند وقوع الحدث واربط المستمعات بـ document.
7. للسعر استخدم sf-slider-range field label="السعر بالريال" lower-label="الحد الأدنى للسعر" upper-label="الحد الأعلى للسعر". داخل class="measure-narrow" توضع الحقول تحت المسار حتى على الهاتف. اكتب الوحدة في التسمية وميّز الحد المختار بوسم مثل «حتى ٥٬٠٠٠ ر.س.». -->
<div data-sf-overlay-container data-sf-density="compact">
  <div class="flex flex-wrap gap-2 items-cross-center">
    <sf-input root-class="flex-1 min-w-0" input-type="search" icon-start="search" placeholder="رقم الطلب أو اسم المشتري" aria-label="البحث في الطلبات"></sf-input>
    <sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="عوامل التصفية" data-drawer="toggle" aria-controls="orders-filters"></sf-button>
  </div>
  <div class="flex flex-wrap gap-1 items-cross-center" role="group" aria-label="عوامل التصفية المحددة">
    <sf-tag kind="default" closable text="مدفوع" close-label="إزالة الفلتر "مدفوع»"></sf-tag>
    <sf-button appearance="ghost" scheme="on-surface" size="1/2" text="إعادة ضبط الكل"></sf-button>
  </div>
  <sf-list id="orders" label="الطلبات">
    <sf-empty-state slot="empty" kind="nothing-found" size="1/2" text="لا توجد طلبات تطابق عوامل التصفية."></sf-empty-state>
  </sf-list>
  <sf-drawer id="orders-filters" modal="false" placement="inline-end" size="1/2" heading="عوامل التصفية">
    <form id="filters-form" class="flex flex-col gap-3">
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-1">
        <legend class="p-0 m-bottom-1 weight-medium">الحالة</legend>
        <sf-checkbox name="status" value="new" label="جديد"></sf-checkbox>
        <sf-checkbox name="status" value="paid" label="مدفوع" checked></sf-checkbox>
      </fieldset>
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-1">
        <legend class="p-0 m-bottom-1 weight-medium">التوصيل</legend>
        <sf-radio name="delivery" value="any" label="أي طريقة" checked></sf-radio>
        <sf-radio name="delivery" value="courier" label="التوصيل مع مندوب"></sf-radio>
      </fieldset>
      <div class="measure-narrow"><sf-slider-range label="السعر, ر.س." min="0" max="20000" step="500" value="0,20000" field lower-label="الحد الأدنى للسعر" upper-label="الحد الأعلى للسعر" name="price"></sf-slider-range></div>
      <div class="flex flex-wrap gap-2">
        <sf-button id="filters-apply" text="عرض 3 طلبات"></sf-button>
        <sf-button id="filters-clear" appearance="ghost" scheme="on-surface" text="إعادة ضبط"></sf-button>
      </div>
    </form>
  </sf-drawer>
</div>
```

## مواضيع ذات صلة

- [قائمة السجلات](/ar/recipes/find/resource-list/) - اختيار علامة واحدة
- [القسم الفارغ وأول إجراء](/ar/recipes/progress/empty-state/)
