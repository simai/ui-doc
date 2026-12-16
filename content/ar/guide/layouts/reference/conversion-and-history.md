---
title: "نقل النص والتعديلات والسجل"
description: "كيف تنقل Document إلى Markdown وEditor.js وبالعكس، وتعدّله بعمليات نقية، وتتراجع عن التعديلات."
---

# نقل النص والتعديلات والسجل

[Editor.js](https://editorjs.io) محرّر كتل مفتوح المصدر من طرف ثالث، وليس جزءًا
من SIMAI Framework. تحوّل `fromEditorJs` و`toEditorJs` تنسيق JSON الخاص به إلى
تركيبة SIMAI وبالعكس.

يمكن الحصول على Document التركيبة من Markdown أو من مخرجات Editor.js وكتابته
مرة أخرى، وتعديله بعمليات نقية، والتراجع عن التعديلات. هذه الأجزاء موجودة في
حزمة `ui` بجوار الوحدة الرئيسية (`distr/core/js/composition/`)، كل منها وحدة ESM
مستقلة؛ وهي ليست في `SF.Composition`، وتُحمَّل بعنوانها:

| الوحدة | ما فيها |
|:---|:---|
| `markdown.mjs` | `fromMarkdown`، `toMarkdown`: من Markdown إلى Document وبالعكس |
| `editorjs.mjs` | `fromEditorJs`، `toEditorJs`: من مخرجات Editor.js إلى Document وبالعكس |
| `operations.mjs` | عمليات التعديل والجلسة `createSession` |
| `history.mjs` | سجل التعديلات `createHistory` |

```js
const base = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/composition/';
const {fromMarkdown, toMarkdown} = await import(`${base}markdown.mjs`);
```

## الخسائر

لا يفقد أي تحويل البيانات بصمت. يعيد كل تحويل `{value, losses}`: `value`
النتيجة، و`losses` قائمة بما لا يستطيع الطرف الآخر كتابته. الخسارة هي
`{code, path, what}`، حيث `path` الموضع في Document (`$.root.slots.default[2]`):

| `code` | متى |
|:---|:---|
| `not_expressible` | لا مكان لهذا لدى الطرف الآخر: معرّفات الكتل، التنسيق، نوع ليس له تمثيل في هذا التنسيق |
| `form_normalized` | كتب المصدر الشيء نفسه بطريقة أخرى (قائمة بـ `*`، سطر فارغ زائد)؛ عند الكتابة سيكون شكل واحد |
| `docara_alert_title_required` | `content.alert` بلا عنوان: تتطلب Docara عنوانًا، والتحويل لا يختلقه |
| `foreign_hash_mismatch` | بصمة الكتلة `content.foreign` لا تطابق المصدر؛ لا تُكتب هذه الكتلة |

## Markdown

تقرأ `fromMarkdown(text, {id})` Markdown بصيغة Docara: CommonMark مع جداول
GFM والشطب وتوجيهات Docara (`:::alert {type=warning}`، `:kbd[K]`). وتطبع
`toMarkdown(document, {ids})` الـ Document أو عقدة واحدة (حقلًا نصيًا واحدًا)
بالعكس. الدالتان غير متزامنتين.

```js
const {value: document, losses} = await fromMarkdown(
  '# الأخبار\n\nالفقرة *الأولى* مع [رابط](https://example.com).\n\n* بند\n* الثاني\n',
  {id: 'news'},
);
// losses: [{code: 'form_normalized', path: '$.root.slots.default[2]', what: 'Markdown form'}]

const {value: text} = await toMarkdown(document);
// '# الأخبار\n\nالفقرة *الأولى* مع [رابط](https://example.com).\n\n- بند\n- الثاني\n'
```

Markdown إسقاط لـ Document، لا تنسيق تبادل: لا تُكتب فيه معرّفات الكتل (الخسارة
`not_expressible`)، و`{ids: true}` يكتبها فقط لكتل التوجيهات (`{#id}`). تُترجم
أسماء Docara إلى أسماء SIMAI Framework: في `content.alert` `type` ↔ `status`،
و`variant` ↔ `appearance`، و`clear` بلا حالة، و`danger` ↔ `error`، والعنوان
الأول ↔ `data.title`.

كتلة Markdown التي لا يستطيع Document حفظها بدقة تُحفظ بوصفها `content.foreign`
ببايتاتها. لذلك فالنص الذي عاد من `fromMarkdown` من دون خسارة
`form_normalized` يُطبع بالعكس بالبايتات نفسها.

## Editor.js

تقبل `fromEditorJs(output, {id})` مخرجات Editor.js (`{blocks}`)، وتعيدها
`toEditorJs(document)`. الدالتان غير متزامنتين.

```js
const {value: document} = await fromEditorJs({blocks: [
  {id: 'p1', type: 'paragraph', data: {text: 'مرحبًا يا <b>عالم</b>'}},
  {id: 'x1', type: 'checklist', data: {items: [{text: 'شراء', checked: true}]}},
]}, {id: 'post'});
// p1 هي content.paragraph، وx1 هي content.foreign {source: 'editorjs', raw, hash}

const {value: output} = await toEditorJs(document);
// عادت الكتلتان كما جاءتا، بالمعرّفات نفسها
```

- الأدوات القياسية، `paragraph` و`header` و`list` و`quote` و`code`
  و`delimiter` و`table` و`image` و`warning` و`raw`، تصبح أنواع
  محتوى.
- تذهب عقدة Document إلى أداة قياسية فقط إذا كانت ستعيدها بلا تغيير مع
  معرّفها. وإلا تذهب إلى الأداة `sf-<type>` (النوع من دون `content.`)، وبياناتها
  هي العقدة نفسها. هكذا يعيد المسار Document → Editor.js → Document الشيء
  نفسه.
- أي كتلة Editor.js أخرى تُحفظ بوصفها `content.foreign` وتعود بالقيمة
  نفسها.
- في نص الكتلة تُفهم `b` و`strong` و`i` و`em` و`s` و`strike` و`del`
  و`code` و`a href` و`br` وكيانات HTML. أي وسم آخر يُبقي نصه ويدخل في
  الخسائر.

## الكتلة الأجنبية `content.foreign`

يحفظ `content.foreign` ما لا يستطيع التحويل تحليله: `data.source` مصدر الكتلة
(`markdown`، `editorjs`)، و`data.raw` المصدر سلسلةً، و`data.hash` بصمته
(`sha256:…`). تُكتب الكتلة بالعكس فقط ما دامت البصمة تطابق `raw`؛ والكتلة
المعدّلة لا تُكتب وتدخل في الخسائر بوصفها `foreign_hash_mismatch`. وتذهب كتلة
المصدر الآخر إلى Editor.js بالأداة `sf-foreign`.

في المحرّر الكتلة الأجنبية جزيرة: تُنقل وتُنسخ وتُحذف كاملة، ولا مؤشر كتابة ولا
تنسيق بداخلها.

## عمليات التعديل

يعدّل `operations.mjs` الـ Document بدوال نقية. حالة المحرّر هي
`{document, selection}`، حيث `selection` هو `{block, text}`: الكتلة المحددة وموضع
المؤشر في الحقل النصي (`{id, key, offset}`). تقبل العملية حالة وتعيد حالة جديدة
`{ok: true, state}` أو رفضًا `{ok: false, reason}`؛ ولا تتغير الحالة القديمة
أبدًا.

| العملية | ما تفعله |
|:---|:---|
| `select(state, id, key, offset)` | تحدّد كتلة أو تضع المؤشر في حقل |
| `setText(state, id, key, content)` | تستبدل نص الحقل |
| `insertBreak(state, id, key, offset)` | فاصل سطر في النص |
| `toggleMark(state, id, key, start, end, mark)` | تشغّل علامة النص وتطفئها (`strong`، `em`، …) |
| `setLink(state, id, key, start, end, href)` | تضع رابطًا أو تزيله |
| `splitBlock(state, id, offset)` | تقسم الكتلة النصية عند موضع المؤشر |
| `joinBack(state, id)` | تضم الكتلة إلى السابقة |
| `setBlockType(state, id, type, {level})` | تحوّل الفقرة إلى عنوان وبالعكس |
| `insertNode(state, node, place)` | تُدرج عقدة |
| `removeNode(state, id)` | تحذف عقدة |
| `moveNode(state, id, place)`، `moveBy(state, id, delta)` | تنقل العقدة إلى مكان آخر أو إلى المجاور |
| `copyNodes(state, ids)`، `cutNodes(state, ids)`، `pasteNodes(state, clipboard, place)` | تنسخ العقد وتقصّها وتلصقها |
| `duplicateNode(state, id)` | تكرّر العقدة بجوارها |

آخر وسيط اختياري لكل عملية هو السياق: `registry` (سجل الأنواع، افتراضيًا
المدمجة)، و`lockOf(id)` و`placeLock(parentId)` (العقدة والمكان اللذان لا يجوز
للشخص تغييرهما)، و`idPrefix` (بداية المعرّفات الجديدة). أسباب الرفض مع الشرح في
`REFUSALS`: `place` (المكان لا يقبل النوع أو ممتلئ)، و`required` (سيبقى في
المكان أقل من الحد الأدنى)، و`island` (الجزيرة تتغير كاملة فقط)، و`would-lose`
(الكتلة تحمل أكثر من نصها، فاحذفها صراحة)، و`edge` و`first` و`empty`
وغيرها.

## الجلسة والسجل

يربط `createSession({document, selection, context, history})` الحالة وسجلًا
واحدًا والعمليات. ينفّذ `session.apply(name, ...args)` العملية بسياق الجلسة
ويسجّل خطوة في السجل قبل التغيير؛ والرفض لا يغيّر شيئًا. تعيد `undo()` و`redo()`
الحالة السابقة كاملة، بالعقد والمعرّفات نفسها.

```js
const {createSession} = await import(`${base}operations.mjs`);
const session = createSession({document});

session.apply('setText', 'm2', 'content', [{type: 'text', value: 'نص جديد.'}]);
session.apply('removeNode', 'm1');
session.undo();            // عاد العنوان
session.apply('moveBy', 'm1', -1);
// {ok: false, reason: 'edge'}: لا مكان للتحريك إلى الأعلى
```

سجل `history.mjs` مشترك لكتابة النص وللبنية:

- تغيير البنية أو التنسيق خطوة واحدة؛
- الكتابة في حقل واحد خطوة واحدة لكل سلسلة: تبدأ خطوة جديدة عندما يتغير
  الحقل أو بعد توقف (`pause`، افتراضيًا `TYPING_PAUSE`، أي 800 مللي ثانية)؛
  و`undo` و`redo` ينهيان السلسلة؛
- لا يُحفظ أكثر من `depth` خطوة (افتراضيًا `HISTORY_DEPTH`).

تعيد `createHistory({depth, pause})` سجلًا بالطرق `record(state,
{group})` و`undo(current)` و`redo(current)` و`amend(state)` (تعديلان من الشخص
في خطوة واحدة) و`endRun()` و`clear()` والخاصيتين `canUndo` و`canRedo`. تحتاج
إلى سجل خاص إذا لم يستخدم المحرّر `createSession`.

## انظر أيضًا

- [واجهة البناء والعرض البرمجية](/ar/guide/layouts/reference/api/): `validate`، `normalize`، `render`.
- [النص المنظّم](/ar/guide/layouts/content-and-data/structured-text/): كيف يُبنى النص في Document.
- [نقل الكتل وإدراجها](/ar/guide/layouts/editor/moving-blocks/): العمليات نفسها في المحرّر.
