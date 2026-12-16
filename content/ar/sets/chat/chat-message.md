---
title: "رسالة المحادثة"
description: "عرض رسالة واحدة: ردّ المساعد مع التنسيق والمصادر والتقييم، أو سؤال المستخدم مع المرفقات، أو رسالة بين المشاركين."
---

# رسالة المحادثة

:badge[sf-chat-message]{variant=outline scheme=on-surface size=1/2} :badge[1.8.2]{variant=outline scheme=on-surface size=1/2}

يعرض مكوّن الرسالة ردًا من المساعد يتضمّن التنسيق والمصادر وعلامة التحقّق والتقييم، أو سؤالًا فيه مرفقات. ويعرض قالب `person` رسالة بين شخصين. يبلّغ المكوّن التطبيق بكل إجراء يتّخذه المستخدم، ويتولّى التطبيق المعالجة والإرسال. استخدمه عند تركيب موجز الرسائل.

**مكوّن من مجموعة `chat`.** يأتي ضمن [SIMAI Chat](/ar/sets/chat/) (`simai/ui-chat` وحزمة npm ‏`@simai-studio/chat`) بترخيص [Pro](/ar/sets/licence/). تستخدم أمثلة الصفحة ومرجعها إصدار الحزمة المثبّت في الموقع. تشير الشارة إلى إصدار المكوّن. راجع [إصدار المجموعة](/ar/sets/chat/#إصدار-المجموعة) لبقية الإصدارات.

## مثال

:::example {id="smart-components/chat-message/overview" label="ردّ منسّق مع المصادر والتقييم"}
:::

## الترميز

ضع وسم `<sf-chat-message>` في الصفحة، ومرّر `message` و`display` و`features` عبر الخصائص أو كتلة إعدادات JSON.

- `message` هي بيانات الرسالة. يبقى المكوّن فارغًا عند غيابها. يُعاد العرض عند الإسناد، حتى إذا أُسند الكائن نفسه.
- `display` حالة العرض التي يديرها المضيف، مثل الانتظار والانشغال والتقييم وإعادة المحاولة والمصادر المفتوحة والمسودّات. مع `person` تتضمّن حالة ملكية الرسالة وموضعها في المجموعة والتحرير وتأكيد الحذف.
- `features` تحدّد الوظائف المتاحة، مثل التقييم واقتراح التغييرات والذاكرة وطلب توضيح المهمة.
- ينقّي المكوّن HTML الردّ مجددًا في المتصفّح. يُبقي الفقرات والقوائم والاقتباسات والكود والجداول وثلاثة مستويات من العناوين، ويقبل الروابط التي تستخدم `http` أو `https` أو `mailto` والتي تبدأ من جذر الموقع.

## الأشكال

### رسائل المشاركين

يعرض قالب `person` اسم المرسل والوقت والمرفقات وعلامة «معدّلة»، ويجمع الرسائل المتجاورة. تظهر رسالة المستخدم في جانب رسائله وفق اتجاه العرض، وتتوفر إجراءات التحرير والحذف.

:::example {id="smart-components/chat-message/person" label="رسالة مشارك ورسالة المستخدم"}
:::

## الحالات

### جارٍ إعداد الردّ

أثناء إعداد الردّ يظهر سطر للمرحلة، مثل «جارٍ البحث في قاعدة المعرفة» أو «جارٍ كتابة الردّ». يظهر زر «تحديث» عند إيقاف الانتظار أو تأخّره أو انقطاع الاتصال.

:::example {id="smart-components/chat-message/waiting" label="سطر مرحلة العمل"}
:::

### تعذّر الحصول على ردّ

يعرض المكوّن عبارات المضيف عند رفض الطلب أو إغلاق المحادثة أو حدوث خطأ أو بلوغ حدّ الطلبات. تظهر «إعادة المحاولة» لآخر ردّ فشل ما دام المستخدم لم يُعد المحاولة. تضيف نافذة المحادثة إليه الصنف `sf-chat-message--last`، وتضيفه الصفحة عند استخدام رسالة مستقلة. يظهر تاريخ تجديد الحدّ في سطر ثانٍ عند توفير `limit_resets_at`.

:::example {id="smart-components/chat-message/failed" label="تعذّر الردّ وبلوغ حدّ الطلبات"}
:::

## الاستخدام

### رسالة واحدة في الصفحة

```html
<sf-chat-message></sf-chat-message>
<script type="module">
  const message = document.querySelector('sf-chat-message');
  message.message = {id: 'msg_03', role: 'assistant', status: 'completed',
                     text: 'في سياسة الشركة التجريبية، الإجازة السنوية 28 يومًا تقويميًا.'};
  message.addEventListener('sf-chat-message-rate', (event) => rate(event.detail.id, event.detail.value));
</script>
```

### رسالة في الموجز

تضيف نافذة المحادثة الرسائل إلى [الموجز](/ar/smart/content/list-feed/) عبر `renderMessage`. يمكن للصفحة أيضًا وضع المكوّن مباشرةً لعرض رسالة واحدة، مثلًا في المعاينة.

```js
log.renderMessage = (message, {view}) => {
  const node = document.createElement('sf-chat-message');
  node.features = features;
  node.display = view ?? {};
  node.message = message;
  return node;
};
```

### المصادر والتقييم

تتحوّل الإحالة `[n]` خارج الكود إلى زر إذا كان المصدر موجودًا. يفتح زر «المصادر» في شريط الإجراءات القائمة، وتفتح الإحالة المصدر المرتبط بها. يُطوى المقتطف الذي يتجاوز 160 حرفًا إلى سطرين. ينقل التقييم «مفيد» أو «غير مفيد» البيانات عبر `rate` و`cancel` و`drafted`، ويتيح إيضاح سبب المشكلة والتعليق عليها.

### المحادثة بين المشاركين

يفعّل المضيف السلوك عبر حقول الرسالة وإعدادات `display`. عند غيابها يظلّ العرض الافتراضي.

| الحقل أو الإعداد | الوظيفة |
|:---|:---|
| `message.reactions` | ‏`[{emoji, count, mine}]` لكلا القالبين. تظهر التفاعلات أسفل الرسالة. يصدر الضغط `react {id, emoji, on}` ويُحدّث المضيف العدد. |
| `message.reply_to` | ‏`{id, author: {name}, text, is_deleted?}` لكلا القالبين. يظهر الاقتباس في الأعلى، والضغط يرسل `open {id, kind: quote, target}`. |
| `message.speaker` | هوية المتحدّث في قالب `default`، بالصيغة `{kind: assistant\|agent\|bot, name}`. |
| `message.asked_by` | ‏`{name}` لإظهار من طلب الإجابة. يرسل المضيف الاسم بالصيغة المناسبة للجملة. |
| `display.document` | مستند بعرض العمود دون فقاعة. تظلّ أدوات النسخ والتقييم ظاهرة. يخفي `display.showAuthor: false` الرمز والاسم في المحادثة الفردية. |
| `display.canReact` و`canReply` | يظهران «إضافة تفاعل» و«ردّ». ينقل قالب `person` عند تفعيلهما إجراءات التعديل والحذف إلى «⋯». عند تعطيلهما يظهر الزرّان في موضعهما الافتراضي. |
| `display.reacting` | رمز تعبيري في انتظار ردّ المضيف. ينتظر زرّ التفاعل ويمنع الضغط المتكرّر. |
| `display.picker` | قائمة اختيار من ستة تفاعلات. يرسل الفتح والإغلاق `toggle {kind: react, open, quiet?}`. |
| `display.replyLoaded: false` و`replyDeleted` | إذا غاب الأصل عن الموجز يظهر تلميح دون انتقال. إذا حُذف تظهر «حُذفت الرسالة». |
| `display.canStop` | يظهر «إيقاف الردّ» عند انتظار مستند، ويصدر `stop {id}`. |
| `display.fold_open` | يبيّن ما إذا كان النص الطويل مكشوفًا. يصدر التبديل `toggle {kind: fold, open}`. |

يُطوى نصّ المستند إذا زاد على نحو 14 سطرًا، مع مساحة احتياطية لسطرين، وفق ارتفاع السطر في العمود. تبقى الجداول ظاهرة وتُستثنى من الحساب، ويُعرض الاقتراح خارج النص المطوي. يستخدم المشارك `sf-avatar` مع `inert` حتى لا يضيف موضع Tab إلى الموجز. إذا تعذّر تحميل الصورة تظهر الأحرف الأولى بألوان هادئة وفق الاسم. تستخدم الشخصيات الآلية ترميز `avatars` مع `sf-icon`. لا يوفّر `sf-avatar` إعدادًا لهذا الرمز. تستخدم التسمية بجوار الاسم `sf-badge`. يستخدم العرض بلا بيئة تشغيل الرموز والأحرف المعتادة دون `ctx.avatar`.

### المظهر

يقرأ المكوّن المتغيّرات المتاحة دون ضبطها: `--sf-chat-message-width` لعرض عمود القراءة، و`--sf-chat-message-text-color`، و`--sf-chat-message-muted-color`، و`--sf-chat-message-bubble-color`، و`--sf-chat-message-border-color`.

## إمكانية الوصول

- تُعرض الرسالة كعنصر `article` باسم «المساعد» أو «أنت»، أو باسم المرسل مع قالب `person`. يحمل الردّ قيد الانتظار `aria-busy="true"`.
- لأزرار النسخ والتقييم والمصادر والإحالات أسماء ميسّرة. تعلن منطقة حيّة بأولوية هادئة نتيجة النسخ أو التقييم. تظهر الأخطاء وانقطاع الاتصال بتنبيه `role="alert"`.
- في نموذج التقييم يرسل Enter ويغلق Escape. في محرّر `person` يحفظ Enter، ويضيف Shift+Enter سطرًا، ويلغي Escape التعديل. ينقل تأكيد الحذف التركيز إلى «إلغاء».

## مرجع API

يُنشأ هذا القسم من بيان المكوّن في حزمة `chat`، الإصدار `chat-1b76c55e12c8` المبني على Framework ‏`ui-22467e65a6a9`. يُحدّث القسم مع الإصدار. لتصحيح وصف، عدّل البيان.

لكل سمة خاصية مناظرة بالاسم نفسه بصيغة camelCase. تقابل `search-placeholder` الخاصية `searchPlaceholder`. تقابل السمة `template` الخاصية `templateName`.

| | |
|:---|:---|
| الوسم | `<sf-chat-message>` |
| الوظيفة | يعرض رسالة أو ردًّا مع التنسيق والمصادر والتحقّق والملاحظات واقتراح التغيير والتقييم وتوضيح المهمة، أو يعرض انتظار الردّ. يعرض أيضًا سؤالًا مع مرفقات أو رسالة بين المشاركين في قالب `person`. يبلّغ التطبيق بإجراءات المستخدم لمعالجتها. |
| العقد | `smart.chat-message`، الإصدار `1.8.2` |
| التوزيع | حزمة `chat` (`SF_BOOT_CONFIG.packages.chat`) |
| [دورة الحياة](/ar/guide/smart-components/quality/#استعداد-العنصر) | تجريبي. قد تتغيّر واجهة API بين الإصدارات. |
| [الجاهزية](/ar/guide/smart-components/quality/#استعداد-العنصر) | `host-required` |

### السمات

- `template` من النوع `string`. القيمة الافتراضية `default` لردّ المساعد أو سؤال المستخدم (قسم Message في API.md). يستخدم `person` لرسائل المشاركين.
- `root-class` من النوع `string` وفارغة افتراضيًا. تضيف أصناف CSS إلى العنصر المعروض.
- `root-style` من النوع `string` وفارغة افتراضيًا. تضيف أنماطًا مثل `max-width: 20rem`.
- `message` من النوع `object`. تمرّر الرسالة عبر الخاصية أو كتلة JSON. يُعرض النص كما هو ويُنقّى HTML. تتضمّن الرسائل بين المشاركين `reactions` و`reply_to` منذ 1.4.0. يُستخدم `asked_by` لمن طلب مستندًا.
- `display` من النوع `object`. القيمة الافتراضية `{}`. يدير التطبيق الحقول `wait` و`busy` و`feedback` و`retried` و`note` و`code` و`sources_open` و`steps_open` و`brief` و`brief_draft` منذ العرض 0.3. يدعم `person` الحقول `own` و`first` و`last` و`showName` و`editing` و`askDelete` و`conflict` منذ 1.2.0. أضيف `divider` في 1.2.0 و`day` و`editLimit` في 1.3.0. في المحادثة بين المشاركين يدعم `canReact` و`canReply` و`reacting` و`picker` و`replyLoaded` و`replyDeleted` منذ 1.4.0، بالإضافة إلى `document` و`showAuthor` و`canStop` و`askDelete` و`fold_open`.
- `features` من النوع `object`. القيمة الافتراضية `{"feedback":true,"proposals":true,"memory":true,"brief":false}`. تضبط التقييم واقتراح التغييرات وملاحظات الذاكرة وتوضيح المهمة.

### الأساليب

- `focus(options?: object)` يعيد `null`. تركيز العنصر الأساسي.
- `focusField(blockId: string, key?: string)` يعيد `boolean`. يُظهر حقل البطاقة وينقل التركيز إليه (`x-blocks`، الإصدار 1.7.0). يحدّد المستند الحقل الناقص بمعرّف البطاقة ومفتاح الحقل. تدلّ النتيجة على وجود البطاقة في الرسالة.
- `settleBlock(blockId: string, result: object)` يعيد `null`. يستدعيه مضيف النافذة بنتيجة إرسال البطاقة (`x-blocks`، الإصدار 1.6.0) مثل `applied {block}` أو `conflict` أو `refused` مع أخطاء الحقول أو سبب `closed` الذي يخفي الأزرار أو رسالة التطبيق. تعرض البطاقة النتيجة.

### الأحداث

تصدر الأحداث من العنصر نفسه وتصعد عبر DOM. يوضّح [مسرد الأسماء والمصطلحات المشتركة](/ar/guide/smart-components/names/) دلالة الأفعال في أسمائها. راجع [نموذج المكوّن، الواجهة الأساسية](/ar/guide/smart-components/model/#واجهة-قاعدة) للأحداث المشتركة.

- `sf-chat-message-retry` يحمل `{ id?: any, key?: string, kind?: string }`. تعيد «إعادة المحاولة» طلب ردّ فشل مع `{id}`، أو إرسال رسالة مع مفتاح العميل `{key}`، أو رفع ملف مع `{id, key, kind: file}`.
- `sf-chat-message-check` يحمل `{ id: any }`. يطلب «تحديث» من التطبيق التحقّق من وصول الردّ عند إيقاف الانتظار أو تأخّره أو انقطاعه.
- `sf-chat-message-rate` يحمل `{ id: any, value: string, reason?: string|null, note?: string }`. يرسل التقييم `{id, value: up|down}`، ويرسل نموذج المشكلة `{id, value: down, reason, note}`. تظهر النتيجة فورًا ويحفظها التطبيق في `display.feedback`.
- `sf-chat-message-cancel` يحمل `{ id: any, kind: string }`. يغلق «ليس الآن» أو Escape نموذج المشكلة مع `{id, kind: rate}` ويبقى تقييم «غير مفيد».
- `sf-chat-message-drafted` يحمل `{ id: any, reason: string|null, note: string }` عند تغيّر سبب المشكلة أو تعليقها. يحفظ التطبيق المسودة في `display.feedback.draft`.
- `sf-chat-message-toggle` يحمل `{ id: any, kind: string, open: boolean, quiet?: boolean }`. يشمل قائمة المصادر (`kind: sources`)، والخطوات (`kind: steps`)، ومحرّر `person` (`kind: edit`)، وتأكيد الحذف (`kind: delete`)، واختيار التفاعل (`kind: react`)، وطيّ النص (`kind: fold`). يحفظ المضيف الحالات في `display.sources_open` و`display.steps_open` و`display.editing` و`display.askDelete` بحسب الوظيفة.
- `sf-chat-message-open` يحمل `{ id: any, kind: "preview" | "quote" | "thread" | "document", source?: object, target?: any, document?: object }`. ترسل المعاينة `{id, kind: preview, source}`. يستطيع التطبيق إلغاء الحدث لعرض معاينته. بخلاف ذلك تفتح الإحالة قائمة المصادر ويفتح الملف علامة تبويب جديدة. يرسل الاقتباس `{id, kind: quote, target}`، والنقاش `{id, kind: thread}`، وفتح المستند `{id, kind: document, document}`.
- `sf-chat-message-copied` يحمل `{ id: any, done: boolean }`. عند نسخ الردّ مع المصادر يعلن شريط الإجراءات النتيجة.
- `sf-chat-message-submit` يحمل `{ id: any, text: string, kind: string, block_id: any, action: string, revision: string, values: object }`. يرسل إجابة توضيح المهمة (API.md v1.2)، كخيار أو نصّ خاص أو إجابات مفصولة بـ `; ` مع «—» للقيم المتروكة أو «نعم» في البطاقة. ولحفظ بطاقة أو إلغائها (`x-blocks`، الإصدار 1.6.0) يرسل `{id, kind: block, block_id, action, revision, values}`. تحمل `values` الحقول المتغيّرة وحدها، وتُرسل القيم الرقمية كسلاسل نصية. تستجيب النافذة عبر `settleBlock`.
- `sf-chat-message-save` يحمل `{ id: any, values: object }`. يرسل قالب `person` الرسالة المعدّلة بصيغة `{id, values: {body}}` إلى المنفذ `message.edit`. يغلق النص الفارغ أو غير المعدّل المحرّر عبر `toggle {kind: edit, open: false}`.
- `sf-chat-message-delete` يحمل `{ ids: array }`. عند تأكيد الحذف يرسل قالب `person` القيم `{ids: [id]}` إلى المنفذ `message.delete`.
- `sf-chat-message-react` يحمل `{ id: any, emoji: string, on: boolean }`. اختيار تفاعل أو الضغط عليه. يدير التطبيق العدّاد ويضبط `display.reacting` أثناء الإرسال.
- `sf-chat-message-reply` يحمل `{ id: any }` عند الضغط على «ردّ». يحدّد التطبيق الرسالة التي يردّ عليها الحقل.
- `sf-chat-message-stop` يحمل `{ id: any }` لإيقاف انتظار مستند عندما يسمح `display.canStop` بذلك.

### إمكانية الوصول

- الدور هو مقالة (`article`).
- يضبط المكوّن الاسم الميسّر داخليًا.
- المفاتيح هي `Tab` و`Enter` و`Escape` و`Shift+Enter`.
- الاسم «المساعد» أو «أنت»، أو اسم المرسل في قالب `person`. أثناء الانتظار يضبط `aria-busy`. تفتح الإحالة قائمة المصادر وتنقل التركيز إلى المصدر. تعلن منطقة حيّة نتيجة النسخ أو التقييم ويظهر الخطأ أو انقطاع الاتصال عبر `role=alert`. يرسل Enter نموذج المشكلة ويغلقه Escape. في نموذج التوضيح يرسل Enter الخيار الخاص. في محرّر `person` يحفظ Enter، ويضيف Shift+Enter سطرًا، ويلغي Escape. ينتقل التركيز إلى «إلغاء» عند تأكيد الحذف.

### الترميز الأدنى

```html
<sf-chat-message></sf-chat-message> مع element.message = {id: 'msg_03', role: 'assistant', status: 'completed', text: 'في سياسة الشركة التجريبية، الإجازة السنوية 28 يومًا تقويميًا.'}
```

### المصدر

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-message`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-message/rule.js#name=cl-chat-message`

## انظر أيضًا

- [الموجز](/ar/smart/content/list-feed/) لعرض الرسالة ضمن قائمة.
- [حقل المحادثة](/ar/sets/chat/chat-composer/) لكتابة الرسالة وإرفاق الملفات.
- [تأكيد التغيير](/ar/smart/actions/confirm-change/) لعرض بطاقة اقتراح داخل الردّ.
