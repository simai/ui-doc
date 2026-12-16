---
title: "الخطوات"
description: "بيّن الخطوات المنجزة والحالية والقادمة في إجراء متتابع."
profile: reference
---

# الخطوات

:badge[sf-steps]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

تُظهر الخطوات تقدم المستخدم من خلال الخروج أو النشر أو الإعداد أو أي عملية أخرى عن طريق وضع علامات على المراحل المكتملة والحالية والقادمة. استخدمها لثلاث مراحل أو أكثر في ترتيب ثابت. استخدم [الألسنة](/ar/components/navigation/tabs/) للأقسام دون طلب مطلوب. للحصول على تعليمات مرقمة مثل "1. افتح الإعدادات، 2. انقر فوق..."، استخدم [الإجراء](/ar/components/content/procedure/). تشبه أرقامها علامات الخطوات دون الحاجة إلى ترميز `sf-steps`.

## مثال

:::example {id="components/step/overview" label="خطوات إتمام الطلب"}
:::

## بنية HTML

يقوم [مكون ذكي `sf-steps`](/ar/smart/navigation/steps/) بتمرير الخطوات. يمكن للخادم إنشاء نفس الترميز المستند إلى الصنف. ضمن `sf-steps`، تحتوي قائمة `ol.sf-steps-container` على عناصر `li.sf-step`. يحتوي كل `sf-step-body` على `sf-step-marker` و `sf-step-content` مع تسمية `sf-step-container`.

- اضبط نمط العلامة (`sf-steps--marker-number` أو `sf-steps--marker-dot`) والتخطيط (`sf-steps--layout-row` أو `-column` أو `-count`) على جذر `sf-steps`.
- استخدم `ol` مع `role="list"` و `aria-label` الذي يسمي العملية.
- كل خطوة تحمل صنف `sf-step--state-<state>`. أضف `sf-step--passed` إلى الخطوات قبل الخطوة الحالية لتلوين الموصلات الصادرة. أعط الخطوة الحالية `aria-current="step"`.
- كل خطوة ترسم موصلها الخاص. فواصل منفصلة غير ضرورية.
- علامة علامة الديكور مع `aria-hidden="true"` وتكرار الدولة كنص `sr-only` داخل التسمية.

## الأشكال المتاحة

### حالة الخطوة

