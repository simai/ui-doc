---
title: "محاذاة المحتوى على المحور الرئيسي"
description: "محاذاة العناصر المرنة أو أعمدة الشبكة في البداية أو المركز أو النهاية أو توزيع مساحة حرة بينهما."
---

# محاذاة المحتوى على المحور الرئيسي

تحدد فئات `justify-*` `justify-content`، التي تضع العناصر المرنة على طول المحور الرئيسي وتوزع مساحة حرة بينهما. في الشبكة، يضعون الأعمدة عندما تكون الأعمدة أضيق من الحاوية. استخدمها لأشرطة الأدوات والرؤوس والملاحة.

## مثال

### القيم

الحاوية المرنة تحتوي على ثلاثة عناصر. التسمية فوق كل مثال يظهر صنف الحاوية.

:::example {id="utilities/grid-and-flexbox-utilities/justify-content" label="justify-start … justify-evenly"}
:::

### عرض النافذة

البادئة العرض ينطبق الطبقة في عرض هذا منفذ العرض وما فوق. تغيير حجم منفذ العرض. تتركز العناصر على شاشات ضيقة وانتشرت إلى الحواف من `md` حتى.

:::example {id="utilities/grid-and-flexbox-utilities/justify-content-responsive" label="justify-center md:justify-between"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `content-main-start` | `justify-content: flex-start` | — |
| `content-main-end` | `justify-content: flex-end` | — |
| `content-main-center` | `justify-content: center` | — |
| `content-main-between` | `justify-content: space-between` | — |
| `content-main-around` | `justify-content: space-around` | — |
| `content-main-evenly` | `justify-content: space-evenly` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:justify-start`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- `justify-start` و `justify-center` و `justify-end` عناصر المجموعة في البداية أو المركز أو النهاية.
- `justify-between` يضع العناصر الخارجية على الحواف ويوزع المساحة الحرة بالتساوي بين العناصر.
- يترك `justify-around` مساحة متساوية على كل جانب من كل عنصر. كل فجوة خارجية هي نصف الفجوة بين العناصر.
- `justify-evenly` يجعل الفجوات بين العناصر وعلى كلا الحواف متساوية.

### ترويسة بشعار على اليسار وقائمة على اليمين

```html
<header class="flex justify-between items-cross-center">
  <a href="/">الشعار</a>
  <nav>القائمة</nav>
</header>
```

المحور الرئيسي يتبع اتجاه المرن. مع [`flex-col`](/ar/utilities/flex/flex-direction/)، هذه الأصناف محاذاة العناصر عموديا. استخدم [`items-cross-*`](/ar/utilities/grid-and-flexbox-utilities/align-items/) لمحاذاة على طول المحور الآخر، أو [`start-start` من خلال `end-end`](/ar/utilities/grid-and-flexbox-utilities/flex-align/) لكلا المحورين في وقت واحد.

### الأسماء البديلة

كل صنف لديها اسم مستعار مكافئ: `content-main-start`، `content-main-center`، `content-main-end`، `content-main-between`، `content-main-around`، و `content-main-evenly`. استخدم `justify-*` في الترميز.

## القيود

- هذه الأصناف توزع المساحة الحرة فقط. إذا كان العنصر ينمو لملئه (`grow`، `flex-1`)، فلن يكون للمحاذاة أي تأثير مرئي.
- `justify-start` و `justify-end` اتبع اتجاه الكتابة. مع `dir="rtl"`، تكون بداية الصف على اليمين.

## انظر أيضًا

- [محاذاة العناصر على المحور العرضي](/ar/utilities/grid-and-flexbox-utilities/align-items/)
- [محاذاة Flexbox على المحورين](/ar/utilities/grid-and-flexbox-utilities/flex-align/)
- [محاذاة المحتوى على المحورين](/ar/utilities/grid-and-flexbox-utilities/place-content/)
- [اتجاه Flexbox](/ar/utilities/flex/flex-direction/)
