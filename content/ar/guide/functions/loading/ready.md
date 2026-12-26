---
title: "جاهزية Loader"
description: "استخدم SF.ready لانتظار بدء تشغيل Loader أو تشغيل رد الاتصال بمجرد أن يكون كل من Loader والوثيقة جاهزين."
---

# جاهزية Loader

يخبر `SF.ready` نصًا نصيًا للصفحة بدأ تشغيل Loader وتتوفر واجهات برمجة التطبيقات الخاصة به، بما في ذلك `SF.Loader` و `SF.create` و `SF.whenDefined` و `SF.loadSmartBase`. يمكنك انتظاره كوعد أو تمريره مرة أخرى. يعمل كلا النموذجين سواء كان البرنامج النصي يعمل قبل أو بعد بدء تشغيل Loader.

## الاستخدام

```js
const SF = await window.SF.ready;      // window.SF أثناء تشغيل Loader
window.SF.ready((SF) => { /* … */ });  // استدعاء الدالة عند الجاهزية
```

| نموذج | السلوك |
|:---|:---|
| `await SF.ready`, `SF.ready.then(fn)` | تقرر `window.SF` بمجرد إرسال Loader `sf-loader-init`. الوعد لا يرفض أبدا. |
| `SF.ready(fn)` | يتصل مرة واحدة بـ `fn(window.SF)` بعد بدء تشغيل Loader وتحليل المستند. إذا كانت كلتا الحالتين محتفظتين بالفعل، فسيتم تشغيل رد الاتصال بشكل متزامن. |
| `window.SF_ON_READY.push(fn)` | قائمة انتظار رد من برنامج نصي يعمل قبل `core.js`. يتم تشغيله في نفس نقطة رد الاتصال `SF.ready`. |

## التوافر

يعرض Core `SF.ready` على `window.SF` بمجرد تشغيل `core.js`، قبل النصي للصفحة التالية. كل صفحة لديها مثيل واحد. تحميل `core.js` مرة أخرى أو تحميل حزمة مكوّن يحافظ على هذا المثيل.

## مثال

المثال يتحقق من الجاهزية عند التحميل ومرة أخرى عند النقر فوق الزر. يتم حل الاختيار الثاني على الفور لأن Loader قد بدأ بالفعل.

:::example {id="guide/functions/ready" label="استعداد Loader" preview=sandbox log_console=true}
:::

يمكن للبرنامج النصي الذي تم وضعه قبل `core.js` أن يعيد الاتصال:

```html
<script>
  (window.SF_ON_READY = window.SF_ON_READY || []).push((SF) => SF.loadSmartBase());
</script>
<script src=".../distr/core/js/core.js"></script>
```

## الحالات الخاصة

- سيفوّت المستمع المسجل بعد إطلاق `sf-loader-init` الحدث. استخدم `SF.ready` للتعامل مع أي من طلبي بدء التشغيل.
- المكوّنات وقاعدة المكوّنات الذكية لديها اختبارات الاستعداد الخاصة بها. استخدم [انتظار تعريف عنصر](/ar/guide/functions/loading/when-defined/) لمكوّن أو [`SF.loadSmartBase()`](/ar/guide/functions/loading/smart-base/) للقاعدة.

## انظر أيضًا

- [أحداث Loader](/ar/guide/connection/loader/#أحداث-المحمّل) يسرد الأحداث والترتيب الذي تظهر به واجهات برمجة التطبيقات.
- [التحميل عند الطلب](/ar/guide/functions/loading/loader/) يصف `SF.Loader` API.