`sf-step--state-done`, `-current`, `-ahead`, `-error`, `-skipped`, `-running` • [المرجع](#الأصناف)

تميز أشكال العلامات الحالات حتى بدون لون. تستخدم الخطوات المكتملة علامة الاختيار مملوءة، والخطوة الحالية علامة مملوءة مع حلقة منفصلة، والخطوات القادمة مخططًا فارغًا، وأخطاء علامة تعجب في لون الخطأ، وتخطي خطوات مخطط متقطع. يرسم المكوّن الذكي مؤشر تحميل داخل العلامة لخطوة تشغيل. يربط خط ملون أولي 2 بكسل الخطوات حتى الخط الحالي، متبوعًا بخط رفيع.

:::example {id="components/step/stages" label="خطوات مكتملة ومتخطّاة وخاطئة وحالية وقادمة"}
:::

### العلامة

`sf-steps--marker-number`, `sf-steps--marker-dot` • [المرجع](#الأصناف)

يتم ترقيم الخطوات افتراضيًا. استخدم النقاط لعرض حالة بسيطة أو بطاقة مدمجة. يستخدمون نفس الحالات المملوءة والمرنة والموضحة.

:::example {id="components/step/markers" label="أرقام ونقاط"}
:::

### التخطيط

`sf-steps--layout-row`, `sf-steps--layout-column`, `sf-steps--layout-count` • [المرجع](#الأصناف)

استخدم صفًا لثلاث إلى ست خطوات قصيرة. يضيف تخطيط العمود سطر `sf-step-text` أسفل التسمية للحصول على تاريخ أو وقت أو تفسير خطأ. في المساحات الضيقة، يظهر تخطيط العد "الخطوة 2 من 5  —  الشحن" فوق شريط التقدم. يحدد المكوّن الذكي التخطيط حسب العرض مع `layout="auto"`.

:::example {id="components/step/state-current" label="عمود ذو سطر ثانٍ"}
:::

في تخطيط العد، يحتوي الجذر على `sf-steps-count` أعلى قائمة الخطوات المخفية. يعرض `sf-steps-count-line` الخاص به الموضع ("الخطوة 2 من 4  — ") وعلامة الخطوة الحالية. أدناه هو حجم 1/3 [شريط التقدم](/ar/components/feedback/progress-bar/).

:::example {id="components/step/count" label="الخطوة الثانية من أربع"}
:::

### الحجم

`sf-steps--size-1/2`, `sf-step--size-1/2` • [المرجع](#الأصناف)

الحجم 1 هو الافتراضي ويستخدم علامة 24 بكسل. استخدم `1/2` للوحة ضيقة أو واجهة كثيفة، مع علامة 20 بكسل ونص أصغر. تتطابق العلامات مع ارتفاع الخط لحجمها، لذا يستخدم الحجم 1 أيضًا علامة 20 بكسل بكثافة مدمجة وعلى الهواتف. تطبيق الطبقة على كل من الجذر وكل خطوة.

:::example {id="components/step/sizes" label="المقاسان 1/2 و1"}
:::

## الحالات

### معطّل

استخدم `sf-step--disabled` لتعتيم الخطوة وإضافة `aria-disabled="true"`.

:::example {id="components/step/state-disabled" label="خطوات معطّلة"}
:::

### العودة إلى خطوة

الخطوة التي يمكن للمستخدمين إعادة النظر فيها هي `button.sf-step-body.sf-step-control` الأصلي. يسلط الضوء على التمرير ويتلقى حلقة تركيز لوحة المفاتيح. حافظ على الخطوة الحالية كمحتوى عادي.

:::example {id="components/step/state-focus" label="خطوة مكتملة تعمل كزرّ"}
:::

## إمكانية الوصول

- استخدم قائمة `ol` مرتبة مع `aria-label` وحدد الخطوة الحالية باستخدام `aria-current="step"`.
- تضمين الحالة كنص `sr-only` داخل التسمية بحيث يكون متاحًا بشكل مستقل عن شكل العلامة.
- حافظ على عنوان الشاشة وأزرار Back and Next بجانب الخطوات.
- يدعم المكوّن الذكي `sf-steps` اختيار لوحة المفاتيح ويرسل `sf-steps-change`.

## الأصناف

**`sf-steps`**

| العنصر | الأصناف |
|:---|:---|
| بلوك | `sf-steps` |
| أجزاء | `sf-steps-container`, `sf-steps-count`, `sf-steps-count-label`, `sf-steps-count-line`, `sf-steps-count-position` |
| المعدّلات | `sf-steps--auto`, `sf-steps--layout-column`, `sf-steps--layout-count`, `sf-steps--layout-row`, `sf-steps--marker-dot`, `sf-steps--marker-number` |
| الأحجام والأحجام | `sf-steps--size-1`, `sf-steps--size-1/2` |

**`sf-step`**

| العنصر | الأصناف |
|:---|:---|
| بلوك | `sf-step` |
| أجزاء | `sf-step-body`, `sf-step-container`, `sf-step-content`, `sf-step-control`, `sf-step-marker`, `sf-step-text` |
| المعدّلات | `sf-step--disabled`, `sf-step--passed`, `sf-step--state-ahead`, `sf-step--state-current`, `sf-step--state-done`, `sf-step--state-error`, `sf-step--state-running`, `sf-step--state-skipped` |
| الأحجام والأحجام | `sf-step--size-1`, `sf-step--size-1/2` |

تأتي قوائم الأصناف والمتغيرات من ورقة أنماط الإصدار ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات العامة لها أسماء مستقرة. تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير، تمامًا كما هو الحال بالنسبة للسمة. يتركها Framework غير محدد، حتى تتمكن من تعيينها على المكوّن (`.sf-steps`) أو أي سلف. يتحكمون في مظهر الراحة. تحوم، والتركيز، والضغط، والمعاقين، وأنماط الخطأ الأسبقية بحيث تظل تلك الحالات مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-steps-gap` | الفجوة بين الخطوات في صف واحد. يتوقف الموصل هذا بعيدًا قبل العلامة التالية، ويطابق الفجوة بعد تسمية الخطوة. | `var(--sf-space-1\/3)` |
| `--sf-steps-separator-color` | رابط بين الخطوات بعد الحالي واحد. | `var(--sf-outline-variant)` |
| `--sf-steps-step-color` | تسمية ولون رقم للخطوات القادمة أو تخطي. | `var(--sf-on-surface-variant)` |
| `--sf-steps-step-border-color` | مخطط لعلامة فارغة لخطوة قادمة أو تخطيها. | `var(--sf-outline)` |
| `--sf-steps-step-radius` | نصف قطر زاوية علامة الخطوة. | `var(--sf-radius-circle)` |
| `--sf-steps-current-border-color` | حلقة علامة الخطوة الحالية (2 بكسل مع فجوة 2 بكسل). | `var(--sf-steps-completed-icon-color, var(--sf-primary))` |
| `--sf-steps-completed-icon-color` | لون التقدم للعلامات المكتملة والحالية والموصل حتى الخطوة الحالية. | `var(--sf-primary)` |

```css
.sf-steps {
  --sf-steps-step-radius: 0;
}
```

### التنفيذ

المتغيرات المتبقية داخلية. المُعدِّلات تحددها والأجزاء المكوّنة تقرأها. تجنب تعيينها في أنماط المشروع لأن أسماءها وسلوكها يمكن أن تتغير في أي إصدار. تأتي الإعدادات الافتراضية من القاعدة الأساسية (`.sf-steps`، `.sf-step`). فقط المُعدِّلات تحدد المتغيرات دون الافتراضيات.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:---|:---|:---|
| `--sf-step--dot` | `var(--sf-a8)` | `width`, `inline-size`, `height`, `block-size`, `--sf-step--marker-reach` |
| `--sf-step--font-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-step--icon` | `var(--sf-text-height-1/2)` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-step--line-height` | `var(--sf-text-height-1)` | `line-height`, `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block`, `top`, `inset-block-start`, `bottom`, `inset-block-end` |
| `--sf-step--marker` | `var(--sf-text-height-1)` | `width`, `inline-size`, `height`, `block-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `grid-template-columns`, `margin-top`, `margin-bottom`, `margin-block`, `top`, `inset-block-start`, `bottom`, `inset-block-end`, `inset-inline-start`, `--sf-step--marker-reach` |
| `--sf-step--marker-reach` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-steps--marker-number .sf-step`: `var(--sf-step--marker)` | `top`, `inset-block-start`, `bottom`, `inset-block-end` |
| `--sf-step--progress` | `var(--sf-steps-completed-icon-color, var(--sf-primary))` | `outline`, `border-color`, `background-color`, `color`, `--sf-icon--color` |
| `--sf-step--ring` | `calc(var(--sf-px) * 2)` | `gap`, `outline`, `outline-offset`, `border-width`, `padding-top`, `padding-bottom`, `padding-block`, `--sf-step--marker-reach` |
| `--sf-step--small-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-step--small-size` | `var(--sf-text-size-1/2)` | `font-size` |

## انظر أيضًا

- [علامات التبويب](/ar/components/navigation/tabs/)
- [خطوات المكوّن الذكي](/ar/smart/navigation/steps/)
