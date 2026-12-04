---
title: "التنبيه"
description: "اعرض رسالة ثابتة في سياق الصفحة مع الحالة والنصّ وإجراءين كحدّ أقصى وخيار الإغلاق."
---

# التنبيه

:badge[sf-alert]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2}

يبقى التنبيه على الصفحة حتى يتم رفضه. استخدمه للتحذير من إجراء قادم أو الإبلاغ عن خطأ في النموذج أو الإبلاغ عن نتيجة الاختيار. للحصول على تعليقات موجزة تظهر فوق الواجهة وتختفي تلقائيًا، استخدم [نخب](/ar/smart/feedback/toast/).

يستخدم العنصر [فئات التنبيه](/ar/components/feedback/alerts/). يمكنك أيضًا استخدام هذه الأصناف للترميز الثابت بدون JavaScript.

## مثال

:::example {id="smart-components/alert/overview" label="تحذير ونجاح" preview=sandbox log="sf-alert-action sf-alert-close" log_console=true log_open=false}
:::

## بنية HTML

إعطاء التنبيه حالة وعنوان:

```html
<sf-alert status="info" heading="التحديث متاح"
  supporting-text="احفظ التغييرات قبل تحديث الصفحة."></sf-alert>
```

استخدم `heading` لملخص قصير و`supporting-text` للشرح في نص النص العادي. تقبل فتحة `supporting-text` الترميز، مثل رابط المساعدة في النهاية:

```html
<sf-alert status="warning" heading="لم يتم تسليم البريد الإلكتروني">
  <span slot="supporting-text">تحقّق من العنوان. <a href="/help/mail">كيفية التنفيذ</a></span>
</sf-alert>
```

## الأشكال المتاحة

### الحالة

