---
title: "موجز النشاط"
description: "اعرض المحادثات والتعليقات والأحداث في عمود قابل للتمرير، مع وضع أحدث الإدخالات في الأسفل."
---

# موجز النشاط

:badge[sf-list-feed]{value=1.6.0 variant=outline scheme=on-surface size=1/2}

يعرض موجز عمود قابل للتمرير مع إدخالات حديثة في الأسفل. استخدمه للمحادثات أو تعليقات المهام أو سجل الأنشطة أو السجلات أو تقدم المهمة. يحافظ على موضع القراءة عند وصول الإدخالات الأقدم أعلاه. تنتقل الإدخالات الجديدة إلى العرض فقط إذا كان القارئ موجودًا بالفعل في الأسفل أو كان الإدخال الجديد خاصًا به.

بالنسبة للصفوف، يمكن للمستخدمين فتح [قائمة](/ar/smart/content/list/) أو إعادة تسميته أو التصرف بناءً عليه. يرسل الخلاصة طلبات كأحداث. يقوم المضيف بتحميل البيانات، ويحدد كل إدخال، ويقرر كيفية تقديمه.

## مثال

:::example {id="smart-components/list-feed/overview" label="تعليقات" preview=sandbox log="sf-list-feed-load-more sf-list-feed-completed sf-list-feed-failed sf-list-feed-cancelled" log_console=true log_open=false}
:::

## بنية HTML

إعطاء العنصر اسم متاح لقارئات الشاشة وحاويته ارتفاع. تغذية يملأ الحاوية ويمرر داخله:

```html
<div style="display: flex; flex-direction: column; block-size: 32rem">
  <sf-list-feed label="تعليقات">
    <div slot="empty">لا تعليقات حتى الآن</div>
  </sf-list-feed>
</div>
```

```js
const feed = document.querySelector('sf-list-feed');
feed.setItems({items: await api.comments(taskId), options: {hasMore: true}});
```

الإدخالات هي بيانات واضحة. يقرأ الخلاصة `id` (مفتاح ثابت مطلوب)، `author`، `own`، `growing`، `revision`، `wait` (`delayed`، `stopped`، `network`، `none`)، و `error` (`{reason, message}`). يستخدم جهاز العرض والإعلانات الافتراضي `author-name` و `text`. تتوفر حقول أخرى لمقدم المضيف.

تحل فتحة `empty` محل العمود عندما لا توجد إدخالات.

## الحالات

### الحالة الفارغة

حتى وصول الإدخالات، يعرض التلقيم فتحة `empty` بدلاً من العمود.

:::example {id="smart-components/list-feed/state-empty" label="موجز فارغ"}
:::

### إدخال يُعرض أثناء بثّه

بالنسبة للرد الذي يصل في قطع، قم بتعيين `growing: true` أثناء كتابة المرسل واتصل بـ `upsert()` مع النص الأطول لكل قطعة. يحتوي الإدخال المتزايد على `aria-busy` ولم يتم الإعلان عنه.

:::example {id="smart-components/list-feed/state-growing" label="إدخال يُعرض أثناء بثّه"}
:::

## السلوك

### البيانات من مصدر

`data-sf-source` • `data-sf-fields`

