---
title: "العنصر النائب"
description: "اعرض تفسيرًا عند غياب البيانات أو نتائج البحث، واقترح إجراءً مناسبًا للحالة."
profile: reference
---

# العنصر النائب

:badge[sf-placeholder]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

يشرح العنصر النائب حالة فارغة، مثل عدم وجود بيانات أو نتائج بحث أو قسم بدون إدخالات. أثناء انتظار البيانات، أظهر [الهيكل العظمي](/ar/components/feedback/skeleton/). يمكن أن يعرض [مكون الحالة الذكية الفارغة](/ar/smart/feedback/empty-state/) حالة معالجة بمؤشر تحميل أو حلقة مئوية في دائرة الأيقونة (`kind="processing"`، `value`). كما يوفر أسبابًا وأزرار إجراءات محددة مسبقًا.

## مثال

:::example {id="components/placeholder/basic" label="قسم فارغ مع إجراء"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. داخل `sf-placeholder`، ضع `sf-placeholder__visual` و `sf-placeholder__content`. داخل المحتوى، ضع `sf-placeholder__header` مع `sf-placeholder__title` و `sf-placeholder__description`، متبوعًا بـ `sf-placeholder__actions`.

- الكتلة، `sf-placeholder__content`، و `sf-placeholder__title` مطلوبة. العنوان أسماء الدولة.
- استخدم `sf-placeholder__description` لشرح السبب أو اقتراح الخطوة التالية.
- `sf-placeholder__visual` يحمل رسم توضيحي أو رمز كبير. وهو طفل مباشر للكتلة ولا يتقلص.
- إذا كان المستخدم يمكن حل الوضع، ضع زر واحد المسمى بوضوح في `sf-placeholder__actions`.
- يعمل المكوّن بدون JavaScript.

## الأشكال المتاحة

### التخطيط

`sf-placeholder--column`, `sf-placeholder--row` • [مرجع الفصل](#الأصناف)

يقوم التخطيط الافتراضي `sf-placeholder--column` بتمركز الرسم التوضيحي فوق النص. استخدمه لحالة فارغة في منتصف المقطع. بالنسبة لمنطقة واسعة مثل المساحة الموجودة فوق الجدول، استخدم `sf-placeholder--row` لوضع الرسم التوضيحي بجانب النص ومحاذاة النص إلى البداية المضمنة.

:::example {id="components/placeholder/overview" label="تخطيطات العنصر النائب"}
:::

### حالات الفراغ وغياب النتائج والخطأ

نفس الترميز يغطي ثلاث حالات شائعة. في قسم جديد، استخدم العنوان لشرح ما ينتمي إليه هناك وزر أساسي لإنشاء الإدخال الأول. للبحث بدون نتائج، اذكر الاستعلام وقدم زرًا لمسحه. إذا فشلت البيانات في التحميل، فاستخدم رمزًا ملونًا بالخطأ، واشرح السبب، وقدم زر إعادة المحاولة.

:::example {id="components/placeholder/states" label="قسم فارغ وبحث بلا نتائج وخطأ في التحميل"}
:::

## إمكانية الوصول

- استخدم عنصر عنوان (`h2` — `h4`) على مستوى القسم بحيث تظهر الحالة الفارغة في بنية عنوان الصفحة.
- الرسم التوضيحي زخرفي. امنح الرمز `aria-hidden="true"` أو الصورة `alt` فارغًا.
- إذا ظهرت حالة فارغة بعد إجراء مستخدم مثل البحث أو التصفية، لفّ العنصر النائب في منطقة مع `role="status"` للإعلان عنه.
- تسمية الزر مع الإجراء، مثل "إنشاء مشروع". لا تصف تسمية الحالة مثل "فارغ" الإجراء.

## الأصناف

| الدور | الأصناف |
|:---|:---|
| بلوك | `sf-placeholder` |
| أجزاء | `sf-placeholder__actions`, `sf-placeholder__content`, `sf-placeholder__description`, `sf-placeholder__header`, `sf-placeholder__title`, `sf-placeholder__visual` |
| المعدّلات | `sf-placeholder--column`, `sf-placeholder--row` |

هذه الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

تعيين المتغيرات الداخلية التي يقرأها المكوّن. يوضح الجدول كيف تحدد هذه القيم مظهره. يمكن تغيير أسمائهم وتنفيذها. استخدم الرموز المشتركة لنمط مشروع أو تحرير قالب مكون ذكي لتخصيص أعمق (انظر [متغيرات المكوّن](/ar/guide/components/what-is/#متغيرات-المكوّن)). تأتي الافتراضات من قاعدة الكتلة الأساسية (`.sf-placeholder`). حيث لا يتم سرد أي افتراضي، فقط المعدلات تعيين المتغير.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:---|:---|:---|
| `--sf-placeholder--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-placeholder--color` | `var(--sf-on-surface)` | `color` |
| `--sf-placeholder--description-color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-placeholder--description-height` | `var(--sf-text--height)` | `line-height` |
| `--sf-placeholder--description-size` | `var(--sf-text--size)` | `font-size` |
| `--sf-placeholder--gap` | `var(--sf-space-1)` | `gap` |
| `--sf-placeholder--title-height` | `var(--sf-heading-4--height)` | `line-height` |
| `--sf-placeholder--title-size` | `var(--sf-heading-4--size)` | `font-size` |
| `--sf-placeholder-actions--gap` | `var(--sf-gap--actions)` | `gap` |
| `--sf-placeholder-content--gap` | `var(--sf-placeholder-right--gap, var(--sf-space-1))` | `gap` |
| `--sf-placeholder-header--gap` | `var(--sf-placeholder-top--gap, var(--sf-space-1/3))` | `gap` |

## انظر أيضًا

- [هيكل التحميل](/ar/components/feedback/skeleton/)
- [الأيقونة البارزة](/ar/components/content/featured-icon/)
