---
title: "النافذة الحوارية"
description: "اعرض مهمة واحدة فوق الصفحة ثم أعِد المستخدم إلى موضعه عند الإغلاق."
profile: reference
---

# النافذة الحوارية

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.11.4]{variant=outline scheme=on-surface size=1/2}

يعرض مربع حوار مشروط مهمة واحدة محدودة، مثل تأكيد إجراء أو ملء نموذج قصير أو عرض التفاصيل. أثناء فتحه، تكون الصفحة الأساسية غير متوفرة ويظل التركيز في مربع الحوار. إغلاقه يعيد التركيز إلى الموقع السابق. يوفر التطبيق البيانات ويحدد ما تفعله الإجراءات. استخدم صفحة منفصلة لسير عمل طويل ومستقل.

يوفر [حوار مشروط قائم على الفصل](/ar/components/overlays-media/modal/) نفس المكون من خلال برنامج نصي يبنيه من المعلمات بدون علامة `<sf-modal>`.

## مثال

:::example {id="components/modal/smart-overview" label="النتيجة"}
:::

## بنية HTML

إعطاء مربع الحوار `modal-id`، عنوان، والمحتوى في فتحات. يمكن للزر فتحه دون رمز مخصص.

```html
<button type="button" data-sf-modal-open="confirm">حذف</button>
<sf-modal modal-id="confirm" heading="حذف المشروع?" size="question">
  <p slot="content">سيُحذف المشروع نهائيًا.</p>
  <button slot="footer" type="button" data-sf-modal-close>إلغاء</button>
</sf-modal>
```

ضبط فتحة التحكم `data-sf-modal-open` إلى الحوارات `modal-id`. داخل مربع الحوار، تستخدم الأزرار `data-sf-modal-close` لإغلاق هذا المثال. توريد المحتوى من خلال `header`, `content`—  و `footer` فتحات. مجموعة `heading` للعنوان الافتراضي. تبدأ إجراءات التذييل في بداية الصف، مع الإجراء الأساسي أولاً، والإجراءات الأخرى التالية، والتركيز المنخفض إلغاء آخر. إعطاء إجراء منفصل، مثل طباعة أو حذف سجل، `data-apart` لوضعه في النهاية البعيدة. على الهواتف، تقسم الإجراءات الصف بالتساوي، الابتدائي أولاً. اضبط تباعدها مع `--sf-modal-footer-gap` (الافتراضي) `--sf-space-1/3`). فائدة في `footer-class` يمكن تجاوز هذا الترتيب.

## الأشكال المتاحة

### الموضع

