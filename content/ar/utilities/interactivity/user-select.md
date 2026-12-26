---
title: "تحديد النصّ"
description: "عطّل تحديد النص، أو حدد كتلة كاملة بنقرة واحدة، أو استعد التحديد العادي."
---

# تحديد النصّ

`select-*` فئات تعيين `user-select`, الذي يتحكم في ما إذا كان يمكن للمستخدمين اختيار النص وكيف. استخدامها لمنع اختيار عرضي على الأزرار والعناصر قابل للسحب أو للسماح للمستخدمين بتحديد مقتطف رمز أو رقم بنقرة واحدة.

## مثال

حاول تحديد النص بالماوس في كل كتلة. انقر فوق كتلة `select-all` لتحديد محتوياته بالكامل. الكتلة الثالثة تعطل التحديد باستثناء رقم الطلب المميز بـ `select-text`.

:::example {id="utilities/interactivity/user-select" label="select-none, select-all, select-text, select-auto"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `select-none` | `user-select: none` | — |
| `select-auto` | `user-select: auto` | — |
| `select-text` | `user-select: text` | — |
| `select-contain` | `user-select: contain` | — |
| `select-all` | `user-select: all` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

| الصنف | التحديد |
|:--- |:--- |
| `select-none` | معطل |
| `select-text` | مفعّل، بما في ذلك داخل كتلة `select-none` |
| `select-all` | نقرة واحدة تحدد محتويات العنصر بالكامل |
| `select-contain` | بدأ الاختيار داخل الإقامة داخل العنصر |
| `select-auto` | يحدده المتصفح والعنصر الأصل |

يمكن للمستخدمين الأمر نسخ:

```html
<code class="select-all">npm install simai-framework</code>
```

بطاقة قابلة للنقر عليها مع رقم قابل للاختيار:

```html
<div class="select-none cursor-pointer">
  Order <span class="select-text">4815-1623</span>
</div>
```

## القيود

- لا يمكن لـ `select-none` منع النسخ. النص لا يزال في مصدر الصفحة. حافظ على اختيار نص القراءة العادي.
- دعم المتصفح ل `select-contain` يختلف.
- هذه العائلة ليس لديها نقطة توقف أو بادئات الدولة.

## انظر أيضًا

- [مؤشّر الفأرة](/ar/utilities/interactivity/cursor/)
