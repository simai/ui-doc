---
title: "الإشعار العابر"
description: "أبلغ المستخدم بنتيجة إجراء عبر إشعار عابر، مع إجراء إضافي عند الحاجة."
profile: reference
---

# الإشعار العابر

:badge[sf-toast]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

نخب تقارير موجزة نتيجة إجراء فوق واجهة دون مقاطعة المستخدم. للحصول على رسالة مستمرة في تدفق الصفحة، استخدم [تنبيه](/ar/components/feedback/alerts/). إذا كان يجب على المستخدم الاختيار قبل المتابعة، استخدم [حوار مشروط](/ar/components/overlays-media/modal/).

## مثال

:::example {id="components/toast/basic" label="إشعار نجاح عابر"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. داخل `sf-toast`، ضع `sf-icon` و `sf-toast-container`. الحاوية تحمل `sf-toast-wrap`، والتي تحتوي على `sf-toast-text` و `sf-toast-supporting-text`. ضع أزرار الإجراء في `sf-toast-bottom` بعد `sf-toast-wrap`، وجعل زر الإغلاق آخر طفل في الكتلة.

- إعطاء `sf-toast` صنف حالة واحدة.
- `sf-toast-text` يحمل العنوان و `sf-toast-supporting-text` يحمل التفسير. فقط العنوان مطلوب.
- الرمز الاختياري هو زخرفي ويأخذ لون الحالة.
- ضع زر عمل نغمي رمادي (`sf-button--tonal sf-button--on-surface`) بحجم `1` وارتفاع منخفض (`sf-button--height-low`) في `sf-toast-bottom`. يوجد إجراء واحد بجانب النص عندما يكون الخبز المحمص أوسع من 24 ريم. في الخبز المحمص الضيق أو مع إجراءين، تتحرك الأزرار أسفل النص. استخدم `sf-toast--actions-under` للحفاظ على الإجراءات أسفل النص بأي عرض.
- يقوم البرنامج النصي المكوّن ببناء زر الإغلاق كـ `sf-icon-button--close` بحجم `1` مع `sf-icon-button--height-low` وأيقونة `sf-close--size-1`.
- يدير المكوّن نخب واحد. يتحكم تطبيق حاوية التطبيق في موضع الشاشة والنظام وعدد الخبز المحمص المرئي في وقت واحد.

## الأشكال المتاحة

### الحالة

`sf-toast--neutral`, `sf-toast--info`, `sf-toast--success` • [مرجع الفصل](#الأصناف)

الحالة تحدد ألوان التعبئة والحدود والنصوص والأيقونات. اختر حالة Framework التي تطابق الرسالة: `sf-toast--neutral` أو `sf-toast--info` أو `sf-toast--success` أو `sf-toast--warning` أو `sf-toast--error`.

:::example {id="components/toast/overview" label="حالات الإشعار العابر"}
:::

### المدّة

بدون `data-duration`، يبقى الخبز المحمص حتى يتم رفضه. تعيين `data-duration` إلى وقت في ميلي ثانية لرفضه تلقائيا. يتوقف المؤقت بينما يكون المؤشر أو تركيز لوحة المفاتيح داخل الخبز المحمص. يتطلب التحذير والخطأ دائماً الفصل اليدوي، حتى مع `data-duration`. احتفظ بالخبز المحمص مع الإجراءات المفتوحة أيضًا حتى يتوفر للمستخدمين الوقت للقراءة والتصرف.

:::example {id="components/toast/lifetime" label="المدّة"}
:::

## إمكانية الوصول

- بالنسبة للنخب المدرج ديناميكيًا، قم بتعيين `role="status"` للحصول على نتيجة روتينية أو `role="alert"` لخطأ عاجل. لا يحتاج تقديم نخب على تحميل الصفحة الأولي إلى دور حي في المنطقة.
- نقل المعنى في النص. اللون والرمز يعزز ذلك.
- إعطاء زر الإغلاق اسم متاح لقارئات الشاشة، مثل `aria-label="Close message"`.
- الاحتفاظ بالخطوات والمعلومات المطلوبة التي يحتاجها المستخدم للاستمرار خارج الرسائل المؤقتة.
- إذا كان التركيز داخل الخبز المحمص عندما أغلق، اطلب من التطبيق نقل التركيز إلى العنصر المنطقي التالي. إزالة الخبز المحمص يزيل أيضا العنصر المركزة.

## JavaScript

البرنامج النصي المكوّن يجد كتل `.sf-toast` على تحميل الصفحة وفي الترميز المدرج لاحقًا ويعالج النقرات بداخلها:

| سمة زر | السلوك |
|:---|:---|
| `data-action="value"` | الكتلة ترسل `sf-toast-action` والخبز المحمص يبقى في مكانه. |
| `data-close` | يرسل الكتلة `sf-toast-close` ثم تتم إزالته. |

فقاعة الأحداث. يحتوي كائن `detail` الخاص بـ `sf-toast-action` على `action` (قيمة السمة) و `toast` و `trigger`. بالنسبة إلى `sf-toast-close`، يحتوي على `toast` و `trigger`. في وقت الفصل الموقوت، يكون `trigger` هو `null`. أزرار تعطيل (`disabled` أو `aria-disabled="true"`) لا ترسل أي حدث. عند إزالة الكتلة تتلقى صنف `closing` وتتلاشى. مع تمكين الحركة المخفض، يختفي على الفور. التطبيق.

:::example {id="components/toast/actions" label="إشعار عابر مع إجراء للتراجع"}
:::

وظائف `SF.Toast`:

| وظيفة | السلوك |
|:---|:---|
| `SF.Toast.show(target, options)` | يبني نخبًا، ويلحقه بـ `target` (عنصر أو محدد)، ويعيد الكتلة. |
| `SF.Toast.create(options)` | يبني ويعيد كتلة الخبز المحمص دون إضافته إلى الصفحة. |
| `SF.Toast.dismiss(toast)` | يصرف الخبز المحمص بنفس طريقة زر `data-close`. |

```js
SF.Toast.show('#toasts', {
  status: 'success',
  title: 'نُسخ الرابط',
  duration: 5000,
  role: 'status',
  closeLabel: 'إغلاق الإشعار',
});
```

وتشمل المعلمات `status`, `icon` (اسم الأيقونة), `title`, `supportingText`, `actionText` و `action` (علامة زر الإجراء والقيمة)، و `actions` (حتى اثنين من الأزرار كقائمة من `{text, action}` كائنات). استخدام `link` واحد عمل التنقّل خفيفة الوزن (`{text, href, target}`). فإنه يجعل زر الارتباط في موقف العمل وتجاوزات `actions`. المعلمات الأخرى هي `actionsLayout` (`auto` أو `under`), `closable` (التخلف عن الدفع إلى `true`), `closeLabel`, `duration` (تجاهل التحذيرات والأخطاء)، و `role` (`status` أو `alert`). ال `status` القيم هي `neutral`, `info`, `success`, `warning`—  و `error`. القيم غير معروفة تنتج نخب محايد. العنصر يسجل أيضا أ `Toast` الطبقة مع نفس المعلمات. `SF.Loader.ready('Toast', callback)` يمر الطبقة بعد `sf-loader-init`.

### إشعارات الصفحة

استخدم `SF.notify` للرسائل التي تظهر وتختفي. تحتوي الصفحة على منطقة إعلام واحدة لجميع هذه الرسائل، لذلك ليست هناك حاجة لإدراج نخب بجانب المكوّن الأصلي.

### مثال على إشعار في الصفحة

:::example {id="components/toast/notify" label="إشعارا نجاح وخطأ على الصفحة"}
:::

### خيارات الإشعار

```js
const handle = SF.notify({
  status: 'success',         // قيم الحالة: neutral أو info أو success أو warning أو error
  title: 'أُضيف الرصيد',
  text: 'سيتاح الرصيد خلال دقيقة.',
  action: {label: 'فتح', onSelect: (record) => {}}, // أو استخدم actions لإضافة إجراءين كحدّ أقصى
  duration: 5000,            // ضبط المدّة على 0 يُبقي الإشعار حتى إغلاقه. المدّة الافتراضية خمس ثوانٍ. تظلّ إشعارات التحذير والخطأ ظاهرة حتى إغلاقها.
  source: 'billing',         // مصدر الإشعار
  key: 'topup:42',           // تُعامَل الإشعارات التي تحمل المفتاح نفسه كإشعار واحد
});
handle.close();
```

- تقع المنطقة على حافة منفذ العرض في الطبقة العليا للصفحة، في الطرف السفلي المضمن افتراضيًا. كما يظهر فوق مشروط مفتوح، لذلك يمكن عرض خطأ أثناء بقاء الوضع مفتوحًا. استخدم `SF.notifications.configure({placement: 'top-end', max: 4})` لاختيار زاوية (`top-start` أو `top-end` أو `bottom-start` أو `bottom-end`) وتعيين عدد الإشعارات التي تظهر في وقت واحد.
- تتكدس الإشعارات مع الأحدث في المقدمة والإشعارين السابقين اللذين يطلان خلفها، كل منهما أضيق قليلاً. قم بالتمرير أو التركيز أو اللمس بتوسيع المكدس إلى قائمة وتوقف المؤقتات. الهروب يرفض الإخطار المركز وينقل التركيز إلى التالي. استخدم `SF.notifications.configure({layout: 'list'})` لقائمة غير مكدسة. ما يصل إلى أربعة إشعارات تظهر في وقت واحد والباقي الانتظار. إشعار متكرر بنفس المفتاح، أو نفس الحالة والعنوان والنص، يزيد عدادًا مثل `×2` نخب القائمة.
- بدون `duration`، يبقى الإخطار لمدة خمس ثوانٍ. تتطلب التحذيرات والأخطاء الفصل اليدوي حتى إذا تم تعيين `duration`. يتوقف المؤقت بينما يكون تركيز المؤشر أو لوحة المفاتيح على الإشعار.
- استخدم `action` أو `actions` لما يصل إلى زرين من أزرار `{label, onSelect}`. إجراء واحد مع `href`، مثل `{label: 'Open order', href: '/orders/42'}`، يضع زر ارتباط في فتحة الإجراء.
- يتم الإعلان عن الأخطاء على الفور (`role="alert"`). تستخدم الحالات الأخرى إعلانًا مهذبًا (`role="status"`).
- قبل ظهور كل إشعار، ترسل الوثيقة `sf-notification` مع `id` و `status` و `title` و `text` و `source` و `time` في `detail`. يسجل مركز الإشعارات ذلك في هذه المرحلة. إلغاء الحدث مع `preventDefault()` يحتفظ بالسجل ويكتم الخبز المحمص. `SF.notifications.history()` يعيد آخر خمسين سجلا للصفحة.

المكالمة الأولى إلى `SF.notify` تحمل عنصر الخبز المحمص.

## الأصناف

| الدور | الأصناف |
|:---|:---|
| بلوك | `sf-toast` |
| أجزاء | `sf-toast-bottom`, `sf-toast-container`, `sf-toast-supporting-text`, `sf-toast-text`, `sf-toast-wrap` |
| المعدّلات | `sf-toast--actions-under`, `sf-toast--error`, `sf-toast--info`, `sf-toast--neutral`, `sf-toast--success`, `sf-toast--warning` |

هذه الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

استخدم هذه المتغيرات لتخصيص المكوّن. مثل السمات، تكون أسمائهم مستقرة. تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير. يترك Framework هذه المتغيرات غير محددة، بحيث يمكنك تعيينها على المكوّن نفسه (`.sf-toast`) أو أي سلف. أنها نمط حالة الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تظل تلك الحالات مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-toast-background-color` | تراكب على سطح الخبز المحمص المرتفع. تحدد صنف الحالة مثل `sf-toast--neutral` أو `sf-toast--info` ذلك. بدون حالة، يكون التراكب غائبًا وهذا المتغير ليس له أي تأثير. | `var(--sf-surface-container)` (يختلف حسب الحالة) |
| `--sf-toast-color` | لون العنوان والنص الداعم. | `var(--sf-on-surface)` (يختلف حسب الحالة) |
| `--sf-toast-border-color` | لون الحدود. | `var(--sf-outline-variant)` |
| `--sf-toast-border-width` | الحدود العرض من جميع الجوانب. | `var(--sf-px)` |
| `--sf-toast-radius` | نصف قطر الزاوية | `var(--sf-radius--surface)` |
| `--sf-toast-padding-inline` | الحشو قبل وبعد المحتوى على المحور المضمن. | `calc(var(--sf-space-1) - var(--sf-toast-border-width, var(--sf-px)))` |
| `--sf-toast-padding-block` | الحشو فوق وتحت المحتوى. السطر الأول يناسب ارتفاع التحكم في الارتفاع المنخفض. | `var(--sf-space-1/2)` |
| `--sf-toast-gap` | الفجوة بين الرمز والنص وزر الإغلاق. | `var(--sf-space-1/2)` |

```css
.sf-toast {
  --sf-toast-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تضبطها والأجزاء المكوّنة تقرأها. قد تتغير أسماءها وتنفيذها في أي إصدار، لذلك تجنب تعيينها في أنماط المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-toast`). حيث لا يتم سرد أي افتراضي، فقط المُعدِّلات تحدد المتغير.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:---|:---|:---|
| `--sf-toast--background-color` | غير محدد. المغيرات تعيينها، على سبيل المثال `:is(.sf-toast--neutral, .sf-toast--default)`: `var(--sf-toast-background-color, var(--sf-surface-container))` | `background-image` |
| `--sf-toast--content-color` | غير محدد. المغيرات تعيينها، على سبيل المثال `:is(.sf-toast--neutral, .sf-toast--default)`: `var(--sf-toast-color, var(--sf-on-surface))` | `--sf-close-icon--background-color`, `color`, `--sf-button-close--ink` |
| `--sf-toast--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-block-start`, `margin-inline-end`, `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end` |
| `--sf-toast-bottom--background-color` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-toast .sf-toast-bottom`: `transparent` | `background-color` |
| `--sf-toast-container--background-color` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-toast .sf-toast-container`: `transparent` | `background-color` |
| `--sf-toast-container--gap` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-toast .sf-toast-container`: `var(--sf-space-1/2)` | `gap` |
| `--sf-toast-supporting-text--color` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-supporting-text`: `var(--sf-toast-color, var(--sf-on-surface))` | `color` |
| `--sf-toast-supporting-text--font-family` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-toast .sf-toast-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-toast-supporting-text--font-size` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-toast .sf-toast-supporting-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-toast-supporting-text--font-weight` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-toast .sf-toast-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-toast-supporting-text--line-height` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-toast .sf-toast-supporting-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-toast-text--color` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-text`: `var(--sf-toast-color, var(--sf-on-surface))` | `color` |
| `--sf-toast-text--font-family` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-toast .sf-toast-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-toast-text--font-size` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-toast .sf-toast-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-toast-text--font-weight` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-toast .sf-toast-text`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-toast-text--line-height` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-toast .sf-toast-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-toast-wrap--background-color` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-toast .sf-toast-wrap`: `transparent` | `background-color` |
| `--sf-toast-wrap--gap` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-toast .sf-toast-wrap`: `var(--sf-0)` | `gap` |

## انظر أيضًا

- [التنبيهات](/ar/components/feedback/alerts/)
- [المكونات الذكية نخب](/ar/smart/feedback/toast/)
