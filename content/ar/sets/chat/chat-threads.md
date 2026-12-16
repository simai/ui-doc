---
title: "قائمة المحادثات"
description: "يعرض المكوّن أحدث المحادثات أولًا، مع التجميع حسب اليوم وتمييز المحادثة المفتوحة وإعادة التسمية والأرشفة وتحميل المزيد."
---

# قائمة المحادثات

:badge[sf-chat-threads]{value=2.0.5 variant=outline scheme=on-surface size=1/2}

تعرض القائمة محادثات المستخدم مع المساعدين أو مع أشخاص آخرين، بدءًا من الأحدث. وتجمّعها حسب تاريخ آخر تعديل، وتحدّد المحادثة المفتوحة، وتتيح إعادة تسمية المحادثة أو أرشفتها من القائمة مباشرة. وعندما تظهر نهاية القائمة تطلب الصفحة التالية. يزوّد التطبيق القائمة بالمحادثات. ضعها في العمود الجانبي لواجهة المحادثة.

**مكوّن من مجموعة `chat`.** يأتي ضمن [SIMAI Chat](/ar/sets/chat/) (`simai/ui-chat` وحزمة npm ‏`@simai-studio/chat`) بترخيص [Pro](/ar/sets/licence/). تستخدم أمثلة الصفحة ومرجعها الإصدار المثبّت في الموقع. تشير الشارة إلى إصدار المكوّن ضمن الحزمة. راجع [إصدار المجموعة](/ar/sets/chat/#إصدار-المجموعة) لبقية الإصدارات.

## مثال

:::example {id="smart-components/thread-list/overview" label="المحادثات حسب اليوم، والثانية مفتوحة"}
:::

## الترميز

ضع وسم المكوّن ومرّر المحادثات من البرنامج النصي عبر `setThreads()`.

- بنية المحادثة `{id, title, updated_at, archived, caption, unread, avatar}`. يعرض `caption` تحت العنوان اسم المشارك أو آخر رسالة. يمثّل `unread` عدد الرسائل غير المقروءة، وصيغة `avatar` هي `{image_url, text}`.
- تحدّد `selected` المحادثة المفتوحة. يستقبل التطبيق `sf-chat-threads-open` ويفتح المحادثة ثم يضبط `selected`.
- تعرض فتحة `footer` المحتوى أسفل القائمة.

## الأشكال

### قائمة بلا مجموعات

يعرض `group-by="none"` قائمة واحدة دون مجموعات «اليوم» و«أمس» و«سابقًا»، وهو مناسب عندما يكون ترتيب آخر الرسائل هو الأهم. يخفي `no-archive` الأرشيف، و`no-create` زر إنشاء محادثة، و`no-manage` إجراءات الصفّ.

:::example {id="smart-components/thread-list/ungrouped" label="قائمة محادثات واحدة بلا أرشيف"}
:::

## الحالات

### التحميل

أثناء انتظار الصفحة الأولى، يعرض `setLoading(true)` هيكلًا مؤقتًا للقائمة ويشير إلى انشغالها.

:::example {id="smart-components/thread-list/state-loading" label="جارٍ تحميل الصفحة الأولى"}
:::

### حالة فارغة

عند غياب المحادثات، تعرض القائمة رسالة وتقترح بدء محادثة جديدة.

:::example {id="smart-components/thread-list/state-empty" label="لم تبدأ أي محادثة بعد"}
:::

## الاستخدام

### البيانات والأحداث

تعدّل `setThreads()` و`appendThreads()` و`upsert()` و`removeThread()` القائمة. يستبدل `setStatus()` القائمة برسالة، مثل رسالة خطأ. تَرِد إجراءات المستخدم عبر الأحداث:

- يطلب `sf-chat-threads-open` فتح محادثة ويحمل `{id}`.
- يطلب `sf-chat-threads-create` محادثة جديدة.
- يبلّغ `sf-chat-threads-rename` بإعادة تسمية المحادثة ويحمل `{id, title}`.
- يحمل `sf-chat-threads-archive` و`sf-chat-threads-restore` القيم `{ids, id}`.
- يطلب `sf-chat-threads-apply` إجراءً من `actions` التي يوفّرها التطبيق، ويحمل `{action, id}`.
- يصدر `sf-chat-threads-load-more` عند ظهور نهاية القائمة مع `has-more`. استدعِ `moreFailed()` إذا تعذّر تحميل الصفحة.
- يحمل `sf-chat-threads-toggle` القيمة `{archived}` عند فتح الأرشيف أو العودة منه.

```js
const list = document.querySelector('sf-chat-threads');
list.setThreads(await api.threads(), {hasMore: true});
list.addEventListener('sf-chat-threads-open', (event) => {
  openConversation(event.detail.id);
  list.selected = event.detail.id;
});
list.addEventListener('sf-chat-threads-load-more', async () => {
  try {
    const page = await api.threads({after: cursor});
    list.appendThreads(page.items, {hasMore: page.hasMore});
  } catch {
    list.moreFailed();
  }
});
```

### الصورة الرمزية للصف

في `avatar` تحدّد `shape` الشكل: `circle` (افتراضيًا، لشخص واحد) أو `square` (لمجموعة أو قناة). وتضع `icon` رمزًا بدل الأحرف الأولى (قناة أو وكيل أو روبوت؛ اسم أيقونة من Framework)، والصورة `image-url` مقدَّمة على الرمز. إذا غابت `avatar` غاب عمودها أيضًا، فلا يبقى فراغ على اليسار في قائمة تضم محادثات الذكاء الاصطناعي فقط. تُرسم الأحرف الأولى بلون هادئ مأخوذ من اسم المحادثة (`sf-avatar` مع `hue="auto"`، انظر [لون الأحرف الأولى](/ar/smart/content/avatar/#لون-الأحرف-الأولى))، فللاسم الواحد لون واحد دائمًا.

تعرض `activity` سير العمل بقيمة `running` أو `waiting` أو `done` أو `stopped` أو `failed`. تظهر الحالة في شارة `sf-badge` صغيرة تحمل اسمًا ميسّرًا. تظهر المحادثة المثبّتة (`pinned: true`) أولًا تحت عنوان «المثبّتة» (`pinned`)، مع تسمية «مثبّت» (`pinned-text`). وتظهر المحادثات المثبّتة أولًا أيضًا في وضع `group-by="none"`. يدير التطبيق التثبيت عبر `actions`، مثل `{id: "pin", text: "تثبيت"}`. يستقبل `sf-chat-threads-apply` ويعيد السجل بعد تحديث `pinned`.

تحتوي القائمة على المحادثات المطابقة للعرض الحالي. عند تفعيل `archived` تعرض المؤرشفة، وعند إيقافه تعرض البقية. يبلغ أقصى طول للاسم بعد إعادة التسمية 120 حرفًا.

## إمكانية الوصول

- للقائمة محطة تركيز واحدة عبر `Tab`. تنتقل بين المحادثات بـ `↑` و`↓` و`Home` و`End`، وتفتحها بـ `Enter` أو `Space`.
- تحمل المحادثة المفتوحة `aria-current="page"`.
- يبدأ `F2` إعادة التسمية. يحفظ `Enter` ويلغي `Escape`. يفتح `Shift+F10` أو مفتاح القائمة إجراءات الصفّ.

## مرجع API

يُنشأ هذا القسم من بيان المكوّن في حزمة `chat`، الإصدار `chat-1b76c55e12c8` المبني على Framework ‏`ui-87018fb0417e`. يُحدّث القسم مع الإصدار. لتصحيح وصف، عدّل البيان.

لكل سمة خاصية مناظرة بالاسم نفسه بصيغة camelCase. تقابل `search-placeholder` الخاصية `searchPlaceholder`. تقابل السمة `template` الخاصية `templateName`.

| | |
|:---|:---|
| الوسم | `<sf-chat-threads>` |
| الوظيفة | قائمة المحادثات بالأحدث أولًا، مع التجميع حسب اليوم وتمييز المفتوحة وإعادة التسمية والأرشفة. تستخدم إجراءات الصف قائمة Framework. لها محطة Tab واحدة، وتطلب الصفحة التالية عند الوصول إلى النهاية. |
| العقد | `smart.chat-threads` بالإصدار `2.0.5` |
| التوزيع | حزمة `chat` (`SF_BOOT_CONFIG.packages.chat`) |
| [دورة الحياة](/ar/guide/smart-components/quality/#استعداد-العنصر) | تجريبي. قد تتغيّر واجهة API بين الإصدارات. |
| [الجاهزية](/ar/guide/smart-components/quality/#استعداد-العنصر) | `host-required` |
| العرض المؤقت قبل تحميل الكود | يكتب الخادم `data-sf-skeleton="rows"`. يعرض المكوّن هيكله المؤقت أثناء انتظار البيانات. راجع [المساحة المحجوزة قبل تحميل الكود](/ar/guide/smart-components/first-paint/#المساحة-المحجوزة-قبل-تحميل-الكود). |

### السمات

- `template` من النوع `string`. القيمة الافتراضية والمتاحة `default`، وهي اسم القالب المضمّن.
- `root-class` من النوع `string` وفارغة افتراضيًا. تضيف أصناف CSS إلى العنصر المعروض.
- `root-style` من النوع `string` وفارغة افتراضيًا. تضيف أنماطًا مثل `max-width: 20rem`.
- `has-more` من النوع `boolean`. القيمة الافتراضية `false`. عند تفعيلها يطلب المكوّن صفحة أخرى حين تظهر نهاية القائمة.
- `archived` من النوع `boolean`. القيمة الافتراضية `false`. يعرض الأرشيف مع رابط العودة وإجراء «استعادة من الأرشيف»، ويخفي إنشاء المحادثات.
- `no-create` من النوع `boolean`. القيمة الافتراضية `false`. يخفي زر «محادثة جديدة».
- `no-manage` من النوع `boolean`. القيمة الافتراضية `false`. يعطّل القائمة وإعادة التسمية بـ F2.
- `no-archive` من النوع `boolean`. القيمة الافتراضية `false`. يخفي رابط الأرشيف وإجراء «أرشفة».
- `group-by` من النوع `string`. القيمة الافتراضية `day`، والخيارات `day` و`none`. يجمّع `day` المحادثات في «اليوم» و«أمس» أو باسم اليوم أو التاريخ بحسب `updated-at` في المنطقة الزمنية للقارئ كما في `sf-list`. يعرض `none` قائمة واحدة.
- `label` من النوع `string`. الاسم الميسّر للتنقّل. عند إغفاله يستخدم «المحادثات» أو «الأرشيف» بلغة الصفحة.
- `loading` من النوع `boolean`. القيمة الافتراضية `false`. يعرض هيكل القائمة أثناء تحميل الصفحة الأولى.
- `status` من النوع `string` وفارغة افتراضيًا. تعرض رسالة مكان القائمة، مثل خطأ. تمسحها السلسلة الفارغة.
- `selected` من النوع `string` وفارغة افتراضيًا. معرّف المحادثة المفتوحة. يرسل الضغط `open {id}` ليحدّث التطبيق القيمة.
- `threads` مصفوفة `array` من كائنات `object`. القيمة الافتراضية `[]`.
- `create-commands` مصفوفة `array` من كائنات `object`. القيمة الافتراضية `[]`. تمرّر الخاصية أوامر الرأس بدل «محادثة جديدة» بصيغة `[{id, text, icon?}]`. يصدر الأمر المختار `create {kind: id}`. عند خلوّ القائمة يبقى زرّ الإنشاء الواحد، ويخفيه الأرشيف أو `no-create` مع الأوامر.
- `actions` من النوع `array`. القيمة الافتراضية `[]`.

### الأساليب

- `setThreads(args: object|list)` يعيد `object`. يستبدل القائمة ويحتفظ بالمحادثات المطابقة لحالة الأرشيف.
- `appendThreads(args: object|list)` يعيد `object`. يلحق الصفحة التالية دون تكرار أيّ محادثة موجودة.
- `upsert(args: object)` يعيد `object`. يضيف محادثة أو يحدّثها ويضعها وفق تاريخها.
- `removeThread(args: object|string)` يعيد `object`. يزيل محادثة من القائمة.
- `moreFailed()` يعيد `object`. يعلن فشل تحميل الصفحة التالية لتُطلب مجددًا عند بلوغ النهاية.
- `rename(args: object|string)` يعيد `object`. يبدأ إعادة التسمية مثل F2.
- `openMenu(args: object|string)` يعيد `object`. يفتح إجراءات الصف مثل «⋯» أو Shift+F10.
- `setLoading(loading: boolean)` يعيد `null`. يضبط حالة تحميل الصفحة الأولى وهيكل القائمة المؤقت.
- `setStatus(message: string)` يعيد `null`. يعرض رسالة مكان القائمة. تمسحها السلسلة الفارغة.

### الأحداث

تصدر الأحداث من العنصر نفسه وتصعد عبر DOM. يوضّح [مسرد الأسماء والمصطلحات المشتركة](/ar/guide/smart-components/names/) الأفعال المستخدمة. راجع [نموذج المكوّن، الواجهة الأساسية](/ar/guide/smart-components/model/#واجهة-قاعدة) للأحداث المشتركة.

- `sf-chat-threads-create` يحمل `{ kind?: string }`. الضغط على «محادثة جديدة» أو أمر إنشاء، حيث يشير `kind` إلى `id` الأمر.
- `sf-chat-threads-open` يحمل `{ id: any }`. يطلب فتح المحادثة ويحدّث التطبيق `selected`.
- `sf-chat-threads-rename` يحمل `{ id: any, title: string }`. يظهر الاسم الجديد فورًا. إذا تعذّر حفظه يعيد التطبيق الاسم السابق عبر `upsert`.
- `sf-chat-threads-archive` يحمل `{ ids?: array, id: any }` لأرشفة المحادثة. يبقى `id` لمستمعي الإصدار 1.0.
- `sf-chat-threads-restore` يحمل `{ ids?: array, id: any }` لاستعادتها.
- `sf-chat-threads-apply` يحمل `{ action: string, scope?: any, ids?: array, id: any }` عند اختيار إجراء التطبيق على صفّ. تكون `scope: entry`.
- `sf-chat-threads-load-more` يحمل `{ direction: any }`. يصدر مع `{direction: after}` حين تظهر نهاية القائمة وتكون `has-more` مفعّلة.
- `sf-chat-threads-toggle` يحمل `{ archived: boolean }` عند فتح الأرشيف أو العودة منه.

### إمكانية الوصول

- الدور هو تنقّل (`navigation`).
- يضبط المكوّن الاسم الميسّر داخليًا.
- المفاتيح هي `Tab` و`ArrowUp` و`ArrowDown` و`Home` و`End` و`Enter` و`Space` و`F2` و`Shift+F10` و`ContextMenu` و`Escape`.
- يوجد موضع Tab واحد عبر `tabindex` متحرّك. ينتقل إلى آخر صفّ زاره المستخدم، أو المفتوح، أو الأول. يحمل الصف المفتوح `aria-current=page` ويُعرض بخطّ متوسط السماكة أو بتمييز النظام في وضع الألوان المفروضة. يبدأ F2 إعادة التسمية، ويحفظ Enter أو مغادرة الحقل، ويلغي Escape دون تمريره إلى اللوحة المحيطة. يعود التركيز إلى الصفّ. يفتح Shift+F10 أو مفتاح القائمة الإجراءات، ولا يضيف «⋯» محطة Tab.

### الترميز الأدنى

```html
<sf-chat-threads selected="t1"></sf-chat-threads>
```

### المصدر

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-threads`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-threads/rule.js#name=cl-chat-threads`
