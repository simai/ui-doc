---
title: "التخطيط"
description: "رتّب العناصر في صفوف أو أعمدة أو شبكات باستخدام أدوات التخطيط في الترميز."
---

# التخطيط

استخدم أدوات الترميز لترتيب العناصر في صف أو عمود أو شبكة. تتناول الصفحة flexbox والشبكات وحاويات الصفحات والتباعد وإمكانية إظهار العناصر وإخفائها.

## ترتيب أجزاء المكوّن في الترميز

**ينسّق CSS المكوّن أجزاءه، وتحدّد أدوات التخطيط مواضعها.** يوفّر المكوّن اللون والمقاس والحدود وأنصاف أقطار الزوايا. لوضع أجزائه داخل حاوية flex، أضف الأدوات إلى الترميز.

قد يظهر الجزء نفسه في تركيبات مختلفة. يختار منشئ الصفحة الترتيب، ويحدّد المكوّن المظهر.

لا ينتج خطأ عند غياب صنف. ومن دون أصناف الحاوية أو المحاذاة، قد تتجمّع الأجزاء في الزاوية.

```html
<span class="sf-radio-button-box flex">…</span>
<span class="sf-radio-button-box flex content-main-center items-cross-center">…</span>
```

في السطر الأول تقع نقطة زر الاختيار في زاوية الحلقة، وفي الثاني تتوسّطها.

تولّد المكوّنات الذكية ترميزها الخاص (انظر [الترميز والقوالب](/ar/guide/smart-components/markup/)). افحص أصناف التخطيط حيثما تكتب الترميز بنفسك، بما في ذلك قوالب المشروع وأمثلته وصفحاته.

**تلميحات في المصدر.** يسرد تعليق `utility-hint` فوق قاعدة المكوّن في CSS المصدر الأدوات التي يتطلّبها التصميم. يمكنك حذف القيم الافتراضية مثل `flex-row` و`flex-nowrap` و`justify-start`. أدرج `flex` نفسه وأي أصناف لتفعيل التخطيط العمودي أو الالتفاف أو المحاذاة بعيدًا عن البداية. يستخدم التلميح `.items-center` للمحاذاة على المحور المتقاطع. وفي ترميز المكوّن استخدم `items-cross-center` كما في الأمثلة المرجعية. يضبط الصنف `items-center` القيمة `place-items: center` على المحورين.

```css
/* utility-hint: display/flex (.flex) flex-direction/row (.flex-row)
   flex-wrap/nowrap (.flex-nowrap) justify-content/center (.justify-center)
   align-items/center (.items-center) */
.sf-radio-button .sf-radio-button-box { … }
```

**افحص الصفحة المعروضة.** قد تأتي قيم التخطيط من أداة أو CSS المشروع أو تنسيقات مضمّنة أو صنف تعديل للمكوّن. وتُداخل ورقة الأنماط الموزّعة أيضًا `@supports` و`@layer` و`:where()`. يحسم المتصفح القيم النهائية. لفحصها حمّل السكربت من التوثيق:

```html
<script src="/ar/assets/tools/layout-check.js"></script>
```

يمكنك أيضًا لصق محتوى الملف في وحدة تحكم المتصفح. تعرض الأداة نتائج الفحص في وحدة التحكم ويعيد `sfLayoutCheck()` النتائج في مصفوفة. مرّر عنصرًا جذريًا لفحص جزء من الصفحة فقط. يبقي الفحص الصفحة على حالها ولا يرسل بيانات. استخدم السكربت أثناء التطوير واحذفه من نسخ الإنتاج.

تفيد الأداة بحالتين يمكن إثباتهما من الصفحة المعروضة:

- العنصر حاوية لكن محاذاته ما زالت افتراضية، أي إن المحاذاة المطلوبة بحسب التصميم غائبة.
- للعنصر `gap` لكنه ليس حاوية تخطيط، لذلك ليس للفجوة بين أجزائه أثر.

يمكن لصنف تعديل المكوّن توفير التخطيط المطلوب. مثلًا، يضع `sf-menu--horizontal` القائمة في صف. تزيل الأداة أصناف تعديل الجزء مؤقّتًا وتبحث عن تغيّر في القيمة المحسوبة. إذا تغيّرت، فصنف التعديل هو مصدر القيمة. وقد تُحقّق الصفحة التخطيط المطلوب باستخدام `text-align` أو التباعد أو شبكة العنصر الأب. تتجاوز الأداة العناصر المخفية والتسميات التي لا تحتوي على عناصر تابعة.

