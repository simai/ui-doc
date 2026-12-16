---
title: "مستويات التخطيط"
description: "تعلم كيف تقسم الصفحات والأقسام والمكوّنات المسؤولية وأي أنواع العقدة تشحن مع SIMAI Framework."
---

# مستويات التخطيط

التخطيط ينظم الصفحة إلى مستويات المسؤولية. كل عقدة لديها نوع يحدد دورها وكيف يتم تقديمها.

## ثلاثة مستويات من المسؤولية

اقرأ التخطيط من أعلى إلى أسفل.

| الرتبة | المسؤولية | القيود المقيده |
|:---|:---|:---|
| **الصفحة** | يحدد حدود الوثيقة وحاويتها الخارجية | لا يمكن أن تكون متداخلة داخل صفحة أخرى |
| **القسم** | مجموعات جزء واحد ذو معنى من الصفحة، مثل مقدمة أو فوائد أو نتائج أو تفاصيل الاتصال | لا يقوم بتحميل البيانات أو تنفيذ الإجراءات |
| **المكوّن** مُكوّن | يمثل عنصرًا فرديًا داخل قسم، مثل زر أو بطاقة أو حقل. | لا يتحكم في إخوته |

اختر مستوى وفقًا لما يحتاج الجزء إلى القيام به:

- استخدم **قسم** لترتيب العناصر المجاورة ومنحها سمة مشتركة.
- إذا ظهر قسم حول موضوع واحد على عدة صفحات، فاحفظه كـ **كتلة**، قالب وصفة قابل لإعادة الاستخدام. انظر [الكتلة](/ar/guide/layouts/building/block/).
- لعنصر واجهة مستخدم قابل للتكرار، استخدم **مكوّن** من الكتالوج.
- للحصول على عنصر مع السلوك والحالة، استخدم مكوّن **مكوّن ذكي**. انظر [مكوّنات Smart والمكوّنات المركبة في تخطيط](/ar/guide/layouts/building/smart-component/#العقد-الإعلاني).

التفاف كل فقرة في قسمها يضيف التعشيش غير الضروري.

على سبيل المثال، يمكن أن يحتوي قسم الكتالوج على عنوان وعمودين، أحدهما للمرشحات والآخر لبطاقات المنتج. الزر الذي يعيد تعيين المرشحات هو مكوّن. يعرض هذا المستند الهيكل:

:::code {src="../../../../../examples/guide/layout-inspector/assets/catalog.ar.json" lang="json" title="صفحة الكتالوج والقسم والأعمدة"}
:::

## نوع العقدة

كل عقدة لديها **نوع**. العقد الخاص بها يعلن البيانات والإعدادات التي تقبلها العقدة وفتحاتها وكيف يتم تقديمها والموارد التي تحتاجها. كل [نوع بيان](/ar/guide/layouts/reference/type-manifest/) يحدد عقد واحد. معا تشكل بيانات السجل **سجلّ الأنواع**. يرفض الإطار أنواع العقدة غير المعروفة.

أسماء النوع تجمع بين مساحة الاسم واسم، كما هو الحال في `layout.section` و `content.paragraph` و `smart.button` و `project.product-card`.

## المدمج في أنواع

يتضمن الإطار ما يكفي من الأنواع المضمنة لإنشاء صفحة دون تحديد أنواع مخصصة.

| النوع | الغرض | المخرجات |
|:---|:---|:---|
| `layout.page` | جذر المستند مع فتحة `default` | `<main>` |
| `layout.section` | قسم الدلالي مع فتحة `default` | `<section>` |
| `layout.columns` | أعمدة مع فتحة `columns` وإعداد `columns` من 1 إلى 12 | شبكة العمود |
| `layout.container` | جزء من قسم بعرضه الخاص وفتحة `default` | حاوية `<div>` |
| `layout.grid` | شبكة الكتل (هكذا اسمها في الكتالوج): خلايا متساوية، الفتحة `default`، وافتراضيًا ثلاثة أعمدة على أي شاشة والفجوة 5؛ الكتلة التي لا ترسم شيئًا لا تحصل على خلية | `<div>` بشبكة |
| `layout.spacer` | مساحة عمودية مع إعداد `size` من 1 إلى 8 | فارغة `<div>` |
| `layout.area` | منطقة قابلة للتحرير من قبل المؤلف داخل تخطيط | `<div>` |
| `content.heading` | العنوان من المستوى 1 إلى 6 مع نص منظم | `<h1>`–`<h6>` |
| `content.paragraph` | فقرة مع نص منظم | `<p>` |
| `layout.regions`, `layout.region` | [مناطق الصفحة](/ar/guide/layouts/building/slots/#مناطق-الصفحات) الاسم | معالم مثل `header` و `main` و `aside` |
| `layout.scope` | الوالد المشترك لـ [ربط المكوّنات مع الطرق](/ar/guide/layouts/building/composite-smart-component/) | `<sf-composition-scope>` |
| `element.button`, `element.button-icon`, `element.badge`, `element.icon` | زر (رابط على غرار زر مع `href`)، زر رمز، شارة، وأيقونة | `<sf-button>`, `<sf-button-icon>`, `<sf-badge>`, `<sf-icon>` |
| `form.form`, `form.input`, `form.textarea`, `form.checkbox`, `form.switch`, `form.select`, `form.button-submit` | شكل التفاف كتلها (`method` هو `post` أو `get`) وحقولها. حقل غير مسمى يحصل على تسمية من اسمها (`name`، `phone`، `email`، `message`) أو كلمة "حقل" في لغة المستند. | `<form>`، `<sf-input>`، `<sf-input-textarea>`، `<sf-checkbox>`، `<sf-switch>`، `<sf-dropdown>`، و`<sf-button>` التي تقدم النموذج |

في كتالوج المحرّر لا تحمل كتلتان الاسم نفسه، والبحث بالاسم يُدرج الكتلة
المقصودة بالضبط: `layout.grid` هي «شبكة الكتل»، و`form.select` هي «القائمة
المنسدلة»، و`form.textarea` هي «الحقل متعدد الأسطر».

يحدد متغير `accent` من `layout.section` خلفية `accent` باستخدام `bg-primary color-on-primary`. يستخدم النص في القسم أدوار `on-primary`.

انظر نوع التسجيل في توزيعة `ui` (`distr/core/contracts/composition-types.v1.json`) للحصول على القائمة الكاملة لأنواع القيم المقبولة.

كل عقدة مدمجة تعرض سمة `data-sf-composition-id` مساوية لمعرف العقدة. يستخدم المحرر هذه السمة للعثور على العقدة في [قماش](/ar/guide/layouts/editor/overview/#قماش-وتراكب). يتم تقديم المكوّن الذكي كعلامة مكوّن بدون هذه السمة. إذا كان يجب تحديد نوع مخصص في المحرر، فيجب أن يضيف العارض الخاص به السمة.

الأنواع المضمنة التالية تقبل هذه الإعدادات:

| النوع | حقول العقدة | خيارات `presentation` |
|:---|:---|:---|
| `layout.page` | فتحة `default` | — |
| `layout.section` | فتحة `default` | المسبقة `surface`، `contrast` والتعديل `contained`، `spacious` |
| `layout.columns` | `props.columns` هو عدد صحيح من 1 إلى 12. تقبل فتحة `columns` من 1 إلى 12 طفلًا. | معدل `equal`، `responsive` |
| `content.heading` | `data.level` من 1 إلى 6، `data.content` للنص المنظم، و`props.align` و`props.hidden` لكل نقطة توقف | — |
| `content.paragraph` | `data.content` للنص المنظم و `props.align` و `props.hidden` لكل نقطة توقف | معدل `lead`، `muted` |

تقبل فتحات `default` و `columns` العقد في فئات `layout` و `content` و `smart`.

ينتج العارضون المدمجون المخرجات التالية:

- `layout.columns` (1.1.0) الاستخدامات SIMAI Framework الأدوات المساعدة الشبكة. فإنه يجعل `<div class="sf-composition-columns grid gap-4 grid-col-N" data-composition-columns="N">` واجعل كل طفل يرزق بطفل. `columns` فتحة في `<div class="sf-composition-column">`. كل طفل هو عمود واحد. يمكنك تعيين `columns` و `gap` لكل نقطة توقف: `"columns": {"xs": 1, "md": 2}` تنتج `grid-col-1 md:grid-col-2`. قيمة واحدة مثل `"columns": 2` ينطبق على جميع الشاشات، بما في ذلك الهواتف. لتجميع عدة عقد في عمود، أضف واحدًا `layout.section` إلى الــدورة `columns` فتحة ووضع العقد في بلدها `default` فتحة. هذا القسم مجموعات الأشقاء. العارض لا تحقق عدد الأطفال ضد `columns`. مع `columns: 2`يصبح الطفل الثالث عمودًا ثالثًا دون تشخيص.
- النوع الذي يظهر فيه البيان يصادق على `presentation`. لا تظهر الإعدادات المسبقة للمقاطع والعمود والمعدّلات في HTML. تنبعث من معدّلات الفقرة الأدوات المساعدة: تنتج `lead` `text-large color-on-surface-variant`، وتنتج `muted` `color-on-surface-variant`.
- `content.heading` و `content.paragraph` يجعلان `<h1>` — `<h6>` و `<p>`. بدون إعدادات، لا تحتوي هذه العناصر على فئات وتستخدم أنماط النص الافتراضية. يصدر الإعداد `align` `text-start` أو `text-center` أو `text-end`. يصدر الإعداد `hidden` `hidden` أو `block`. كلا نقاط التوقف الدعم. على سبيل المثال، ينتج `"align": {"xs": "center", "md": "start"}` `text-center md:text-start`. راجع [النصّ المنظّم](/ar/guide/layouts/content-and-data/structured-text/) لعرض العلامات والروابط.
- مع الإعدادات الافتراضية، `layout.section` (1.2.0) مخرجات الصفحة التباعد وحاوية: `<section class="p-y-8">` مع `frame` و`content` أجزاء. انظر [القسم](/ar/guide/layouts/building/section/).
- `layout.page` دائما تنبعث منها `<main>`. إذا كانت الصفحة المضيفة تحتوي بالفعل على `<main>`، فاستخدم `layout.section` أو نوع آخر لجذر المستند.
- بالنسبة للأعمدة، يسرد `render()` `composition/layout` في `assets`. توفر صفحة نمط الصفحة هذا المورد. لا يوجد ملف منفصل بهذا الاسم في التوزيعة.

### أعمدة على شاشات ضيقة

منذ `layout.columns` 1.1.0، تقوم مرافق الإطار بتمرير شبكة العمود بدون عمود مخصص CSS. تنطبق قيمة `columns` رقمية في جميع العروض. لتكديس الأعمدة على الهواتف، اضبط عدد الأعمدة لكل نقطة توقف:

```text
"props": {"columns": {"xs": 1, "md": 3}, "gap": 4}
```

تستخدم الشبكة نفس [نقاط التوقف كمرافق](/ar/guide/utilities/conditions/#نقاط-توقّف-إطار-العرض) وتأخذ `gap` من [مقياس التباعد](/ar/guide/size-and-type/spacing-scale/). لا تظهر تعديلات `equal` و `responsive` في HTML.
