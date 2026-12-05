---
title: "النافذة الحوارية"
description: "ركّز انتباه المستخدم على مهمة واحدة داخل نافذة فوق الصفحة."
profile: reference
---

# النافذة الحوارية

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

استخدم مربع حوار مشروط لمهمة واحدة، مثل تأكيد إجراء أو إكمال نموذج قصير. الصفحة التي خلف مربع الحوار غير متوفرة أثناء فتحها. استخدم صفحة منفصلة لسير عمل طويل ومكتفي ذاتيًا أو [نخب](/ar/components/feedback/toast/) لرسالة لا تحتاج إلى قرار.

## مثال

:::example {id="components/modal/overview" label="نافذة تأكيد النشر"}
:::

## بنية HTML

يبني البرنامج النصي المكوّن مربع الحوار من معلماته. يحتاج ترميز الصفحة فقط إلى الزر الذي يفتحه. انظر علامة التبويب JavaScript للرمز المثال.

- زر مع `data-sf-modal-open="<id>"` يفتح الحوار مع أن `id`. زر داخل الحوار مع `data-sf-modal-close="<id>"` يغلقه.
- يتكون الحوار من كتلة `sf-modal` مع دور `dialog`، خلفية، لوحة، وسطح. يحتوي السطح على `sf-modal-header` مع عنوان `sf-modal-header-content` و `sf-modal-close-button`، يليه `sf-modal-body` مع منطقة قابلة للتمرير.
- تمرير المحتوى مثل `html` أو `text` أو DOM العقد في `contentNodes`. لإضافة إجراءات إلى تذييل الصفحة، مررها كـ `footerNodes` واستخدم `contentNodes` للجسم. ضع الإجراء الأساسي أولاً في بداية الصف، مع التركيز المنخفض على إجراء الإلغاء بجانبه. اترك فجوة 8 بينهما، أو 4 في الوضع المضغوط.
- يستخدم مربع الحوار المتمركز سطح منبثق مع ظل حوار. العنوان يقع فوق المحتوى، ويظهر [زر إغلاق](/ar/components/actions/close/) في زاوية الإطار.

## الأشكال المتاحة

### الموضع

اضبط `position` إلى `center` (افتراضي) أو `top`. بالنسبة للألواح التي تنزلق من حافة الشاشة، بما في ذلك الورقة السفلية، استخدم [درج](/ar/smart/overlays/drawer/) (`<sf-drawer>`). تبقى المواقف القديمة `left` و `right` و `inline-start` و `inline-end` و `bottom` متاحة حتى 2027-01-01 ويتم تسجيلها مرة واحدة في `SF.deprecations`.

:::example {id="components/modal/positions" label="الوسط والأعلى"}
:::

### خلفية النافذة

افتراضيا، تشارك الحوارات خلفية سوداء واحدة بنسبة 64٪ من التعتيم. لا يضيف فتح مربع حوار ثان خلفية أخرى. تعيين `overlayPreset: 'focus'` لطمس الصفحة قليلا خلف الخلفية. تظل الخيارات القديمة `blur: true` ونقاط القوة `'small'` و `'medium'` و `'large'` متاحة حتى 2027-01-01. مع `overlay: false`، تظل الصفحة مرئية دون تعتيم وتظل غير متوفرة.

:::example {id="components/modal/backdrop" label="خلفية افتراضية وخلفية تركيز ومن دون خلفية"}
:::

### الحجم

اختر عرضًا مع `size`. الاستخدام `question` (28rem) لسؤال, `form` (36rem، الافتراضي) لمهمة قصيرة مع ما يصل إلى خمسة إلى سبعة حقول، `wide` (48rem) للقراءة أو الجداول أو المقارنات، و `full` للشاشة بأكملها. على الهواتف أضيق من 32rem، يصبح الحوار المتمركز ورقة أسفل عرض كاملة مع مشاركة إجراءاتها صفًا. `wide` أو `full` مربع حوار, أو نموذج مع أكثر من ثلاثة حقول, يملأ الشاشة. استخدام `width` و `height` مع أي CSS طول لأبعاد لوحة مخصصة.

:::example {id="components/modal/size" label="نوافذ السؤال والنموذج والعرض العريض وملء الشاشة"}
:::

## إمكانية الوصول

