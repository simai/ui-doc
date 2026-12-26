---
title: "ألوان خلفيات العلامات التجارية"
description: "املأ عنصرًا بلون العلامة التجارية للخدمة لأزرار المشاركة أو روابط الملف الشخصي."
---

# ألوان خلفيات العلامات التجارية

يملأ `bg-{service}` عنصرًا بلون العلامة التجارية لشبكة اجتماعية أو خدمة مراسلة. استخدمه لأزرار المشاركة وروابط الملف الشخصي حيث يكون لون الخدمة الذي يمكن التعرف عليه أكثر أهمية من لون السمة.

## مثال

### ألوان العلامات التجارية للخدمات

يتم تسمية كل عينة مع صنف التعبئة الخاصة بها.

:::example {id="utilities/background/background-color-brand" label="ألوان العلامات التجارية"}
:::

### اللون عند التحويم

استخدم البادئة `hover:` لتطبيق لون الخدمة على التمرير.

:::example {id="utilities/background/background-color-brand-hover" label="hover:bg-whatsapp وhover:bg-telegram"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `bg-fb` | `background-color: #2B74E1` | — |
| `bg-fb-messenger` | `background-color: #e72c83; background-image: linear-gradient(to bottom, #e72c83 0%, #a742c6 100%)` | — |
| `bg-youtube` | `background-color: #F60D00` | — |
| `bg-whatsapp` | `background-color: #30B944` | — |
| `bg-instagram` | `background-color: #d6249f; background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%,#d6249f 60%,#285AEB 90%)` | — |
| `bg-wechat` | `background-color: #2CAD19` | — |
| `bg-tiktok` | `background-color: #000000; .bg-tiktok:not(.focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }; .bg-tiktok:not(:focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }` | — |
| `bg-sinaweibo` | `background-color: #E32429` | — |
| `bg-qq` | `background-color: #000000; .bg-qq:not(.focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }; .bg-qq:not(:focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }` | — |
| `bg-telegram` | `background-color: #36A7E7` | — |
| `bg-snapchat` | `background-color: #FDFC02` | — |
| `bg-kuaishou` | `background-color: #F74908` | — |
| `bg-qzone` | `background-color: #FACE00` | — |
| `bg-pinterest` | `background-color: #CD0900` | — |
| `bg-twitter` | `background-color: #349AEF` | — |
| `bg-reddit` | `background-color: #F74502` | — |
| `bg-quora` | `background-color: #B92C26` | — |
| `bg-skype` | `background-color: #00aff0; background: linear-gradient(#88d9f8, #00aff0)` | — |
| `bg-msteams` | `background-color: #2C3794` | — |
| `bg-linkedin` | `background-color: #2466C2` | — |
| `bg-vk` | `background-color: #0077FF` | — |
| `bg-viber` | `background-color: #7360F2` | — |
| `bg-vimeo` | `background-color: #1AB7EA` | — |
| `bg-ok` | `background-color: #EE8208` | — |
| `bg-tumblr` | `background-color: #001935; .bg-tumblr:not(.focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }; .bg-tumblr:not(:focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }` | — |
| `bg-behance` | `background-color: #0057FF` | — |
| `bg-soundcloud` | `background-color: #FF5500` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `hover:`. مثال: `hover:bg-fb`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |

## الاستخدام

تظل ألوان العلامة التجارية كما هي عبر السمات. اختر وتحقق من لون نص أو رمز متناقض. تحتاج الخلفيات الخفيفة مثل `bg-snapchat` و `bg-qzone` إلى نص داكن. استخدم النص الخفيف على الآخرين.

```html
<a class="inline-flex items-center gap-1 p-x-3 p-y-2 radius-ui bg-telegram color-on-surface-inverse-fixed"
   href="https://t.me/share/url?url=…">Telegram</a>
```

لصف من الأزرار أقل من اللازم، استخدم حشوات محايدة وأظهر لون الخدمة عند التمرير:

```html
<a class="p-x-3 p-y-2 radius-ui bg-surface-container color-on-surface hover:bg-vk" href="…">VK</a>
```

## القيود

- في هذا الإصدار، لا يملأ `bg-fb-messenger` العنصر. يعين الصنف تدرجًا إلى `background-color`، ويتجاهله المتصفح.
- `bg-instagram` و `bg-skype` تعيين التدرج باستخدام `background`. هذا الاختزال يعيد صورة الخلفية والحجم والموقف الذي حددته فئات أخرى.
- هذه العائلة ليس لديها بادئات نقطة التوقف. بادئة الحالة الوحيدة هي `hover:`.

## انظر أيضًا

- [لون الخلفية](/ar/utilities/background/background-color/)
- [لون النصّ](/ar/utilities/text-formatting/text-color/)