## صفوف flex وأعمدته

استخدم حاوية flex لترتيب العناصر على محور واحد.

| المهمّة | الأدوات |
|:---|:---|
| تفعيل flexbox | `flex`, `inline-flex` |
| ضبط الاتجاه | `flex-row`, `flex-col`, `flex-row-reverse`, `flex-col-reverse` |
| ضبط الالتفاف | `flex-wrap`, `flex-nowrap`, `flex-wrap-reverse` |
| ضبط الفجوة بين العناصر | `gap-*`, `gap-x-*`, `gap-y-*` |
| المحاذاة على المحور الرئيسي | `justify-start`, `justify-center`, `justify-between`… |
| المحاذاة على المحور المتقاطع | `items-cross-start`, `items-cross-center`, `items-cross-stretch`… |
| المحاذاة على المحورين | `center-center`, `start-center`, `end-end`… |
| ضبط سلوك تغيير مقاس العناصر | `flex-1`, `flex-none`, `grow`, `shrink-none`, `basis-1/3` |
| محاذاة عنصر واحد | `self-cross-center`, `self-main-end` |

```html
<div class="flex items-cross-center content-main-between gap-1">
  <span>العنوان</span>
  <button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
    <span class="sf-button-text-container">الإجراء</span>
  </button>
</div>
```

**المحور الرئيسي والمحور المتقاطع.** يتبع محور `main` اتجاه تدفّق العناصر. ويمتدّ محور `cross` عموديًا عليه. مع `flex-col` يكون المحور الرئيسي رأسيًا، فيوسّط `justify-center` العناصر رأسيًا. تدلّ أسماء مثل `items-cross-*` و`self-cross-*` صراحةً على المحور المتقاطع.

استخدم أدوات `justify-*` للمحاذاة على المحور الرئيسي.

اقرأ اختصارات المحورين مثل `center-center` بترتيب المحور الرئيسي ثم المتقاطع. مثلًا، يحاذي `start-center` العناصر إلى بداية الرئيسي ووسط المتقاطع.

## الشبكة

استخدم الشبكة عندما تحتاج إلى محاذاة العناصر على المحورين.

| المهمّة | الأدوات |
|:---|:---|
| تفعيل الشبكة | `grid`, `inline-grid` |
| ضبط عدد الأعمدة | من `grid-col-1` إلى `grid-col-12`، و`grid-col-none` و`grid-col-subgrid` |
| تحديد موضع عنصر | `col-span-2`, `col-span-full`, `col-start-3`, `row-span-2` |
| ضبط المسارات والتدفّق التلقائيين | `auto-cols-fr`, `auto-rows-min`, `grid-flow-*` |
| ضبط الفجوات | `gap-*`, `col-gap-*`, `row-gap-*` |

ينشئ `grid-col-3` ثلاثة أعمدة متساوية باستخدام `repeat(3, minmax(0, 1fr))`. ولا يستطيع المحتوى دفع عمود ليتجاوز حصّته من العرض. باستخدام `subgrid` يمكن لشبكة متداخلة أن تحاذي أعمدة الشبكة الأم.

```html
<ul class="grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-3">
  <li>…</li>
  <li class="md:col-span-2">…</li>
</ul>
```

## حاوية الصفحة

يملأ `container` العرض المتاح ويضيف حشوة جانبية. يزداد عرضه الأقصى وحشوته الجانبية عند نقاط التوقّف المتتالية. استخدمه لإحاطة المحتوى الرئيسي للصفحة. لتوسيطه أضف `m-inline-auto` لأن الحاوية لا تضبط الهوامش بنفسها.

يملأ صنف مرتبط بنقطة توقّف مثل `sm:container` أو `md:container` العرض المتاح تحت تلك النقطة. وعند بلوغها يُقيَّد عرضه بالدرجة المقابلة ويظلّ مقيّدًا على الشاشات الأعرض.

على الحاسوب، تحدّ الأصناف من `max-container-1` إلى `max-container-8` الموضوعة على عنصر سلف من عرض كل `container` بداخله. تستخدم الحدود درجات سلّم المقاسات من `--sf-h5` إلى `--sf-i4`، فيكفي صنف واحد على الغلاف لضبط عرض المحتوى في قسم كامل.

```html
<body class="max-container-3">
  <main class="container m-inline-auto">…</main>
</body>
```