`position`  —  الافتراضي `center`  —  [المرجع](#السمات)

ضع مربع الحوار في الوسط (`center`) أو في الأعلى (`top`). استخدم [درج](/ar/smart/overlays/drawer/) للوحة تنزلق من الحافة، بما في ذلك ورقة أسفل.

:::example {id="components/modal/smart-positions" label="الوسط والأعلى"}
:::

### الحجم

`size`  —  الافتراضي `form`  —  [المرجع](#السمات)

اختر حجمًا للمهمة: `question` لسؤال واحد، `form` لنموذج قصير مع ما يصل إلى خمسة إلى سبعة حقول، `wide` لجدول أو مقارنة أو نص طويل، و `full` لملء الشاشة. يتجاوز `width` الصريح الحجم المسمى. على الهواتف، تصبح مربعات الحوار المتمركزة حتى حجم `form` أوراق أسفل عرض كاملة. مربع حوار `wide` أو نموذج يحتوي على أكثر من ثلاثة حقول ملء الشاشة.

:::example {id="components/modal/smart-sizes" label="نوافذ السؤال والنموذج والعرض العريض"}
:::

### خلفية النافذة

`overlay-preset="default"` يطبق تعتيم ثابت. كما أن الإعداد المسبق لـ `focus` يطمس الخلفية. قم بحجز `fullscreen` لمهمة محدودة تحتاج إلى منفذ العرض بأكمله.

:::example {id="components/modal/smart-overlay" label="النتيجة"}
:::

### نافذة ضمن تدفّق الصفحة

`display="inline"` يحتفظ السطح في تدفق الصفحة العادي. لا يخلق طبقة منفصلة، أو يحظر الصفحة، أو يحاصر التركيز، أو يستعيد التركيز.

يظهر مربع حوار مضمن على الفور بدون `open`. اتصل بـ `close()` لإزالته من الصفحة و `open()` لاستعادته في مكانه. استخدم `toggle()` للتبديل بين هذه الحالات. كما يرفض زر الإغلاق الخاص به مربع الحوار إذا تم عرضه. المثال يحذف `open`.

:::example {id="components/modal/smart-inline" label="النتيجة"}
:::

## الحالات

### مصغّرة

أضف `minimizable` لإظهار إجراء تقليل. تظل الحالة المصغّرة مفتوحة ولكنها لم تعد تقدم طبقة تفاعلية مرئية. زوّد زرًا خارجيًا مع `data-sf-modal-show` لاستعادته، نظرًا لعدم إمكانية الوصول إلى محتواه الخاص مع تقليله.

:::example {id="components/modal/smart-minimized" label="النتيجة"}
:::

## السلوك

### الإغلاق

افتراضياً، اضغط على `Escape`، انقر فوق الخلفية، أو استخدم زر الإغلاق لرفض مربع الحوار. استخدم `dismissible="false"` عندما يلزم اتخاذ قرار وقدم إجراءات واضحة داخل مربع الحوار. عندما تكون عدة مربعات حوار مفتوحة، يعالج أعلى مربع حوار فقط `Escape` و`Tab` وقفل الصفحة.

### مصدر المحتوى

الافتراضي `mode="inline"` يستخدم فتحات. `mode="ajax"` تقبل أ URL أو محدد لعنصر صفحة في `src`. لا يتطلب محدد أي طلب شبكة. `mode="iframe"` ينشئ مستندًا منفصلاً. أثناء التحميل، يعرض مربع الحوار حجم 3 [الدوارة](/ar/smart/feedback/spinner/) فوق المترجمة "تحميل..." التسمية. منطقة التحميل لديها `role="status"` مع نفس التسمية في `aria-label` بحيث تعلن قارئات الشاشة عن الانتظار. يعرض مربع الحوار أيضًا هذه الحالة إذا تم فتحه أثناء `preload` لا يزال يعمل.

إذا فشل الطلب، يعرض مربع الحوار نص خطأ الطلب. إذا لم تكن هناك رسالة متوفرة، فسيتم الإبلاغ عن تعذر تحميل المحتوى أو الصفحة المضمنة. تتبع هذه الرسائل [لغة الصفحة](/ar/guide/size-and-type/language/). سجل لغة أخرى باستخدام `SF.language.register('sf-modal', …)`.

:::example {id="components/modal/smart-local-content" label="النتيجة"}
:::

الترميز داخل `<sf-modal>` بدون سمة `slot` يصبح أيضًا محتوى حوار. يتبع فتحة `content`، كما هو الحال في `sf-drawer`. على سبيل المثال، يعرض `<sf-modal modal-id="about" heading="About"><p>…</p></sf-modal>` الفقرة داخل مربع الحوار.

بالنسبة للمصادر البعيدة، يحدد التطبيق الأذونات، CSP، معالجة الأخطاء، والمحتوى الذي تثق به. تحتل الوثيقة المضمنة محطة واحدة `Tab`. لا يقرأ الحوار مستندًا عبر الأصل ويحتفظ بزر الإغلاق الخاص به.

### عرض نسخ من محتوى الفتحات

عندما يتصل `<sf-modal>`، فإنه يأخذ العناصر المحددة والمحتويات غير المحددة من الترميز ويصدر نسخًا. حوار منتظم يجعلها في حاوية `[data-sf-modal-portal]` منفصلة في نهاية `body`. حوار مضمن يجعلها داخل العنصر نفسه. يمكن أن يستبدل العرض النسخ. إشارة تم التقاطها قبل التقديم تشير إلى عقدة منفصلة، ولن يتم تشغيل معالج `addEventListener` المرفق بتلك العقدة في الحوار المقدم.

فعاليات المندوبين في مربع الحوار: استمع إلى `submit` أو `click` على `document` وافحص `event.target`. للوصول إلى العنصر المقدم نفسه، ابحث عنه بعد `await modal.whenRendered()`.

:::example {id="components/modal/smart-form" label="النتيجة"}
:::

استخدم نفس النهج للتحقق من صحة الحقل. استمع إلى `focusout` و `submit` على `document` واحصل على الحقل من الحدث. يقوم `SF.Input.setState` بتحديث النسخة المرئية للحقل. يؤدي استدعاء `close()` من المعالج إلى إعادة التركيز إلى العنصر الذي فتح مربع الحوار.

### التحقّق من نموذج داخل نافذة

:::example {id="smart-components/modal/validation" label="النتيجة"}
:::

### تخصيص السطح

`show-header`, `show-close`, `show-footer`, `close-on-esc`, `close-on-overlay`, `overlay`, `position`, `fullscreen`, `width`—  و `height` السيطرة على الجوانب المستقلة للحوار. نمط أجزائه مع `root-class`, `overlay-class`, `surface-class`, `panel-class`, `header-class`, `body-class`, `content-class`—  و `footer-class`. الاستخدام SIMAI Framework الرموز للأبعاد. يستخدم السطح نصف قطر الكتلة الكبيرة `--sf-radius--surface`. الضوابط إغلاق وتقليل هي أزرار رمز المدمجة مع دائرة نصف قطرها الخاصة.

### نافذة داخل حاوية

افتراضياً، يتم عرض مربع حوار في نهاية `body` ويغطي منفذ عرض المتصفح. إذا كان `<sf-modal>` داخل عنصر مع `data-sf-overlay-container`، فإن الخلفية والسطح يظهران داخل هذا العنصر ويغطيان حدوده فقط. تستقبل الحاوية `contain: layout`، ولا يزال بإمكان الصفحة التمرير. يتيح ذلك لمنطقة المحرر أو مثال التوثيق احتواء مربع الحوار الخاص بها. يستخدم النموذج ومصدر المحتوى وأمثلة التحقق من الصحة في هذه الصفحة هذا النهج. تحتوي السمة نفسها على [درج](/ar/smart/overlays/drawer/#لوحة-جانبية-داخل-حاوية).

```html
<div data-sf-overlay-container class="h-e6">
  <sf-modal modal-id="preview" heading="مثال">…</sf-modal>
</div>
```

اضبط ارتفاع الحاوية على الصفحة. يتبع الحوار حدوده.

### الدوالّ والأحداث

`open()` و `close()` و `toggle()` و `hide()` و `show()` و `setSrc()` و `reloadContent()` يتحكمون في نفس المثال. الأحداث `sf-modal-open` و `sf-modal-close` و `sf-modal-minimize` و `sf-modal-expand` قابلة للإلغاء. نظرائهم `sf-modal-opened` و `sf-modal-closed` و `sf-modal-minimized` و `sf-modal-expanded` النار فقط بعد قبول الانتقال وإكماله. الأحداث `sf-modal-content-upload` و `sf-modal-content-uploaded` تقرير تحميل المحتوى.

الأحداث فقاعة ل `document`كما هو الحال مع `sf-drawer`. اقرأ `event.detail.modalId` لتحديد المصدر. `modal:ready` و `modal:update` تقديم التقرير. المساعدين مثل `onBeforeOpen()` و `onAfterOpen()`وكذلك المُتَرَكِّبون الذين مرَّوا إلى `SF.create`تلقي فقط أحداث الحوار الحالي. يتلقى المستمع العادي في مربع حوار خارجي الأحداث من مربعات الحوار المتداخلة، لذلك تحقق `event.detail.modalId`. تقبل الحجة الثانية للمساعد `addEventListener` خيارات. على سبيل المثال، `modal.onAfterClose(handler, {once: true})` يعمل على الإغلاق التالي لهذا الحوار وإلغاء الاشتراك.

```js
const modal = await SF.createAsync('modal', {
  modalId: 'confirm-delete',
  heading: 'حذف المشروع?',
  html: '<p slot="content">سيُحذف المشروع وملفاته نهائيًا.</p>',
  onAfterClose: () => refreshList(),
});
document.body.append(modal);
await modal.whenRendered();
modal.open();
```

## إمكانية الوصول

- إعطاء الحوار اسم متاح لقارئات الشاشة مع `heading` مرئي أو `aria-label`. خلاف ذلك، فإنه يستخدم اسم عام في لغة الصفحة، "الحوار" باللغة الإنجليزية.
- الحوار المفتوح له دور `dialog` و `aria-modal="true"`. ينتقل التركيز إلى اللوحة. يبقى `Tab` و `Shift+Tab` في الداخل، وبقية الصفحة غير متوفرة. بعد الفصل عن طريق الزر، يعود التركيز `Escape` أو `close()` إلى العنصر الذي فتحه. اضغط على `Tab` للوصول إلى حقل النموذج الأول.
- `Escape` يغلق الحوار العلوي ما لم `dismissible="false"` أو `close-on-esc="false"`. يتم إغلاق `sf-popover` مفتوح داخل الحوار أولاً. كل الصحافة يرفض الطبقة الأعمق فقط، مثل التقويم أو القائمة أو تلميح الأدوات. إذا كان `dismissible="false"`، فقم بتوفير إجراءات مرئية تكمل المهمة.
- تحتوي الأزرار القريبة والمصغرة على أسماء مترجمة، "إغلاق" و "تصغير" على صفحة باللغة الإنجليزية.
- الحوار المضمن (`display="inline"`) هو `region` ولا يحبس التركيز.
- SIMAI Framework لا يحدد `aria-haspopup` أو `aria-expanded` أو `aria-controls` على مشغل `data-sf-modal-open`. اضبط السمات التي يحتاجها الزر، مثل `aria-haspopup="dialog"`.

## المرجع

### السمات

| السمة | النوع | افتراضي | القيم | الوصف |
|:---|:---|:---|:---|:---|
| `modal-id` | string | فارغ | — | يستخدم الحوار `id` بواسطة أزرار مع `data-sf-modal-close` و `data-sf-modal-hide`. إذا تم حذفه، يستخدم المكون علامة `id`، ثم اسمًا استنادًا إلى موضع الحوار على الصفحة. |
| `heading` | string | — | — | العنوان في العنوان القياسي. إذا كان فارغاً، يستخدم العنوان الافتراضي للغة الصفحة، "الحوار" باللغة الإنجليزية. |
| `text` | string | فارغ | — | نص الجسم عادي عندما لا يتم توفير أي محتوى. |
| `autoload` | boolean | false | — | فتح مرة واحدة دون الرسوم المتحركة مباشرة بعد التقديم. |
| `minimizable` | boolean | false | — | أظهر زر تقليل في الرأس، باستثناء مربعات الحوار المضمنة. `minimize()` و `minimized` يبقيان المثيل مفتوحًا ولكن يخفيانه. |
| `hide-modifier` | string | فارغ | — | دروس لزر تقليل. |
| `overlay` | boolean | true | — | ارسم خلفية خلف الحوار. حوارات مضمنة ليس لها خلفية. |
| `show-header` | boolean | true | — | اعرض الرأس بعنوانه (أو فتحة الرأس) والأزرار. |
| `show-close` | boolean | true | — | أظهر زر إغلاق الرأس إذا كان يمكن رفض الحوار. |
| `show-footer` | boolean | true | — | قم بتمرير فتحة تذييل القدم. |
| `close-on-esc` | boolean | true | — | اسمح للهرب بإغلاق الحوار الأعلى رفضًا. |
| `close-on-overlay` | boolean | true | — | انقر فوق خلفية لإغلاق مربع الحوار العلوي إذا كان قابلاً للرفض ولا يحتوي على حقول نموذج (C159 (6)). |
| `initial-focus` | string | `auto` | `auto`, `safe`, `first`, `panel` | التركيز الأولي (C25, C39). مع `auto`، يفضل عنصر `[autofocus]` في الصفحة، ثم إجراء إلغاء آمن في مربع حوار سؤال مع إجراء مدمر أو تأكيد sf، ثم الحقل الأول في شكل (C159 (9))، ثم اللوحة. استخدم `safe` لإجراء آمن عند وجوده، أو `first` لعنصر المحتوى الأول (باستثناء  — )، أو `panel` لللوحة. |
| `preserve-scroll-gap` | boolean | true | — | أثناء قفل الصفحة، أضف عرض شريط التمرير إلى حشوة النهاية لمنع تحول التخطيط. مع `false`، اترك الحشوة دون تغيير. |
| `position` | string | `center` | `center`, `left`, `right`, `inline-start`, `inline-end`, `top`, `bottom` | ضع مربع حوار في `center` أو `top`. الألواح الجانبية (`inline-start` أو `inline-end` أو `left` و `right`) والصفائح السفلية تنتمي إلى درج sf (C157 (1)). تعمل المواقف القديمة حتى 2027-01-01 ويتم الإبلاغ عنها في `SF.deprecations`. تستخدم الألواح الجانبية حجم الدرج `1` (24rem). الورقة السفلية القياسية على الأكثر 44rem واسعة، لديها مقبض السحب، وتغلق عند التمرير لأسفل. |
| `size` | string | `form` | `form`, `question`, `wide`, `full`, `auto` | العرض المسمى (C159 (1)، C39 للأسئلة). الافتراضي `form` هو 36rem (32rem المدمجة) للمهام مع ما يصل إلى خمسة إلى سبعة حقول. `question` هو 28rem (26rem المدمجة)، مع الإطار والعنوان والمحتوى والتذييل محاذاة في البداية، و  —  في زاوية الإطار، والإجراءات في البداية. `wide` 48rem (44rem compact) للقراءة والجداول والمقارنات. `full` ملء الشاشة. `auto` هو الاسم الافتراضي الموروث. أدناه `sm` (32rem)، تصبح مربعات الحوار المتمركزة أوراقًا كاملة العرض مع خطوة واحدة من المساحة على مقياس واحد وإجراءات واسعة بنفس القدر. `wide` أو `full` مربع حوار، أو نموذج يحتوي على أكثر من ثلاثة حقول، يملأ الشاشة (C159 (2)). صريح `width` الأسبقية. الأدراج الجانبية (`position` `inline-*`) الحفاظ على عرض الخاصة بهم. |
| `mode` | string | `inline` | `inline`, `ajax`, `iframe` | مصدر المحتوى: `inline` لمحتوى العنصر، `ajax` لـ `src` URL أو محتويات عنصر `#id`، أو `iframe` لعرض `src` في إطار. |
| `display` | string | `modal` | `modal`, `inline` | يعرض `modal` مربع حوار فوق الصفحة. يعرض `inline` منطقة في تدفق الصفحة دون الحاجة إلى `open`. |
| `src` | string | فارغ | — | ل `ajax`، URL لجلب أو `#id` لعنصر المصدر. ل `iframe`، الإطار URL. |
| `preload` | boolean | true | — | تحميل `src` قبل الافتتاح. مع `false`، تحميل عند الفتح الأول. |
| `fullscreen` | boolean | false | — | املأ منفذ العرض. |
| `width` | string | فارغ | — | عرض لوحة بطول CSS. مجموعات `--sf-modal-width`. |
| `height` | string | فارغ | — | ارتفاع لوحة كطول CSS. مجموعات `--sf-modal-height`. |
| `backdrop-blur` | string | فارغ | — | طمس الصفحة خلف الخلفية. تستخدم السمة العارية أو `true` `blur-type`. بدلاً من ذلك، حدد `none` أو `small` أو `medium` أو `large`. |
| `blur-type` | string | `medium` | `none`, `small`, `medium`, `large` | القوة المستخدمة من قبل `backdrop-blur`. |
| `overlay-preset` | string | `default` | `default`, `focus` | يستخدم الافتراضي خلفية سوداء مشتركة في 64٪ التعتيم. يضيف الإعداد المسبق للتركيز أيضًا ضبابية خلفية خفيفة. |
| `overlay-class` | string | فارغ | — | الطبقات الخلفية. تطبق الماضي، تجاوز التصميم الافتراضي. |
| `close-class` | string | فارغ | — | أغلق صفوف الأزرار |
| `surface-class` | string | فارغ | — | دروس لسطح الحوار. |
| `surface-padding` | string | فارغ | — | الحشو السطحي بطول CSS. مجموعات `--sf-modal-surface-padding`. |
| `panel-class` | string | فارغ | — | فئات لوحة التي تحمل السطح. |
| `header-class` | string | فارغ | — | فصول رأس. |
| `body-class` | string | فارغ | — | دروس للجسم قابل للتمرير. |
| `content-class` | string | فارغ | — | دروس لمحتوى فتحة المجمع. |
| `footer-class` | string | فارغ | — | فئات التذييل. أزرار التذييل هي نهاية الانحياز مع وجود فجوة صغيرة. الطبقات المخصصة الأسبقية. |
| `unsaved` | boolean | false | — | يشير إلى تغييرات غير محفوظة. تحرير حقل يحدد أيضا هذا العلم، الذي `sf-modal-close` يحمل كما `detail.unsaved`إذا كان المعالج يسمح بالفصل، فإن الحوار مع الحقول يسأل عما إذا كان سيتم إغلاقه دون حفظ (C159 (6)) قبل أن يغلقه Escape أو  —  أو Cancel أو نقرة خارجية. الإجراء الأول، وهو أحمر "لا تقم بحفظ"، يغلق الحوار. التركيز المنخفض، الذي يركز في البداية على "متابعة التحرير" يبقيه مفتوحًا. الإجراء الأساسي أو إجابة مقبولة أو نص مكتوب `close()` تجاوز هذا المستعجل. |
| `dismissible` | boolean | true | — | مع `false`، لا يمكن رفض مربع الحوار باستخدام Escape والخلفية وزر الإغلاق. استخدم `close()` أو أزرار الإجراء في الصفحة. |
| `open` | boolean | false | — | — |
| `minimized` | boolean | false | — | — |
| `aria-label` | string | فارغ | — | — |

#### المشترَك بين المكوّنات

| السمة | النوع | افتراضي | القيم | الوصف |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | اسم قالب العرض. يختار `default` القالب المضمّن. |
| `root-class` | string | فارغ | — | أصناف CSS تُضاف إلى العنصر الجذري الذي يعرضه المكوّن. |
| `root-style` | string | فارغ | — | تنسيقات CSS تُضبط مباشرةً على العنصر الجذري، بما فيها الخصائص المخصّصة. مثال: `max-width: 20rem`. |

تقابل كلّ سمة خاصية على العنصر بصيغة camelCase. على سبيل المثال، تقابل السمة `icon-start` الخاصية `iconStart`، وتقابل السمة `template` الخاصية `templateName`.

### الدوالّ

| الدالة | القيمة المعادة | الوصف |
|:---|:---|:---|
| `open(args?: object\|boolean)` | object | افتح مربع الحوار أو أحضر مثيلًا مفتوحًا إلى الأمام. الحرائق القابلة للإلغاء مفتوحة وسائط sf، ثم فتح وسائط sf بعد الإسقاط. تحميل المحتوى البعيد إذا تم تعيين src. options.animate (أو وسيطة منطقية) يتحكم في فتح الرسوم المتحركة. إرجاع العنصر. |
| `close(args?: object)` | object | إغلاق بعد إلغاء sf-modal-close، تحريك الانتقال الإغلاق، استعادة التركيز، وإطلاق النار sf-modal-close. كلا الحدثين يحملان خيارات.السبب (إغلاق، هروب، خارج، إلغاء، أو api، api الافتراضي). إرجاع العنصر. |
| `minimize()` | object | تقليل الحوار. |
| `expand()` | object | توسيع الحوار. |
| `toggle()` | object | استدعاء close() إذا فتح، وإلا فتح (). إرجاع العنصر. |
| `reloadContent()` | object | امسح المحتوى البعيد وقم بتحميل src مرة أخرى، حتى إذا تم إغلاق مربع الحوار وإيقاف التحميل المسبق. إرجاع العنصر. |
| `confirm(args?: object)` | object | قم بتشغيل الإجراء المؤكد. |
| `getSlotHtml(name: string)` | string | إرجاع HTML الملتقط من فتحة مسمى للتفتيش. يضع مربع الحوار عقد الصفحة الخاصة عند التقديم. |
| `hide()` | object | قلل من تراكب الفتح بعد إلغاء sf-modal-minimize وابعث sf-modal-minimized. ليس له أي تأثير في الوضع المضمن. إرجاع العنصر. |
| `show()` | object | استعادة الحوار المصغر بعد sf-modal-expand القابل للإلغاء وانبعاثات sf-modal-expanded. إرجاع العنصر. |
| `setSrc(src: string)` | object | اضبط سمة src، وقم بإلغاء المحتوى البعيد الحالي ومسحه، وقم بتحميل المصدر الجديد إذا كان التحميل مسموحًا به حاليًا. إرجاع العنصر. |
| `getModalRoot()` | كائن أو لا شيء | إرجاع العنصر.sf-modal المقدم، أو null قبل التقديم. |
| `onKeyDown(event: KeyboardEvent)` | فارغ | معالج المستند إلى أسفل المفتاح ملزم بالحوار نفسه. الهروب يغلق الحوار المفتوح العلوي عندما يسمح إغلاق على esc بذلك. يبقى اللسان في الداخل. يجب ألا تتصل التطبيقات بهذا المعالج مباشرة. |
| `resetRemoteContent()` | فارغ | مسح بعيد HTML، أخطاء، وحالة التحميل، وإجهاض أي طلب معلق. |
| `clearPortal()` | فارغ | قم بإلغاء تثبيت المحتوى المقدم وإزالة جذر البوابة إذا كان موجودًا. |
| `onBeforeOpen(handler: function, options?: object\|boolean)` | object | اشترك في `sf-modal-open` في هذه الحالة فقط. إرجاع العنصر. |
| `onAfterOpen(handler: function, options?: object\|boolean)` | object | اشترك في `sf-modal-opened` في هذه الحالة فقط. إرجاع العنصر. |
| `onBeforeClose(handler: function, options?: object\|boolean)` | object | اشترك في `sf-modal-close` في هذه الحالة فقط. إرجاع العنصر. |
| `onAfterClose(handler: function, options?: object\|boolean)` | object | اشترك في `sf-modal-closed` في هذه الحالة فقط. إرجاع العنصر. |
| `onBeforeHide(handler: function, options?: object\|boolean)` | object | اشترك في `sf-modal-minimize` في هذه الحالة فقط. إرجاع العنصر. |
| `onAfterHide(handler: function, options?: object\|boolean)` | object | اشترك في `sf-modal-minimized` في هذه الحالة فقط. إرجاع العنصر. |
| `onBeforeShow(handler: function, options?: object\|boolean)` | object | اشترك في `sf-modal-expand` في هذه الحالة فقط. إرجاع العنصر. |
| `onAfterShow(handler: function, options?: object\|boolean)` | object | اشترك في `sf-modal-expanded` في هذه الحالة فقط. إرجاع العنصر. |
| `onModalReady(handler: function, options?: object\|boolean)` | object | استدعِ المعالج على الفور باستخدام modal:ready إذا كان الحوار قد تم تقديمه بالفعل. خلاف ذلك، اشترك في هذا الحوار modal:ready. إرجاع العنصر. |
| `onModalUpdate(handler: function, options?: object\|boolean)` | object | اشترك في `modal:update` في هذه الحالة فقط. إرجاع العنصر. |

### الأحداث

تُطلق الأحداث على العنصر وتصعد عبر شجرة DOM. تتبع أسماؤها [المفردات المشتركة](/ar/guide/smart-components/names/). راجع [الواجهة الأساسية](/ar/guide/smart-components/model/#واجهة-قاعدة) للاطّلاع على الأحداث الموروثة.

| الحدث | `detail` | متى يُطلق |
|:---|:---|:---|
| `sf-modal-open` | `{ modalId: string, phase: string }` | — |
| `sf-modal-opened` | `{ modalId: string, phase: string }` | — |
| `sf-modal-close` | `{ modalId: string, phase: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | — |
| `sf-modal-closed` | `{ modalId: string, phase: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", accepted: boolean }` | — |
| `sf-modal-minimize` | `{ modalId: string, phase: string }` | — |
| `sf-modal-minimized` | `{ modalId: string, phase: string }` | — |
| `sf-modal-expand` | `{ modalId: string, phase: string }` | — |
| `sf-modal-expanded` | `{ modalId: string, phase: string }` | — |
| `sf-modal-content-upload` | `{ modalId: string, src: string, remote: object }` | — |
| `sf-modal-content-uploaded` | `{ modalId: string, src: string, remote: object }` | — |
| `modal:ready` | `{ component?: any, modal?: any, modalId?: string, root?: any }` | حرائق بعد العرض الأول. فقاعات مع تتألف: صحيح. detail.modal يحدد sf-modal الذي أرسله. |
| `modal:update` | `{ component?: any, modal?: any, modalId?: string, root?: any }` | الحرائق بعد يجعل لاحق. فقاعات مع تتألف: true. detail.modal يحدد sf-modal التي أرسلتها. |

### عن المكوّن

| | |
|:---|:---|
| الوسم | `<sf-modal>`، عقد `smart.modal` الإصدار `1.11.4` |
| التوزيعة | إصدار SIMAI Framework `ui-22467e65a6a9` |
| [الجاهزية](/ar/guide/smart-components/quality/#استعداد-العنصر) | تجريبي. للمكوّن سيناريو موثّق ومختبَر، وما زال التحقّق من استخدامه داخل منتج قائم مطلوبًا. قد يتغيّر في الإصدارات اللاحقة. |
| قبل تحميل الشيفرة | لا يوجد عنصر نائب. راجع [حجز المساحة قبل تحميل الشيفرة](/ar/guide/smart-components/first-paint/#المساحة-المحجوزة-قبل-تحميل-الكود). |
| إمكانية الوصول | أعلن كحوار. قدم تسمية أو `aria-label`. تشمل عناصر التحكم في لوحة المفاتيح `Tab` و `Shift+Tab` و `Esc`. |
| المصدر | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/modal` |
| قاعدة الصنف | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-modal` |

## انظر أيضًا

- [اللوحة الجانبية](/ar/smart/overlays/drawer/) — اعرض لوحة تنزلق من حافة الشاشة، أو عمودًا مثبّتًا أو لوحة سفلية، مع حجب الخلفية أو بدونه.
- [اللوحة المنبثقة](/ar/smart/overlays/popover/) — افتح لوحة صغيرة بجوار الزرّ للمرشّحات أو الإعدادات أو القائمة وأعِد التركيز إلى الزرّ عند إغلاقها.
- [حوار مشروط مستند إلى فئته](/ar/components/overlays-media/modal/)  —  نفس الحوار بدون علامة `<sf-modal>`.
- وصفات: [اختيار الصف والإجراءات السائبة](/ar/recipes/remove/bulk-actions/)، [حوار مع شكل](/ar/recipes/edit/dialog-form/)، [الحذف](/ar/recipes/remove/delete/)