مع السمة `data-sf-source` يقرأ الشريط المصدر على الخادم بنفسه. ما دامت الصفحة الأولى قيد التحميل يظهر بدل الحالة الفارغة سطر بمؤشر دوّار «جارٍ تحميل السجلات». إذا فشلت القراءة: «تعذّر تحميل السجلات» مع «إعادة المحاولة» (الحدث `sf-list-feed-retry`)، أو «لا صلاحية وصول»، أو عبارة الخادم؛ والاستجابة بلا سجلات حالة فارغة عادية. من دون مصدر يشغّل الشيءَ نفسه الإعدادُ `loading` والطريقة `loadFailed()`. التفاصيل في [بيانات الصفحة](/ar/guide/smart-components/data/#بيانات-الصفحة-data-sf-source).

```html
<sf-list-feed label="سجل الطلب" data-sf-source="order-events" data-sf-endpoint="/data"></sf-list-feed>
```

### الإدخالات السابقة

مع `has-more`، يظهر زر "إظهار السابق" في الأعلى. عند الوصول إلى أعلى الطلبات، يتم إدخال الإدخالات السابقة مرة واحدة عبر `sf-list-feed-load-more` باستخدام `{direction: 'before', before}`، حيث `before` هو `id` من أول إدخال مرئي. مرر الاستجابة إلى `prependItems({items, options: {hasMore}})` لإدراج الإدخالات القديمة دون تغيير ما يراه القارئ. عند الفشل، اتصل بـ `earlierFailed()` لتمكين الزر مرة أخرى.

```js
feed.addEventListener('sf-list-feed-load-more', async (event) => {
  const page = await api.comments(taskId, {before: event.detail.before});
  feed.prependItems({items: page.items, options: {hasMore: page.hasMore}});
});
```

### الإدخالات الجديدة والمحدَّثة

يُلحق `upsert({item})` إدخالًا أو يقوم بتحديثه في مكانه. يبقى عنصر الإدخال كما هو، مع الحفاظ على التركيز على زر داخل إدخال متزايد. يستبدل `upsert({item: saved, options: {replaces: localKey}})` الإدخال المحلي باستجابة الخادم في نفس الموضع. اضبط `changes` لاختيار كيفية مقارنة الإدخالات بنفس `id`: يقارن `content` الحقول و`view` افتراضيًا، بينما يعتمد `revision` على المضيف لزيادة المراجعة لكل تغيير.

الزر "الذهاب إلى الأحدث" يمرر إلى الأسفل ويحرك التركيز هناك. `scrollToLatest({options: {instant, focus}})` يفعل الشيء نفسه. `isAtLatest()` تقارير ما إذا كانت النهاية مرئية.

### تخصيص عرض الإدخالات

ترجع الخاصية `renderItem(entry, context)` عقدة، وهي سلسلة يتم تقديمها كنص، أو `null`. يحتوي `context` على `view` و `previous` و `next` و `first` و `last` (الإدخالات الأولى والأخيرة في تشغيل من قبل نفس المؤلف) و `own` و `growing` و `index` و `document` و `feed`. بدون جهاز عرض يعرض الخلاصة المؤلف فوق الإدخال الأول في كل تشغيل ويصدر نص عادي. المضيف الذي يقوم بتوفير HTML.

:::example {id="smart-components/list-feed/custom-render" label="الإدخالات"}
:::

يمكن أن يستخدم المُصيِّد `.sf-list-feed__item` مع `--own` و `--first` و `--last` لتشغيل المؤلف و `--end` للدخول النهائي.

### أحداث البثّ

يتم إرسال الإدخال المتزايد `sf-list-feed-begun` عند وصوله و `sf-list-feed-chunk` على التحديثات التي تعيده. ينتهي بواحد بالضبط من `sf-list-feed-completed` أو `sf-list-feed-failed` (`{id, reason, message}`) أو `sf-list-feed-cancelled`. يتوقف `cancel(id)` على الفور عن تقديم المزيد من النمو. المضيف يخبر المرسل بالتوقف.

### الدوالّ

ترجع كل طريقة باستثناء `isAtLatest()` نتيجة: `{outcome: 'applied'}` أو `{outcome: 'refused', reason}`.

| الدالة | السلوك |
|:---|:---|
| `setItems({items, options: {hasMore}})` | استبدل العلف وأظهر نهايته دون الإعلان عن محتوياته. |
| `prependItems({items, options: {hasMore}})` | أدخل إدخالات أقدم في الأعلى، واحفظ موضع القراءة، وأكمل الطلب. |
| `upsert({item, view?, options: {replaces?}})` | قم بإلحاق إدخال أو تحديثه في مكانه. |
| `setView({id, view})` | أضف إلى `view` إدخال معروض. |
| `detach(id)` | إزالة إدخال واحد وإنهاء تياره كما `cancelled`. |
| `cancel(id)` | توقف عن تقديم دخول متزايد. |
| `redraw(id?)` | تقديم إدخال واحد أو جميع الإدخالات. |
| `requestEarlier()` | اطلب إدخالات قديمة مثل الزر. أسباب الرفض: `loading`، `no-more`، `prevented`. |
| `earlierFailed()` | أبلغ عن حمولة فاشلة وأعد تمكين الزر. |
| `scrollToLatest({options: {instant, focus}})` | التمرير إلى أحدث إدخال. تعيين `focus` للتركيز عليه. |
| `announce(text)` | أعلن مرة واحدة من خلال المنطقة الحية المهذبة (ما يصل إلى 240 حرفا). |

## إمكانية الوصول

- المنطقة القابلة للتمرير هي محطة واحدة من `Tab` سميت بواسطة `label`، مع افتراضي محلي ("تغذية" باللغة الإنجليزية).
- السجل الداخلي (`role="log"`) يعطل `aria-live`. منطقة واحدة حية مهذبة تعلن عن التحديثات. مع `live="polite"` (افتراضي)، يتم الإعلان عن كل إدخال مكتمل من مؤلف آخر مرة واحدة. مع `live="off"`، يتعامل المضيف مع الإعلانات باستخدام `announce()`. تعيين `announceItem(entry, context)` لتخصيص الإعلان.
- من الإدخال المركز، ينتقل `↑` و `↓` بين الإدخالات. ينتقل `Home` و `End` إلى أول وآخر تحميل. `↑` على الطلبات الأولى الإدخالات القديمة. عناصر التحكم داخل الإدخال تحافظ على سلوك لوحة المفاتيح الخاصة بها.
- التمرير السلس يحترم `prefers-reduced-motion`.

## المرجع

### السمات

| السمة | النوع | افتراضي | القيم | السلوك |
|:---|:---|:---|:---|:---|
| `changes` | string | `content` | `content`, `revision` | كيف يكتب اثنان من إدخال واحد مقارنة ( — 18.4). |
| `has-more` | boolean | لا | — | التاريخ السابق موجود: يظهر الزر السابق، والوصول إلى القمة يطلب ذلك. |
| `loading` | نعم/لا | لا | — | الصفحة الأولى قيد التحميل: بدل الحالة الفارغة يظهر sf-empty-state processing inline، ومؤشر دوّار و«جارٍ تحميل السجلات» (`loading-text`)، ولا يظهر أبدًا «لا توجد سجلات بعد». تنهيه `set-items` و`load-failed`. |
| `label` | string | — | — | اسم المنطقة يمكن الوصول إليها؛ فارغة هي "تغذية" في لغة الصفحة. |
| `live` | string | `polite` | `polite`, `off` | مؤدب: يتم الإعلان عن الإدخال النهائي من شخص آخر مرة واحدة. إيقاف: المضيف يعلن من خلال advertise ()، أو لا شيء. |
| `items` | قائمة الكائنات | `[]` | — | الإدخالات في ترتيب العرض، الأقدم أولاً ؛ بيانات واضحة، ولكل منها معرف. |

#### المشترَك بين المكوّنات

| السمة | النوع | افتراضي | القيم | السلوك |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | `default` | اسم قالب العرض. يختار `default` القالب المضمّن. |
| `root-class` | string | فارغ | — | أصناف CSS تُضاف إلى العنصر الجذري الذي يعرضه المكوّن. |
| `root-style` | string | فارغ | — | تنسيقات CSS تُضبط مباشرةً على العنصر الجذري، بما فيها الخصائص المخصّصة. مثال: `max-width: 20rem`. |

تقابل كلّ سمة خاصية على العنصر بصيغة camelCase. على سبيل المثال، تقابل السمة `icon-start` الخاصية `iconStart`، وتقابل السمة `template` الخاصية `templateName`.

### الدوالّ

| الدالة | القيمة المعادة | السلوك |
|:---|:---|:---|
| `setItems(args: object)` | object | استبدال تغذية كاملة وتظهر نهايتها. ما يحمل لم يتم الإعلان عنها. |
| `prependItems(args: object)` | object | التاريخ السابق أعلاه، دون نقل ما يتم قراءته؛ ينهي الطلب السابق. |
| `upsert(args: object)` | object | أضف إدخالًا في النهاية أو حدّثه في مكانه؛ ارسم مرة أخرى فقط عندما يتغير شيء يظهره. |
| `setView(args: object)` | object | ادمج في عرض إدخال معروض بالفعل. |
| `detach(args: object\|string)` | object | إزالة إدخال واحد؛ تيار كان ينتهي إلغاء. إزالة () يبقى المتصفح الخاصة. |
| `cancel(args: object\|string)` | object | توقف عن رسم دخول متزايد الآن؛ ينتهي تيار إلغاء. |
| `redraw(args?: object\|string)` | object | ارسم إدخالًا واحدًا مرة أخرى، أو جميعها، بعد تغيير مدخلات العارض الخاصة. |
| `requestEarlier()` | object | اطلب تاريخًا سابقًا، كما يفعل الزر والوصول إلى القمة ؛ لا شيء أثناء وجود طلب خارج. |
| `earlierFailed()` | object | المضيف لا يستطيع التحميل سابق التاريخ الزر هو قابل للضغط ثانية. |
| `loadFailed(args: object)` | كائن | فشلت القراءة الأولى ولا شيء للعرض: بدل الحالة الفارغة يظهر خطأ كما في sf-search (sf-empty-state). `error`: المصدر غير متاح، و«إعادة المحاولة» ترسل `retry`؛ `no-access`: لا صلاحية وصول؛ `refused`: عبارة المضيف (`text`)، ولا شيء للنقر. يزيله `set-items` التالي. يستدعيه مصدر sf.data (`data-sf-source`) بنفسه. |
| `scrollToLatest(args?: object)` | object | التمرير إلى الإدخال الأخير ؛ مع التركيز، ينتقل التركيز إليه. |
| `announce(args: object\|string)` | object | قل شيئًا مرة واحدة من خلال منطقة البث المباشر المهذبة (قطع في 240 حرفًا). |
| `isAtLatest()` | boolean | ما إذا كانت نهاية التغذية في الأفق. |

### الأحداث

تُطلق الأحداث على العنصر وتصعد عبر شجرة DOM. تتبع أسماؤها [المفردات المشتركة](/ar/guide/smart-components/names/). راجع [الواجهة الأساسية](/ar/guide/smart-components/model/#واجهة-قاعدة) للاطّلاع على الأحداث الموروثة.

| الحدث | `detail` | متى يُطلق |
|:---|:---|:---|
| `sf-list-feed-load-more` | `{ direction?: any, before: any }` | التاريخ السابق مطلوب:  — الاتجاه: قبل, قبل —. إلغاء هو previerFailed(). |
| `sf-list-feed-retry` | كائن فارغ | «إعادة المحاولة» في الخطأ (`load-failed error`؛ القاموس §5، `retry`): يعرض المكوّن علامة التحميل، ويعيد المضيف الطلب نفسه (ويفعل مصدر sf.data ذلك بنفسه). إلغاء الحدث يُبقي الخطأ. |
| `sf-list-feed-begun` | `{ id: any }` | وصل دخول متزايد (المفردات  —  5.2). |
| `sf-list-feed-chunk` | `{ id: any, revision?: string }` | تغير دخول متزايد وتم رسمه مرة أخرى، في المكان. |
| `sf-list-feed-completed` | `{ id: any }` | توقفت عن النمو كله. |
| `sf-list-feed-failed` | `{ id: any, reason: string, message: string }` | توقف عن النمو مع وجود خطأ:  — id، السبب، الرسالة —. |
| `sf-list-feed-cancelled` | `{ id: any }` | تم إيقاف التيار: إلغاء، توقف الانتظار، تم إيقاف الإدخال، استبدال التغذية. |

### عن المكوّن

| | |
|:---|:---|
| الوسم | `<sf-list-feed>`، عقد `smart.list-feed`، الإصدار `1.6.0` |
| التوزيعة | إصدار SIMAI Framework `ui-87018fb0417e` |
| [الجاهزية](/ar/guide/smart-components/quality/#استعداد-العنصر) | تجريبي. قد يتغيّر في الإصدارات اللاحقة ويتطلّب تطبيقًا متّصلًا عبر منفذ. |
| قبل تحميل الشيفرة | لا يوجد عنصر نائب. راجع [حجز المساحة قبل تحميل الشيفرة](/ar/guide/smart-components/first-paint/#المساحة-المحجوزة-قبل-تحميل-الكود). |
| إمكانية الوصول | أعلن كمنطقة صفحة. يحدد المكون اسمه الخاص. لوحة المفاتيح: `Tab`، `Enter`، `Space`، `↑`، `↓`، `Home`، `End`. |
| المصدر | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list-feed` |
| قاعدة الصنف | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list-feed` |

## انظر أيضًا

- [القائمة](/ar/smart/content/list/) — أنشئ قائمة من البيانات مع تجميع البنود وفتحها وإجراءات الصفّ وإعادة التسمية والتنقّل بين الصفحات.
- [موقف القراءة](/ar/guide/functions/screen/reading-position/)  —  `SF.readingPosition`، السلوك الذي تقوم عليه التغذية.
- وصفة: [قائمة البريد والمحادثة](/ar/recipes/find/mail-chat-list/).
