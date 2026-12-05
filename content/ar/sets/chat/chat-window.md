---
title: "نافذة المحادثة"
description: "نافذة محادثة كاملة تعمل عبر منفذ المضيف، مع قائمة المحادثات والرسائل وحقل الكتابة واختيار المحاور وقسم «ملفاتي»."
---

# نافذة المحادثة

:badge[sf-chat-window]{variant=outline scheme=on-surface size=1/2} :badge[1.15.0]{variant=outline scheme=on-surface size=1/2}

تضمّ نافذة المحادثة قائمة المحادثات والمحادثة المفتوحة وحقل الكتابة ومحدِّد الطرف الآخر و«ملفاتي». يجلب المحمّل مكوّناتها تلقائيًا: [قائمة المحادثات](/ar/sets/chat/chat-threads/)، و[الموجز](/ar/smart/content/list-feed/)، و[حقل المحادثة](/ar/sets/chat/chat-composer/)، و[محدِّد الطرف الآخر](/ar/sets/chat/chat-interlocutor/)، و[رسالة المحادثة](/ar/sets/chat/chat-message/). استخدم النافذة عندما تحتاج إلى واجهة محادثة متكاملة.

يمرّر المضيف البيانات إلى النافذة ويستجيب للإجراءات ويتولّى الاتصال بالشبكة والصلاحيات والتكاليف والذاكرة وتسليم الرسائل. تحتفظ النافذة بحالة الصفحة، مثل مسودة كل محادثة والردود التي أُعيد طلبها وموضع التركيز.

