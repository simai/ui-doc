---
title: "العرض الدوّار"
description: "استعرض عناصر متعاقبة باستخدام أدوات التنقّل في العرض الدوّار."
profile: reference
---

# العرض الدوّار

:badge[sf-carousel]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

`sf-carousel` هو الاسم السابق لـ [شريط تمرير المحتوى](/ar/components/overlays-media/slider/). يحتوي Framework الآن على شريط تمرير واحد، `sf-slider`. لا يزال دائري متاحًا حتى 2027-01-01. في المرة الأولى التي يتم تحميلها فيها، تضيف إدخالًا واحدًا إلى `SF.deprecations`. استخدم شريط التمرير للعلامات الجديدة.

## مثال

:::example {id="components/carousel/overview" label="العرض الدوّار"}
:::

## بنية HTML

لترحيل ترميز دائري إلى شريط التمرير، استخدم هذه المكافئات.

| السابق | استبدال |
|:---|:---|
| `sf-carousel` | `sf-slider` |
| أزرار `sf-carousel-switch` | سهام المنزلق |
| ترقيم الصفحات `sf-carousel-pagination` | نقاط المنزلق والعداد |
| زر `sf-carousel-rotation` | المنزلق التشغيل التلقائي مع وقفة |
| `data-delay` | `data-autoplay-delay` (يقبل شريط التمرير أيضًا الاسم القديم) |
| الارتفاع الذي حدده `--sf-carousel--block-size` | نسبة العرض إلى الارتفاع التي حددتها `data-ratio` (`16/9`، `4/3`، `3/2`، `1/1`، أو `21/9`). تملأ الشريحة إطارًا بهذه النسبة. |
| `sf-carousel-switch--media` زر المظهر | سهام على لوحات مع `sf-slider-arrows--plate` |
| `sf-carousel-pagination--*` مظهر ترقيم الصفحات | النقاط على طبق مع `sf-slider-dots--plate` |

تستخدم دائريات القائمة محرك المنزلق، بما في ذلك تسمياته وضوابط لوحة المفاتيح وأنماط السهم والنقطة.

## إمكانية الوصول

يشارك دائري ميزات إمكانية الوصول إلى شريط التمرير. يحتوي على منطقة محددة، وأرقام شرائح مثل "2 من 5"، وإيقاف علامة تبويب واحدة للنقاط، وزر إيقاف مؤقت للتشغيل التلقائي. انظر [إمكانية الوصول إلى المنزلق](/ar/components/overlays-media/slider/#إمكانية-الوصول).

## الأصناف

| العنصر | الأصناف |
|:---|:---|
| أجزاء | `sf-carousel-pagination`, `sf-carousel-pagination--big`, `sf-carousel-pagination--no-background`, `sf-carousel-pagination--primary`, `sf-carousel-pagination-item`, `sf-carousel-pagination-item--active`, `sf-carousel-rotation`, `sf-carousel-switch`, `sf-carousel-switch--big`, `sf-carousel-switch--media`, `sf-carousel-switch--primary` |

تأتي قوائم الأصناف والمتغيرات من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

يقرأ المكوّن هذه المتغيرات الداخلية، وتقوم تعديلاته بتعيينها. يوضح الجدول كيفية تحديد مظهره. قد تتغير أسمائهم وهيكلهم. استخدم الرموز المشتركة لنمط مشروع أو تعديل قالب مكون ذكي لإجراء تغييرات أعمق (انظر [متغيرات المكوّن](/ar/guide/components/what-is/#متغيرات-المكوّن)). تأتي الافتراضات من قاعدة الكتلة الأساسية (`.sf-carousel`). فقط المعدلات تحدد المتغيرات التي ليس لها افتراضي.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-carousel--block-size` | `var(--sf-g3)` | `height`, `block-size` |
| `--sf-carousel-control--backdrop` | `blur(var(--sf-blur-large))` | `backdrop-filter` |
| `--sf-carousel-control--background-color` | `var(--sf-surface-media)` | `background-color` |
| `--sf-carousel-control--color` | `var(--sf-on-surface-media)` | `color` |
| `--sf-carousel-control--radius` | `var(--sf-radius-rounded)` | `border-radius` |
| `--sf-carousel-control--state` | غير محدد. مجموعة من قبل المعدلات مثل `:root:not([data-sf-scheme]) :is(.sf-carousel-switch:not(.sf-carousel-switch--primary), .sf-carousel-rotation):hover`: `var(--sf-scrim-control-state-hover)` | `background-image` |
| `--sf-carousel-pagination--backdrop` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-carousel-pagination--primary`: `none` | `backdrop-filter` |
| `--sf-carousel-pagination--background-color` | `var(--sf-surface-media)` | `background-color` |
| `--sf-carousel-pagination--radius` | `var(--sf-radius-rounded)` | `border-radius` |
| `--sf-carousel-pagination-item--color` | `var(--sf-on-surface-media)` | `color` |

## انظر أيضًا

- [محرّك التنقّل بين الشرائح](/ar/components/tools/swiper/)
- [عارض الشرائح](/ar/components/overlays-media/slider/)
