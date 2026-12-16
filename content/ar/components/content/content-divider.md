---
title: "الفاصل"
description: "افصل أجزاء الواجهة بخطّ أفقي أو عمودي، مع تسمية أو زرّ عند الحاجة."
profile: reference
---

# الفاصل

:badge[sf-divider]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

يفصل المقسم المحتوى أو الإجراءات المجاورة مع سطر. استخدم `<hr>` لحدود بسيطة بين الأقسام. استخدم هذا المكوّن لمقسم عمودي أو خط به زر أو تسمية، مثل "أو" أو اسم المقطع.

## مثال

:::example {id="components/content-divider/overview" label="فاصل أفقي"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى من الترميز: `<hr class="sf-divider sf-divider-horizontal">`.

- `sf-divider` يحدد لون الخط والعرض. تحدد صنف التوجيه (`sf-divider-horizontal` أو `sf-divider-vertical`) اتجاهها.
- فاصل أفقي فارغ هو خط مستمر. إذا كان يحتوي على تسمية أو أزرار، يمتد الخط على كلا الجانبين.
- لا يحتوي المكوّن على JavaScript من تلقاء نفسه.

## الأشكال المتاحة

### الاتجاه

`sf-divider-horizontal` يمتد العرض بين الكتل. استخدم `sf-divider-vertical` بين العناصر في صف لرسم خط عمودي يمتد إلى ارتفاع الصف. أضف `role="separator"` و `aria-orientation="vertical"` إلى مقسم رأسي.

:::example {id="components/content-divider/orientation" label="الاتجاه"}
:::

### التسمية

`sf-divider-content--bold`, `sf-divider-content--small` • [المرجع](#الأصناف)

استخدم `sf-divider-content` لمركز النص الصغير الصامت على الخط، بدون حدود. يستخدم النص الطباعة 14/20، أو 12/16 على الهواتف وفي المناطق المدمجة. استخدم `sf-divider-content--bold` لاسم قسم جريء. الأسماء القديمة `sf-divider-content--small` و `sf-divider-content-border` ترسم نفس التسمية البسيطة، التي لم تعد لها حدود. يعملون حتى 2027-01-01 ويتم تسجيلها في `SF.deprecations`.

:::example {id="components/content-divider/content" label="تسميات على الفاصل"}
:::

### أزرار على الفاصل

`sf-divider-buttons` • [المرجع](#الأصناف)

`sf-divider-buttons` يضع [أزرار](/ar/components/actions/buttons/) العادية (`sf-button`) و [أزرار أيقونة](/ar/components/actions/icon-buttons/) (`sf-icon-button`) على الخط. استخدام حجم 1/2 مع `outline`. الفجوة هي 8 بكسل، أو 4 بكسل في منطقة مدمجة. تعمل أزرار `sf-divider-button` القديمة (مع `--left` و `--right` و `--solo`) حتى 2027-01-01 ويتم تسجيلها في `SF.deprecations`. استخدم `sf-button` للعلامات الجديدة. يستخدم المحررون هذه الأزرار لإدراج أو إعادة ترتيب الكتل.

:::example {id="components/content-divider/buttons" label="أزرار على الفاصل"}
:::

### حدود الكتلة

يرسم `sf-divider sf-divider-borders` خطوطًا على طول الحواف العلوية والسفلية فوق المحتوى لتسليط الضوء على الشريط دون التأثير على أبعاده.

:::example {id="components/content-divider/borders" label="كتلة بخطّين علوي وسفلي"}
:::

## الحالات

### التركيز

عندما يقوم المستخدمون بعلامة التبويب إلى زر على الخط، تظهر حلقة التركيز `:focus-visible` فوق الزر المجاور. المثال يستخدم `focus-visible`، الذي يتعامل معه CSS مثل `:focus-visible`.

:::example {id="components/content-divider/state-focus" label="زرّ على الفاصل عند التركيز عليه"}
:::

## إمكانية الوصول

- `<hr>` ينقل فاصل موضوعي من خلال دلالاته الأصلية. أعط عنصر مقسم مختلف `role="separator"` إذا كانت الحدود ذات معنى. خطوط الديكور لا تحتاج إلى دور.
- عندما تكرر تسمية المقسم معنى واضحًا مثل "أو"، يمكنك إخفاء التسمية (`aria-hidden="true"`) وتسمية المقسم بـ `aria-label`.
- امنح زر مقسم الأيقونة فقط `aria-label`. ضع زوج من الأزرار في مجموعة محددة.
- في خطوط وضع التباين العالي والحدود استخدم لون نص النظام وتستخدم حلقة التركيز لون تسليط الضوء.

## الأصناف

| البند | الأصناف |
|:---|:---|
| بلوك | `sf-divider` |
| أجزاء | `sf-divider-borders`, `sf-divider-button--left`, `sf-divider-button--right`, `sf-divider-button--solo`, `sf-divider-button-square--left`, `sf-divider-button-square--right`, `sf-divider-buttons`, `sf-divider-content`, `sf-divider-content--bold`, `sf-divider-horizontal`, `sf-divider-vertical` |

هذه الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

يقرأ المكوّن هذه المتغيرات الداخلية ويقوم بتعيينها. يوضح الجدول كيف تؤثر على مظهره. قد تتغير أسمائهم وهيكلهم. استخدم الرموز المشتركة لنمط مشروع وقوالب مكون ذكي لتخصيص العرض التقديمي الداخلي (انظر [متغيرات المكوّن](/ar/guide/components/what-is/#متغيرات-المكوّن)). تأتي الافتراضات من قاعدة الكتلة الأساسية (`.sf-divider`). فقط المتغيرات تعيين المتغيرات مع عدم وجود قيمة أساسية.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-divider--background-color` | `var(--sf-outline-variant)` | `background-color` |
| `--sf-divider--border-color` | `var(
      --sf-divider-borders--border-color, var(--sf-outline-variant) )` | `border-top-color`, `border-bottom-color`, `border-block-color` |
| `--sf-divider--gap` | `var(--sf-space-1/2)` | `gap` |
| `--sf-divider--length` | `var(--sf-text-height-1)` | `min-height`, `min-block-size` |
| `--sf-divider--thickness` | `var(--sf-px)` | `height`, `block-size`, `width`, `inline-size`, `border-top-width`, `border-bottom-width`, `border-block-width`, `border-width`, `border-inline-end-width` |
| `--sf-divider-buttons--gap` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-divider-buttons`: `var(--sf-gap--actions)` | `gap` |
| `--sf-divider-content--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-divider-content--color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-divider-content--font-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-divider-content--line-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-divider-content--padding` | `var(--sf-0)` | `padding` |

## انظر أيضًا

- [الأكورديون](/ar/components/content/accordion/)
