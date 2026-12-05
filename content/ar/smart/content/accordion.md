---
title: "الأكورديون"
description: "أنشئ أقسامًا قابلة للطيّ من البيانات أو HTML لمجموعات الحقول ولوحات الإعدادات والأسئلة الشائعة."
---

# الأكورديون

:badge[sf-accordion]{variant=outline scheme=on-surface size=1/2} :badge[1.2.6]{variant=outline scheme=on-surface size=1/2}

يقوم الأكورديون بتقسيم المحتوى إلى أقسام تفتح وتغلق عند تنشيط عناوينها. استخدمه لحقول التسجيل أو الإعدادات أو الأسئلة الشائعة. حدد الأقسام مع البيانات أو عناصر `<details>`. الأحجام والمتغيرات والعلامات والسلوك المفتوح لمرة واحدة تتطابق مع الأكورديون المستند إلى الصنف. للتبديل بين طرق عرض الكائن نفسه، استخدم [الألسنة](/ar/smart/navigation/tabs/).

للحصول على ترميز ثابت بدون JavaScript، راجع [الأكورديون المستندة إلى الطبقة](/ar/components/content/accordion/).

## مثال

:::example {id="smart-components/accordion/overview" label="ثلاثة أقسام أحدها موسَّع" preview=sandbox log="sf-accordion-toggle" log_console=true log_open=false}
:::

## بنية HTML

اضبط `items` على مجموعة من كائنات `{id, title, content, open, disabled, icon, badge}`. قم بتعيين المصفوفة إلى الخاصية أو مرر نفس المصفوفة مثل JSON في السمة.

```html
<sf-accordion items='[{"id":"main","title":"أساسيات أساسية","content":"الاسم والوصف."}]'></sf-accordion>
```

تحدد الطرق والأحداث قسمًا بواسطة `id`. إذا تم حذفها، فإن موضعها يحدد المعرف (`section-1` و `section-2` وما إلى ذلك).

- يقبل `content` النص العادي. للترميز، أعلن عن فتحة مثل `{"id": "help", "title": "Help", "slot": "help"}` وزود الطفل بـ `slot="help"`.
- بدون `items`، يستخدم المكون عناصر `<details>` الفرعية وعناوينها وأنماطها في `<summary>` مثل الأقسام التي تعتمد على البيانات. استخدم هذا النموذج للروابط أو القوائم أو الحقول:

```html
<sf-accordion>
  <details open>
    <summary>قسم من الترميز</summary>
    <p>محتوى يتضمّن <a href="#">رابطًا</a>.</p>
  </details>
</sf-accordion>
```

:::example {id="smart-components/accordion/markup" label="أقسام مبنيّة بعناصر details"}
:::

## الأشكال المتاحة

### السطح

