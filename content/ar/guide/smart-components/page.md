---
title: "استخدام المكوّن في الصفحة"
description: "استخدم المكوّنات الذكية في HTML وJavaScript عبر السمات والخصائص وأحداث التغيير والطلبات القابلة للإلغاء وأزرار sf-actiondata."
---

# استخدام المكوّن في الصفحة

يمكنك استخدام مكوّن ذكي مباشرة في ترميز الصفحة أو JavaScript بدون تجميع. إعدادات العرض كسمات أو خصائص، وقراءة القيم من العنصر، والاستماع إلى أحداث DOM، واستدعاء الإجراءات من خلال أساليب العناصر أو الأزرار باستخدام `data-sf-action`.

## إضافة مكوّن إلى صفحة

يتضمن توزيع `ui` مكوّنات ذكية في `distr/smart/`. Loader يحدد موقعها باستخدام `window.sfPath`، الذي يحدده قالب المشروع مرة واحدة قبل تحميل `core.js`. انظر [تحميل النظام](/ar/guide/connection/project-setup/#ترتيب-التحميل) و [الإعدادات العالمية](/ar/guide/connection/project-setup/#الإعدادات-العامة). قم بتضمين هذه الأسطر الثلاثة في رأس الصفحة:

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>window.sfPath = '/assets/simai-framework/ui/distr/';</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

بمجرد تحميل Core، أضف علامة المكوّن إلى الصفحة:

:::internal_preview {size="tall" title="مثال حي"}
[افتح العرض التوضيحي](/ar/demos/guide/smart-button/)
:::

:::code {src="../../../../examples/guide/smart-button/index.ar.html" lang="html" title="فهرس.html"}
:::

عندما يجد Loader `<sf-button>`، فإنه يقوم بتحميل الزر الذكي واعتمادياته. كما أنه يلتقط العناصر المضافة لاحقًا، مثل الترميز المستلم من الخادم.

- يقوم المكوّن الذكي الأول بتحميل [وقت التشغيل المشترك](/ar/guide/smart-components/runtime/) مرة واحدة للصفحة.
- دبوس Core والمكوّنات الذكية لنفس الإصدار. استخدم جميع الملفات من هذا الإصدار. انظر [الافراج عن سجل والافراج](/ar/guide/connection/delivery/#الإصدار-وسجلّه).
- لاستخدام مكوّن من حزمة، قم بالإعلان عن الحزمة في `SF_BOOT_CONFIG.packages` قبل تحميل Core، ثم أضف علامة المكوّن. إذا كانت الحزمة مفقودة من التكوين، فإن Loader تتخطى المكوّن وتسجل العلامة والسبب في وحدة التحكم. هذا ينطبق على `<sf-view-table>` و `<sf-view>` و `<sf-view-properties>` و `<sf-admin-menu>` والمكوّنات الأخرى من حزمة `pro`. انظر [حزمة `pro` مسبقة الصنع](/ar/guide/introduction/structure/#حزمة-pro-الجاهزة) و [حزم الشركاء والمشاريع](/ar/guide/smart-components/packages/).

## انتظر تعريف العنصر

إذا كان البرنامج النصي يحتاج إلى استخدام عنصر بمجرد ظهوره على الصفحة، فانتظر حتى يتم تعريف العلامة:

```js
await SF.whenDefined('button'); // مطابق لـ customElements.whenDefined('sf-button')
const button = document.querySelector('sf-button');
```

- انتظر حتى لو تم تحميل البرنامج النصي المكوّن بالفعل. لا يمكن تعريف العلامة إلا بعد توفر وقت التشغيل المشترك.
- الإعدادات والقيم جاهزة للاستخدام بمجرد تعريف العلامة.
- `SF.whenDefined()` لا يقوم بتحميل المكوّن. إذا كانت العلامة غائبة عن الصفحة، يبقى الوعد معلقاً. لإنشاء عنصر جديد، استخدم `await SF.createAsync('button')`. انظر [أحداث Loader](/ar/guide/connection/loader/#أحداث-المحمّل).
- يقوم العنصر بإرسال الحدث الأساسي `sf-after-render` بعد كل عرض. انظر [واجهة قاعدة](/ar/guide/smart-components/model/#واجهة-قاعدة).

## مثال

```html
<sf-switch id="notify" label="الإشعارات" name="notify"></sf-switch>

<sf-modal id="confirm" heading="هل تريد حذف السجلّ؟">…</sf-modal>
<button type="button" data-sf-action="confirm.open">حذف</button>

<script>
  document.querySelector('#notify')
    .addEventListener('change', (event) => console.log(event.currentTarget.checked));
</script>
```

| عضو واجهة | كيفية استخدامه على الصفحة |
|:---|:---|
| إعداد الإعداد | تعيين سمة علامة مثل `label` أو `size`. قوائم تمرير والكائنات كخصائص، على سبيل المثال `element.items = [...]`. |
| القيمة | اقرأ خاصية على العنصر، مثل `element.checked` أو `element.selected`. |
| الحدث | اتصل بـ `addEventListener` على العنصر. |
| الإجراء | اتصل بطريقة مثل `element.open()` أو استخدم زرًا مع `data-sf-action="<id>.<action>"`. |

## أسماء الأحداث

أسماء الأحداث والحمولات تأتي من [المفردات المشتركة](/ar/guide/smart-components/names/). يعلن البيان عن حدث مع **فعل** مثل `close` أو `saved` أو `change`. يستمد البناء اسم الحدث DOM:

| نوع | نمط | مثال |
|:---|:---|:---|
| طلب | `<tag>-<verb>` | `sf-view-properties-close` |
| حدث مكتمل | `<tag>-<verb>ed` | `sf-view-properties-saved` |
| حدث السمة المشتركة | `sf-<trait>-<verb>` مع `tag` في `detail` | `sf-field-reset` |
| حدث المتصفح الأصلي | الاسم الأصلي عندما `"carries": "native"` | `change`, `input` |
| حدث مكوّن حزمة الشركاء | `<tag>-<verb>` مع بادئة الحزمة | `acme-map-pick` |

تتلقى قواعد التجميع الحدث كـ `<role>.<verb>`. أدخل الفعل فقط في قائمة `events` في البيان. يوجد خطأ في اسم `sf-…` لأن الإنشاء يولد هذا الاسم. ضع علامة على فعل مكوّن محدد باستخدام `"own-verb": true` وقم بتخزين التسمية التي تواجه المستخدم في ملف اللغة تحت `events.<name>.label`.

- `detail` هو كائن دائمًا، كما هو الحال في `select {ids}` و `delete {ids, revisions}`.
- تضمين المعرفات والبيانات فقط في `detail`. اترك عناصر DOM خارج الحمولة.
- أسماء الأحداث لا تستخدم أي من الأسماء المستعارة ولا اللاحقة `-intent`. الأسماء القديمة مثل `sf-accordion:toggle` و `sf-menu:navigate` و `sf-field:reset` و `sf-code-input:complete` تظل متاحة كأسماء مستعارة مع تاريخ انتهاء الصلاحية بينما تعتمد المكوّنات نمط التسمية.
- ينتج عن كل إجراء حدث واحد، يتم إرساله بواسطة المكوّن الذي يمتلك الإجراء. تخلق خطوة `emit` الخاصة بالجمعية حدثًا مميزًا للتجميع. لا تقدم حدث جزء تحت اسم الجمعية.

## حدث التغيير

`change` تقارير **إجراء المستخدم**: المستخدم تغيير قيمة مباشرة أو الضغط على زر التي استدعت إجراء مثل إعادة تعيين.

- لا يؤدي تعيين قيمة خارجيًا من خلال إعداد أو إجراء أو إعادة ضبط نموذج إلى إرسال إشعار تغيير. تتصرف حقول HTML الأصلية بنفس الطريقة.
- قاعدة التجميع التي تحتاج أيضًا إلى مراقبة التغييرات الخارجية تستمع إلى `data.<key>` على المفتاح المرتبط بالقيمة.
- يمكن لحقل النموذج استخدام أحداث `input` و `change` الأصلية (`"carries": "native"`). يجب أن تصل إلى عنصر المضيف. اقرأ القيمة من المضيف في المستمع لأن `event.target` قد يكون الإدخال الداخلي.

```js
const quantity = document.querySelector('#amount');
quantity.addEventListener('change', () => {
  // اقرأ القيمة من المضيف، فقد يكون event.target حقل إدخال داخليًا.
  console.log(quantity.value);
});
```

## طلبات الإلغاء

إعلان `"cancelable": true` عندما يقوم مكوّن بإرسال حدث **قبل** يتصرف وينتظر اتخاذ قرار.

| من يستطيع التراجع | كيف |
|:---|:---|
| الصفحة | اتصل بـ `event.preventDefault()`. |
| قاعدة الجمعية | استخدم الخطوة `refuse`. انظر [القواعد](/ar/guide/smart-components/rules/). |

إذا تم رفض الطلب، فسيرجع الإجراء `refused`. تتضمن الأمثلة إعادة تعيين حقل لقيمته الموروثة وإغلاق نافذة.

```js
const editor = document.querySelector('#editor');
editor.addEventListener('sf-modal-close', (event) => {
  if (event.detail.unsaved && event.detail.reason !== 'api') {
    event.preventDefault(); // إبقاء مربّع الحوار مفتوحًا
  }
});
```

## أزرار مع `data-sf-action`

تعيين `data-sf-action="<element ID>.<action>"` على زر صفحة لاستدعاء إجراء دون كتابة JavaScript. يتم إنشاء الإجراءات المتاحة من قائمة `actions` المكوّن.

```html
<sf-drawer id="filters" label="عوامل التصفية">…</sf-drawer>
<button type="button" data-sf-action="filters.open">عوامل التصفية</button>
<button type="button" data-sf-action="orders.refresh">تحديث القائمة</button>
```

يستخدم محتوى الفتحة العادي أيضًا هذه السمة لطلب إجراء من تجميعها. انظر [مواضع الإدراج](/ar/guide/smart-components/slots/).

## قياس عنصر

تستخدم العديد من علامات المكوّنات الذكية `display: contents`. لدى أطفالهم أبعاد، لكن المضيف يشغل صفر بكسل. على سبيل المثال، يمكن أن يكون `<sf-button>` `offsetHeight` من `0` على الرغم من أن زره مرئي ويعمل. في الاختبارات الآلية وأدوات الذكاء الاصطناعي، قم بقياس المحتوى المقدم، مثل `element.querySelector('button')` أو العنصر الأول للطفل.

لا تزال الأنماط المحددة على العلامة تصل إلى الترميز المقدم. إلى جانب `display: contents`، تحتفظ العلامة بأنماط قابلة للتوريث للون والخط (باستثناء حجم الخط) ومحاذاة النص والتغليف و `direction`، وكذلك جميع الخصائص المخصصة `--sf-…`. يرث ترميز المكوّن الأنماط المقدمة من خلال سمة `style` أو `element.style.color` أو `element.style.setProperty('--sf-…', …)`. يتم استبعاد حجم الخط من المضيف لتجنب تطبيق حجم نسبي مرتين.

## حدود واجهة الصفحة

- قراءة الحالاتة من خلال القيم. واجهة لا يوجد لديه أساليب حاصل.
- استمع إلى أحداث الجمعية الخاصة. أجزائها داخلية للجمعية.
- الحالاتة مرئية في الترميز بدون فئات الحالاتة المضافة بواسطة نص برمجي. انظر [الترميز والقوالب](/ar/guide/smart-components/markup/).

## انظر أيضًا

- يصف [نموذج المكوّن](/ar/guide/smart-components/model/) الأجزاء الأربعة للواجهة.
- [التحميل وبيئة التشغيل المشتركة](/ar/guide/smart-components/runtime/) يفسر أمر التحميل.
- يغطي [النوافذ واللوحات](/ar/guide/smart-components/layers/) أسباب الإغلاق وحدث `<tag>-close`.
- [الأسماء والمصطلحات المشتركة](/ar/guide/smart-components/names/) يسرد الأفعال الحدث والحمولات الخاصة بهم.