- يتلقى مربع الحوار `role="dialog"` و `aria-modal="true"`. يأتي اسمه الذي يمكن الوصول إليه من `title` إلى `aria-labelledby`. اختر عنوانًا يسمي المهمة.
- فتح مربع الحوار يتحرك التركيز داخله. علامة التبويب و Shift  —  Tab البقاء داخل مربع الحوار، و `aria-modal="true"` يخبر قارئ الشاشة أن الصفحة وراءها غير متوفرة. إغلاق مربع الحوار يعيد التركيز إلى العنصر الذي فتحه.
- اضغط على Escape أو انقر فوق الخلفية أو استخدم زر الإغلاق لرفض مربع الحوار. عندما تكون العديد من مربعات الحوار مفتوحة، يغلق Escape أعلى مربع حوار فقط.
- يحصل زر الإغلاق على الاسم الذي يمكن الوصول إليه "إغلاق" في لغة الصفحة، باستخدام `lang` على `<html>` أو أقرب سلف. لا يحتاج إلى اسم مخصص.
- تعيين `unclose: true` فقط عندما يجب على المستخدم اتخاذ قرار. هذا يعطل جميع طرق الفصل الثلاثة، لذلك قم بتوفير أزرار داخل مربع الحوار لإكمال المهمة.
- لا يمكن تمرير الصفحة أثناء فتح مربع الحوار. مساحة شريط التمرير محجوزة لمنع تحول التخطيط.

## JavaScript

