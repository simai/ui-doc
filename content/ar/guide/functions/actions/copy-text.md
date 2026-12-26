---
title: "نسخ النص"
description: "اكتب نصًا إلى الحافظة باستخدام SF.copyText، بما في ذلك نسخة احتياطية للمتصفحات التي تقيد الحافظة API."
---

# نسخ النص

استخدم `SF.copyText` لنسخ مفتاح أو رابط أو رقم طلب إلى الحافظة. إذا كانت الحافظة API غير متوفرة على صفحة غير آمنة أو في إطار مضمن أو بسبب سياسة المتصفح، فإن الوظيفة تحاول التراجع. تحدد نتيجتها الطريقة المستخدمة أو تشرح سبب فشل النسخ. يستخدم كل من [زر نسخ](/ar/smart/actions/copy-button/) و[مكوّن الحافظة المستندة إلى الصنف](/ar/components/actions/clipboard/) هذه الوظيفة.

## الاستخدام

```js
try {
  const how = await SF.copyText('INV-2041');   // 'native' أو 'legacy'
} catch (error) {
  // تحديد النص وطلب الضغط على Ctrl+C
}
```

| معلمة | الغرض |
|:---|:---|
| `text` | النص للكتابة إلى الحافظة. |
| `{document}` | المستند الذي تريد نسخه. لعنصر في نافذة أخرى، مرر `element.ownerDocument`. |

يتم حل الوعد إلى `'native'` لـ Clipboard API أو `'legacy'` للاحتياطي، والذي يستخدم حقلًا مخفيًا ويزيله على الفور.

## التوافر

تتوفر من Core بمجرد تشغيل `core.js`.

## مثال

انقر فوق الزر لنسخ رقم الفاتورة. يظهر السجل الطريقة التي نجحت. الصق الرقم في الحقل أدناه للتحقق من النتيجة.

:::example {id="guide/functions/copy-text" label="انسخ النص" preview=sandbox log_console=true}
:::

## الحالات الخاصة

- إذا لم تنجح أي من الطريقتين، يرفض الوعد بخطأ تكون رسالته `copy_unsupported`. إذا قام المتصفح بحظر النسخ، فقد يرفض بخطأ في المتصفح مثل `NotAllowedError` أو `SecurityError`. يعالج زر النسخ هذا عن طريق تحديد النص وحث المستخدم على الضغط على Ctrl — C.
- تسمح المتصفحات بالكتابة في الحافظة استجابة لتفاعل المستخدم. استدعاء الوظيفة من معالج النقر.
- `SF.Clipboard` المرسملة هو النصي للمكوّن القائم على الصنف.

## ردود الفعل لزر مخصص

استخدم `SF.copyFeedback` لإعطاء تحكم مخصص نفس التغذية المرتدة مثل زر النسخ. يقوم بنسخ النص وتتبع الحالة وتزويد الرسائل لعرض عنصر التحكم الخاص بك. للحصول على زر قياسي، استخدم `data-sf-copy` أو `data-sf-copy-target`. انظر [زرّ النسخ](/ar/smart/actions/copy-button/#إضافة-النسخ-إلى-زرّ-موجود).

```js
const feedback = SF.copyFeedback.create({
  onPhase: (phase, message) => {
    // pending ثم success أو error، وبعد ثانيتين تعود الحالة إلى idle
    button.dataset.phase = phase;
    status.textContent = message;
  },
});
button.addEventListener('click', async () => {
  const result = await feedback.run({
    read: () => SF.copyFeedback.readText(document.querySelector('#key')),
    element: () => document.querySelector('#key'),
    node: button,
  });
  // {outcome: 'applied', text, method} أو {outcome: 'refused', reason}
});
```

إذا رفض المتصفح، `run()` يختار النص المصدر ويمر "تحديد — اضغط على Ctrl — C" (درجة مئوية على ماك) إلى `onPhase`. A الثاني `run()` بينما نسخة في التقدم يعود `{outcome: 'refused', reason: 'busy'}`.

## انظر أيضًا

- يوفر [زرّ النسخ](/ar/smart/actions/copy-button/) زرًا جاهزًا مع مؤشر "مُحَفَّس".
- [نسخ الشيفرة المضمّنة في النص](/ar/guide/functions/actions/code-copy/) يجعل الرمز في فقرة قابلة للنقر.