**مكوّن من مجموعة `chat`.** يأتي ضمن [SIMAI Chat](/ar/sets/chat/) (`simai/ui-chat` وحزمة npm ‏`@simai-studio/chat`) بترخيص [Pro](/ar/sets/licence/). تستخدم أمثلة الصفحة ومرجعها الإصدار المثبّت في الموقع. تشير الشارة إلى إصدار المكوّن. راجع [إصدار المجموعة](/ar/sets/chat/#إصدار-المجموعة) لبقية الإصدارات.

## مثال

:::example {id="smart-components/chat-window/overview" label="محادثة مع القائمة وحقل الكتابة" preview=sandbox}
:::

## الترميز

يتضمّن الوسم الإمكانات، مثل `<sf-chat-window capabilities="…">`. توفّر الصفحة المنفذ والبيانات. راجع [المنفذ والإجراءات](#المنفذ-والإجراءات).

- تحتوي `capabilities` على إمكانات المنفذ التي يدعمها المضيف، مثل `assistant` و`people` و`files` و`edit` و`delete` و`feedback` و`proposals` و`conversation-create` و`conversation-manage` و`interlocutors` و`read`، وإمكانات النافذة مفصولة بمسافات. لا تظهر الوظائف غير المعلنة، وتجيب النافذة عن طلبها بأنها غير متاحة.
- استخدم `landmark="section"` و`heading-level="2"` لتضمين النافذة داخل صفحة أخرى.
- تشمل إعدادات بيانات المنفذ `me` و`conversations` و`conversation` و`messages` و`history` و`feed-state` و`limits` و`interlocutors` و`notice`. يضبط `set-data {data}` عدة إعدادات معًا.

## الأشكال

### نافذة مضمّنة

يضمّن `embedded` النافذة في الصفحة. تأخذ ارتفاعها من الحاوية وترسم حدودها. في المثال تظهر تحت عنوان الصفحة. يعرّفها `landmark="section"` بوصفها قسمًا، ويجعل `heading-level="2"` عنوانها في المستوى التالي لعنوان الصفحة حتى يقرأ قارئ الشاشة التسلسل الصحيح.

عند إغفال `embedded` تشغل النافذة ارتفاع الشاشة، كما في صفحة محادثة مستقلة. تستخدم أمثلة هذه الصفحة الوضع المضمّن لأن إطار المثال يتكيّف مع ارتفاع محتواه.

:::example {id="smart-components/chat-window/embedded" label="نافذة داخل الصفحة" preview=sandbox}
:::

## الحالات

### لا توجد محادثة مفتوحة

قبل فتح محادثة تظهر التحية في الوسط ويتهيّأ الحقل للسؤال الأول. إذا لم يعلن المضيف أيّ `interlocutors`، يختفي الحقل وتظهر رسالة «اختر محادثة من القائمة أو ابدأ محادثة جديدة».

:::example {id="smart-components/chat-window/greeting" label="التحية قبل فتح محادثة" preview=sandbox}
:::

## الاستخدام

### المنفذ والإجراءات

```html
<sf-chat-window capabilities="assistant feedback proposals conversation-create"></sf-chat-window>
<script type="module">
  const chat = document.querySelector('sf-chat-window');
  chat.connectPort({
    port: 'simai.chat-port', version: '1.0.0', capabilities: ['conversation-manage'],
    raise: (intent, payload) => host.answer(intent, payload), // {answer, reason, data}
  });
  chat.setData({me, conversations, conversation: null, messages: [], history: {has_older: false}, feed_state: 'ready'});
</script>
```

مرّر المنفذ عبر الإجراء الأساسي `connect-port {port}`. صيغته `{port, version, capabilities, raise}`. تعيد `raise` استجابة `{answer, reason, text, data}`، حيث تكون `answer` إحدى `applied` و`conflict` و`refused` و`unavailable`. تطبّق النافذة بيانات الاستجابة عند `applied`.

يصدر أولًا حدث قابل للإلغاء باسم `sf-chat-window-<الفعل>` وبحمولة `{request-id, intent, kind, payload}`. إلغاء الحدث يرفض الإجراء قبل استدعاء المنفذ. يستطيع مضيف بلا منفذ الاستماع إلى الأحداث والردّ عبر `settle {request-id, result}`.

```js
chat.addEventListener('sf-chat-window-open', (event) => {
  if (event.detail.kind === 'conversation') history.pushState({}, '', `/chat/${event.detail.payload.conversation_id}`);
});
```

### إمكانات النافذة الإضافية

يعلن المضيف في `capabilities` امتدادات النافذة: `x-archive-view` لعرض الأرشيف، و`x-conversations-paging` للصفحة التالية، و`x-conversations-search` للبحث بالعنوان، و`x-conversation-pin` للتثبيت، و`x-early-upload` للرفع عند اختيار الملف، و`x-my-files` لعرض الملفات مكان المحادثة، و`x-brief` لتوضيح المهمة، و`x-conversation-start` لإنشاء محادثة خاصة أو مجموعة، و`x-members` لعرض المشاركين، و`x-members-manage` لإدارتهم، و`x-reactions` للتفاعلات، و`x-reply` للردّ على رسالة.

### تخطيط النافذة وعناصر الصفحة

ترتّب SIMAI Framework المساحات عبر `.sf-workspace`. يعتمد الترتيب على عرض الحاوية. إذا تجاوز 72rem تظهر القائمة والمحادثة ومعاينة المصدر في أعمدة. في الحاوية الأضيق تظهر مساحة واحدة في كل مرة. تعيد «العودة إلى المحادثات» القائمة، وتظهر المعاينة فوق المحادثة في لوحة مع تعتيم الخلفية.

تدير النافذة البحث فوق القائمة والعنوان والحقل في أسفل عمود القراءة وقسم «ملفاتي». تدير الصفحة رابط التخطّي وأزرارها ومؤشّر الاستهلاك وتنبيه انتهاء الجلسة. تضيفها إلى `parts` قبل توصيل النافذة. يمكن وضع شريط الصفحة أولًا في `parts.shell` بالصنف `.sf-workspace-rail`، وإخفاء القائمة بضبط `data-sf-workspace-list="hidden"` على الغلاف. أُزيلت الأصناف `chat-shell--side-hidden` و`chat-shell--side-open` و`chat-shell--preview` و`chat-shell--preview-sheet`. المتغيّرات المتاحة هي `--sf-chat-window-side-width` و`--sf-chat-window-side-color` و`--sf-chat-window-width` و`--sf-chat-window-text-color` و`--sf-chat-window-muted-color` و`--sf-chat-window-border-color`.

### المحادثة بين المشاركين

تتيح `people` المحادثة بين المشاركين، وتتطلّب التفاعلات والردود تفعيل إمكاناتها أيضًا.

**المُرسِل.** يحدّد `author.kind` نوع العرض: `person` افتراضيًا أو `assistant` أو `agent` أو `bot`. هذا الحقل خارج المنفذ 1.0، ويُقرأ مع `people` فقط. إذا غاب وظلّ `kind: assistant` فالمُرسِل مساعد. تظهر رسائل الأفراد في فقاعة مع `sf-avatar` من `author.avatar_url` أو `author.avatar`، أو بالأحرف الأولى. يظهر الآخرون في مستند بعرض العمود مع رمز محايد والاسم وتسمية النوع. يمرّر المضيف الاسم الجاهز للعرض في `asked_by: {name}`. يحتفظ المستند بالخطوات والمصادر والملفات وحالة الانتظار. يبقى النسخ والتقييم متاحين، ويظهر التقييم لصاحبه. يُطوى النص بعد نحو 14 سطرًا، مع إبقاء الجداول والاقتراحات ظاهرة. يبحث المستخدم في الجزء المطوي بعد كشفه. في المحادثة الخاصة (`conversation.type: private`) يظهر الاسم والرمز في الرأس فقط. يتيح `can_delete` الحذف، وتحرير المستند غير متاح.

**حقل الكتابة.** يبقى الحقل متاحًا أثناء إعداد ردّ الذكاء الاصطناعي، دون وضع الرسائل في قائمة انتظار أو نقل التركيز عند انتهاء الردّ. يظهر زرّ الإيقاف على الرسالة نفسها إذا سمح المضيف عبر `can_stop` وكانت `assistant` مفعّلة، ويرسل `wait.stop {conversation_id}` لأن المنفذ يعمل على مستوى المحادثة. ينتظر الحقل انتهاء إرسال رسالته الحالية دون عرض زرّ إيقاف.

**رأس المحادثة.** مع `people` يظهر `avatar` واسم المحادثة و`subtitle` من القائمة أو المحادثة، مثل «12 مشاركًا» أو «متصل». يختفي اختيار المساعد إذا غاب `interlocutors`. عند تعطيل `people` يُستخدم الرأس الافتراضي.

#### التفاعلات

تعرض `message.reactions: [{emoji, count, mine}]` أزرارًا تحت الرسالة بحالة الضغط واسم ميسّر. عند التحويم أو التركيز تظهر ثلاثة أزرار على الأكثر: «ردّ» مع `x-reply` و«إضافة تفاعل» و«⋯» للتعديل والحذف عند السماح بهما. على شاشة اللمس تبقى ظاهرة بحجم 44 بكسل على الأقل. عند تعطيل `x-reactions` و`x-reply` يبقى الزرّان المعتادان. ينتقل المستخدم بالأسهم بين ستة رموز تعبيرية، ويغلق Escape المنتقي ويعيد التركيز إلى الزرّ.

يصدر `message.react {conversation_id, message_id, emoji, on}` عبر حدث `react`. ينتظر الزرّ استجابة المضيف في حالة `aria-busy` ويرفض الضغط المتكرّر. تدمج `applied` مع `data: {message}` الرسالة إذا كانت مراجعتها مساوية أو أحدث. عند الرفض تظهر رسالة هادئة فوق الحقل وتبقى الأعداد ثابتة. لا تتوفّر التفاعلات للرسائل المحذوفة أو لرسالة المستخدم التي لم تُرسَل.

#### الردّ على رسالة

يظهر `message.reply_to: {id, author: {name}, text}` أعلى الفقاعة أو المستند كاقتباس بالاسم وسطر واحد وخطّ جانبي. يظهر «ردّ» الاقتباس وزرّ الإلغاء فوق الحقل وينقل التركيز إليه. يلغي Escape الشريط أولًا. ينقل الضغط على الاقتباس إلى الرسالة الأصلية ويبرزها مؤقتًا. مع `prefers-reduced-motion` يحدث ذلك دون حركة سلسة أو رسوم متحرّكة. عند غياب الأصل تبقى الشاشة في مكانها وتظهر «الرسالة غير محمّلة». عند `reply_to.is_deleted` أو حذف الأصل تظهر «حُذفت الرسالة».

**الإرسال.** يرفض المنفذ 1.0 الحقول الزائدة في `message.send` (`additionalProperties: false`). يُرسل الردّ عبر `message.reply` في حدث `submit` مع `kind: reply` وحمولة `{conversation_id, body, files, client_key, interlocutor, reply_to_id}`. تستخدم الرسالة بلا اقتباس `message.send`. يضيف المضيف حالة للمحوّل، ويعيد المحاولة عبر `message.retry` بنفس `client_key`.

يزول الشريط بعد الإرسال الناجح أو عند تبديل المحادثة. عند فشل الإرسال يبقى الشريط مع النص، وتحفظ الصفحة هذا السياق لكلّ محادثة لتستعيده عند العودة.

### محادثة خاصة أو مجموعة جديدة

تضيف `x-conversation-start` أمرَي «محادثة جديدة» و«مجموعة جديدة» في رأس القائمة. تظهر الاستمارة مكان المحادثة أو بملء شاشة الهاتف. يبحث `sf-input-lookup` في الأشخاص عبر `recipients.search {query}` بحدث `query` مع `kind: recipients`. يعيد المضيف `data: {items: [{id, name}]}`. لا يمكن للمستخدم اختيار نفسه.

تبدأ المحادثة الخاصة عند اختيار شخص عبر `conversation.start {kind: 'private', user_id}`. تبدأ المجموعة بعد اختيار «إنشاء» عبر `conversation.start {kind: 'group', title, member_ids, client_key}`. يصدر كلاهما في حدث `create`. يعيد المضيف `applied` مع `data: {conversation}` وقائمة `conversations` محدّثة. تغلق النافذة الاستمارة وتفتح المحادثة وتركّز حقل الكتابة. تضبط `limits.group` الحدود، وافتراضيًا 120 حرفًا للاسم و49 شخصًا والبحث من حرفين وحتى 20 نتيجة. يظل عقد المنفذ 1.0 كما هو.

### أعضاء المجموعة

تضيف `x-members` أمر «المشاركون» في رأس المجموعة أو القناة (`conversation.type` بقيمة `group` أو `channel`). يظهر عرض المشاركين مكان المحادثة مع عنوان وزر «رجوع». يغلقه Escape ويعيد التركيز إلى الأمر. تطلب النافذة `members.list {conversation_id}` بحدث `open` و`kind: members`. تكون الاستجابة `data: {participants: [{id, name, role}]}` حتى 500 شخص. الأدوار هي المالك والمدير والمشارك والمراقب. دون `x-members-manage` يكون العرض للقراءة فقط.

مع `x-members-manage` يظهر «إضافة» عند `can_manage` و«مغادرة» عند `can_leave`. تتيح قائمة الصف «⋯» تغيير الدور والإزالة ونقل الملكية وفق `canChangeRole` و`canRemove` و`canTransfer`. تحتاج الإزالة ونقل الملكية والمغادرة إلى تأكيد داخل العرض. يتغيّر الدور فورًا. يستخدم «إضافة» منتقي الأشخاص نفسه ويحذّر من إتاحة المحادثة كاملةً للمشارك الجديد.

الإجراءات هي `member.add` و`member.remove` و`member.role` و`member.transfer` و`member.leave`، وتصدر عبر `apply` مع `kind: member`. يعيد المضيف `{participants}` بعد الإضافة وتغيير الدور ونقل الملكية، أو `{removed_user_id}` بعد الإزالة. بعد المغادرة تغلق النافذة العرض وتفتح المحادثة مجددًا. تتقدّم `can_manage` و`can_leave` في استجابة المشاركين على قيم المحادثة لأن النقل يغيّر دور القارئ.

## إمكانية الوصول

- تحتفظ الأجزاء بمفاتيحها. تنقّل في القائمة بالأسهم وأرسِل من الحقل بـ Enter.
- ينتقل التركيز إلى حقل الكتابة بعد بدء محادثة أو تغيير المحاور أو انتهاء آخر ردّ منتظر. عند اختفاء العنصر المركّز ينتقل إلى «استعادة» فوق الحقل.
- عند فتح «ملفاتي» ينتقل التركيز إلى العنوان. يعيده «رجوع» أو Escape إلى الحقل. ينقل تأكيد الحذف التركيز إلى «إلغاء»، وبعد الحذف إلى الصفّ الذي حلّ مكان الملف.
- سطر التنبيه فوق الحقل منطقة حيّة بأولوية هادئة. يبقى ظاهرًا أثناء التحويم أو التركيز. يستخدم الخطأ `role="alert"` مع «إعادة المحاولة».
- تعرض الحاوية الضيّقة مساحة واحدة. عند اختفاء المساحة ذات التركيز ينقله Framework إلى الصفّ المفتوح (`aria-current`) عند العودة إلى القائمة، أو إلى «العودة إلى المحادثات» عند فتح المحادثة.

## مرجع API

يُنشأ هذا القسم من بيان المكوّن في حزمة `chat`، الإصدار `chat-1b76c55e12c8` المبني على Framework ‏`ui-22467e65a6a9`. يُحدّث القسم مع الإصدار. لتصحيح وصف، عدّل البيان.

لكل سمة خاصية مناظرة بالاسم نفسه بصيغة camelCase. تقابل `search-placeholder` الخاصية `searchPlaceholder`. تقابل السمة `template` الخاصية `templateName`.

| | |
|:---|:---|
| الوسم | `<sf-chat-window>` |
| الوظيفة | نافذة كاملة عبر `simai.chat-port` 1.0.0. تعرض المحادثات والأرشيف والبحث والتثبيت والصفحات، والرسائل والاقتراحات والتقييم وتوضيح المهمة، وحقل المرفقات وقائمة انتظار الأسئلة والبحث داخل المحادثة والمحاور و«ملفاتي». يتولّى التطبيق الشبكة والبيانات والاستجابة لكل إجراء عبر المنفذ أو `settle`. |
| العقد | `smart.chat-window`، الإصدار `1.15.0` |
| التوزيع | حزمة `chat` (`SF_BOOT_CONFIG.packages.chat`) |
| [دورة الحياة](/ar/guide/smart-components/quality/#استعداد-العنصر) | تجريبي. قد تتغيّر واجهة API بين الإصدارات. |
| [الجاهزية](/ar/guide/smart-components/quality/#استعداد-العنصر) | `host-required` |

### السمات

- `template` من النوع `string`. القيمة الافتراضية `default` للقالب المضمّن.
- `root-class` من النوع `string` وفارغة افتراضيًا. تضيف أصناف CSS إلى العنصر المعروض.
- `root-style` من النوع `string` وفارغة افتراضيًا. تضيف أنماطًا مثل `max-width: 20rem`.
- `capabilities` من النوع `string` وفارغة افتراضيًا. تشمل إمكانات المنفذ المذكورة أعلاه وامتدادات النافذة، ومنها `x-threads` و`x-blocks`. تفصلها مسافات، وتقبل الخاصية مصفوفة. تعيد الإمكانية غير المعلنة `unavailable` دون إصدار حدث.
- `landmark` من النوع `string`. القيمة الافتراضية `main` عندما تكون النافذة هي الصفحة. استخدم `section` داخل صفحة لها `main` خاص بها.
- `heading-level` من النوع `integer`. القيمة الافتراضية 1، والخيارات 1 و2. يحدّد مستوى عنوان المحادثة والتحية. استخدم 2 داخل صفحة أخرى.
- `embedded` من النوع `boolean`. القيمة الافتراضية `false`. تأخذ النافذة ارتفاع الحاوية وترسم حدودها عند التضمين.
- `no-queue` من النوع `boolean`. القيمة الافتراضية `false`. يعطّل قائمة الانتظار. أثناء انتظار الردّ يعرض الحقل سبب عدم الإرسال.
- `feed-state` من النوع `string`. القيمة الافتراضية `ready`. تعيد `loading` رسم العمود، وتمسح `revoked` الموجز والمسودة وكل ما لم يُرسَل. اضبط `feedState` أو `feed_state` في بيانات المنفذ.
- `me` من النوع `object`. بيانات القارئ `{id, name}`.
- `conversations` من النوع `array`. القيمة الافتراضية `[]`. محادثات من الأحدث للأقدم بصيغة `[{id, title, type, interlocutor, unread_count, updated_at, archived, pinned}]`. يتطلّب `pinned` امتداد `x-conversation-pin`.
- `conversation` من النوع `object`. المحادثة المفتوحة `{id, title, interlocutor, can_send, archived, revoked}`، أو `null` عند غيابها.
- `messages` من النوع `array`. القيمة الافتراضية `[]`. رسائل المحادثة المفتوحة من الأقدم للأحدث. تشمل `kind` بقيمة `person` أو `assistant`، و`body` و`html` و`files` و`status` و`stage` و`wait` و`sources` و`verification` و`notices` و`proposal` و`feedback` و`summary` و`limit_resets_at` و`brief` و`local`.
- `history` من النوع `object`. القيمة الافتراضية `{"has_older":false}`. بيانات المنفذ بصيغة `{has_older}`.
- `limits` من النوع `object`. القيمة الافتراضية `{}`. حدود المنفذ `{body_chars, files_per_message, file_bytes, file_types}`. مع `x-conversation-start` تُستخدم `group {title_chars, members_max, search_min, search_max, query_chars?}` بقيم 120 و49 و2 و20 و80 افتراضيًا. في محادثات المشاركين منذ 1.5.0 تتقدّم `limits.message_chars` على `body_chars`. يشترك الحقل والمحرّر في الحدّ، وافتراضيًا 4000 عند غيابهما.
- `interlocutors` من النوع `array`. القيمة الافتراضية `[]`. الصيغة `[{id, title, greeting, suggestions, capabilities {attachments, proposals, memory}}]`. الأول هو الافتراضي.
- `notice` من النوع `object`. تنبيه فوق الحقل بصيغة `{kind: info|error, text, retry}`. عند تمرير دالة `retry` يظهر زرّ «إعادة المحاولة» مع الخطأ.
- `conversation-list` من النوع `object`. القيمة الافتراضية `{"archived":false,"has_more":false,"loading":false}`. يحدّد `{archived, has_more, loading, query}` العرض الحالي والصفحة التالية والتحميل والاستعلام.
- `composer-files` من النوع `array`. القيمة الافتراضية `[]`. مرفقات `x-early-upload` بصيغة `{key, id, name, size, state: uploading|ready|failed, progress, reason}`.
- `my-files` من النوع `object`. ملفات `x-my-files` بصيغة `{files [{id, name, size, type, created_at, saved_to_base, download_url}], used_bytes, quota_bytes}`. يزوّد التطبيق النافذة بعنوان `download_url`.

### خصائص مستند التخطيط

تقبل العقدة `smart.chat-window` في [مستند التخطيط](/ar/guide/layouts/building/smart-component/) من نوع `simai.composition.document.v1` ما يلي:

- الخصائص `template` و`capabilities` و`landmark` و`heading-level` و`embedded` و`no-queue` و`feed-state`.

تتّبع القيم أنواع السمات التي تحمل الأسماء نفسها. اكتب النص كسلسلة، مثل `"size": "1"`. قد يُرفض الرقم `1` بالتشخيص `schema_enum` أو `schema_type`. اكتب القيمة المنطقية `true` أو `false`.

### الأساليب

- `setData(args: object)` يعيد `object`. يضبط بيانات المنفذ معًا بأسماء المنفذ أو الإعدادات ويتجاوز المفاتيح المجهولة. يدعم `applyData(partial)` من 0.3. يقابله الإجراء `set-data`.
- `settle(args: object)` يعيد `object`. يمرّر تطبيق بلا منفذ نتيجة `{answer, reason, text, data, current}`. يعيد `unknown-request` عند غياب طلب بهذا المعرّف. يدعم `answer(request_id, result)` من 0.3. يقابله الإجراء `settle`.
- `startConversation()` يعيد `object`. يطلب محادثة جديدة من زرّ في الصفحة عبر `conversation.create` وينتظر ردّ التطبيق. يقابله `start-conversation`.
- `openConversation(args: object|string)` يعيد `object`. يفتح محادثة عبر `conversation.open`. يقابله `open-conversation`.
- `focusComposer()` يعيد `object`. ينقل التركيز إلى الحقل من رابط التخطّي أو عند العودة من «ملفاتي». يقابله `focus-composer`.
- `openFiles()` يعيد `object`. يعرض «ملفاتي» مكان المحادثة عند `x-my-files` أو يعيد `capability-not-provided`. يقابله `open-files`.
- `closeFiles(args?: object)` يعيد `object`. يعود إلى المحادثة، ويبقي `focus: false` التركيز في موضعه. يقابله `close-files`.
- `setListFooter(args: object)` يعيد `object`. يضبط محتوى الصفحة أسفل القائمة وبعد «ملفاتي»، مثل مؤشّر الاستهلاك في Mirai24. يزيله `null`. يقابله `set-list-footer`.
- `openFind(args?: object)` يعيد `object`. يفتح البحث داخل المحادثة ويركّز الحقل. تبدأ `query` البحث مباشرةً. يقابله `open-find`.
- `closeFind(args?: object)` يعيد `object`. يغلق البحث ويعيد التركيز إلى موضع فتحه. يقابله `close-find`.
- `openPreview(args: object)` يعيد `object`. يفتح معاينة المصدر بجوار المحادثة. يقابله `open-preview`.
- `closePreview(args?: object)` يعيد `object`. يغلق المعاينة ويعيد التركيز إلى موضع فتحها. يقابله `close-preview`.
- `openStart(args?: object|string)` يعيد `object`. يعرض استمارة محادثة خاصة أو مجموعة مكان المحادثة مع `x-conversation-start`. نوع `kind` هو `private` افتراضيًا أو `group`. عند غياب الإمكانية يعيد `capability-not-provided`. يقابله `open-start`.
- `closeStart(args?: object)` يعيد `object`. يغلق الاستمارة ويعيد التركيز إلى أمر فتحها. يبقي `focus: false` التركيز في موضعه. يقابله `close-start`.
- `openMembers()` يعيد `object`. يعرض المشاركين مكان المحادثة مع `x-members`. يعيد `capability-not-provided` عند غياب الإمكانية، أو `no-members` إذا لم تكن المحادثة مجموعة. يقابله `open-members`.
- `closeMembers(args?: object)` يعيد `object`. يغلق عرض المشاركين ويعيد التركيز إلى أمر فتحه. يبقي `focus: false` التركيز في موضعه. يقابله `close-members`.
- `focus(options?: object)` يعيد `null`. يركّز العنصر الأساسي.
- `applyData(partial: object)` يعيد `object`. يضبط عدة بيانات للمنفذ والنافذة معًا ويتجاوز المفاتيح المجهولة. لكلّ بيان خاصية بالاسم نفسه. متاح منذ 0.3، ويظهر في البيان بالإجراء `set-data`.
- `answer(request_id: string, result: object)` يعيد `boolean`. يمرّر استجابة التطبيق `{answer, reason, text, data, current}` ويطبّق بيانات الاستجابة الناجحة. يعيد `false` لمعرّف مجهول. متاح منذ 0.3 لتطبيق بلا منفذ، ويقابله `settle`.
- `request(intent: string, payload?: object)` يعيد `object`. يطلب إجراء المنفذ عبر `sf-chat-window-<الفعل>` ثم `raise` أو `settle` حتى تصل الاستجابة. تعيد الإمكانية غير المعلنة `unavailable` دون حدث، ويعيد إلغاء الحدث `refused` بالسبب `prevented`.
- `connectPort(port: object)` يعيد `object`. يوصّل المحوّل `{port: 'simai.chat-port', version, capabilities, raise(intent, payload)}` ليجيب عن الإجراءات. يعادل `connect-port {port}` و`setHostPort`.

### الأحداث

تصدر الأحداث من العنصر نفسه وتصعد عبر DOM. يوضّح [مسرد الأسماء والمصطلحات المشتركة](/ar/guide/smart-components/names/) دلالة الأفعال في أسمائها. راجع [نموذج المكوّن، الواجهة الأساسية](/ar/guide/smart-components/model/#واجهة-قاعدة) للأحداث المشتركة.

- `sf-chat-window-open` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يشمل فتح محادثة عبر `conversation.open {conversation_id}` مع `kind: conversation`، وعرض الأرشيف أو القائمة عبر `conversations.view {archived}` مع `x-archive-view` و`kind: list`، وطلب الملفات عبر `files.list` مع `x-my-files` و`kind: files`. قبل فتح معاينة المصدر تصدر النافذة محليًا `preview.open` مع `kind: preview` و`{source}` منذ 1.2.0. عند إلغاء الحدث تفتح الإحالة قائمة المصادر. يشمل أيضًا `members.list {conversation_id}` مع `x-members` و`kind: members` منذ 1.4.0، و`thread.open` مع `x-threads` و`kind: thread`، و`document.open` مع `x-blocks` و`kind: document` و`{document}` منذ 1.12.0.
- `sf-chat-window-load-more` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يطلب رسائل أقدم عبر `history.older {conversation_id, before_id}` مع `kind: history`، أو صفحة محادثات عبر `conversations.more {archived}` مع `x-conversations-paging` و`kind: conversations`.
- `sf-chat-window-submit` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يرسل `message.send {conversation_id, body, files, client_key, interlocutor}` من الحقل أو اقتراح أو إجابة توضيح أو إعادة سؤال. يستخدم الردّ مع `x-reply` إجراء `message.reply` ونوع `reply` ويضيف `reply_to_id`. يستخدم حفظ البطاقة أو إلغاؤها مع `x-blocks` منذ 1.11.0 الإجراء `block.submit` ونوع `block` وحمولة `{conversation_id, message_id, block_id, action, revision, values}`.
- `sf-chat-window-retry` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يعيد الرسالة بمفتاحها `client_key` عبر `message.retry` ونوع `message`، أو الملف عبر `file.retry {conversation_id, message_id, file_key}` ونوع `file`.
- `sf-chat-window-save` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يحفظ تعديل الرسالة بمراجعتها عبر `message.edit`. منذ 1.3.0، يعيد «الاستبدال بنسختي» المحاولة بعد التعارض بالمراجعة الحالية.
- `sf-chat-window-delete` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يحذف رسالة بمراجعتها عبر `message.delete` ونوع `message` بعد التأكيد في موضعها منذ 1.3.0، أو ملفًا محفوظًا عبر `files.remove {file_id}` مع `x-my-files` ونوع `file`.
- `sf-chat-window-read` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يبلّغ `message.read` بآخر رسالة قُرئت فعلًا عندما تظهر نهاية المحادثة. منذ 1.3.0 يصدر للرسائل الأحدث فقط وبفاصل ثانيتين على الأقل.
- `sf-chat-window-rate` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يمرّر تقييم الردّ عبر `message.rate {message_id, value, reason, note}`.
- `sf-chat-window-answer` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يجيب عن اقتراح تغيير بإرسال أمره عبر `proposal.decide {message_id, code, decision: confirm|cancel}`.
- `sf-chat-window-check` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يتحقّق من وصول الردّ بعد التوقّف أو التأخّر عبر `wait.check {message_id}`.
- `sf-chat-window-stop` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يوقف الانتظار عبر `wait.stop {conversation_id}`.
- `sf-chat-window-create` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. ينشئ محادثة عبر `conversation.create {interlocutor}`. منذ 1.4.0 يدعم `conversation.start` مع `x-conversation-start`: ‏`{kind, user_id}` للمحادثة `private` أو `{kind, title, member_ids, client_key}` للمجموعة `group`.
- `sf-chat-window-rename` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يغيّر الاسم عبر `conversation.rename {conversation_id, title}`.
- `sf-chat-window-archive` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يؤرشف عبر `conversation.archive {conversation_id, archived: true}`.
- `sf-chat-window-restore` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يستعيد عبر `conversation.archive {conversation_id, archived: false}`.
- `sf-chat-window-select` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يختار محاورًا ويبدأ محادثة عبر `interlocutor.choose {interlocutor}`.
- `sf-chat-window-query` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يبحث بالعنوان عبر `conversations.search {query}` و`x-conversations-search` بعد وقفة في الكتابة أو Enter أو مسح الاستعلام بـ Escape. أو يبحث عن المشاركين عبر `recipients.search {query}` ونوع `recipients` مع `x-conversation-start` منذ 1.4.0.
- `sf-chat-window-pin` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يثبّت المحادثة أو يلغي تثبيتها عبر `conversation.pin {conversation_id, pinned}` مع `x-conversation-pin`. تسمية فعل المحادثة المخصّص في `events.pin.label`.
- `sf-chat-window-attach` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يرفع الملفات عند اختيارها أو إسقاطها أو لصقها عبر `file.attach {files, conversation_id, interlocutor}` مع `x-early-upload`.
- `sf-chat-window-detach` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يزيل شارة الملف عبر `file.detach {key}` مع `x-early-upload`.
- `sf-chat-window-settled` يحمل `{ requestId: string, intent: string, payload: object, answer: "applied" | "conflict" | "refused" | "unavailable", reason?: string|null }`. يؤكّد ردّ التطبيق عبر المنفذ أو `settle`. يصدر بعد تطبيق البيانات وقبل استجابة النافذة نفسها، مثل تغيير التركيز.
- `sf-chat-window-toggle` يحمل `{ kind: "find" | "preview" | "start" | "members", open: boolean, form?: "private" | "group" }`. يعلن فتح البحث أو المعاينة أو استمارة الإنشاء أو المشاركين وإغلاقها. ويُعبّر عن الحالات أيضًا عبر `data-find-open` و`data-preview-open` و`data-start-open` و`data-members-open`.
- `sf-chat-window-react` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يرسل التفاعل عبر `message.react {conversation_id, message_id, emoji, on}` مع `x-reactions`. يدمج `applied` مع `data {message}` حسب `revision`.
- `sf-chat-window-apply` يحمل `{ requestId: string, intent: string, kind?: string, payload: object }`. يدير المشاركين مع `x-members-manage` عبر `member.add` و`member.remove` و`member.role` و`member.transfer` و`member.leave` ونوع `member`. تتبع الأزرار `canRemove` و`canChangeRole` و`canTransfer` و`can_manage` و`can_leave`.

### إمكانية الوصول

- الدور هو منطقة (`region`).
- يضبط المكوّن الاسم الميسّر داخليًا.
- المفاتيح هي `Tab` و`Enter` و`Shift+Enter` و`Escape` و`ArrowUp` و`ArrowDown` و`Home` و`End` و`F2` و`Shift+F10` و`Mod+F`.
- تحتفظ الأجزاء بسلوك لوحة المفاتيح الخاص بها. ينتقل التركيز إلى الحقل عند فتح محادثة جديدة أو تغيير المحاور، ويعود إليه عند اكتمال آخر ردّ منتظر دون تمرير. إذا اختفى العنصر المركّز، مثل صفّ أُرشف، ينتقل إلى رابط العودة فوق الحقل. يبقى التنبيه المؤقت عند التحويم أو التركيز، ويعيد التركيز إلى الحقل عند اختفائه. يعيد «تعديل» في قائمة الانتظار السؤال والتركيز إلى الحقل. ينقل «إزالة» التركيز إلى البطاقة التي تحلّ محلّه أو إلى الحقل. يركّز البحث حقله عند الفتح ويعيد التركيز إلى موضع فتحه عند الإغلاق.

### الترميز الأدنى

```html
<sf-chat-window capabilities="assistant feedback proposals conversation-create conversation-manage"></sf-chat-window>
<script type="module">
  const element = document.querySelector('sf-chat-window');
  element.connectPort({port: 'simai.chat-port', version: '1.0.0', capabilities: [], raise: (intent, payload) => host.answer(intent, payload)});
  element.setData({me, conversations, conversation: null, messages: []});
</script>
```

### المصدر

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-window`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-window/rule.js#name=cl-chat-window`

## انظر أيضًا

- [قائمة المحادثات](/ar/sets/chat/chat-threads/) للتنقّل بين المحادثات.
- [الموجز](/ar/smart/content/list-feed/) لعرض رسائل المحادثة.
- [حقل المحادثة](/ar/sets/chat/chat-composer/) لكتابة الرسالة وإرفاق الملفات.
