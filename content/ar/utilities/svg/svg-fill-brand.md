---
title: "لون تعبئة SVG للعلامات التجارية"
description: "املأ رمز SVG بلون العلامة التجارية للشبكة الاجتماعية أو الخدمة."
---

# لون تعبئة SVG للعلامات التجارية

تحدد هذه الأصناف `fill` إلى لون العلامة التجارية للخدمة، مثل `fill-telegram` أو `fill-vk` أو `fill-youtube`. استخدمها لأيقونات الارتباط الاجتماعي.

## مثال

### الألوان

:::example {id="utilities/svg/svg-fill-brand" label="ألوان العلامات التجارية"}
:::

### عند التحويم

مرر فوق رمز للتبديل من لون محايد إلى لون علامته التجارية.

:::example {id="utilities/svg/svg-fill-brand-hover" label="لون العلامة التجارية مع hover:fill-*"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `fill-fb` | `fill: #2B74E1` | — |
| `fill-youtube` | `fill: #F60D00` | — |
| `fill-whatsapp` | `fill: #30B944` | — |
| `fill-wechat` | `fill: #2CAD19` | — |
| `fill-tiktok` | `fill: #000000` | — |
| `fill-sinaweibo` | `fill: #E32429` | — |
| `fill-qq` | `fill: #000000` | — |
| `fill-telegram` | `fill: #36A7E7` | — |
| `fill-snapchat` | `fill: #FDFC02` | — |
| `fill-kuaishou` | `fill: #F74908` | — |
| `fill-qzone` | `fill: #FACE00` | — |
| `fill-pinterest` | `fill: #CD0900` | — |
| `fill-twitter` | `fill: #349AEF` | — |
| `fill-reddit` | `fill: #F74502` | — |
| `fill-quora` | `fill: #B92C26` | — |
| `fill-msteams` | `fill: #2C3794` | — |
| `fill-linkedin` | `fill: #2466C2` | — |
| `fill-vk` | `fill: #0077FF` | — |
| `fill-viber` | `fill: #7360F2` | — |
| `fill-vimeo` | `fill: #1AB7EA` | — |
| `fill-ok` | `fill: #EE8208` | — |
| `fill-tumblr` | `fill: #001935` | — |
| `fill-behance` | `fill: #0057FF` | — |
| `fill-soundcloud` | `fill: #FF5500` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `hover:`. مثال: `hover:fill-fb`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### أيقونة محايدة تكتسب لون العلامة التجارية عند التحويم

حافظ على صف من الرموز الاجتماعية محايدة في بقية وتظهر كل لون العلامة التجارية عند التحويم:

```html
<a href="https://t.me/…" aria-label="Telegram">
  <svg class="svg-3 fill-on-surface-variant hover:fill-telegram transition" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</a>
```

استخدم فئات [لون خلفية العلامة التجارية](/ar/utilities/background/background-color-brand/) لخلفية زر اجتماعي.

## القيود

- تستخدم ألوان العلامة التجارية قيمًا ثابتة عبر السمات. `fill-tiktok` و `fill-qq` أسودان، و `fill-tumblr` أسود تقريبًا. على الأسطح الداكنة، امنح الأيقونة خلفية متناقضة أو دورًا محايدًا بحيث تظل مرئية.
- امنح رابطًا للرمز فقط اسمًا يمكن الوصول إليه باستخدام `aria-label` على الرابط.
- هذه العائلة ليس لديها بادئات في منفذ المشاهد

## انظر أيضًا

- [لون التعبئة](/ar/utilities/svg/svg-fill-color/)
- [لون خلفية العلامة التجارية](/ar/utilities/background/background-color-brand/)
