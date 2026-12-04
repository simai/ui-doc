---
title: "النسخ إلى الحافظة"
description: "انسخ نصًا أو أمرًا إلى الحافظة، وأظهر نتيجة النسخ للمستخدم."
profile: reference
---

# النسخ إلى الحافظة

:badge[sf-clipboard]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

يمكن لأي زر نسخ قيمة تم توفيرها أو نص عنصر آخر، مثل رمز الأمر أو المفتاح أو الأمر. ضعه بجوار النص واجعل النص مرئيًا حتى يتمكن القراء أيضًا من تحديده يدويًا. للحصول على زر جاهز مع تسمية وتلميح الأدوات، راجع [زرّ النسخ](/ar/smart/actions/copy-button/). تضيف السمات أدناه النسخ إلى الزر الخاص بك.

## مثال

:::example {id="components/clipboard/overview" label="نسخ أمر"}
:::

## بنية HTML

يستخدم المثال `<button type="button">` الأصلي الذي يحتوي على `sf-icon` وسمة تحدد ما يجب نسخه. يمكن لأي زر بهذه السمة نسخ، بدون صنف نسخ مخصصة. إضافة فئات زر للتصميم، أو سيعرض المتصفح الزر الافتراضي الخاص به. بجانب النص، استخدم زر رمز عادي مع `sf-icon-button sf-icon-button--icon sf-icon-button--plain`.

- قم بتوريد القيمة مباشرة مع `data-sf-copy`، كما هو الحال في `data-sf-copy="ORD-2048"`.
- اضبط `data-sf-copy-target` على `#id` لعنصر لنسخ كل نصه. بالنسبة إلى `<input>` و `<textarea>`، ينسخ المكوّن `value`. بالنسبة إلى كتلة التعليمات البرمجية، يستبعد أرقام الأسطر. يؤدي توفير كلا المصدرين إلى حدوث خطأ.
- تعمل نفس السمات على `sf-button` و `sf-button-icon`.
- إذا لم يكن للزر نص مرئي، فامنحه `aria-label` الذي يحدد ما ينسخه، مثل "نسخ رمز الطلب".
- استخدم `data-success` و `data-error` للرسائل. إعلان النجاح الافتراضي هو "مُحَمَّد". بالنسبة لقارئات الشاشة، يكتب البرنامج النصي الرسالة إلى العنصر الذي حدده `data-status="#id"` أو ينشئ منطقة حالة مخفية بصريًا بعد الزر.
- استخدم `data-duration` لتعيين المدة التي تظل فيها أيقونة النتيجة مرئية، من 1000 إلى 10000 مللي ثانية. الافتراضي هو 2000.

## الأشكال المتاحة

### المظهر

