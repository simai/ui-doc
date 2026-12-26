---
title: "نوع الحركة"
description: "تتلاشى عنصر في عندما قدمت، اختياريا انزلاقه من جانب واحد. لعب مرة واحدة أو تكرار."
---

# نوع الحركة

تتلاشى الصنف `animation` عنصرًا عندما يقوم المتصفح بإظهاره. تضيف فئات الاتجاه شريحة قصيرة من اليسار أو اليمين أو الأسفل. يكرر `infinite` الرسوم المتحركة باستمرار. استخدم هذه الأصناف للبطاقات أو الإشعارات أو الكتل الأخرى التي تدخل الصفحة.

## مثال

### الاتّجاه

كل حلقة عينة حتى تتمكن من رؤية الحركة. التسمية يحدد صنف الاتجاه.

:::example {id="utilities/animation/animation-type" label="الظهور التدريجي والانزلاق من ثلاثة جوانب"}
:::

### تشغيل مرة واحدة أو تكرار

بدون `infinite`، يتم تشغيل الرسوم المتحركة مرة واحدة عندما يتم تقديم العنصر. إعادة التشغيل يزيل ويعيد تطبيق `animation` على العينة اليسرى.

:::example {id="utilities/animation/animation-type-repeat" label="تشغيل الحركة مرة واحدة أو تكرارها"}
:::

### عند دخول العنصر نافذة العرض

مع `animation-on-view`، تنتظر الرسوم المتحركة حتى يتم رؤية 15٪ على الأقل من العنصر، ثم يتم تشغيله مرة واحدة. مرر المنطقة لرؤية البطاقات تظهر عند دخولها.

:::example {id="utilities/animation/animation-on-view" label="تحريك العنصر عند دخوله نافذة العرض"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `animation` | `animation-name: sf-animation-fade; animation-duration: var(--sf-duration-normal); animation-timing-function: var(--sf-ease-enter); animation-fill-mode: both; (prefers-reduced-motion: reduce): animation-duration: 0.01ms; animation-iteration-count: 1` | — |
| `infinite` | `animation-iteration-count: infinite; (prefers-reduced-motion: reduce): animation-duration: 0.01ms; animation-iteration-count: 1` | — |
| `animation-on-view` (`.animation-on-view[data-sf-on-view=waiting]`) | `animation-play-state: paused; (prefers-reduced-motion: reduce): animation-play-state: running` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-duration-normal` | `0.3S` |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` |
| `--sf-b0` | `0.625rem` |

## الاستخدام

### الصنف الأساسي والاتّجاه

`animation` يحدد اسم الرسوم المتحركة ومدتها ومنحنىها ووضع التعبئة. `animation-from-*` يغير الاسم فقط. دائما إقران الاتجاه مع الصنف الأساسية. بدونه، يكون للرسوم المتحركة مدة صفر ولا توجد حركة مرئية.

```html
<div class="animation">يظهر تدريجيًا</div>
<div class="animation animation-from-bottom">ينزلق من الأسفل إلى الأعلى</div>
```

يتلاشى العنصر أثناء انتقاله إلى مكانه. الإزاحة صغيرة: 10 بكسل عند `1rem = 16px` (رمز `--sf-b0`).

### المدّة

المدة الافتراضية هي `--sf-duration-normal` (0.3 ثانية). اختر صنف [مدة الرسوم المتحركة](/ar/utilities/animation/animation-duration/) مختلفة لضبطها:

```html
<div class="animation animation-from-left animation-duration-slow">بطيء</div>
```

### التكرار

`infinite` يكرر الرسوم المتحركة إلى أجل غير مسمى. استخدامه للمؤشرات والعروض التوضيحية. الحركة المستمرة يصرف المستخدمين الذين يقرأون المحتوى.

```html
<div class="animation infinite">يتكرّر</div>
```

### عند دخول العنصر نافذة العرض

زوج `animation-on-view` مع `animation`، واختياريا، صنف الاتجاه. وFramework الأساسية الساعات هذه العناصر ويبدأ الرسوم المتحركة عندما لا يقل عن 15٪ مرئية. لكتل طويل القامة جدا يبدأ بمجرد ظهور حافة. يلعب مرة واحدة، حتى لو كان المستخدم التمرير مرة أخرى. كتل وأضاف أيضا الانتظار في وقت لاحق حتى دخولهم في عرض الميناء.

```html
<div class="animation animation-from-bottom animation-on-view">يظهر عند التمرير</div>
```

بدون JavaScript أو عندما يطلب النظام حركة مخفضة (`prefers-reduced-motion: reduce`)، تظهر الكتلة على الفور. تحل هذه الصنف محل `wow` من إصدارات Framework السابقة.

### تأخير بدء الحركة

تبدأ الرسوم المتحركة عندما يدخل عنصر مع الصنف المستند أو عند إضافة الصنف إلى عنصر موجود. للكشف عن كتلة استجابة لإجراء، أضف الصنف في برنامج نصي. لإعادة تشغيله وإزالته وإعادة تطبيقه.

## القيود

- بدون `animation-on-view`، يتم تشغيل الرسوم المتحركة حتى خارج منفذ العرض. يمكن للكتلة الموجودة أسفل الطية إنهاء مدخلها قبل أن يراها المستخدم.
- الاتجاهات فيزيائية. يدخل `animation-from-left` من اليسار حتى في النص من اليمين إلى اليسار.
- باستثناء انتظار viewport مع `animation-on-view`، لا تمثل هذه الأصناف تفضيل الحركة المخفض للنظام (`prefers-reduced-motion`). تعطيل الحركة غير الضرورية في المشروع CSS مع `prefers-reduced-motion: reduce`.
- هذه العائلة ليس لديها منظر أو بادئات الدولة.

## انظر أيضًا

- [مدة الحركة](/ar/utilities/animation/animation-duration/)
- [الخاصية التي يسري عليها الانتقال](/ar/utilities/animation/animation-transition-property/)
- [الإزاحة](/ar/utilities/transform/transform-translate/)
