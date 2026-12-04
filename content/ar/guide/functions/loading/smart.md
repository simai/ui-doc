---
title: "تعريف مكوّن ذكي"
description: "استخدم SF.smart وSF.SfBaseElement وSF.html وSF.render وSF.nothing لبناء مكوّن مشروع على قاعدة المكوّنات الذكية المشتركة."
---

# تعريف مكوّن ذكي

يمكن للمشروع استخدام نفس القاعدة كمكوّنات إطار لقراءة الإعدادات من السمات، واستخدام لغة الصفحة، وتقديم قالب. `SF.smart` يعرض الطبقة الأساسية والمساعدين. تتوفر وظائف الصنف والقالب أيضًا مباشرةً على `SF`.

## الاستخدام

```js
await SF.loadSmartBase();
const {SfBaseElement, html} = SF.smart;

class ProjectGreeting extends SfBaseElement {
  static get props() { return {name: {type: String, default: 'guest'}}; }
  template() { return html`<p>مرحبًا، ${this.getProp('name')}!</p>`; }
}
ProjectGreeting.define('project-greeting');
```

| عضو | الغرض |
|:---|:---|
| `SF.smart.SfBaseElement`, `SF.SfBaseElement` | Smart عنصر صنف أساسية. A صنف فرعية تعلن الإعدادات في `static get props()`، يجعل مع `template()`، ويسجل علامتها مع `define(tag)`. |
| `SF.smart.html`, `SF.html` | علامة قالب مضاءة تستخدم لتقديم العناصر الذكية. |
| `SF.smart.render`, `SF.render` | يعرض قالب في عقدة مع `render(template, node)`. |
| `SF.smart.nothing`, `SF.nothing` | يمثل موضع فارغ في قالب ولا يعرض أي محتوى. |
| `toBoolean`, `toNumber`, `normalizeEnum`, `parseJsonAttribute`, `toAttributeName` | مساعدو قراءة الأرقام والأرقام والقيم المسموح بها و JSON وتحويل اسم خاصية إلى اسم سمة. |

## التوافر

يقوم العنصر الذكي الأول في الصفحة بتحميل القاعدة. يمكن للبرنامج النصي أيضًا [`await SF.loadSmartBase()`](/ar/guide/functions/loading/smart-base/). على صفحة بدون أي منهما، لا يتوفر `SF.smart`.

## مثال

يقرأ المكوّن `project-greeting` اسمًا من سمة ويلقي تحية. يغير الزر السمة. يُعيد المكوّن ويظهر السجل الاسم الجديد.

:::example {id="guide/functions/smart" label="تحديد مكون ذكي" preview=sandbox log_console=true}
:::

## الحالات الخاصة

- استخدم بادئة العلامة الخاصة بمشروعك. البادئة `sf-` محجوزة لمكوّنات الإطار.
- يتضمن المشروع نص مكوّن خاص به. لتحميل Loader للمكوّن حسب العلامة، قم بتسجيله كـ [حزمة مكوّن](/ar/guide/connection/loader/#حزم-المكوّنات).

## انظر أيضًا

- [نموذج المكوّن](/ar/guide/smart-components/model/) يصف أجزاء من مكوّن الذكية.
- [إعداد المشروع](/ar/guide/connection/project-setup/) يشرح الحدود بين الإطار ومكوّنات المشروع.
