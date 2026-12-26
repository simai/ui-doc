---
title: "عائلة الخطوط"
description: "يقوم بتحويل النص إلى مجموعة خطوط sans-serif أو serif أو monospace."
---

# عائلة الخطوط

`sans` و `serif` و `mono` حدد عائلات الخطوط من خلال رموز التصميم. استخدم `mono` للرمز والمعرفات والأرقام التي تمت مقارنتها بالأرقام بالأرقام. استخدم `serif` للحصول على مظهر يشبه الكتاب.

## مثال

تبيّن التسمية فوق كل مثال اسم الصنف المستخدم فيه.

:::example {id="utilities/typography/font-family" label="sans, serif, mono"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `sans` | `font-family: var(--sf-sans)` | — |
| `serif` | `font-family: var(--sf-serif)` | — |
| `mono` | `font-family: var(--sf-mono)` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-sans` | 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif, BlinkMacSystemFont, "Segoe UI",,
    روبوتو، "هلفيتيكا نيوي"، أريال، "نوتو بلا"، سان سيريف، "لون أبل الرموز التعبيرية"، "سيغوي واجهة المستخدم الرموز التعبيرية"، "سيغوي رمز واجهة المستخدم"، "نوتو اللون الرموز التعبيرية"`  —
| `--sf-serif` | `ui-serif, Georgia, Cambria, "Times New Roman", Times, serif` |
| `--sf-mono` | `ui-monospace، SFMono-Regular، Menlo، موناكو، Consolas، "Liberation Mono"،
    "Courier New"، أحادي الفضاء`  —

## الاستخدام

كل صنف تقرأ رمزها المميز: `--sf-sans` أو `--sf-serif` أو `--sf-mono`. كل رمز يسرد الخطوط بالترتيب. يستخدم المتصفح أول خط متاح.

```html
<p>Build command: <code class="mono">npm run build</code></p>
<blockquote class="serif italic">اقتباس بخطّ مناسب للكتب.</blockquote>
```

لاستخدام خط العلامة التجارية في كل مكان يتم فيه استخدام الرمز المميز، قم بتجاوزه في موضوع المشروع:

```css
:root {
  --sf-serif: "PT Serif", ui-serif, Georgia, serif;
}
```

## القيود

- السمة تحدد خط الصفحة مع `--sf-text--family`. الصنف `sans` تستخدم كومة النظام، والتي قد تختلف عن خط الجسم.
- هذه العائلة ليس لديها عرض شاشة أو بادئات الحالة.

## انظر أيضًا

- [الخطوط والطباعة](/ar/guide/size-and-type/typography/)
- [جميع رموز التصميم](/ar/guide/colour/all-tokens/)