للتخطيطات الكاملة برأس وأشرطة جانبية ومناطق محتوى، انظر [التخطيطات والتركيب](/ar/guide/layouts/) و[مناطق الصفحة](/ar/guide/layouts/building/slots/#مناطق-الصفحات). وتوفّر أدوات التخطيط العناصر الأساسية لبنائها.

### مثال: رأس الصفحة والمقدمة والبطاقات

يمكنك بناء صفحة بسيطة مباشرةً من الأدوات والمكوّنات القائمة من دون مستند تركيب:

```html
<header class="border-bottom-1 border-outline-variant">
  <div class="container m-inline-auto p-y-2 flex flex-wrap items-cross-center content-main-between gap-2">
    <a href="/">اسم المشروع</a>
    <nav aria-label="القائمة الرئيسية">
      <ul class="list-none m-0 p-0 flex flex-wrap gap-2">
        <li><a href="/catalog/">الكتالوج</a></li>
        <li><a href="/contacts/">تواصل معنا</a></li>
      </ul>
    </nav>
  </div>
</header>

<main class="container m-inline-auto flex flex-col gap-4 p-y-4">
  <section class="flex flex-col gap-2 md:w-2/3">
    <h1 class="sf-h-1 m-0">عنوان المقدّمة</h1>
    <p class="sf-body-large m-0 color-on-surface-variant">جملة واحدة توضّح ما سيجده الزوّار.</p>
    <a href="/start/" class="sf-button sf-button--default sf-button--primary sf-button--size-2 self-cross-start">
      <span class="sf-button-text-container">ابدأ الآن</span>
    </a>
  </section>

  <ul class="list-none m-0 p-0 grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-3">
    <li class="p-2 radius-surface bg-surface-container flex flex-col gap-1">
      <h2 class="sf-h-4 m-0">البطاقة الأولى</h2>
      <p class="m-0 color-on-surface-variant">وصف موجز.</p>
    </li>
    <!-- بقية البطاقات -->
  </ul>
</main>
```

تحيط الحاوية الموسّطة بالمحتوى. ويسمح الرأس للقائمة بالالتفاف على الشاشات الضيّقة. عند `md` تشغل المقدّمة ثلثي العرض المتاح. تتألّف شبكة البطاقات من عمود واحد على الهاتف وعمودين بدءًا من `md` وثلاثة بدءًا من `lg`. تستخدم الحشوة والفجوات سلّم الواجهة وتكبر تلقائيًا على الحاسوب. ينتقل إجراء الدعوة إلى صفحة أخرى، ولذلك يستخدم الترميز رابطًا منسّقًا بأصناف الأزرار. انظر [إمكانية الوصول إلى المكوّنات](/ar/guide/components/surfaces-and-accessibility/).

يتطلّب طيّ القائمة في زر على الشاشات الضيّقة سلوكًا تفاعليًا. استخدم مكوّنًا أو سكربتًا للمشروع مثل [درج](/ar/smart/overlays/drawer/) يحتوي على القائمة.

## التباعد باستخدام `gap` و`space` والهوامش

اختر أداة التباعد بحسب موضع المسافة:

- **`gap-*`** هو الخيار المعتاد في flexbox والشبكة. اضبط `gap-*` أو `gap-x-*` أو `gap-y-*` على الحاوية لتفصل بين أبنائها.
- يعمل **`space-x-*` و`space-y-*`** في التدفّق العادي خارج flexbox والشبكة. ويضيفان هامشًا لكل ابن بعد الأول.
- يضيف **`m-*`** هامشًا على عنصر بعينه إذا كانت المسافة تخصّه.

## الرؤية والطباعة

يحذف `hidden` العنصر من التخطيط، بينما يخفيه `invisible` مع الإبقاء على حيّزه. اجمع أدوات العرض بنقطة توقّف للتحكّم في الرؤية بحسب العرض. مثلًا، يُظهر `hidden lg:block` عنصرًا على الحاسوب فقط.

يخفي `sr-only` العنصر بصريًا ويبقيه متاحًا لقارئات الشاشة. ويُظهره `not-sr-only` مجددًا. للطباعة استخدم `print-hidden` أو `print-block` أو `print-flex`.

**انظر أيضًا:** [بنية المكوّن](/ar/guide/components/what-is/#بنية-المكوّن-الجذر-والأجزاء-والمعدِّلات-والحالات) و[الترميز والقوالب](/ar/guide/smart-components/markup/) و[مناطق الصفحة](/ar/guide/layouts/building/slots/#مناطق-الصفحات).
