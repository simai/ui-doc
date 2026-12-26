---
title: "النسخ"
description: "أتح نسخ المفتاح أو الأمر أو الرقم أو الرابط كاملًا. وضّح في اسم الزر ما سيُنسخ، وحدّد النص إذا منع المتصفح النسخ إلى الحافظة."
---

# النسخ

ضع زر النسخ بجوار المفتاح أو الأمر أو رقم الطلب أو الرابط، واجعله ينسخ القيمة كاملة حتى إذا ظهر جزء منها فقط. اذكر في اسم الزر نوع القيمة التي ينسخها. إذا رفض المتصفح الوصول إلى الحافظة، حدّد النص وأظهر اختصار لوحة المفاتيح المناسب.

## مثال

### حقل المفتاح

المفتاح أطول من الحقل. اضغط على الزر في نهاية الحقل: سيتم نسخ المفتاح بالكامل إلى الحافظة، وسيتم عرضه أسفل الحقل.

:::example {id="recipes/copy/key" label="API-المفتاح" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### كتلة التعليمات البرمجية

زر "نسخ" يقع فوق الكتلة، و يقوم بنسخ نصها بالكامل. إذا كانت أرقام الأسطر في الكتلة مُفعلة، فلن يتم نسخها إلى الحافظ.

:::example {id="recipes/copy/code" label="فرق" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### صف في جدول

يتم نسخ الرقم والرابط باستخدام أزرار منفصلة بجانب القيمة؛ حيث يتضمن كل اسم رقم الطلب.

:::example {id="recipes/copy/rows" label="الطلبات" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### عدة أزرار متجاورة

تحت المثال - أسماء الزر التي يسمعها محرر الشاشة: كل منها الخاص به.

:::example {id="recipes/copy/group" label="Webhook" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### زر عادي بسمة نسخ

زر موجود بالفعل ضمن قائمة الإجراءات أو في سطر الجدول، ويجب أن يظهر كزر متجاور. الخاصية `data-sf-copy` مع النص و `data-sf-copy-target` مع العنصر تجعلها زر نسخ: الاستجابة هي نفسها، ولا يلزم وجود فئة منفصلة.

:::example {id="smart-components/copy-button/attribute" label="الزر مع المسمى" preview=sandbox log_console=true log_open=false}
:::

### عندما يرفض المتصفح الوصول إلى الحافظة

قد يحدث هذا في إطار مُدمج أو بناءً على سياسة الموقع؛ هنا يتم محاكاة الرفض. اضغط على الزر: سيتم تحديد الزر، وستظهر فوقه تعليمات حول كيفية الضغط عليه.

:::example {id="recipes/copy/denied" label="رفض" preview=sandbox log="sf-button-copy-copy-failed" log_console=true log_open=false}
:::

## متى تستخدم هذا النمط؟

| ماذا نسخ | كيف تعطي |
|:---|:---|
| المفتاح، توكن، معرف طويل في الحقل | زرّ لتفعيل في نهاية الحقل: `sf-button-copy` في خانة `end` لدى `sf-input readonly`، المصدر — `value` مع المفتاح كاملاً. |
| فريق، كسر الرمز | تضيف كتلة التعليمات البرمجية ذات الترويسة زر «نسخ الكود» تلقائيًا. عند إخفاء الترويسة (`data-chrome="none"`)، ضع الزر فوق الكتلة باستخدام `target`. |
| رقم أو رابط في صف الجدول | زر صغير بالقرب من القيمة، المصدر - `value` مع القيمة نفسها |
| عدد قليل من القيم في بطاقة واحدة | كل واحد لديه اسم، كل واحد لديه اسم. |
| عمل في سلسلة من الأزرار أو علامة في الخط | زر (`sf-button`، `sf-button-icon`، `<button>`) مع `data-sf-copy="نص"` أو `data-sf-copy-target="#id"` |
| الرمز في النص الفقرة | لا زر، ولكن نسخ بالضغط - [نسخ الرمز في النص](/ar/guide/functions/actions/code-copy/) |

لا يمكن تزويد العناصر القصيرة في النص – مثل الأرقام أو الأسماء أو الكلمات – بأزرار؛ فهي سهلة التمييز.

## الحالات

عند الضغط على زر النسخ، يظهر النص "تم النسخ" مباشرةً في مكانه، دون ظهور أي رسالة إضافية. إذا لم يتمكن المتصفح من الوصول إلى الحافظة، يقوم الزر بتحديد النص وكتابة الأمر "الضغط عليه" فوقه، كما في مثال "الرفض" السابق. لا حاجة لعرض أي إشعار إضافي. القيمة التي يتم نسخها غالبًا توضع في حقل القراءة فقط مع إجراء النسخ في نهاية الحقل.

:::example {id="recipes/copy/states" label="الحالات" preview=sandbox}
:::

## على الهاتف

في الهاتف، الحقول تمتد بأكملها، الزر الخاص بالنسخ موجود داخل الحقل، والقيم الطويلة يتم اقتطاعها بنقطتين، ولكن يتم نسخها بالكامل. افتح المثال كاملاً واختار عرض الهاتف.

:::example {id="recipes/copy/phone" label="الهاتف" preview=sandbox}
:::

## الكثافة

في قسم الإدارة، النسخ يتم بضغط عالٍ: `data-sf-density="compact"` يتم إزالة الحقل والزر من المرحلة.

:::example {id="recipes/copy/density" label="الكثافة" preview=sandbox}
:::

## المكوّنات المستخدمة

| العنصر | المكوّن | الإعداد |
|:---|:---|:---|
| زر معنى | [زر النسخ](/ar/smart/actions/copy-button/) | `target="#id"` - معنى الحقل أو النص عنصر؛ `value` - النص نفسه |
| اسم الزر | [زر النسخ](/ar/smart/actions/copy-button/) | `label` يقول أن نسخ: "نسخ مفتاح API"، "نسخ رقم الطلب ORD-2026-0042" |
| علامة | [زر النسخ](/ar/smart/actions/copy-button/) | `icon="link"` عند الإشارة، `icon="key"` عند المفتاح؛ وفقا للمستند `content_copy` |
| حقل المفتاح | [حقل نصي](/ar/smart/forms/inputs/) | `readonly`، `default-value`؛ زرار النسخ في خانة `end` مع `value` – يظهر كإجراء في نهاية الحقل، بدون إشارة |
| كتلة التعليمات البرمجية | [إضاءة الرمز](/ar/components/content/highlight/) | `<pre><code data-lang="bash" data-lines>`؛ مع قبعته - زر "نسخ الرمز" في ذلك، مع `data-chrome="none"` - `sf-button-copy target` فوق الكتلة |
| الجدول | [الجدول](/ar/utilities/tables/tables-default-parameters/) | `table` مع `text-1/2`؛ زر `size="1/2"` في الخلية بالقرب من المعنى - خط واحد مع نص الخط |
| الزر العادي | [الأزرار](/ar/smart/actions/buttons/), [الزر مع علامة](/ar/smart/actions/icon-buttons/) | `data-sf-copy="نص"` أو `data-sf-copy-target="#id"`؛ النتيجة - الأحداث `sf:copy-success` و `sf:copy-error` |
| نصيحة عند الرفض | [زر النسخ](/ar/smart/actions/copy-button/) | زر "الآن يقوم بتسليط الضوء على نفسه" ("تم تحديد - اضغط Ctrl+C" (⌘C على Mac))، طالما أن النتيجة لا تزال معروضة. |

## إمكانية الوصول

- يطلق زر النسخ على ما ينسخ: "نسخ مفتاح API".
- يتم الإعلان عن النتيجة: "منسقة"؛ رفض - نص الخطأ.
- يُظهر النص الموجود في هذا الحقل أنه للقراءة فقط، ويتم نسخه بالطريقة المعتادة باستخدام لوحة المفاتيح.
- يتم عرض القيمة المخفية (المفتاح) بواسطة زر بعنوان "إظهار المفتاح".

## طريقة التنفيذ

:::example {id="recipes/copy/do-dont" label="طريقة التنفيذ"}
:::

- يُفيد الاسم بأن عملية النسخ تتم. يقرأ المساعد الشاشة بنفس الطريقة عبر ثلاثة أزرار "نسخ"، ولا يمكن تحديد أي منها سيقوم بالنسخ. في صف الجدول، يظهر رقم الطلب: "نسخ رقم الطلب ORD-2026-0042".
- يتم نسخ القيمة بالكامل. مصدر الزر هو حقل أو النص الكامل، وليس سلسلة مختصرة من الشاشة: "sk_test_51Hq…TqA2" لن تعمل في نظام آخر.
- الكود لا يحتوي على أرقام للأسطر. الأرقام تساعد في القراءة، ولكنها لا تدخل في "النسخ": عند الضغط على زر "الكود"، وعند الضغط على زر "نسخ" مع `target`، يتم نسخ النص الخاص بالكود فقط.
- رفض المتصفح ليس نهاية المطاف. الزر يبرز النص ويعرض ما يجب الضغط عليه، كما يسمع المساعد الصوتي على الشاشة نفس العبارة.

## تعليمات لمساعد الذكاء الاصطناعي

```html
<!-- نمط SIMAI Framework «النسخ»، الإصدار ui-1ed6b6c9a040.
القواعد:
1. ضع sf-button-copy بجانب القيمة. حدّد مصدر النسخ إما عبر target="#id" لقيمة حقل أو نص عنصر، أو عبر value للنص المباشر. استخدم مصدرًا واحدًا فقط.
2. انسخ القيمة كاملة من الحقل أو النص الأصلي حتى عند اختصار العرض على الشاشة.
3. اذكر في label ما سيُنسخ، مثل «نسخ مفتاح API». في صف الجدول أضف معرّف السجل، مثل «نسخ رقم الطلب ORD-2026-0042»، ليتمكن مستخدم قارئ الشاشة من تمييز الأزرار.
4. اعرض المفتاح في sf-input readonly مع default-value. ضع sf-button-copy في slot="end" ومرّر المفتاح الكامل نفسه في value ليظهر الزر في نهاية الحقل من دون خلفية إضافية.
5. استخدم <pre><code data-lang="…" data-lines> للشيفرة والأوامر. تضيف الترويسة زر «نسخ الكود» تلقائيًا. مع data-chrome="none" ضع فوق الكتلة sf-button-copy وحددها عبر target. لا تدخل أرقام الأسطر في الحافظة.
6. في الجدول ضع sf-button-copy بجوار القيمة في الخلية. طابق حجم الزر مع النص: text-1/2 مع size="1/2" وtext-1 مع size="1". للروابط استخدم icon="link".
7. يمكن إعطاء <button> أو sf-button أو sf-button-icon السمة data-sf-copy للنص أو data-sf-copy-target="#id" للمصدر. تحمل sf:copy-success البيانات {text, method} وتحمل sf:copy-error البيانات {code}.
8. عند رفض الإذن بالقيمة "denied"، يحدّد الزر النص تلقائيًا ويعرض اختصار Ctrl+C أو ⌘C على Mac. اكتفِ بهذه الإرشادات. -->
<div data-sf-density="compact">
  <section class="sf-card max-w-g8" aria-labelledby="key-heading">
    <h2 id="key-heading" class="m-0 text-1 weight-medium">مفتاح الوصول إلى API</h2>
    <sf-input label="API-المفتاح" name="api-key" readonly root-class="max-w-sm" default-value="demo-test-key-51Hq7Lr9Xc4Vb1Nm8Pz3TqA2xY6wE0rT8uI3oP5aS7dF">
      <sf-button-copy slot="end" value="demo-test-key-51Hq7Lr9Xc4Vb1Nm8Pz3TqA2xY6wE0rT8uI3oP5aS7dF" label="نسخ API-المفتاح"></sf-button-copy>
    </sf-input>
    <div class="flex flex-wrap items-cross-center gap-1/2">
      <code id="webhook-secret">whsec_Zq41Lk0P</code>
      <sf-button-copy target="#webhook-secret" icon="key" label="نسخ سرّ Webhook"></sf-button-copy>
    </div>
    <div class="flex flex-wrap items-cross-center gap-1/2">
      <code id="order-id">ORD-2026-0042</code>
      <sf-button-icon icon="content_copy" appearance="ghost" scheme="on-surface-variant" label="نسخ رقم الطلب ORD-2026-0042" data-sf-copy-target="#order-id"></sf-button-icon>
    </div>
  </section>
</div>
```

## مواضيع ذات صلة

- [زر النسخ](/ar/smart/actions/copy-button/) - جميع إعدادات الزر
- [نسخ النص](/ar/guide/functions/actions/copy-text/) نسخ من رمزك
- [بطاقة السجل](/ar/recipes/edit/record-card/) - الطريق والمفتاح مع زر النسخ
