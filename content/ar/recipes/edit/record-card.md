---
title: "بطاقة السجل"
description: "اعرض سجلًا واحدًا مع رابط للعودة إلى القائمة، وعنوان تتبعه الإجراءات، وتفاصيل منظّمة في أزواج من التسميات والقيم، وسجل للتغييرات."
---

# بطاقة السجل

يفتح صف القائمة صفحةً تعرض تفاصيل سجل واحد، مثل موقع أو طلب أو مستخدم. ضع مسار العودة إلى القائمة وإجراءات السجل في الأعلى، ثم بطاقة للتسميات والقيم مع زر «تعديل»، ثم سجل الأحداث التي مر بها السجل.

## مثال

القائمة «⋯» في شريط العنوان تحتوي على الإجراءات الأخرى، والإجراءات الخطرة تكون هي الأخيرة، وتوضع خلف الخط. على الشاشة الضيقة، تظهر السجل بشكل مختصر.

:::example {id="recipes/record-card/overview" label="الموقع" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

## متى تستخدم هذا النمط؟

- لقد جاء الرجل لمشاهدة سجل واحد وربما إصلاحه.
- معلومات قصيرة: العنوان، النوع، الموعد النهائي، المسؤول، المبلغ.

إذا كنت تريد أن تكتب في كثير من الأحيان، ثم تأخذ [بطاقة السجلّ](/ar/sets/view/properties/): هناك يتم إجراء كل قيمة في مكانها. عرض مجموع من أربعة أو اثنين من الأرقام دون توقيع في عمود [ألواح القصص](/ar/recipes/notify/dashboard/).

## الحالات

أثناء تحميل البيانات، يتم عرض مساحة فارغة بنفس ارتفاع القسم الأصلي. يتم استخدام عبارة "غير محدد" كقيمة افتراضية. التحدي يكمن في تحديد حالة السطر الذي يحتوي على معلومات مع شرح موجز. إذا لم تتوفر السجلات أو لم يكن هناك إمكانية الوصول إليها، يتم عرض حالة فارغة، مما يشير إلى الإجراء الذي يجب اتخاذه.

:::example {id="recipes/record-card/states" label="الحالات" preview=sandbox}
:::

## على الهاتف

تظهر الأقسام على الهاتف فوق بعضها في عمود واحد، مع إظهار "تاريخ" بعد المعلومات. يظل القائمة "⋯" و "تعديل" في رأس القسم، كأيقونة. افتح مثالاً كاملاً على الشاشة واختَر عرض الهاتف.

:::example {id="recipes/record-card/phone" label="الهاتف" preview=sandbox}
:::

## الكثافة

بطاقة في لوحة التحكم – بتركيز مضغوط: `data-sf-density="compact"` تقلل من عدد الأسطر والمعلومات، بالإضافة إلى تقليل حجم الأزرار.

:::example {id="recipes/record-card/density" label="الكثافة" preview=sandbox}
:::

## المكوّنات المستخدمة

| العنصر | المكوّن | الإعداد |
|:---|:---|:---|
| المسار والاسم | [ترويسة الصفحة](/ar/smart/composite/page-header/) | `heading` اسم السجل؛ المسار [مسار التنقّل](/ar/smart/navigation/breadcrumbs/) في الفتحة `path`، والبند الأخير بلا رابط |
| الانتقال إلى الموقع | [الزر](/ar/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"`, `href` |
| بقية الإجراءات | [زر مع أيقونة](/ar/smart/actions/icon-buttons/) و[القائمة السياحية](/ar/smart/navigation/context-menu/) | `icon="more_horiz"`، `aria-label`، `aria-haspopup="menu"`؛ الفقرة الخطرة - `danger: true`، آخر |
| القسم | [البطاقة](/ar/components/content/card/) | `section.sf-card` مع العنوان `h2` و زر "تغيير" `appearance="ghost"` `scheme="on-surface"` |
| التفاصيل | [قائمة المعلومات](/ar/smart/content/list-description/) | `empty-text="غير محدد"`؛ حالة - `status` عند الخط، الطريق - `mono` و `copy` |
| السجل | [كرونولوجيا](/ar/smart/content/list-timeline/) | `size="1/2"`الأحداث الجديدة من الأعلى |

## إمكانية الوصول

- الفقرات - `section` مع العنوان `h2`؛ يتم قراءة البطاقة حسب العناوين.
- المعلومات – قائمة "توقيع – قيمة": يقرأ المذيع العبارة بأكملها؛ النص في السطر يظهر بالكلمات وليس بالألوان.
- زر "⋯" يسمى "إجراءات إضافية على الموقع" ويشير إلى أنه يفتح قائمة؛ والخانع هو العنصر الأخير.
- يظهر طريق النسخ "نسخ"
- مسار لوحة المفاتيح: مسار الصفحة → "فتح الموقع" → "⋯" → "تغيير" → سطور المعلومات مع الإجراءات.

## طريقة التنفيذ

:::example {id="recipes/record-card/do-dont" label="طريقة التنفيذ"}
:::

- فارغ — من حيث الكلمات. "غير محدد" هو المصطلح المستخدم للإشارة إلى أن القيمة غير متوفرة: علامة الشرطة ("—") تعني "لم يتم التحميل".
- بيانات – معروضة كنصوص. تعرض البطاقة قيمًا كنصوص؛ لتعديلها، استخدم زر "تعديل" في القسم. الحقول المخصصة للقراءة فقط تظهر كنموذج لا يمكن ملؤه.
- المعلومات ليست في جدول مع حقول. "التعليق - القيمة" هي قائمة بمعلومات، وليست جدولاً: الحقول بين الخلايا تفصل ما يقرأ في سطر واحد.
- زر واحد، والباقي في «⋯». في العنوان: الانتقال والقائمة؛ لا ينبغي أن يكون زر "حذف" منفصلاً باللون الأحمر بجانب "تعديل".

## تعليمات لمساعد الذكاء الاصطناعي

```html
<!-- نمط SIMAI Framework «بطاقة السجل»، الإصدار ui-1ed6b6c9a040.
القواعد:
1. اضبط data-sf-density="compact" عند جذر شاشة الإدارة.
2. اضبط heading في sf-header-page على اسم السجل. ضع sf-breadcrumbs في slot="path" واترك العنصر الأخير دون href.
3. ضع في slot="actions" رابطًا باستخدام sf-button appearance="outline" scheme="on-surface" href. اجمع الباقي في sf-menu-context popup يفتحه sf-button-icon icon="more_horiz" مع aria-label وaria-haspopup="menu". ضع الإجراء الحساس أخيرًا بعد separator مع danger: true.
4. استخدم section.sf-card للقسم، مع h2 class="m-0 text-1 weight-medium" وsf-button appearance="ghost" scheme="on-surface" icon-start="edit" text="تعديل".
5. اعرض التفاصيل عبر sf-list-description empty-text="غير محدد"، وstatus لحالة الصف، وmono وcopy للمسار والمفتاح. تجنّب الحقول readonly والجداول المؤطّرة لعرض التفاصيل.
6. ضع sf-list-timeline size="1/2" بجوار التفاصيل، باستخدام md:grid-col-3 وmd:col-span-2 للتفاصيل. انقل السجل تحتها على الشاشة الضيقة. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="متجر «نسيم الشمال»">
      <sf-breadcrumbs slot="path" aria-label="مسار الصفحة" items='[{"label":"المواقع","href":"/sites/"},{"label":"متجر «نسيم الشمال»"}]'></sf-breadcrumbs>
      <sf-button slot="actions" appearance="outline" scheme="on-surface" icon-start="open_in_new" text="فتح الموقع" href="https://northwind.example/"></sf-button>
      <sf-button-icon slot="actions" id="record-more" icon="more_horiz" appearance="outline" scheme="on-surface" aria-label="مزيد من إجراءات الموقع" aria-haspopup="menu"></sf-button-icon>
    </sf-header-page>
    <sf-menu-context id="record-menu" popup aria-label="إجراءات الموقع"></sf-menu-context>
    <div class="grid grid-col-1 md:grid-col-3 gap-3 items-cross-start">
      <section class="sf-card md:col-span-2" aria-labelledby="record-facts">
        <div class="flex items-cross-center gap-2">
          <h2 id="record-facts" class="flex-1 m-0 text-1 weight-medium">التفاصيل</h2>
          <sf-button appearance="ghost" scheme="on-surface" icon-start="edit" text="تعديل"></sf-button>
        </div>
        <sf-list-description empty-text="غير محدد">
          <script type="application/json" data-sf-settings>{"items": [
            {"label": "العنوان", "value": "northwind.example", "href": "https://northwind.example/"},
            {"label": "الشهادة", "value": "صالح حتى 14 ديسمبر", "status": "success"},
            {"label": "جذر الموقع", "value": "/var/www/nord-wind/public", "mono": true, "copy": true},
            {"label": "المسؤول", "value": ""}
          ]}</script>
        </sf-list-description>
      </section>
      <section class="sf-card" aria-labelledby="record-history">
        <h2 id="record-history" class="m-0 text-1 weight-medium">السجل</h2>
        <sf-list-timeline size="1/2" label="سجل الموقع">
          <script type="application/json" data-sf-settings>{"items": [
            {"id": "h1", "time": "2026-11-10T04:00:00+03:00", "status": "success", "title": "أُنشئت نسخة احتياطية"}
          ]}</script>
        </sf-list-timeline>
      </section>
    </div>
  </div>
</div>
<script type="module">
  const anchor = document.querySelector('#record-more');
  const menu = document.querySelector('#record-menu');
  await customElements.whenDefined('sf-menu-context');
  menu.entries = [
    {id: 'stop', text: 'إيقاف', icon: 'pause_circle'},
    {type: 'separator'},
    {id: 'delete', text: 'حذف الموقع', icon: 'delete', danger: true},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
</script>
```

كل قسم هو قائمة الخاصة بك من المعلومات، ومجموعة من التوقيعات لكل منها.

## مواضيع ذات صلة

- [قائمة السجلات](/ar/recipes/find/resource-list/) من أين يفتح البطاقة
- [نموذج الإعدادات](/ar/recipes/edit/settings-form/) - ما يفتح "تغيير"
- [الحذف](/ar/recipes/remove/delete/) - الفقرة "إزالة" في القائمة "<"