`status`  —  الافتراضي `neutral`  —  [المرجع](#السمات)

اضبط `status` على معنى الرسالة: `neutral` أو `info` أو `success` أو `warning` أو `error`. توفر كل حالة رمزًا مناسبًا.

:::example {id="smart-components/alert/status" label="حالات التنبيه"}
:::

### المظهر

`appearance`  —  الافتراضي `default`  —  [المرجع](#السمات)

يتحكم `appearance` في كيفية ظهور الرسالة. استخدم `default` لملء الحدود والحدود، أو `outlined` للحدود فقط، أو `flat` لملء عندما توفر الحاوية المحيطة الحدود.

:::example {id="smart-components/alert/appearance" label="أشكال التنبيه"}
:::

### بنية المكوّن

`icon`, `action-text`, `secondary-action-text` • [المرجع](#السمات)

مطلوب العنوان فقط. استخدم `icon` لاستبدال رمز الحالة أو `icon="none"` لإخفائه. اضبط `action-text` لزر الإجراء الأساسي، و `secondary-action-text` لزر ثانوي، و `closable` لزر الإغلاق.

:::example {id="smart-components/alert/composition" label="أجزاء التنبيه"}
:::

### إجراءات بجانب النصّ أو أسفله

`actions-layout`  —  الافتراضي `auto`  —  [المرجع](#السمات)

مع التخطيط الافتراضي `auto`، تجلس أزرار الإجراء بجانب النص عندما تسمح المساحة وتحتها بعرض أضيق. تعيين `actions-layout="under"` للتفسيرات الطويلة أو زرين يجب أن يجلسا دائمًا أسفل النص. تتطابق المساحة الموجودة أسفل الزر الأخير مع المساحة أعلى رمز الحالة.

قد يحتوي نص التنبيه على رابط مساعدة واحد، مثل "معرفة المزيد". استخدم الأزرار لإجراءات أخرى.

:::example {id="smart-components/alert/actions-layout" label="زرّ بجوار النصّ أو أسفله"}
:::

## السلوك

### الإجراءات

`action` و `secondary-action` تعيين قيم أزرار العمل (الافتراضي: `action` و `secondary`). تفعيل واحد يرسل حدث `sf-alert-action` فقاعة مع قيمة زر في `event.detail.action`. يعالج التطبيق الإجراء وتظل الرسالة مفتوحة.

### الإغلاق

يقوم زر الإغلاق بإرسال `sf-alert-close` مع تعيين `event.detail.reason` إلى `close` لزر أو `api` للطرد المكتوب. تتم إزالة العنصر بعد إخراج الرسوم المتحركة، أو على الفور مع تمكين الحركة المخفضة. اتصل بـ `preventDefault()` لإبقائه مفتوحًا. استخدم `close()` لفصله من البرنامج النصي.

```js
const alert = document.querySelector('sf-alert');
alert.onAction((action) => {
  if (action === 'edit-address') openAddressForm();
});
alert.onClose(() => saveDismissed('delivery-warning'));
```

`onAction(handler)` يمرر قيمة الإجراء، `detail`، والحدث إلى معالج. `onClose(handler)` يمر `detail` والحدث.

:::example {id="smart-components/alert/actions" label="تنفيذ الإجراء وإغلاق الرسالة" preview=sandbox log="sf-alert-action sf-alert-close" log_open=true}
:::

### الإنشاء من برنامج

```js
const alert = await SF.createAsync('alert', {
  status: 'error',
  heading: 'تعذّر الحفظ',
  supportingText: 'تحقّق من الاتصال وحاول مجددًا.',
  role: 'alert',
});
form.prepend(alert);
```

## إمكانية الوصول

- تنبيه موجود على الحمل الأولي هو نص عادي ولا يحتاج إلى دور حي للمنطقة. للتنبيه المدرج ديناميكيًا، استخدم `role="status"` للتعليقات الروتينية أو `role="alert"` لخطأ عاجل حتى يعلن قارئ الشاشة ذلك.
- الرمز هو الزخرفية. بدء `heading` مع الكلمات التي تنقل الرسالة بشكل مستقل عن لونها.
- أزرار الإجراء والإغلاق هي أزرار أصلية في ترتيب `Tab` المعتاد. يحتوي زر الإغلاق على اسم متاح لقارئات الشاشة محليًا ("تنبيه الإغلاق" باللغة الإنجليزية). استخدم `close-label` لتجاوزه.
- إذا كان التركيز داخل التنبيه المفصول، فأعده إلى موقع منطقي مثل الحقل المرتبط. المكون لا يحرك التركيز تلقائيًا.

## المرجع

### السمات

| السمة | النوع | افتراضي | القيم | السلوك |
|:---|:---|:---|:---|:---|
| `status` | string | `neutral` | `neutral`, `info`, `success`, `warning`, `error` | اللون الدلالي: `neutral`، `info`، `success`، `warning`، أو `error`. الأسماء المستعارة `clear` و `danger` تعني `neutral` و `error`، على التوالي. |
| `appearance` | string | `default` | `default`, `outlined`, `flat` | واحد من ثلاثة مظاهر: الافتراضي يستخدم الحدود وملء الحالة، المبينة يستخدم الحدود فقط، ويستخدم شقة ملء حالة دون حدود، رفعت مع الظل بطاقة. |
| `icon` | string | فارغ | — | يتخطى رمز الحالة الافتراضية. استخدم `none` لإخفائه. |
| `heading` | string | فارغ | — | — |
| `supporting-text` | string | فارغ | — | نص نص إضافي بحجم الخط العادي. |
| `action-text` | string | فارغ | — | التسمية المرئية للعمل الأساسي الاختياري. |
| `action` | string | `action` | — | قيمة العمل مستقرة مرت إلى sf-تنبيه العمل. |
| `secondary-action-text` | string | فارغ | — | التسمية المرئية للإجراء الثانوي الاختياري. |
| `secondary-action` | string | `secondary` | — | قيمة العمل الثانوي مستقرة مرت إلى sf-تنبيه العمل. |
| `actions-layout` | string | `auto` | `auto`, `under` | مع السيارات, الإجراءات تظهر بجانب النص عندما تسمح مساحة وتحته على التنبيهات أضيق. مع تحت, أنها تظهر دائما أدناه, الذي يناسب نص طويل. القيم الأخرى تقع مرة أخرى إلى السيارات. |
| `closable` | boolean | false | — | يعرض إجراءً مغلقًا بوضوح. |
| `close-label` | string | — | — | اسم متاح لقارئات الشاشة لإجراء الإغلاق في لغة الصفحة. عندما يكون فارغًا، يستخدم المكون الافتراضي المترجمة ("تنبيه الإغلاق" باللغة الإنجليزية). |
| `aria-label` | string | فارغ | — | — |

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
| `onAction(handler: function, options?: object\|boolean)` | object | يضيف معالج sf-alert-action الذي يتلقى (الإجراء، التفاصيل، الحدث). إرجاع العنصر. |
| `onClose(handler: function, options?: object\|boolean)` | object | يضيف معالج sf-alert-close الذي يتلقى (التفاصيل، الحدث). إرجاع العنصر. |
| `dismiss()` | object | يُرسل تنبيهًا سريعًا ويزيل التنبيه من DOM بعد التلاشي، أو على الفور مع انخفاض الحركة. يعيد العنصر. |

### الأحداث

تُطلق الأحداث على العنصر وتصعد عبر شجرة DOM. تتبع أسماؤها [المفردات المشتركة](/ar/guide/smart-components/names/). راجع [الواجهة الأساسية](/ar/guide/smart-components/model/#واجهة-قاعدة) للاطّلاع على الأحداث الموروثة.

| الحدث | `detail` | متى يُطلق |
|:---|:---|:---|
| `sf-alert-action` | `{ action: string }` | تم تفعيل زر الإجراء ([بيانات-إجراء] أو [بيانات-تنبيه-إجراء]) داخل التنبيه. فقاعات مع تتألف: صحيح. غير قابل للإلغاء. يبقى التنبيه مرئيًا. |
| `sf-alert-close` | `{ reason: "close" \| "api" }` | يطلب زر الإغلاق أو استدعاء `dismiss()` أو `close()` إغلاق التنبيه. ينتشر الحدث إلى العناصر الأب وتكون قيمة `composed` فيه `true`. استدعِ `event.preventDefault()` لإبقاء التنبيه مفتوحًا. |

### عن المكوّن

| | |
|:---|:---|
| الوسم | `<sf-alert>`، عقد `smart.alert` الإصدار `1.5.5` |
| التوزيعة | إصدار SIMAI Framework `ui-da57c86bfa12` |
| [الجاهزية](/ar/guide/smart-components/quality/#استعداد-العنصر) | تجريبي. للمكوّن سيناريو موثّق ومختبَر، وما زال التحقّق من استخدامه داخل منتج قائم مطلوبًا. قد يتغيّر في الإصدارات اللاحقة. |
| قبل تحميل الشيفرة | هيكل عظمي كتلة تحتل مساحة المكون في حين تحميل التعليمات البرمجية الخاصة به (الخادم يكتب `data-sf-skeleton="block"`). انظر [المساحة المحجوزة قبل تحميل الكود](/ar/guide/smart-components/first-paint/#المساحة-المحجوزة-قبل-تحميل-الكود). |
| إمكانية الوصول | أعلن كمنطقة حالة. العنصر يوفر اسمها. لوحة المفاتيح: `Tab`. |
| المصدر | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/alert` |
| قاعدة الصنف | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-alert` |

## انظر أيضًا

- [التنبيهات](/ar/components/feedback/alerts/) في الترميز المستند إلى الصنف.
- [الإشعار العابر](/ar/smart/feedback/toast/) للرسائل المؤقتة فوق الواجهة.
- وصفات: [بطاقات الاختيار](/ar/recipes/find/choice-cards/)، [نموذج الحوار](/ar/recipes/edit/dialog-form/)، [سمة العلامة التجارية](/ar/recipes/edit/brand-theme/)، [حفظ والأخطاء](/ar/recipes/edit/save-and-errors/)، [حالة الطلب](/ar/recipes/progress/order-status/)
