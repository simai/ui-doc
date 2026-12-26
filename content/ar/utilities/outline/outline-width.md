---
title: "عرض المحيط الخارجي"
description: "اضبط عرض المخطط التفصيلي من 0 إلى 4 بكسل."
---

# عرض المحيط الخارجي

`outline-{n}` فئات تعيين `outline-width`. زوج واحد مع `outline` أو صنف نمط مخطط تفصيلي. العرض القياسي هي `outline-0` و `outline-1` و `outline-2`. استخدام `3` و `4` للخطوط العريضة الأوسع. توجه Framework تركيز لوحة المفاتيح تلقائيًا (انظر [التركيز](/ar/guide/size-and-type/focus/)). استخدم فئات `focus-visible:` فقط للعناصر ذات المخطط المخصص.

## مثال

### المقياس

تدرج كل عينة صنف العرض الخاصة بها أسفلها. تحدد فئات `outline-primary outline-offset-2` اللون وتعوضه.

:::example {id="utilities/outline/outline-width" label="outline-0 … outline-4"}
:::

### التركيز

يصبح المخطط أكثر سمكًا عند التركيز. انقر فوق الزر الأول، ثم اضغط على علامة التبويب لتركيز الثاني. تستجيب البادئة `focus:` لكلتا الطريقتين، بينما تستجيب `focus-visible:` لتركيز لوحة المفاتيح هنا.

:::example {id="utilities/outline/outline-width-states" label="focus: وfocus-visible:"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `outline-1` | `outline-width: var(--sf-line--border); :where(.outline-1) { outline-style: solid }` | — |
| `outline-2` | `outline-width: var(--sf-line--indicator); :where(.outline-2) { outline-style: solid }` | — |
| `outline-3` | `outline-width: var(--sf-a3); :where(.outline-3) { outline-style: solid }` | — |
| `outline-4` | `outline-width: var(--sf-a4); :where(.outline-4) { outline-style: solid }` | — |
| `outline-0` | `outline-width: var(--sf-0); :where(.outline-0) { outline-style: solid }` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `focus-visible:`، `focus:`. مثال: `focus-visible:outline-1`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-0` | `0` |

## الاستخدام

| الصنف | العرض في `1rem = 16px` |
|:--- |:--- |
| `outline-0` | 0 |
| `outline-1` | 1px |
| `outline-2` | 2px و |
| `outline-3` | 3px و |
| `outline-4` | 4px و |

تحتاج صنف العرض إلى نمط مخطط تفصيلي، لأن الافتراضي هو `none`. أضف صنف `outline` الأساسية أو صنف [نمط مخطط](/ar/utilities/outline/outline-style/).

### صنفا outline وoutline-none في Core

| الصنف | CSS |
|:--- |:--- |
| `outline` | `outline: var(--sf-px) var(--sf-outline-variant) solid` |
| `outline-none` | `outline-width: var(--sf-0)` |

`outline` يحدد العرض واللون والأسلوب معًا، مما يخلق مخططًا صلبًا من بكسل واحد بلون حافة السطح. يمكن لفئات العرض والألوان تجاوز خصائصها الخاصة. `outline-none` يزيل عرض المخطط التفصيلي. هذه الأصناف ليس لديها عرض أو بادئات الدولة.

يوجه النواة تركيز لوحة المفاتيح مع قاعدة `:focus-visible` التي تقرأ متغيرات التركيز. انظر [التركيز](/ar/guide/size-and-type/focus/). على عنصر قابل للتركيز، يزيل `outline-none` أيضًا هذا الخاتم. تستبدله صنف `outline` بمخططها الرقيق الخاص بها. للحفاظ على التركيز مرئيًا، أضف فئات الحالة مثل `focus-visible:outline-2 focus-visible:outline-primary`.

```html
<button class="outline outline-1 outline-primary outline-offset-2 focus-visible:outline-4">إرسال</button>
```

## القيود

- يحدد `outline-0` عرض المخطط التفصيلي إلى الصفر، مما يزيل مؤشر التركيز المرئي على عنصر مركز.
- هذه العائلة تدعم `focus:` و `focus-visible:`. ليس لديها بادئات في viewport.

## انظر أيضًا

- [نمط المحيط الخارجي](/ar/utilities/outline/outline-style/)
- [لون المحيط الخارجي](/ar/utilities/outline/outline-color/)
- [إزاحة المحيط الخارجي](/ar/utilities/outline/outline-offset/)
- [التركيز](/ar/guide/size-and-type/focus/)
