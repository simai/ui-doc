---
title: "الأيقونة البارزة"
description: "أبرز أيقونة داخل إطار أو سطح ملوّن."
profile: reference
---

# الأيقونة البارزة

:badge[sf-featured-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

يضع الرمز المميز [أيقونة](/ar/components/content/icons/) على خلفية ملونة لتقديم بطاقة أو قسم أو حالة أو حالة فارغة. استخدم واحدة في بداية كتلة المحتوى. لا يحتاج الرمز الموجود داخل سطر من النص أو الزر إلى خلفية منفصلة.

## مثال

:::example {id="components/featured-icon/overview" label="الأيقونة البارزة"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى من الترميز: `<span class="sf-featured-icon">` الذي يحتوي على رمز `<i class="sf-icon">`.

- بدون تعديلات، الخلفية عبارة عن دائرة `--sf-surface-container` رمادية مع رمز `--sf-on-surface-variant` صامت في حجم `1`. الألوان الأولية وغيرها اختيارية. يتحكم كل معدل في جانب واحد من المظهر.
- الفجوة بين الرمز والنص المجاور هي 12 بكسل (`gap-1/2`)، أو 8 بكسل على الهواتف وفي المناطق المدمجة.
- يحدد عنصر الخلفية حجم الأيقونة ولونها. احذف فئات الحجم على `sf-icon`.

## الأشكال المتاحة

### المظهر

`sf-featured-icon--soft`, `sf-featured-icon--solid` • [المرجع](#الأصناف)

اختر `sf-featured-icon--soft`، النغمة اللينة الافتراضية، لمعظم البطاقات. استخدم `sf-featured-icon--solid`، ملء قوي في لون الدور، للكنة أساسية واحدة. يستخدم Legacy `--medium` و `--light` و `--mid` و `--modern` و `--elevated` النغمة الناعمة، ويستخدم `--dark` الملء الصلب. أنها تعمل حتى 2027-01-01 ويتم تسجيلها في `SF.deprecations`. الرمز ليس له ظل.

:::example {id="components/featured-icon/tones" label="لون هادئ وتعبئة مصمتة"}
:::

### اللون

حدد لون الدور: `primary` لموضوع المنتج، `neutral` لقسم محايد، أو `info`، `success`، `warning`، و `error` للحالات.

:::example {id="components/featured-icon/colors" label="ألوان الأيقونة البارزة"}
:::

### الشكل

`sf-featured-icon--circle`, `sf-featured-icon--square` • [المرجع](#الأصناف)

`sf-featured-icon--circle` هو الشكل الدائري الافتراضي. يدور `sf-featured-icon--square` حول الزوايا بنصف قطر مناسب للحجم ويعمل بشكل جيد على البطاقات المستطيلة.

:::example {id="components/featured-icon/shapes" label="خلفيات دائرية ومربّعة"}
:::

### الحجم

الأحجام `1/3` و `1/2` و `1` و `2` و `3` ضبط الحشو وحجم الرمز ونصف قطر الزاوية المربعة معا. اختر حجم العنوان المجاور.

:::example {id="components/featured-icon/sizes" label="أحجام الأيقونة البارزة"}
:::

## إمكانية الوصول

- إذا كان النص المجاور ينقل المعنى، فقم بإخفاء عنصر الخلفية بالكامل باستخدام `aria-hidden="true"`.
- امنح أيقونة مستقلة ذات معنى `role="img"` واسمًا قصيرًا عبر `aria-label`. حافظ على إخفاء `sf-icon` الداخلي.
- ألوان حالة زوج مع تسمية أو نص مجاور.
- في وضع التباين العالي تستخدم الخلفية لون خلفية النظام مع حدود في لون النص.

:::example {id="components/featured-icon/accessibility" label="أيقونات زخرفية وأخرى تنقل معنى"}
:::

## الأصناف

| البند | الأصناف |
|:---|:---|
| بلوك | `sf-featured-icon` |
| المعدّلات | `sf-featured-icon--circle`, `sf-featured-icon--error`, `sf-featured-icon--info`, `sf-featured-icon--neutral`, `sf-featured-icon--primary`, `sf-featured-icon--soft`, `sf-featured-icon--solid`, `sf-featured-icon--square`, `sf-featured-icon--success`, `sf-featured-icon--warning` |
| الأحجام والأحجام | `sf-featured-icon--size-1`, `sf-featured-icon--size-1/2`, `sf-featured-icon--size-1/3`, `sf-featured-icon--size-2`, `sf-featured-icon--size-3` |

هذه الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

يقرأ المكوّن هذه المتغيرات الداخلية ويقوم بتعيينها. يوضح الجدول كيف تؤثر على مظهره. قد تتغير أسمائهم وهيكلهم. استخدم الرموز المشتركة لنمط مشروع وقوالب مكون ذكي لتخصيص العرض التقديمي الداخلي (انظر [متغيرات المكوّن](/ar/guide/components/what-is/#متغيرات-المكوّن)). تأتي الافتراضات من قاعدة الكتلة الأساسية (`.sf-featured-icon`). فقط المتغيرات تعيين المتغيرات مع عدم وجود قيمة أساسية.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-featured-icon--background-color` | `var(--sf-featured-icon--container)` | `background-color` |
| `--sf-featured-icon--box-shadow` | `none` | `box-shadow` |
| `--sf-featured-icon--container` | `var(--sf-surface-container)` | `--sf-featured-icon--background-color`, `border-color` |
| `--sf-featured-icon--foreground-color` | `var(--sf-featured-icon--on-container)` | `--sf-icon--color` |
| `--sf-featured-icon--icon-size` | `var(--sf-text-height-1)` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `--sf-featured-icon--padding` |
| `--sf-featured-icon--on-container` | `var(--sf-on-surface-variant)` | `--sf-featured-icon--foreground-color` |
| `--sf-featured-icon--on-tone` | `var(--sf-on-surface-inverse)` | `--sf-featured-icon--foreground-color` |
| `--sf-featured-icon--padding` | `var(--sf-ui-1--space-y-tightness-default)` | `padding` |
| `--sf-featured-icon--radius` | `var(--sf-radius-circle)` | `border-radius` |
| `--sf-featured-icon--square-radius` | `var(--sf-radius-1)` | `--sf-featured-icon--radius` |
| `--sf-featured-icon--tone` | `var(--sf-on-surface)` | `--sf-featured-icon--background-color` |

## انظر أيضًا

- [الأيقونات](/ar/components/content/icons/)