نمط عمل نسخ مثل أي زر آخر. بجانب النص، في كتل التعليمات البرمجية، وفي الحقول، استخدم [زر رمز عادي](/ar/components/actions/icon-buttons/#مظهر-بسيط) مع `sf-icon-button--plain`. ليس لديه خلفية. يستخدم رمزها اللون الصامت في بقية، واللون العادي على تحوم، واللون الأساسي على الصحافة. في شريط الأدوات، استخدم زر أيقونة بخلفية أو [زر](/ar/components/actions/buttons/) المسمى. كلاهما نسخ بنفس الطريقة.

:::example {id="components/clipboard/appearance" label="المظهر"}
:::

### الحجم

قم بقياس التحكم في النسخ باستخدام فئات الزر الأساسي. لزر الرمز، استخدم `sf-icon-button--size-1/3` أو `--size-1/2` أو `--size-1` أو `--size-2` أو `--size-3` من مقياس الارتفاع المشترك. زوج حجم النص `1/2` مع زر حجم `1/2`.

:::example {id="components/clipboard/sizes" label="أحجام زرّ النسخ"}
:::

### الموضع

`sf-clipboard--overlay` • [مرجع الصف](#الأصناف)

استخدم `sf-clipboard--overlay` لتثبيت الزر في الزاوية العلوية المضمنة لكتلة نصية متعددة الخطوط. اضبط `position: relative` على الكتلة باستخدام الأداة المساعدة `relative`. للحصول على أمر أو رمز أو رابط سطر واحد، احتفظ بالزر في التدفق بعد النص. استخدم `flex items-cross-center gap-1/2` على الصف ووضع الزر الأخير.

:::example {id="components/clipboard/position" label="موضع متراكب وآخر ضمن السطر"}
:::

## الحالات

### النسخ

أثناء الكتابة إلى الحافظة، يقوم البرنامج النصي بتعيين `aria-disabled="true"` على الزر لتجاهل المطابع المتكررة. يزيل السمة عند اكتمال الكتابة.

أثناء الانتظار، يظهر الزر رمزًا صامتًا والمؤشر الافتراضي. تحوم واضغط ليس لها تأثير. يحتفظ الزر بالتركيز.

:::example {id="components/clipboard/state-pending" label="النسخ"}
:::

### النتيجة

عند النجاح، يتغير الرمز إلى `check` لمدة ثانيتين ويعلن قارئ الشاشة بأدب عن `data-success` ("مُحَكَّى" افتراضيًا). عند الخطأ، يتغير الرمز إلى `error` وتظهر رسالة `data-error` فوق الزر. إذا رفض المتصفح الوصول إلى الحافظة، فسيحدد البرنامج النصي المصدر ويطالب "Selected —  Press Ctrl — C" ( — C on Mac). تبقى العناصر القريبة في مكانها. جرب كلا الزرين أدناه.

:::example {id="components/clipboard/state-result" label="نجاح النسخ وتعذّره"}
:::

## إمكانية الوصول

- استخدم `<button>` الأصلي لتركيز لوحة المفاتيح والتنشيط باستخدام Enter أو Space.
- حدد الكائن في الاسم الذي يمكن الوصول إليه، على سبيل المثال "Copy command".
- تستخدم منطقة الحالة `role="status"` و`aria-live="polite"` و`aria-atomic="true"` بحيث يعلن قارئ الشاشة عن النتيجة.
- عند التمرير والتركيز، يعرض Framework اسم زر غير مسمى في تلميح الأدوات. لا حاجة إلى سمة `title`.
- حافظ على النص المنسوخ مرئيًا وقابل للاختيار على الصفحة.
- يستخدم الرمز وخاتم التركيز ألوان النظام في وضع التباين العالي.
- يبقى زر التراكب في الزاوية المضمنة والمرايا في التخطيطات من اليمين إلى اليسار.

## JavaScript

يربط البرنامج النصي الأزرار مع `data-sf-copy` و `data-sf-copy-target` عند تحميل الصفحة وعند ظهور أزرار جديدة. يوفر كائن `SF.Clipboard` ثلاث وظائف.

- `SF.Clipboard.bind(button)` يربط زر يدويا.
- `SF.Clipboard.copy(button)` نسخ قيمة الزر كما لو ضغط المستخدم عليه.
- `SF.Clipboard.unbind(button)` يفصل الزر ويزيل منطقة الحالة التي تم إنشاؤها.

يستخدم المكوّن `navigator.clipboard` على الصفحات الآمنة ويعود إلى حقل مخفي مؤقت عندما يكون API غير متوفر. اتصل بـ `SF.copyText` لنفس العملية بدون زر.

الزر ينبعث الأحداث فقاعات التالية.

| الحدث | عندما يطلق النار | `detail` |
|:---|:---|:---|
| `sf:copy-success` | نجحت كتابة الحافظة. | `method` هو `native` أو `legacy`. `text` يحتوي على النص المنسوخ. |
| `sf:copy-error` | فشلت كتابة الحافظة. | `code` هو `missing_source` أو `missing_target` أو `ambiguous_source` أو `empty_source` أو `denied` (رفض المتصفح الكتابة). |

المثال يستمع لكلا الحدثين ويعرض ما تم نسخه أو لماذا فشلت العملية تحت الزر.

:::example {id="components/clipboard/events" label="أحداث الحافظة" preview=sandbox log="sf:copy-success sf:copy-error" log_open=true}
:::

يسجل المكوّن صنف `Copy`، التي تبني زرًا من `text` و `copy` و `done` و `error` و `label` و `size` و `type` و `scheme`. يتوفر `SF.Loader` عندما يطلق `window` `sf-loader-init`. بمجرد تسجيل الصنف، يمر `SF.Loader.ready('Copy', callback)` إلى رد الاتصال.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Copy', (Copy) => {
  const copy = new Copy({param: {copy: 'ORD-2048', label: 'نسخ رمز الطلب', done: 'نُسخ رمز الطلب'}});
  document.querySelector('#order').append(copy.render());
}));
```

## الأصناف

| الصنف | الأصناف |
|:---|:---|
| أجزاء | `sf-clipboard-fallback`, `sf-clipboard-holder`, `sf-clipboard-name`, `sf-clipboard-result`, `sf-clipboard-status` |
| المعدّلات | `sf-clipboard--overlay` |

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

يقرأ المكوّن متغيراته الخاصة، وتحدد المُعدِّلات قيمها. هذه المتغيرات داخلية وقد تتغير. تخصيص المشروع مع الرموز المشتركة. لمزيد من التغييرات في المكوّنات الذكية، قم بتحرير قالبه (انظر [متغيرات المكوّن](/ar/guide/components/what-is/#متغيرات-المكوّن)). الافتراضي يأتي من القاعدة الأساسية (`.sf-clipboard`). حيث لا يظهر أي افتراضي، فقط المُعدِّلات تحدد المتغير.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-clipboard--box` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-clipboard--size-1/3:not(.sf-button):not(.sf-icon-button)`: `var(--sf-ui-1/3--control-height)` | `--sf-clipboard--overlay-box`, `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-clipboard--icon` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-clipboard--size-1/3:not(.sf-button):not(.sf-icon-button)`: `var(--sf-text-height-1/3)` | `--sf-clipboard--overlay-glyph`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-clipboard--overlay-box` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-clipboard--overlay`: `var(--sf-clipboard--box, var(--sf-ui-1--control-height))` | `top`, `inset-block-start`, `inset-inline-end` |
| `--sf-clipboard--overlay-glyph` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-clipboard--overlay`: `var(--sf-clipboard--icon, var(--sf-text-height-1))` | `inset-inline-end` |
| `--sf-clipboard--overlay-inset` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-clipboard--overlay`: `var(--sf-clipboard-overlay-inset, var(--sf-space-2))` | `top`, `inset-block-start`, `inset-inline-end` |

## انظر أيضًا

- [زرّ النسخ](/ar/smart/actions/copy-button/) - مكون ذكي يقوم بنسخ محتويات عنصر آخر ويرسل النتائج.
- [أزرار الأيقونات](/ar/components/actions/icon-buttons/)
- [تلوين صياغة الشيفرة](/ar/components/content/highlight/)