`appearance`  —  الافتراضي `flush`  —  [المرجع](#السمات)

اختر السطح مع `appearance`. يستخدم المتغير الافتراضي `flush` فواصل بدون تعبئة أو زوايا مستديرة. تناسبها مباشرة في صفحة أو بطاقة أو لوحة. استخدم `default` للأقسام المملوءة أو `outline` لحدود رقيقة دون ملء. يقوم الأكورديون الموجود داخل قسم برسم فواصل في كل متغير.

:::example {id="smart-components/accordion/appearance" label="الأنماط flush وdefault وoutline"}
:::

### الحجم

`size` • [المرجع](#السمات)

بدون `size`، يحتوي العنوان على مسافات سخية لصفحة نصية. اضبط `size` لتتناسب مع ارتفاع `sf-input` أو `sf-button` بنفس الحجم، كما هو الحال في لوحة الإعدادات.

:::example {id="smart-components/accordion/sizes" label="المقاسات 1/2 و1 و2"}
:::

### الأيقونة

`marker`  —  الافتراضي `chevron`  —  [المرجع](#السمات)

تعيين `marker` للإشارة إلى التوسع مع شيفرون (افتراضي) أو زائد وناقص الرموز (`plus-minus`).

:::example {id="smart-components/accordion/marker" label="علامات سهم وجمع وطرح"}
:::

### توسيع قسم واحد في كل مرة

`single` • [المرجع](#السمات)

مع `single`، يتم إغلاق القسم السابق عند فتح قسم. هذا يعمل بشكل جيد للأسئلة الشائعة.

:::example {id="smart-components/accordion/single" label="أسئلة شائعة بقسم مفتوح واحد"}
:::

### قسم منفرد

`single-section`  —  الافتراضي `static`  —  [المرجع](#السمات)

يعرض المقطع الوحيد محتواه تحت عنوان ثابت. استخدم `single-section="toggle"` لإبقائه قابلاً للطي، على سبيل المثال عندما تتم إضافة المزيد من الأقسام لاحقًا.

:::example {id="smart-components/accordion/single-section" label="قسم منفرد"}
:::

## الحالات

### موسَّع

تعيين `open: true` لتوسيع قسم في البداية. تظل الأقسام الأخرى مغلقة حتى يتم فتحها.

:::example {id="smart-components/accordion/state-open" label="أقسام موسّعة وأخرى مطويّة"}
:::

### معطّل

`disabled: true` يعطل عنوان القسم. لا يمكن فتح القسم، وتخطي التنقل في لوحة المفاتيح.

:::example {id="smart-components/accordion/state-disabled" label="أقسام مفعّلة وأخرى معطّلة"}
:::

## السلوك

### الدوالّ وحدث التبديل

`open(id)` و `close(id)` و `toggle(id)` يغيرون حالة القسم ويعودون ما إذا كان قد تغير. `isOpen(id)` يبلغ ما إذا كان مفتوحا. كل تغيير يرسل `sf-accordion-toggle` مع `id` و `open` و `source`. يحدد إجراء المستخدم المصدر إلى `user` واستدعاء الطريقة يحدده إلى `method`. في وضع `single`، يقوم القسم الذي يغلق الإرسال الخاص به بعد ذلك.

```js
const faq = document.querySelector('sf-accordion');
faq.addEventListener('sf-accordion-toggle', (event) => {
  if (event.detail.open) history.replaceState(null, '', `#${event.detail.id}`);
});
faq.open(location.hash.slice(1));
```

تشير أزرار المثال إلى `open()` و`toggle()`. يعرض السطر الموجود أسفل الأقسام URL في القسم المفتوح لأن إطار المثال لا يحتوي على URL من تلقاء نفسه ولا يسمح المتصفح بـ `replaceState` هناك. يوضح السجل ما إذا كان `user` أو `method` قد فتح القسم.

:::example {id="smart-components/accordion/from-code" label="التحكّم في الأقسام برمجيًا" preview=sandbox log="sf-accordion-toggle" log_open=true}
:::

## إمكانية الوصول

- يحتوي كل رأس قسم على زر مع `aria-expanded` و `aria-controls` داخل عنوان في `heading-level` (الافتراضي 3).
- `Enter` و `Space` تبديل القسم. `↓` و `↑` دورة من خلال العناوين. `Home` و `End` الانتقال إلى الأول والأخير. يتم تخطي العناوين المعوقين.
- مع ما يصل إلى ستة أقسام، فإن محتوى كل قسم هو منطقة تحمل اسمها.

## المرجع

### السمات

| السمة | النوع | افتراضي | القيم | السلوك |
|:---|:---|:---|:---|:---|
| `single` | boolean | لا | — | قسم واحد مفتوح في وقت واحد: فتح واحد يغلق واحد الذي كان مفتوحا. |
| `size` | string | فارغ | فارغ, `1/3`, `1/2`, `1`, `2`, `3` | خطوة من سلم التحكم: الرأس هو بالضبط ارتفاع التحكم في الخطوة، وارتفاع إدخال sf وزر sf من نفس الحجم. بدونه رأس فسيح لصفحة المحتوى. |
| `appearance` | string | `flush` | `default`, `outline`, `flush` | تدفق، الافتراضي (قرار المالك C154 (2)): لا تعبئة ولا نصف قطر، أقسام مقسمة بخط - هادئة على صفحة، في بطاقة وفي لوحة ؛ الافتراضي: لوحات مملوءة خطوة بعيدا ؛ المخطط: حدود شعرية، لا ملء. يرسم الأكورديون داخل القسم خطوطًا مهما كان مظهره (C154 (8)). |
| `marker` | string | `chevron` | `chevron`, `plus-minus` | ما يميز قسم مفتوح أو مغلق: شيفرون، أو زائد وناقص. |
| `single-section` | string | `static` | `static`, `toggle` | قسم واحد هو قسم عادي - محتواه معروض، وعنوانه ليس تبديلًا ؛ التبديل يبقيه الكشف، لقائمة تملأ في وقت لاحق. |
| `heading-level` | عدد صحيح | `3` | من 2 إلى 6 | مستوى عنوان كل قسم (عنوان الدور، مستوى أريا). |
| `link` | boolean | لا | — | معرف القسم هو عنوانها (قرار المالك C154 (5)): يحمل القسم عنوان العنصر الخاص به،  — id في العنوان يفتح القسم ويمرر إليه (عند التحميل وعلى التغيير)، وفتح قسم بواسطة الصحافة يكتب  — id في العنوان مع التاريخ. |
| `expand-all` | boolean | لا | — | توسيع الكل / انهيار الكل (C154 (7)). مع خمسة أقسام أو أكثر، يظهر زر `ghost` فوقهم في نهاية الصف، باستثناء وضع `single`. يوسع كل قسم متاح، ثم يقرأ "انهيار الكل" ويغلقها. يرسل كل قسم متغير `sf-accordion-toggle` مع تعيين `source` إلى `user`. |
| `items` | قائمة الكائنات | `[]` | `[{"id":"main","title":"General","content":"Name and description","open":true},{"id":"seo","title":"SEO","content":"Page heading","badge":"3"}]` على سبيل المثال | أقسام مثل `[{id, title, content \| slot, open?, disabled?, icon?, badge?, summary?}]`. تعيين صفيف إلى الخاصية أو JSON للسمة. بدون `items`، يستخدم العنصر عناصر `<details>` الخاصة به (`data-id`، `data-icon`، `data-badge`، `data-summary`، `data-disabled`). |

#### المشترَك بين المكوّنات

| السمة | النوع | افتراضي | القيم | السلوك |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | اسم قالب العرض. يختار `default` القالب المضمّن. |
| `root-class` | string | فارغ | — | أصناف CSS تُضاف إلى العنصر الجذري الذي يعرضه المكوّن. |
| `root-style` | string | فارغ | — | تنسيقات CSS تُضبط مباشرةً على العنصر الجذري، بما فيها الخصائص المخصّصة. مثال: `max-width: 20rem`. |

تقابل كلّ سمة خاصية على العنصر بصيغة camelCase. على سبيل المثال، تقابل السمة `icon-start` الخاصية `iconStart`، وتقابل السمة `template` الخاصية `templateName`.

### الدوالّ

| الدالة | القيمة المعادة | السلوك |
|:---|:---|:---|
| `open(args: object\|string)` | boolean | افتح القسم باستخدام هذا المعرف ؛ في وضع واحد، يغلق فتح واحد. حرائق sf-accordion-toggle لكل قسم تغير، طريقة المصدر. يعود ما إذا كان أي شيء قد تغير. |
| `close(args: object\|string)` | boolean | أغلق القسم بهذا المعرف. إرجاع ما إذا تغير أي شيء. |
| `toggle(args: object\|string)` | boolean | افتح القسم إذا كان مغلقًا، وأغلقه إذا كان مفتوحًا. يعود ما إذا كان أي شيء قد تغير. |
| `isOpen(id: string)` | boolean | ما إذا كان القسم مع هذا معرف مفتوح. القسم واحد هو دائما. |

### الأحداث

تُطلق الأحداث على العنصر وتصعد عبر شجرة DOM. تتبع أسماؤها [المفردات المشتركة](/ar/guide/smart-components/names/). راجع [الواجهة الأساسية](/ar/guide/smart-components/model/#واجهة-قاعدة) للاطّلاع على الأحداث الموروثة.

| الحدث | `detail` | متى يُطلق |
|:---|:---|:---|
| `sf-accordion-toggle` | `{ id: any, open: boolean, source: "user" \| "method", section: object }` | — |

### عن المكوّن

| | |
|:---|:---|
| الوسم | `<sf-accordion>`، عقد `smart.accordion`، الإصدار `1.2.6` |
| التوزيعة | إصدار SIMAI Framework `ui-22467e65a6a9` |
| [الجاهزية](/ar/guide/smart-components/quality/#استعداد-العنصر) | تجريبي. للمكوّن سيناريو موثّق ومختبَر، وما زال التحقّق من استخدامه داخل منتج قائم مطلوبًا. قد يتغيّر في الإصدارات اللاحقة. |
| قبل تحميل الشيفرة | أثناء تحميل الشفرة، يشغل الهيكل العظمي الكتلي مساحة المكون. يحدد الخادم `data-sf-skeleton="block"`. انظر [تخطيط قبل تحميل التعليمات البرمجية](/ar/guide/smart-components/first-paint/#المساحة-المحجوزة-قبل-تحميل-الكود). |
| إمكانية الوصول | يحدد المكون اسمه الخاص الذي يمكن الوصول إليه. عناصر التحكم في لوحة المفاتيح: `Tab`، `Enter`، `Space`، `↓`، `↑`، `Home`، `End`. |
| المصدر | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/accordion` |
| قاعدة الصنف | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-accordion` |

## انظر أيضًا

- [الأكورديون المستندة إلى الصنف](/ar/components/content/accordion/)  —  نفس الأكورديون في الترميز الثابت.
- [علامات التبويب](/ar/smart/navigation/tabs/) — بدّل بين لوحات محتوى مترابطة في الموضع نفسه من الصفحة.
