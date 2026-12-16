---
title: "الشكل التوضيحي"
description: "اجمع صورة وتعليقًا ومصدرًا في شكل توضيحي."
profile: reference
---

# الشكل التوضيحي

:badge[sf-figure]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

يعرض الشكل صورة أو فيديو أو رسم توضيحي بنسبة عرض إلى ارتفاع تم اختيارها مع تعليق أدناه. استخدمه عندما تحتاج الصورة إلى تعليق توضيحي أو عندما تشارك العناصر الموجودة في مقالة أو معرض نسبة إطار. يستخدم عناصر `figure` و `figcaption` الأصلية وليس لديه JavaScript من تلقاء نفسه.

## مثال

:::example {id="components/figure/overview" label="شكل توضيحي بنسبة 16:9 مع تعليق"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى من الترميز: `<figure class="sf-figure">` يحتوي على إطار `<div class="sf-figure-media">` مع الصورة و `<figcaption class="sf-figure-caption">` اختياري.

- `.sf-figure` يخلق عمود مع وجود فجوة صغيرة بين وسائل الإعلام والتعليق أدناه.
- `.sf-figure-media` هو إطار الوسائط. يقوم بقص محتواه إلى زوايا السطح المستديرة. تملأ عرض `img` أو `video` أو `svg` أو `canvas` أو `iframe` أو `picture` المتداخلة.
- `.sf-figure-caption` هو تعليق اختياري في نص صفحة صغيرة باستخدام دور `--sf-on-surface-variant`. أضف رصيدًا للصور على نفس السطر بعد " — "، على سبيل المثال "المخزن بعد التجديد  —  صورة أليكس باركر".

اضبط `width` و `height` بحيث تحتفظ الصفحة بمساحة للصورة. استخدم `alt` فارغًا للصور الزخرفية.

يستخدم كتلة المحتوى `content.figure` هذا المكوّن (`props.ratio`: `auto`، `1/1`، `4/3`، `3/2`، `16/9`، `21/9` ؛ `props.fit`: `cover` أو `contain`). يستخدم `content.media` أيضًا للصور. انظر [كتل المحتوى](/ar/guide/layouts/content-and-data/content-types/).

## الأشكال المتاحة

### نسبة العرض إلى الارتفاع وملاءمة الصورة

`sf-figure--ratio-1x1`, `sf-figure--contain` • [المرجع](#الأصناف)

مع عدم وجود مجموعة نسبة، يتبع الإطار نسبة العرض إلى الارتفاع في الوسائط. استخدم `sf-figure--ratio-1x1` أو `-4x3` أو `-3x2` أو `-16x9` أو `-21x9` لنسبة ثابتة. تملأ الوسائط الإطار والمحاصيل عند الحواف. مع `sf-figure--contain`، تظل الصورة بأكملها مرئية والمنطقة المتبقية تأخذ ملء الإطار (`--sf-surface-container`). استخدمه للحفاظ على شعار أو رسم تخطيطي سليم.

:::example {id="components/figure/ratios" label="صورة واحدة بخمس نسب للعرض إلى الارتفاع"}
:::

:::example {id="components/figure/contain" label="ملاءمة الصورة باستخدام cover وcontain"}
:::

### تسمية فوق الصورة

`sf-figure--caption-over`, `sf-figure--caption-plate` • [المرجع](#الأصناف)

افتراضيا التسمية التوضيحية يجلس تحت الصورة. لتراكب, `sf-figure--caption-over` يضع النص الأبيض على طول الحافة السفلية على التدرج الداكن الذي يتلاشى صعودا. استخدام `sf-figure--caption-plate` لشريط مظلم الصلبة وراء التسمية التوضيحية طويلة أو أكثر من صورة مشغول. كلا الخيارين الحفاظ على 4.5: 1 التباين على الضوء والصور الداكنة في أي موضوع. إذا كان التسمية التوضيحية أطول من الصورة, الرقم يتوسع لاحتوائه.

:::example {id="components/figure/caption-over" label="تعليق فوق الصورة"}
:::

### تعليق مع ذكر المصدر

:::example {id="components/figure/author" label="تعليق مع ذكر مصدر الصورة"}
:::

### بلا صورة

`sf-figure--expressive` • [المرجع](#الأصناف)

يستخدم إطار الوسائط الفارغة ملء `--sf-surface-container` صلب كعنصر نائب. على المستوى الزخرفي (`sf-figure--expressive` على الشكل أو `data-sf-style="expressive"` على جذر الصفحة أو الحاوية)، يصبح العنصر النائب غطاءً ذو تدرج قطري بين النغمات المجاورة. يستخدم اللون الذي حدده `sf-hue-<name>` على الشكل أو الجد، ويعود إلى اللون الأساسي. المستوى الافتراضي، `data-sf-style="strict"`، يحتفظ بالملء الصلب.

:::example {id="components/figure/placeholder" label="عنصر نائب وغلاف بلا صورة"}
:::

### البلاطة

`sf-figure--tile`, `sf-figure--ratio-auto` • [المرجع](#الأصناف)

الاستخدام `sf-figure--tile` لبلاط صورة في معرض أو قائمة تحميل أو معاينة دردشة. تشترك البلاط بنسبة 1: 1 ما لم تحدد صنف نسبة أخرى. استخدم `sf-figure--ratio-auto` للحفاظ على نسبة كل صورة الخاصة. يحتفظ البلاط بشكله وملءه ونصف قطره من الطلاء الأول بحيث يتم تحميل الصور دون تغيير التخطيط. `sf-figure-grid` يناسب العديد من الأعمدة كما يسمح الحد الأدنى لحجم البلاط. الافتراضي هو 160 بكسل مع عمودين على الأقل. `sf-figure-grid--s` يستخدم 96 بكسل وثلاثة أعمدة، و `sf-figure-grid--l` يستخدم 240 بكسل وواحد. الفجوة هي 8 بكسل.

:::example {id="components/figure/tiles" label="بلاطات في شبكة"}
:::

## إمكانية الوصول

`figure` و `figcaption` ترميز الأصلي يربط التسمية التوضيحية مع الصورة. في وضع الألوان القسري يستخدم حدود الإطار `CanvasText`.
## الأصناف

| البند | الأصناف |
|:---|:---|
| بلوك | `sf-figure` |
| أجزاء | `sf-figure-caption`, `sf-figure-grid`, `sf-figure-grid--l`, `sf-figure-grid--masonry`, `sf-figure-grid--s`, `sf-figure-grid--selecting`, `sf-figure-media`, `sf-figure-pick` |
| المعدّلات | `sf-figure--caption-over`, `sf-figure--caption-plate`, `sf-figure--contain`, `sf-figure--expressive`, `sf-figure--ratio-16x9`, `sf-figure--ratio-1x1`, `sf-figure--ratio-21x9`, `sf-figure--ratio-3x2`, `sf-figure--ratio-3x4`, `sf-figure--ratio-4x3`, `sf-figure--ratio-auto`, `sf-figure--selected`, `sf-figure--tile` |

هذه الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات هي واجهة التصميم العامة للمكون. تتطلب إعادة التسمية والإزالة إشعارًا مسبقًا في سجل التغيير، تمامًا مثل تغييرات السمة. يتركها Framework غير محددة، حتى تتمكن من تحديدها على المكوّن (`.sf-figure`) أو أي سلف. أنها نمط حالة الراحة. تحوم، والتركيز، والضغط، والمعاقين، وأنماط الخطأ الأسبقية للحفاظ على تلك الحالات مرئية.

| المتغيّر | الوصف | افتراضي |
|:---|:---|:---|
| `--sf-figure-background-color` | ملء كتلة الوسائط، مرئية حول صورة أو فيديو مضمن. | `var(--sf-surface-container)` |
| `--sf-figure-border-color` | إطار الوسائط لون الحدود. | `var(--sf-outline-variant)` |
| `--sf-figure-border-width` | عرض إطار الوسائط الحدود. لا تظهر الحدود حتى يتم تعيين العرض. | `var(--sf-0)` |
| `--sf-figure-radius` | إطار الإعلام نصف قطر الزاوية. | `var(--sf-radius--surface)` |
| `--sf-figure-caption-color` | لون التعليق. | `var(--sf-on-surface-variant)` |
| `--sf-figure-gap` | الفجوة بين الوسائط والتعليق: 8 في جميع العروض، أو 4 في الكثافة المدمجة. | `var(--sf-space-1\/3)` |

```css
.sf-figure {
  --sf-figure-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تحددها والأجزاء المكوّنة تقرأها. قد تتغير أسماءها وتنفيذها مع أي إصدار، لذا اتركها غير محددة في رمز المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-figure`). فقط المُعدِّلات تحدد المتغيرات التي ليس لها افتراضي.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-figure--on` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-figure-media:not(:has(> :is(img, video, svg, canvas, iframe, picture)))`: `var(--sf-style--expressive, 0)` | `background-size` |
| `--sf-figure--ramp` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-figure.sf-figure--caption-over > .sf-figure-caption`: `calc(var(--sf-space-4) * 4)` | `padding-top`, `padding-block-start`, `background-image` |
| `--sf-figure--ratio` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-figure--ratio-1x1`: `1 / 1` | `aspect-ratio` |
| `--sf-figure-grid--columns` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-figure-grid`: `2` | `grid-template-columns` |
| `--sf-figure-grid--gap` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-figure-grid`: `var(--sf-space-1/3)` | `grid-template-columns`, `grid-gap`, `gap` |
| `--sf-figure-grid--tile` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-figure-grid`: `var(--sf-f0)` | `grid-template-columns` |
