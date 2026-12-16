---
title: "التنبيهات"
description: "اعرض رسالة داخل الصفحة توضّح الحالة وتتيح إجراءً مرتبطًا بها."
profile: reference
---

# التنبيهات

:badge[sf-alert]{variant=outline scheme=on-surface size=1/2} :badge[1.3.5]{variant=outline scheme=on-surface size=1/2}

يظهر تنبيه في تدفق الصفحة ويعطي نصيحة أو يحذر من مشكلة أو يبلغ عن خطأ أو يؤكد نتيجة للصفحة أو القسم الحالي. استخدم [شريط التنبيه](/ar/smart/feedback/alert-bar/) لحالة المنتج على نطاق واسع أو [نخب](/ar/components/feedback/toast/) للحصول على تعليقات موجزة على إجراء أو [حوار تأكيد التأكيد](/ar/smart/actions/confirm/) لطلب من المستخدم الاختيار.

## مثال

:::example {id="components/alerts/basic" label="تنبيه معلوماتي"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. داخل `sf-alert`، ضع رمز `sf-icon` و `sf-alert-wrap`. يحمل المجمع `sf-alert-content`، والذي يحتوي على `sf-alert-text` و `sf-alert-supporting-text`.

- تطبيق صنف حالة واحدة وصنف مظهر واحد إلى كتلة `sf-alert`.
- استخدم `sf-alert-text` للعنوان و `sf-alert-supporting-text` للشرح. كلاهما يستخدم نفس حجم الخط. يستخدم العنوان وزن متوسط.
- الرمز الاختياري هو الديكور. إعطائها `aria-hidden="true"`.
- أزرار الإجراء مكان في `sf-alert-buttons` داخل `sf-alert-wrap`. جعل زر إغلاق الطفل الأخير من كتلة.

## الأشكال المتاحة

### الحالة

`sf-alert--neutral`, `sf-alert--info`, `sf-alert--success` • [مرجع الفصل](#الأصناف)

الحالة تحدد ألوان التعبئة والحدود والنصوص والأيقونات. تشارك Framework خمس حالات: `sf-alert--neutral` و `sf-alert--info` و `sf-alert--success` و `sf-alert--warning` و `sf-alert--error`. استخدم `neutral` للحصول على طرف عادي. اختر الحالات الأخرى وفقًا لما تعنيه الرسالة.

:::example {id="components/alerts/overview" label="حالات التنبيه"}
:::

### المظهر

`sf-alert--default`, `sf-alert--outlined`, `sf-alert--flat` • [مرجع الفصل](#الأصناف)

استخدم `sf-alert--default` لرسالة بارزة قائمة بذاتها مع ملء وحدود. استخدم `sf-alert--outlined` لرسالة أكثر هدوءًا على الصفحة. استخدم `sf-alert--flat` لرسالة مملوءة داخل سطح توفر حاويته الحدود. حافظ على المظهر ثابتًا ضمن سير عمل معين.

:::example {id="components/alerts/appearance" label="أشكال التنبيه"}
:::

### الإجراءات

للإجراء الأول، استخدم زر نغمي رمادي (`sf-button--tonal sf-button--on-surface`) في حجم `1` مع `sf-button--height-low`. لإجراء ثان، استخدم `sf-button--ghost sf-button--on-surface` الأكثر هدوءًا على نفس الارتفاع. يبقى سطح الزر كما هو عبر الحالات. يستخدم الزر القريب `sf-icon-button--close` على نفس الارتفاع المنخفض مع `sf-close--size-1`. يقيس رمز  —  الخاص به 16 بكسل (14 بكسل على الهواتف) ويستخدم لون نص السمة عند 64٪ من اللون الأبيض: أسود في الضوء الداكن.

عندما يكون التنبيه واسعًا بما فيه الكفاية، تجلس الأزرار بجانب النص: زر واحد عند 36rem (576 بكسل) أو أوسع، اثنان عند 48rem (768 بكسل) أو أوسع. في التنبيهات الأضيق يتحركون أسفل النص. استخدم `sf-alert--actions-under` لإبقائهم في أي عرض، خاصة بالنسبة للرسائل الطويلة. في هذا التخطيط، تتطابق المساحة الموجودة أسفل الزر الأخير مع المساحة أعلى رمز الحالة.

:::example {id="components/alerts/actions-layout" label="موضع أزرار الإجراءات"}
:::

### شرح الإجراء قبل تنفيذه

لشرح إجراء قادم، استخدم `sf-alert--info sf-alert--outlined` مع حدود فقط، ولا زر إغلاق، ولا إجراءات. يتم حجز رابط مضمن للمساعدة ("تعلم المزيد") ويأخذ لون نص التنبيه. ضع إجراءات أخرى في `sf-alert-buttons`.

:::example {id="components/alerts/callout" label="شرح الإجراء قبل تنفيذه"}
:::

### بنية المكوّن

مطلوب العنوان فقط. أضف نصًا داعمًا وأيقونة وأزرار عمل وزر إغلاق حسب الحاجة. يأخذ الرمز لون الحالة تلقائيًا أو لون النص الثانوي لـ `neutral`. تستخدم التنبيهات حجم النص الأساسي وليس لها متغيرات حجم.

:::example {id="components/alerts/composition" label="أجزاء التنبيه"}
:::

## إمكانية الوصول

- للتنبيهات التي يتم إدخالها ديناميكيًا، استخدم `role="status"` للرسائل الروتينية و`role="alert"` للأخطاء العاجلة. لا تحتاج الرسالة الموجودة على الحمل الأولي إلى دور حي في المنطقة.
- نقل المعنى في النص. اللون والرمز يعزز ذلك.
- إعطاء زر إغلاق اسم الوصول إليها مثل `aria-label="Close alert"`.
- إذا كان التركيز داخل التنبيه عند إغلاقه، فقم بنقل تركيز التطبيق إلى العنصر المنطقي التالي. إزالة التنبيه يزيل أيضا العنصر المركزة.

## JavaScript

مقابض البرنامج النصي المكوّن نقرات داخل `.sf-alert`:

| سمة زر | السلوك |
|:---|:---|
| `data-action="value"` | الكتلة ترسل `sf-alert-action` والتنبيه يبقى في مكانه. |
| `data-close` | يرسل الكتلة `sf-alert-close` ثم تتم إزالته. |

في المثال، يقوم التنزيل بالإبلاغ عن الإجراء المحدد ويترك التنبيه مفتوحًا. يزيله زر  —. بعد إغلاق التنبيه، يمكنك استعادته في المثال.

فقاعة كلا الحدثين. يحتوي كائن `detail` لـ `sf-alert-action` على `action` (قيمة السمة) و `alert` و `trigger`. بالنسبة إلى `sf-alert-close`، يحتوي على `alert` و `trigger`. أزرار تعطيل (`disabled` أو `aria-disabled="true"`) لا ترسل أي حدث. أثناء الإزالة، تتلقى الكتلة صنف `closing` وتتلاشى باستخدام رموز الحركة. مع تمكين تفضيل الحركة المنخفض للنظام، يختفي على الفور.

:::example {id="components/alerts/actions" label="تنبيه مع زرّ للتنزيل" preview=sandbox log="sf-alert-action sf-alert-close" log_console=true log_open=false}
:::

استمع إلى إجراء:

```js
document.addEventListener('sf-alert-action', (event) => {
  if (event.detail.action === 'download') startDownload();
});
```

## الأصناف

| الدور | الأصناف |
|:---|:---|
| بلوك | `sf-alert` |
| أجزاء | `sf-alert-buttons`, `sf-alert-content`, `sf-alert-supporting-text`, `sf-alert-text`, `sf-alert-wrap` |
| المعدّلات | `sf-alert--actions-under`, `sf-alert--default`, `sf-alert--error`, `sf-alert--flat`, `sf-alert--info`, `sf-alert--neutral`, `sf-alert--outlined`, `sf-alert--success`, `sf-alert--warning` |

هذه الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

استخدم هذه المتغيرات لتخصيص المكوّن. مثل السمات، تكون أسمائهم مستقرة. تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير. يترك Framework هذه المتغيرات غير محددة، بحيث يمكنك تعيينها على المكوّن نفسه (`.sf-alert`) أو أي سلف. أنها نمط حالة الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تظل تلك الحالات مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-alert-background-color` | لون تعبئة التنبيه. | `var(--sf-surface-container)` (يختلف حسب المظهر والحالة) |
| `--sf-alert-border-color` | لون الحدود. | `var(--sf-outline)` (يختلف حسب المظهر والحالة) |
| `--sf-alert-color` | لون النص. | `var(--sf-on-surface)` (يختلف حسب المظهر والحالة) |
| `--sf-alert-border-width` | الحدود العرض من جميع الجوانب. | `var(--sf-px)` |
| `--sf-alert-radius` | نصف قطر الزاوية | `var(--sf-radius--surface)` |
| `--sf-alert-padding-inline` | الحشو قبل وبعد المحتوى على المحور المضمن. | `calc(var(--sf-space-1) - var(--sf-alert-border-width, var(--sf-px)))` |
| `--sf-alert-padding-block` | الحشو فوق وتحت المحتوى. السطر الأول يناسب ارتفاع التحكم في الارتفاع المنخفض. | `var(--sf-space-1/2)` |
| `--sf-alert-gap` | الفجوة بين الرمز والنص والأزرار. | `var(--sf-space-1/2)` |

```css
.sf-alert {
  --sf-alert-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تضبطها والأجزاء المكوّنة تقرأها. قد تتغير أسماءها وتنفيذها في أي إصدار، لذلك تجنب تعيينها في أنماط المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-alert`). حيث لا يتم سرد أي افتراضي، فقط المُعدِّلات تحدد المتغير.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:---|:---|:---|
| `--sf-alert--background-color` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-alert:is(.sf-alert--neutral, .sf-alert--clear).sf-alert--default`: `var(--sf-alert-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-alert--border-color` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-alert:is(.sf-alert--neutral, .sf-alert--clear).sf-alert--default`: `var(--sf-alert-border-color, var(--sf-outline))` | `border-color` |
| `--sf-alert--color` | `var(--sf-alert-color, var(--sf-on-surface))` | `color`, `--sf-alert-supporting-text--color`, `--sf-alert-text--color`, `--sf-close-icon--background-color` |
| `--sf-alert--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end`, `margin-top`, `margin-block-start`, `margin-inline-end` |
| `--sf-alert--opacity` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-alert.closing`: `0` | `opacity` |
| `--sf-alert-buttons--background-color` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-alert .sf-alert-buttons`: `transparent` | `background-color` |
| `--sf-alert-buttons--gap` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-alert .sf-alert-buttons`: `var(--sf-gap--actions)` | `gap` |
| `--sf-alert-content--background-color` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-alert .sf-alert-content`: `transparent` | `background-color` |
| `--sf-alert-content--gap` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-alert .sf-alert-content`: `var(--sf-0)` | `gap` |
| `--sf-alert-supporting-text--color` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-alert .sf-alert-supporting-text`: `var(--sf-alert--color)` | `color` |
| `--sf-alert-supporting-text--font-family` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-alert .sf-alert-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-alert-supporting-text--font-size` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-alert .sf-alert-supporting-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-alert-supporting-text--font-weight` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-alert .sf-alert-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-alert-supporting-text--line-height` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-alert .sf-alert-supporting-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-alert-text--color` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-alert .sf-alert-text`: `var(--sf-alert--color)` | `color` |
| `--sf-alert-text--font-family` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-alert .sf-alert-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-alert-text--font-size` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-alert .sf-alert-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-alert-text--font-weight` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-alert .sf-alert-text`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-alert-text--line-height` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-alert .sf-alert-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-alert-wrap--background-color` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-alert .sf-alert-wrap`: `transparent` | `background-color` |
| `--sf-alert-wrap--gap` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-alert .sf-alert-wrap`: `var(--sf-space-1/2)` | `gap` |

## انظر أيضًا

- [الإشعار العابر](/ar/components/feedback/toast/)
- [تنبيه مكون الذكية](/ar/smart/feedback/alert/)
