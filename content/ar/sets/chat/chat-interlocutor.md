---
title: "اختيار المحاوَر"
description: "يعرض الزرّ اسم المحاوَر الحالي ويفتح قائمة لتغييره. ويؤدي اختيار محاوَر آخر إلى بدء محادثة جديدة."
---

# اختيار المحاوَر

:badge[sf-chat-interlocutor]{variant=outline scheme=on-surface size=1/2} :badge[1.0.9]{variant=outline scheme=on-surface size=1/2}

يعرض محدِّد الطرف الآخر اسم الطرف الحالي ويتيح اختيار طرف آخر. يقدّم التطبيق القائمة، ويبلّغه المكوّن بالاختيار. ترتبط كل محادثة بطرف واحد. عند اختيار طرف آخر، يطلب المكوّن من التطبيق بدء محادثة جديدة. ضع المحدِّد أعلى موجز الرسائل عندما يكون الاختيار بين عدة أطراف ممكنًا.

**مكوّن من مجموعة `chat`.** يصدر ضمن [SIMAI Chat](/ar/sets/chat/) (المستودع `simai/ui-chat`، وحزمة npm هي `@simai-studio/chat`) بترخيص [Pro](/ar/sets/licence/). تعتمد الأمثلة والمرجع على إصدار المجموعة الذي يحمّله هذا الموقع. تعرض الشارة إصدار المكوّن ضمن تلك المجموعة. راجع [إصدار المجموعة](/ar/sets/chat/#إصدار-المجموعة) لمعرفة إصدارات جميع مكوّناتها.

## مثال

:::example {id="smart-components/chat-interlocutor/overview" label="المساعدون الشخصيون ومساعدو قواعد المعرفة"}
:::

## الترميز

حدّد المحاوَر الحالي في الوسم: `<sf-chat-interlocutor value="…">`. يمرّر المضيف القائمة عبر الخاصية `options`، أو يضمّنها الخادم في كتلة إعدادات داخل العنصر (راجع [اختيار محاوَر وبدء محادثة](#اختيار-محاور-وبدء-محادثة)).

- `options` قائمة المحاوَرين بصيغة `[{id, title, kind?}]`. يشير `kind: "knowledge"` إلى مساعد قاعدة معرفة. يُعرض `title` كنص عادي.
- `value` معرّف المحاوَر الحالي. يتحكّم المضيف في هذه القيمة ويضبطها عندما تصبح المحادثة الجديدة جاهزة.

## الخيارات

### المساعدون وقواعد المعرفة

تظهر أدوات المساعدة الشخصية أولًا. وإذا ضمّت القائمة النوعين، يظهر مساعدو قواعد المعرفة تحت عنوان مستقل. يظهر حقل البحث عند وجود ثمانية محاوَرين أو أكثر.

:::example {id="smart-components/chat-interlocutor/knowledge" label="قائمة تضم مجموعتين"}
:::

## الحالات

### محاوَر واحد

عند وجود محاوَر واحد يعرض الزرّ اسمه فقط. يكون الزرّ غير نشط، ويختفي السهم وتُحذف السمتان `aria-haspopup` و`aria-expanded`. يرفض الإجراء `open` الطلب ويعيد السبب `single`.

:::example {id="smart-components/chat-interlocutor/single" label="محاوَر واحد"}
:::

## الاستخدام

### اختيار محاور وبدء محادثة

إذا اختار المستخدم المحاوَر الحالي مجددًا فلن يصدر حدث. وعند تلقّي `sf-chat-interlocutor-select`، يبدأ المضيف المحادثة الجديدة ثم يضبط `value` بنفسه.

```html
<sf-chat-interlocutor value="personal">
  <script type="application/json" data-sf-settings>
    {"options": [{"id": "personal", "title": "مساعدي"},
                 {"id": "shop", "title": "دعم المتجر", "kind": "knowledge"}]}
  </script>
</sf-chat-interlocutor>
```

```js
const picker = document.querySelector('sf-chat-interlocutor');
picker.options = bootstrap.interlocutors; // [{id, title, kind}]
picker.addEventListener('sf-chat-interlocutor-select', async (event) => {
  await startConversation(event.detail.id);
  picker.value = event.detail.id;
});
```

إذا لم يعد الخادم يدرج محاوَرًا كانت له محادثة، يظهر اسم «المساعد» بدل ترك الاسم فارغًا. تؤدي `setOptions(options)` وظيفة تعيين الخاصية `options`، ويؤدي `open()` وظيفة الضغط على الزرّ.

### المظهر

متغيّرات التنسيق المتاحة هي `--sf-chat-interlocutor-color` و`--sf-chat-interlocutor-icon-color` و`--sf-chat-interlocutor-hover-background-color` و`--sf-chat-interlocutor-radius` و`--sf-chat-interlocutor-height`.

## إمكانية الوصول

- يحمل الزرّ منذ البداية `aria-haspopup="menu"` و`aria-expanded`. واسمه المتاح «المساعد: <الاسم>». يوضّح الوصف المخفي أن تغيير المحاوَر سيبدأ محادثة جديدة.
- عناصر القائمة خيارات متنافية، ويُعلَّم الخيار الحالي. تتبع لوحة المفاتيح سلوك [القائمة السياقية](/ar/smart/navigation/context-menu/): الأسهم وHome وEnd والأحرف للتنقّل، وEscape للعودة بالتركيز إلى الزرّ.

## مرجع API

يُستخرج هذا القسم من ملف تعريف المكوّن في إصدار `chat-1b76c55e12c8` من حزمة `chat`، المبني على إصدار Framework `ui-22467e65a6a9`. يُحدَّث المرجع مع الإصدار. لتصحيح وصف، عدّل ملف التعريف.

لكل سمة خاصية مقابلة بصيغة camelCase. مثلًا، تقابل `search-placeholder` الخاصية `searchPlaceholder`. وتُسمّى الخاصية المقابلة للسمة `template` باسم `templateName`.

| | |
|:---|:---|
| الوسم | `<sf-chat-interlocutor>` |
| الغرض | يعرض محاوَري الخادم في قائمة SIMAI Framework السياقية، ويميّز المحاوَر الحالي، ويبلّغ التطبيق عند اختيار محاوَر آخر لبدء محادثة. وإذا وُجد محاوَر واحد يظهر اسمه فقط. |
| العقد | `smart.chat-interlocutor`، الإصدار `1.0.9` |
| التوزيع | حزمة `chat` (`SF_BOOT_CONFIG.packages.chat`) |
| [دورة الحياة](/ar/guide/smart-components/quality/#استعداد-العنصر) | تجريبي، وقد تتغيّر الواجهة بين الإصدارات |
| [الجاهزية](/ar/guide/smart-components/quality/#استعداد-العنصر) | `host-required` |

### السمات

- `template` من النوع `string`. القيمة الافتراضية والوحيدة هي `default`؛ وهي قالب العرض المضمّن.
- `root-class` من النوع `string` وقيمتها الافتراضية فارغة. تضيف أصناف CSS إلى العنصر المعروض.
- `root-style` من النوع `string` وقيمتها الافتراضية فارغة. تضيف تنسيقات إلى العنصر المعروض، مثل `max-width: 20rem`.
- `value` من النوع `string` وقيمتها الافتراضية فارغة. تحدّد المحاوَر الحالي. يطلب العنصر تغييره عبر `select {id}` ثم يحدّث التطبيق القيمة بعد تجهيز المحادثة.
- `options` مصفوفة (`array`) من الكائنات (`object`) وقيمتها الافتراضية `[]`. مرّر المحاوَرين (`bootstrap.interlocutors`) عبر الخاصية أو كتلة JSON داخل العنصر. يظهر البحث عند وجود ثمانية خيارات على الأقل.

### الطرق

- `setOptions(args: object)` تعيد `object`. تضبط المحاوَرين مثل الخاصية `options` (الإجراء `set-options`). تظهر الخيارات ذات `kind: knowledge` تحت عنوان مستقل. يتاح البحث عند وجود ثمانية خيارات أو أكثر.
- `open()` تعيد `object`. تفتح القائمة مثل الضغط على الزرّ، وترفض الطلب بالسبب `single` إذا قلّ عدد المحاوَرين عن اثنين.

### الأحداث

تصدر الأحداث من العنصر نفسه وتنتشر صعودًا. يشرح [دليل الأسماء والمصطلحات المشتركة](/ar/guide/smart-components/names/) معنى الأفعال في أسماء الأحداث. ولأحداث العنصر الأساسي راجع [الواجهة الأساسية لنموذج المكوّن](/ar/guide/smart-components/model/#واجهة-قاعدة).

- `sf-chat-interlocutor-select`: عند اختيار محاوَر آخر، تحمل `detail` البيانات `{ id: any }`.

### إمكانية الوصول

- الدور: زرّ (`button`).
- الاسم المتاح: يحدّده المكوّن داخليًا.
- المفاتيح: `Tab` و`Enter` و`Space`.
- التركيز: قبل فتح القائمة يحمل الزرّ `aria-haspopup=menu` و`aria-expanded=false`، واسمه «المساعد: <الاسم>» ويشرح وصفه المخفي أثر تغيير المحاوَر. تستخدم قائمة `sf-menu-context` خيارات متنافية تميّز الخيار الحالي وتدعم التنقّل بلوحة المفاتيح. عند وجود محاوَر واحد يُعطّل الزرّ وتُحذف سمات القائمة والوصف.

### الحدّ الأدنى للترميز

```html
<sf-chat-interlocutor value="personal"></sf-chat-interlocutor>
```

### المصدر

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-interlocutor`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-interlocutor/rule.js#name=cl-chat-interlocutor`

## انظر أيضًا

- [نافذة الدردشة](/ar/sets/chat/chat-window/) التي تحتوي على أداة اختيار المحاوَر.
- [قائمة المحادثات](/ar/sets/chat/chat-threads/) لعرض محادثات المستخدم.
- [القائمة السياقية](/ar/smart/navigation/context-menu/) لعرض المحاوَرين.
