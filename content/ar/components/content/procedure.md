---
title: "خطوات الإجراء"
description: "اعرض الخطوات المتتابعة لإجراء ما بعلامات تصل بينها."
profile: reference
---

# خطوات الإجراء

:badge[sf-procedure]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

يعرض الإجراء سلسلة من الإجراءات من أعلى إلى أسفل، مثل التثبيت أو التكوين أو الترحيل. يمكن أن تحتوي كل خطوة على فقرات أو قوائم أو رمز أو محتوى آخر. تتوافق علامة الأرقام الدائرية مع السطر الأول من كل خطوة، مع خط يربطها بالعلامة التالية. يوفر عداد CSS الأرقام ويرسم عنصر زائف الخط. لا يلزم وجود JavaScript.

## مثال

:::example {id="components/procedure/overview" label="خطوات تتضمّن خطوة مكتملة"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى من الترميز: `<ol class="sf-procedure">` يحتوي على `<li class="sf-procedure-step">` لكل خطوة مع `sf-procedure-title` و `sf-procedure-content`.

- استخدم `.sf-procedure` على `ol` الأصلي. يزيل المكوّن علامات القائمة الافتراضية وأرقام الخطوات من 1.
- استخدم `.sf-procedure-step` على `li` الأصلي لكل خطوة. تقع العلامة في العمود الأول ويشغل العنوان والمحتوى الثاني.
- `.sf-procedure-title` هو عنوان قصير اختياري متمركز بجانب العلامة. بدونه، يظهر السطر الأول من المحتوى بجوار العلامة.
- يقوم `.sf-procedure-content` بتكديس محتوى الخطوة في عمود واحد مع تباعد النص وإعادة تعيين هوامش الحظر.

يصل خط الاتصال إلى بداية الخطوة التالية، مع الحفاظ على علامات متصلة عند أي ارتفاع خطوة.

لإظهار الشاشة التي وصل إليها المستخدم في سير العمل، استخدم [`sf-steps`](/ar/components/navigation/step/). يقدم الإجراء تعليمات قابلة للقراءة. يبدو رقمه مثل علامة `sf-steps`: دائرة جوفاء تصل إلى خط نصي (24 بكسل، أو 20 على الهواتف وفي المناطق المدمجة).

يستخدم كتلة المحتوى `content.steps` هذا المكوّن. يشير `props.current` إلى الخطوات السابقة على أنها كاملة والخطوة المحددة على أنها حالية. اضبط `props.layout` على `timeline` أو `list`. انظر [كتل المحتوى](/ar/guide/layouts/content-and-data/content-types/).

## الأشكال المتاحة

### بلا خطّ رابط

`sf-procedure--list` • [المرجع](#الأصناف)

استخدم `sf-procedure--list` لإزالة خط الاتصال في قائمة قصيرة.

:::example {id="components/procedure/list" label="قائمة خطوات قصيرة"}
:::

## الحالات

يمكن للإجراء تتبع مكان القارئ. استخدم `sf-procedure-step--complete` لملء علامة الخطوة المكتملة باللون الأساسي و `sf-procedure-step--current` لتحديد الخطوة الحالية. بدون هذه الأصناف تكون جميع العلامات محايدة.

:::example {id="components/procedure/states" label="خطوات مكتملة وحالية وقادمة"}
:::

## إمكانية الوصول

ضع علامة أيضًا على الخطوة الحالية باستخدام `aria-current="step"` حتى تتمكن قارئات الشاشة من التعرف عليها. في وضع الألوان القسري، تستخدم الخطوط العريضة للعلامة وخط الاتصال `CanvasText`.
## الأصناف

| البند | الأصناف |
|:---|:---|
| بلوك | `sf-procedure` |
| أجزاء | `sf-procedure-content`, `sf-procedure-step`, `sf-procedure-step--complete`, `sf-procedure-step--current`, `sf-procedure-title` |
| المعدّلات | `sf-procedure--list` |

هذه الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات هي واجهة التصميم العامة للمكون. تتطلب إعادة التسمية والإزالة إشعارًا مسبقًا في سجل التغيير، تمامًا مثل تغييرات السمة. يتركها Framework غير محددة، حتى تتمكن من تحديدها على المكوّن (`.sf-procedure`) أو أي سلف. أنها نمط حالة الراحة. تحوم، والتركيز، والضغط، والمعاقين، وأنماط الخطأ الأسبقية للحفاظ على تلك الحالات مرئية.

| المتغيّر | الوصف | افتراضي |
|:---|:---|:---|
| `--sf-procedure-marker-background-color` | ملء علامة الخطوة. الافتراضي هو دائرة غير مملوءة مثل علامة خطوات sf. الخطوات المكتملة والحالية لها حشواتها الخاصة. يبقى اسم --sf-procedure-marker-background متاحًا كخلفية احتياطية حتى 2027-01-01. | `transparent` |
| `--sf-procedure-marker-color` | الرقم في علامة خطوة قادمة، بنفس لون نص التلميح كعلامة خطوات sf. الخطوة المكتملة تظهر علامة الاختيار. تعرض الخطوة الحالية رقمها باللون الأساسي. | `var(--sf-on-surface-variant)` |
| `--sf-procedure-line-color` | لون الخط إلى العلامة التالية. | `var(--sf-outline-variant)` |
| `--sf-procedure-line-width` | عرض الخط الفاصل بين العلامات. | `var(--sf-px)` |
| `--sf-procedure-gap` | الفجوة بين الخطوات. | `var(--sf-content--space-related)` |
| `--sf-procedure-indent` | الفجوة بين علامة ومحتوى الخطوة: 12 في جميع العرض والكثافة، ومطابقة الفجوة بين علامة والتسمية في خطوات sf. | `calc(var(--sf-a8) + var(--sf-procedure--ring) * 2)` |

```css
.sf-procedure {
  --sf-procedure-marker-background-color: transparent;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تحددها والأجزاء المكوّنة تقرأها. قد تتغير أسماءها وتنفيذها مع أي إصدار، لذا اتركها غير محددة في رمز المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-procedure`). فقط المُعدِّلات تحدد المتغيرات التي ليس لها افتراضي.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-procedure--check` | `var(--sf-px)` | `background-image` |
| `--sf-procedure--gap` | `var(--sf-procedure-gap, var(--sf-content--space-related))` | `gap`, `bottom`, `inset-block-end` |
| `--sf-procedure--line-width` | `var(--sf-procedure-line-width, var(--sf-px))` | `inset-inline-start`, `width`, `inline-size` |
| `--sf-procedure--marker-size` | `var(--sf-text-height-1)` | `grid-template-columns`, `width`, `inline-size`, `height`, `block-size`, `top`, `inset-block-start`, `inset-inline-start`, `min-height`, `min-block-size`, `padding-top`, `padding-block-start` |
| `--sf-procedure--ring` | `calc(var(--sf-px) * 2)` | `grid-column-gap`, `-moz-column-gap`, `column-gap`, `outline`, `outline-offset`, `top`, `inset-block-start`, `bottom`, `inset-block-end` |
