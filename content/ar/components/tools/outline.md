---
title: "جدول المحتويات"
description: "اعرض روابط عناوين الصفحة وراجع بديل الصنف القديم لجدول المحتويات."
profile: reference
---

# جدول المحتويات

:badge[sf-outline]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

SIMAI Framework يتقاعد `sf-outline` لأن اسمه يتداخل مع دور اللون `--sf-outline`. فئاته تبقي مظهرها الحالي حتى 2027-01-01. يتم تسجيل الاستخدام الأول في كل صفحة في `SF.deprecations`. بالنسبة لجدول محتويات الصفحة، استخدم [جدول المحتويات](/ar/smart/navigation/contents/) (`<sf-contents>`)، والذي يمثل القسم الحالي كملفات تمرير المستخدم.

| العلامات السابقة | استبدال |
|:---|:---|
| `nav.sf-outline` مع قوائم `sf-outline__list` | `<sf-contents>` |

المرجع التالي يغطي الصفحات التي لا تزال تستخدم الترميز الأصلي.

## مثال

:::example {id="components/outline/overview" label="جدول محتويات الصفحة"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى للعلامات. داخل `nav.sf-outline`، قم بتعشيق `ul.sf-outline__list` يحتوي على `li` لكل رابط `sf-outline__link`. يضيف `ul.sf-outline__list` المتداخلة داخل `li` مستوى بادئة.

- إعطاء جذر `<nav>` اسم متاح لقارئات الشاشة لتمييز جدول المحتويات من التنقل الرئيسي للموقع.
- طابق التسلسل الهرمي للقائمة مع العناوين. `h2` هو إدخال من المستوى الأعلى ويتم تداخل `h3`. تجنب تخطي المستويات للمسافة البادئة.
- رابط لكل عنوان `id` (على سبيل المثال، `href="#install"`).
- يعمل المكوّن بدون JavaScript. يشير التطبيق إلى القسم الحالي.

## الحالات

### القسم الحالي

يستخدم الارتباط مع `aria-current="location"` الخلفية `--sf-primary-container-active` ولون النص `--sf-on-primary-container`، مع عدم وجود شريط في بداية السطر. اضبط هذه السمة فقط على الرابط إلى القسم الموجود حاليًا على الشاشة. تعطي السمة `data-sf-outline-active` رابطًا بنفس المظهر، لكن قارئات الشاشة لا تعلن عنه.

:::example {id="components/outline/state-current" label="روابط عادية ورابط العنصر الحالي"}
:::

### التركيز

عندما يقوم المستخدم بعلامات التبويب إلى ارتباط، يعرض `:focus-visible` حلقة تركيز. يستخدم المثال صنف `focus-visible`، التي يقوم المكوّن بتصميمها بنفس طريقة `:focus-visible`.

:::example {id="components/outline/state-focus" label="الرابط عند التركيز عليه"}
:::

## إمكانية الوصول

- إعطاء `nav` و`aria-label` مثل "محتويات الصفحة" لتمييزها عن مناطق التنقّل الأخرى.
- تعيين `aria-current="location"` حتى تتمكن قارئات الشاشة من الإعلان عن القسم الحالي.
- الحفاظ على الروابط بنفس ترتيب العناوين على الصفحة.
- كل مستوى متداخل متداخل في البداية المنطقية للخط. الإزاحة تعكس في النص من اليمين إلى اليسار.

## الأصناف

| الدور | الأصناف |
|:---|:---|
| أجزاء | `sf-outline__link`, `sf-outline__list` |

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

يقرأ المكوّن متغيراته الخاصة، وتحدد المُعدِّلات قيمها. يوضح الجدول كيف تؤثر هذه القيم على مظهره. متغيرات المكوّن داخلية ويمكن أن تتغير. لتخصيص المشروع، استخدم الرموز المشتركة. لتغيير عرض تقديم مكون ذكي على نطاق أوسع، قم بتحرير قالبه (انظر [متغيرات المكوّن](/ar/guide/components/what-is/#متغيرات-المكوّن)). تأتي الافتراضات من قاعدة الكتلة الأساسية (`.sf-outline`). فقط المُعدِّلات تحدد المتغيرات دون افتراضي.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:---|:---|:---|
| `--sf-outline--color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-outline--current-background` | `var(--sf-primary-container-active)` | `background-color` |
| `--sf-outline--current-color` | `var(--sf-on-primary-container)` | `color` |
| `--sf-outline--current-indicator` | `var(--sf-transparent)` | `border-inline-start-color` |
| `--sf-outline--gap` | `var(--sf-space-1/3)` | `gap`, `padding-top`, `padding-block-start` |
| `--sf-outline--hover-background` | `var(--sf-surface-container-hover)` | `background-color` |
| `--sf-outline--hover-color` | `var(--sf-on-surface)` | `color` |
| `--sf-outline--indent` | `var(--sf-space-2)` | `padding-inline-start` |
| `--sf-outline--indicator-width` | `var(--sf-a2)` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-outline--link-padding-block` | `var(--sf-space-1/4)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-outline--link-padding-inline` | `var(--sf-space-1)` | `padding-inline`, `padding-inline-start` |

## انظر أيضًا

- [شريط التمرير](/ar/components/tools/scrollbar/)
- [جدول المحتويات (`<sf-contents>`)](/ar/smart/navigation/contents/)