يقوم المكوّن بتسجيل صنف `Modal`. يتوفر `SF.Loader` عندما يتلقى `window` `sf-loader-init`. اتصل بـ `SF.Loader.ready('Modal', callback)` لتلقي الصنف بمجرد تسجيلها. يضيف المنشئ على الفور مربع الحوار إلى الصفحة ويسجله بواسطة `id`، مما يتيح مشغلات `data-sf-modal-open`.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Modal', (Modal) => {
  const modal = new Modal({
    id: 'delete-project',
    param: {title: 'هل تريد حذف المشروع؟', text: 'يتعذّر التراجع عن هذا الإجراء.', position: 'center'},
  });
  document.querySelector('#delete').addEventListener('click', () => modal.open());
}));
```

معلمات الحوار (`param`)

| المعامل | الضوابط. |
|:---|:---|
| `title`, `text`, `html` | العنوان والمحتوى |
| `contentNodes`, `headerNodes`, `footerNodes` | عقد DOM للجسم، الرأس، والتذييل |
| `size`, `position`, `width`, `height`, `fullscreen` | الحجم والموقف |
| `overlay`, `overlayPreset` | خلفية. `blur` هو الاسم القديم للإعداد المسبق `focus`. |
| `unclose`, `showClose`, `closeOnEsc`, `closeOnOverlay` | أساليب الفصل |
| `container` | حاوية يغطي الحوار, الموردة كمحدد (`'#stage'`) أو عنصر. انظر أدناه. |
| `open` | افتح الحوار بمجرد إنشائه. |
| `mode`, `src`, `preload` | `mode: 'ajax'` أو `'iframe'` تحميل المحتوى من `src` |
| `display: 'inline'` | إدراج الحوار في العنصر `root` في تدفق الصفحة العادي مع دور `region`، دون خلفية، فخ التركيز، أو قفل التمرير |
| `beforeOpen`, `afterOpen`, `beforeClose`, `afterClose` | عمليات إعادة الاتصال بدورة الحياة. يؤدي إرجاع `false` من عملية إعادة الاتصال `before…` إلى إلغاء الانتقال. |

**حوار داخل حاوية.** عادة ما يغطي مربع الحوار منفذ عرض المتصفح و أقفال التمرير الصفحة. تعيين `param.container` لتركيب الحوار في حاوية محددة وتغطية هذا العنصر فقط. الحاوية يتلقى `data-sf-overlay-container` إذا لزم الأمر واستخدامات `contain: layout`. الصفحة لا يزال يمكن التمرير. دون صريحة `container`, كل `open()` التحقق مما إذا كان التركيز داخل عنصر مع `data-sf-overlay-container` وإذا كان الأمر كذلك، يغطي هذا العنصر. تمرير `container` عندما يجب أن يغطي الحوار دائما نفس العنصر بغض النظر عن التركيز. خارج هذه الحاويات، ينطبق سلوك viewport المعتاد. ال [الحوار الذكي `<sf-modal>`](/ar/smart/overlays/modal/#نافذة-داخل-حاوية) يدعم نفس السلوك.

```js
const modal = new Modal({
  id: 'preview',
  param: {container: '#editor-pane', title: 'معاينة', text: 'تغطّي هذه النافذة لوحة المحرّر فقط.'},
});
```

وتشمل أساليب المثيل ما يلي: `open({animate})`, `close()`, `toggle()`, `setSrc(url)` و `reloadContent()` للمحتوى البعيد، `setOverlay(value)`—  و `destroy()`. ابحث عن مثيل من قبل `id` في `Modal.registry`. أثناء انتظار المحتوى البعيد، يعرض مربع الحوار حجم 3 [الدوارة](/ar/components/feedback/spinner/) وعلامة "تحميل..." مترجمة. منطقة التحميل لديها `role="status"` ويستخدم نفس التسمية ل `aria-label`. فتح حوار بينما `preload` قيد التنفيذ يظهر هذه الحالة أيضا. إذا فشل التحميل، يعرض مربع الحوار نص الخطأ أو رسالة احتياطية تشير إلى أن المحتوى أو مضمن `iframe` تعذر تحميل الصفحة. الحوار القائم على الفصل و `<sf-modal>` شارك في `sf-modal` القاموس، لذلك تسجيل لغة يترجم على حد سواء (انظر [لغة الواجهة](/ar/guide/size-and-type/language/)).

تنشأ الأحداث على كتلة الحوار، الفقاعة، ويتم إرسالها أيضًا على `window`. تنبعث الكتلة من `modal:before-open` و `modal:before-close` قبل الانتقال. اتصل بـ `preventDefault()` على الكتلة لإلغائها. بعد الانتقال، ينبعث منها `modal:after-open` أو `modal:after-close`. يتم تحميل المحتوى بين قوسين بواسطة `modal:before-content-upload` و `modal:after-content-upload`. يحتوي `detail` على `modal` و `id` و `isOpen`.

في هذا المثال، تلغي الصفحة `modal:before-close` بينما يحتوي اسم الملف الشخصي على تغييرات غير محفوظة. الزر إغلاق، مفتاح الهروب، والخلفية انقر فوق الكل اترك الحوار مفتوحاً.

:::example {id="components/modal/before-close" label="نافذة تتضمّن تغييرات غير محفوظة" preview=sandbox log="modal:before-close modal:after-close" log_open=true}
:::

## الأصناف

| العنصر | الأصناف |
|:---|:---|
| بلوك | `sf-modal` |
| أجزاء | `sf-modal-close-button`, `sf-modal-close-button--inline-end`, `sf-modal-focus-guard`, `sf-modal-footer`, `sf-modal-header`, `sf-modal-header-action`, `sf-modal-header-content`, `sf-modal-hide-button`, `sf-modal-hide-button--inline-end`, `sf-modal-hide-icon`, `sf-modal-loading`, `sf-modal-skeleton`, `sf-modal-skeleton-line`, `sf-modal-spinner`, `sf-modal-surface`, `sf-modal-surface--elevated`, `sf-modal-title` |
| المعدّلات | `sf-modal--inline` |
| الأحجام والأحجام | `sf-modal--size-form`, `sf-modal--size-question`, `sf-modal--size-wide` |

تأتي قوائم الأصناف والمتغيرات من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات تخصيص المكوّن. إعادة تسمية أو إزالة واحد يتطلب إشعار مسبق في سجل التغيير, تماما مثل تغيير السمة. و Framework يترك لهم غير محدد, حتى تتمكن من تعريفها على المكوّن (`.sf-modal-surface`) أو أي سلف. أنها نمط حالة الراحة. تحوم, التركيز, الضغط, تعطيل, وأنماط الخطأ لا تزال سارية المفعول.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-modal-background-color` | ملء لوحة. الخلفية لديها ملء الخاصة بها. | `var(--sf-surface-popup)`; يختلف حسب المظهر |
| `--sf-modal-border-color` | لون لوحة الحدود. | `var(--sf-outline-variant, transparent)` |
| `--sf-modal-border-width` | عرض لوحة الحدود على جميع الجوانب. | `var(--sf-border-width, var(--sf-px))` |
| `--sf-modal-radius` | نصف قطر الزاوية لوحة. لوحة كاملة الشاشة تحافظ على زوايا مربعة. | `var(--sf-radius--surface)` |
| `--sf-modal-padding-inline` | الحشو المضمن داخل اللوحة. السمة `surface-padding` مربع الحوار له الأسبقية. | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-padding-block` | الحشو العلوي والسفلي داخل اللوحة. السمة `surface-padding` مربع الحوار له الأسبقية. | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-gap` | الفجوة بين الرأس والجسم والتذييل. | `var(--sf-space-1)` |
| `--sf-modal-footer-gap` | الفجوة بين إجراءات تذييل النهاية. | `var(--sf-gap--actions)` |

