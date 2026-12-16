---
title: "إزاحة المحيط الخارجي"
description: "انقل المخطط من 1 إلى 4 بكسل بعيدًا عن حدود العنصر."
---

# إزاحة المحيط الخارجي

تحدد فئات `outline-offset-{n}` `outline-offset` الفجوة بين حدود العنصر ومخططه. استخدم فجوة لتمييز المخطط عن التعبئة أو الحدود، مثل الزر المركّز.

## مثال

قارن مخطط `outline-2 outline-primary` بدون تعويض ومع إزاحة `1` من خلال `4`.

:::example {id="utilities/outline/outline-offset" label="outline-offset-1 … outline-offset-4"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `outline-offset-1` | `outline-offset: var(--sf-a1)` | — |
| `outline-offset-2` | `outline-offset: var(--sf-a2)` | — |
| `outline-offset-3` | `outline-offset: var(--sf-a3)` | — |
| `outline-offset-4` | `outline-offset: var(--sf-a4)` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## الاستخدام

| الصنف | الإزاحة في `1rem = 16px` |
|:--- |:--- |
| `outline-offset-1` | 1px |
| `outline-offset-2` | 2px و |
| `outline-offset-3` | 3px و |
| `outline-offset-4` | 4px و |

الإزاحة الافتراضية هي 0، وبالتالي فإن المخطط يمس الحدود.

```html
<a class="outline outline-2 outline-offset-2 outline-primary radius-ui" href="…">رابط</a>
```

## القيود

- هذه العائلة ليس لديها فئات لصفر أو سلبي تعويض.
- لا توجد بادئات لمنفذ العرض أو الحالة. اضبط الإزاحة على العنصر وقم بتغيير عرض المخطط التفصيلي أو اللون في حالة.

## انظر أيضًا

- [عرض المحيط الخارجي](/ar/utilities/outline/outline-width/)
- [لون المحيط الخارجي](/ar/utilities/outline/outline-color/)
- [حلقة التحديد](/ar/utilities/outline/ring/)
