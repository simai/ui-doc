---
title: "لوحة ملخص بمؤشرات"
description: "ابدأ لوحة الإدارة بما يحتاج إلى انتباه، ثم اعرض ثلاثة أو أربعة مؤشرات مع المقارنة، واختم بأحدث الأحداث."
---

# لوحة ملخص بمؤشرات

تجيب الصفحة الأولى للقسم أو لوحة الإدارة عن سؤالين بالترتيب: ما الذي يحتاج إلى تدخل؟ وكيف يسير العمل؟ اعرض قائمة بما يحتاج إلى انتباه في الأعلى وأخفها إذا كانت خالية. يليها ثلاث أو أربع بطاقات للمؤشرات الرئيسية مع مقارنة بالفترة السابقة. لوّن البطاقة عند تجاوز حدّها فقط، وضع أحدث الأحداث في الأسفل.

## مثال

اضغط على "متابعة" - سيتم إزالة المشكلة من القائمة. خيارات "فتح نسخ" و "فتح" ستؤدي إلى تقاريرها الخاصة: مثال، يقوم المستخدم بالنقر للانتقال إلى سجل الحساب.

:::example {id="recipes/dashboard/overview" label="مراجعة المتجر" preview=sandbox log="sf-list-attention-apply" log_console=true log_open=false}
:::

## متى تستخدم هذا النمط؟

- القسم الذي تذهب إليه كل يوم للتحقق مما إذا كان كل شيء على ما يرام.
- الأرقام التي تتبعها قليلا - إلى أربعة في صف.

إذا احتاج الشخص إلى رؤية أن الفحص قد تم، فيجب وضع القائمة التالية: `empty="line"`، ببساطة، يمكنه عرض سطر واحد "كل شيء على ما يرام".

التقرير الذي يقارن بين العديد من الأرقام خلال فترة معين، هو عبارة عن جدول أو رسم بياني، وليس مجرد مربعات. تفاصيل إحدى السجلات مذكورة في [بطاقة السجل](/ar/recipes/edit/record-card/).

## الحالات

فيما طال تحميل البيانات، تظل البلاطات في مكانها. يظهر الرقم "صفر"، حيث تبدو البلاطة الفارغة وكأنها معطلة. عندما لا يتطلب الأمر أي اهتمام، لا تشغل علامة "يتطلب اهتمام"، بل تظهر على كامل الشاشة. إذا لم يتم تحميل الملخص، فستظهر إشعار واحد على الشاشة بأكملها، وليس خطأ في كل بلاطة.

:::example {id="recipes/dashboard/states" label="الحالات" preview=sandbox}
:::

## على الهاتف

على الشاشة، تظهر البلاطات بشكلين في كل صف، مع عبارة "يتطلب الانتباه" فوقها، والأحداث أسفلها. افتح المثال كاملاً وشاهد عرض مطابق لعرض الهاتف.

:::example {id="recipes/dashboard/phone" label="الهاتف" preview=sandbox}
:::

## الكثافة

عرض في لوحة التحكم - بتركيز مضغوط: `data-sf-density="compact"` يزيل الأدوات، وأرقام وصفوف الأحداث في كل خطوة.

:::example {id="recipes/dashboard/density" label="الكثافة" preview=sandbox}
:::

## المكوّنات المستخدمة

| العنصر | المكوّن | الإعداد |
|:---|:---|:---|
| العنوان | [ترويسة الصفحة](/ar/smart/composite/page-header/) | `heading="نظرة عامة"` والمسار إلى ما تُعرض نظرته العامة |
| مشكلات | [يتطلب الانتباه](/ar/smart/feedback/list-attention/) | على الصفحة كما هي، وليس في خانة: القائمة الفارغة لا تشغل مساحة؛ للمشكلة `status`، `title`، مشكلة واحدة `action` |
| الأرقام | [شاشة المؤشر](/ar/smart/content/tile-metric/) | في `div.sf-tile-metric-grid`، عرض العمود — `--sf-tile-metric-min-width` (هنا `var(--sf-f6)`: أربع قطع تتوضع في مجموعتين، وليس ثلاث مجموعات); `previous` و `period-text` - مقارنة؛ `max`، `warning-at`، `error-at` - حدّ؛ `href` - تقرير. |
| الأحداث | [كرونولوجيا](/ar/smart/content/list-timeline/) في [بطاقة](/ar/components/content/card/) | `size="1/2"` `density="compact"` `group="none"` |

## إمكانية الوصول

- الرابط "الرابط" يشير إلى قسم مفصل. اسمه هو "طلبات، 214، انخفضت بنسبة 9% مقارنةً بالأسبوع الماضي".
- وضّح اتجاه التغيّر بالكلمات إلى جانب اللون والسهم.
- "يجب الانتباه" - قائمة مع الاسم؛ زر في الخط يسمى العمل.
- الطريق المفاتيح: "يجب الاهتمام" → لوحات حسب الترتيب → الأحداث.