```css
.sf-modal-surface {
  --sf-modal-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تحددها، وأجزاء المكوّن تقرأها. قد تتغير أسماءها وهيكلها في أي إصدار. تجنب تعيينها في مشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-modal`). فقط المُعدِّلات تحدد المتغيرات التي ليس لها افتراضي.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-modal--body-inset` | غير محدد. مجموعة من قبل المعدلات مثل `[data-sf-modal-surface]`: `var(--sf-focus-room)` | `--sf-modal--body-outset`, `padding`, `--sf-modal--padding-end`, `--sf-modal-surface-padding`, `--sf-modal-surface-gap`, `padding-inline`, `gap`, `padding-bottom`, `padding-block-end`, `padding-block`, `margin-bottom`, `margin-block-end` |
| `--sf-modal--body-outset` | غير محدد. مجموعة من قبل المعدلات مثل `[data-sf-modal-surface]`: `0` | `margin-left`, `margin-right`, `margin-inline` |
| `--sf-modal--frame` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-modal-surface`: `var(--sf-space-2)` | `margin-top`, `margin-block`, `--sf-bar--inset`, `margin-inline`, `margin-block-start`, `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `--sf-modal-surface-padding`, `padding-top`, `padding-block-start`, `padding-inline`, `padding-bottom`, `padding-block-end`, `padding-block`, `padding-inline-end`, `padding-inline-start`, `--sf-modal--body-outset`, `--sf-modal--question-block`, `--sf-modal--question-inline`, `--sf-modal--padding-end`, `padding` |
| `--sf-modal--frame-block` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-modal-surface`: `var(--sf-modal-padding-block, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `margin-top`, `margin-block-start`, `--sf-modal-surface-padding`, `--sf-modal--question-block` |
| `--sf-modal--frame-inline` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-modal-surface`: `var(--sf-modal-padding-inline, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `--sf-bar--inset`, `margin-left`, `margin-right`, `margin-inline`, `--sf-modal-surface-padding`, `--sf-modal--body-outset`, `--sf-modal--question-inline`, `padding` |
| `--sf-modal--padding-end` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-modal--size-question [data-sf-modal-surface]`: `max(0px, calc(var(--sf-modal--question-block) - var(--sf-modal--body-inset)))` | `padding-bottom`, `padding-block-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-block` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-modal--size-question [data-sf-modal-surface]`: `var(--sf-modal--frame-block)` | `--sf-modal--padding-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-inline` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-modal--size-question [data-sf-modal-surface]`: `var(--sf-modal--frame-inline)` | `--sf-modal-surface-padding` |
| `--sf-modal-close-right` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-modal-close-button`: `var(--sf-space-1/3)` | `inset-inline-end` |
| `--sf-modal-close-top` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-modal-close-button`: `var(--sf-space-1/3)` | `top` |
| `--sf-modal-header-gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-modal-header`: `var(--sf-space-1)` | `gap` |
| `--sf-modal-hide-right` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-modal-hide-button`: `var(--sf-space-2)` | `inset-inline-end` |
| `--sf-modal-hide-top` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-modal-hide-button`: `var(--sf-space-1/3)` | `top` |
| `--sf-modal-iframe-min-height` | `var(--sf-g2)` | — |
| `--sf-modal-overlay-background` | `var(--sf-scrim-color)` | `background-color` |
| `--sf-modal-overlay-opacity` | `var(--sf-scrim-opacity, 1)` | `opacity` |
| `--sf-modal-skeleton--bar` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-modal-skeleton`: `calc(var(--sf-text-size-1) * 0.727)` | `height`, `block-size`, `margin-top`, `margin-block-start` |
| `--sf-modal-surface-bg` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-modal-surface`: `var(--sf-modal-background-color, var(--sf-surface-area))` | `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-modal-surface-border-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-modal-surface`: `var(--sf-modal-border-color, var(--sf-outline-variant, transparent))` | `border` |
| `--sf-modal-surface-border-style` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-modal-surface`: `solid` | `border` |
| `--sf-modal-surface-border-width` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-modal-surface`: `var(--sf-modal-border-width, var(--sf-border-width, var(--sf-px)))` | `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `border` |
| `--sf-modal-surface-gap` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-modal-surface`: `var(--sf-modal-gap, var(--sf-space-1))` | `margin-bottom`, `margin-block`, `gap` |
| `--sf-modal-surface-padding` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-modal-surface`: `var(--sf-modal--frame-block) var(--sf-modal--frame-inline)` | `padding` |
| `--sf-modal-surface-radius` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-modal-surface`: `var(--sf-modal-radius, var(--sf-radius--surface))` | `border-radius` |
| `--sf-modal-surface-shadow` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-modal-surface`: `var(--sf-shadow-flat)` | `box-shadow` |

## انظر أيضًا

- [الحوار الحواري المكوّن الذكي](/ar/smart/overlays/modal/)
- [نخب النخب](/ar/components/feedback/toast/)
