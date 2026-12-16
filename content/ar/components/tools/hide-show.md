---
title: "الإظهار والإخفاء"
description: "أظهر قسمًا أو أخفِه، وراجع بدائل هذا المكوّن المتقادم."
profile: reference
---

# الإظهار والإخفاء

:badge[sf-hide-show]{variant=outline scheme=on-surface size=1/2} :badge[1.0.2]{variant=outline scheme=on-surface size=1/2}

SIMAI Framework يتقاعد `sf-hide-show`. مظهره وسلوكه يبقى كما هو حتى 2027-01-01. يتم تسجيل أول استخدام له في كل صفحة في `SF.deprecations`. للحصول على ترميز جديد، استخدم البدائل التالية.

| العلامات السابقة | استبدال |
|:---|:---|
| قسم قابل للطي أو مجموعة من الأقسام باستخدام `sf-hide-show` | [الأكورديون](/ar/components/content/accordion/) |
| عرض بسيط / كتلة إخفاء | عناصر `details` و `summary` الأصلية |

المرجع التالي يغطي الصفحات التي لا تزال تستخدم الترميز الأصلي.

## مثال

:::example {id="components/hide-show/overview" label="زرّا الإظهار والإخفاء"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى من الترميز: أزرار تحتوي على جذر `sf-hide-show` مع السمة `data-action` والمحتوى مع السمة `data-content`.

- يقبل `data-action` `show` أو `hide` أو `toggle`. احتفظ بالأزرار والمحتوى داخل نفس الجذر. يتحكم `sf-hide-show` المتداخلة فقط في أجزائه الخاصة.
- يتم عرض عناصر محتوى متعددة وإخفائها معًا. بدون `data-content`، يعامل المكوّن جميع أحفاد باستثناء الأزرار كمحتوى.
- يكتب البرنامج النصي الحالة الحالية، `shown` أو `hidden`، إلى السمة `data-state` للجذر.
- المكوّن ليس لديه CSS من تلقاء نفسه. السمة الأصلية `hidden` تخفي المحتوى، والمرافق التعامل مع تخطيط.

## الأشكال المتاحة

### الأزرار

استخدم أزرار `show` و `hide` منفصلة عندما يكون للإجراءات تسميات مختلفة. يخفي البرنامج النصي زر الإجراء المكتمل وينقل التركيز إلى الزر الآخر. يبقى زر `toggle` واحد في مكانه عندما يغير الحالة.

:::example {id="components/hide-show/toggle" label="زرّ تبديل منفرد"}
:::

## الحالات

### مخفيّ

للبدء بالمحتوى المخفي، قم بتعيين `data-state="hidden"` على الجذر أو `hidden` على المحتوى. هذا يمنع ومضة من المحتوى المرئي قبل تشغيل البرنامج النصي.

:::example {id="components/hide-show/initial-hidden" label="مخفيّ"}
:::

## إمكانية الوصول

- يحصل كل زر على `aria-controls` يسرد قيم المحتوى `id` و `aria-expanded` التي تعكس الحالة الحالية. يعين البرنامج النصي `id` للمحتوى الذي يحتاج إلى واحد.
- يتلقى المحتوى المخفي السمة `hidden`، والتي تخفيها بصريًا ومن قارئات الشاشة.
- عندما يختفي أحد الأزرار بعد التنشيط، ينتقل التركيز إلى الزر الآخر.
- اسم الإجراء أو المحتوى في تسمية الزر. على سبيل المثال، استخدم "عرض المصطلحات" بدلاً من "المزيد".

## JavaScript

يجد البرنامج النصي جذور `.sf-hide-show` على تحميل الصفحة وفي الترميز المضاف لاحقًا. قبل كل تغيير، يرسل الجذر حدثًا `sf-hide-show:change`. يحتوي `detail` الخاص به على `action` (`show` أو `hide` أو `toggle`)، بالإضافة إلى `hidden` و `shown` يصفان الحالة الجديدة. اتصل بـ `preventDefault()` لإلغاء التغيير.

:::example {id="components/hide-show/cancel" label="إلغاء عملية الإخفاء"}
:::

```js
document.querySelector('#filters').addEventListener('sf-hide-show:change', (event) => {
  if (event.detail.hidden && hasUnsavedChanges()) event.preventDefault();
});
```

يقوم المكوّن بتسجيل صنف `HideShow`. اتصل بـ `new HideShow(root).init()` لتهيئة الجذر يدويًا. طرق `show()` و `hide()` و `toggle()` الخاصة به تغير الحالة وترسل نفس الحدث. يمر `SF.Loader.ready('HideShow', callback)` الصنف إلى معاودة الاتصال بعد `sf-loader-init`. الأصناف `sf-show` و `sf-hide` و `sf-hide-show-content` هي أسماء مستعارة لـ `data-action="show"` و `data-action="hide"` و `data-content` على التوالي.

## انظر أيضًا

- [الأكورديون](/ar/components/content/accordion/)