## طريقة التنفيذ

:::example {id="recipes/dashboard/do-dont" label="طريقة التنفيذ"}
:::

- اللون هو إشارة. تتغير الألوان تلقائيًا عندما يتجاوز العدد حدًا معينًا (`warning-at`، `error-at`).  تظهر الألوان الخضراء مع عبارة "كل شيء على ما يرام" على كل رقم، مما يدفع المستخدمين إلى التركيز على اللون.
- **الرقم مع المقارنة.** "214 طلب" لا يقول شيئا، "214، 9٪ أقل من الأسبوع الماضي" - يقول. `better="down"`.
- المشكلات – في قائمة واحدة. مشكلتان أو ثلاث – عبارات في قائمة "يتطلب اهتمام"، والمشكلات الخطيرة في المقدمة.  شريط ملون متراص فوق الشاشة يحرك كل المشكلات إلى الأسفل، وكل مشكلة جديدة تحرك الشاشة مرة أخرى.
- لا يزيد عن أربع قطع في الصف. اليوم الخامس ليس مهمًا – بل يجب أن يظهر في التقرير.

## تعليمات لمساعد الذكاء الاصطناعي

```html
<!-- نمط SIMAI Framework «لوحة ملخص بمؤشرات»، الإصدار ui-1ed6b6c9a040.
القواعد:
1. رتّب الصفحة هكذا: sf-header-page ثم sf-list-attention ثم صف بطاقات المؤشرات وأخيرًا الأحداث الحديثة.
2. ضع sf-list-attention مباشرة في الصفحة دون بطاقة مستقلة. يختفي إن لم توجد مشكلات. حدّد لكل مشكلة status بالقيمة error أو warning أو info، وtitle وإجراءً واحدًا action: {label, href} أو {label, event}.
3. ضع حتى أربع بطاقات sf-tile-metric في div.sf-tile-metric-grid. استخدم --sf-tile-metric-min-width: var(--sf-f6) لتفادي تقسيم الأربع إلى ثلاث وواحدة. زوّد كل بطاقة بـ previous وperiod-text، وللحدود استخدم max وwarning-at وerror-at. اختر better="down" إذا كان الارتفاع سلبيًا. عند تعيين status يدويًا اشرح المشكلة في hint. وجّه href إلى التقرير.
4. اعرض الأحداث عبر sf-list-timeline size="1/2" density="compact" group="none" داخل section.sf-card عنوانها h2 class="m-0 text-1 weight-medium".
5. اجمع المشكلات في القائمة وتجنّب تكديس sf-alert أعلى الشاشة أو تلوين جميع المؤشرات بالأخضر. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="نظرة عامة"></sf-header-page>
    <sf-list-attention label="يتطلب الانتباه">
      <script type="application/json" data-sf-settings>{"items": [
        {"id": "backup", "status": "error", "title": "تعذّر إنشاء النسخة الاحتياطية", "text": "اليوم, 04:00 · لا توجد مساحة متاحة على القرص", "action": {"label": "فتح النسخ الاحتياطية", "href": "/backups/"}}
      ]}</script>
    </sf-list-attention>
    <div class="sf-tile-metric-grid" style="--sf-tile-metric-min-width: var(--sf-f6)">
      <sf-tile-metric label="الزوار" value="12480" previous="11020" format="integer" period-text="مقارنة بالأسبوع الماضي" href="/reports/visitors/"></sf-tile-metric>
      <sf-tile-metric label="الطلبات" value="214" previous="236" format="integer" period-text="مقارنة بالأسبوع الماضي" href="/reports/orders/"></sf-tile-metric>
      <sf-tile-metric label="الإيرادات" value="1284000" previous="1190000" format="currency-SAR" period-text="مقارنة بالأسبوع الماضي" href="/reports/revenue/"></sf-tile-metric>
      <sf-tile-metric label="القرص" value="91" max="100" format="integer" unit="غيغابايت" warning-at="80" error-at="95" hint="المساحة غير كافية للنسخ الاحتياطية" href="/disk/"></sf-tile-metric>
    </div>
    <section class="sf-card" aria-labelledby="overview-events">
      <h2 id="overview-events" class="m-0 text-1 weight-medium">أحدث الأحداث</h2>
      <sf-list-timeline size="1/2" density="compact" group="none" label="أحدث الأحداث">
        <script type="application/json" data-sf-settings>{"items": [
          {"id": "e1", "time": "2026-11-10T11:42:00+03:00", "title": "طلب جديد 1042", "text": "3٬490 ر.س."}
        ]}</script>
      </sf-list-timeline>
    </section>
  </div>
</div>
```

## مواضيع ذات صلة

- [بطاقة السجل](/ar/recipes/edit/record-card/)
- [قائمة الإشعارات](/ar/recipes/notify/notifications/) الأحداث التي تستهدف الشخص
