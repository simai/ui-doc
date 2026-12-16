---
title: "نقل الكتل وإدراجها"
description: "نقل العقد على قماش وإدراج كتل من المكتبة باستخدام الماوس، لمسة، أو لوحة المفاتيح."
---

# نقل الكتل وإدراجها

**نقل عقدة** عن طريق سحب مقبض شريط الأدوات باستخدام رمز `drag_indicator`. إذا لم يكن هناك مقبض، اسحب الملصق على مخطط التحديد. لنقل عقدة من شجرة الهيكل باستخدام لوحة المفاتيح، اضغط على مساحة لاستلامها، استخدم مفاتيح الأسهم لاختيار الوجهة، ثم اضغط على Enter لإسقاطها أو الهروب للإلغاء. ينبعث التراكب `sf-editor-overlay-move` مع الأصل الجديد والفتحة والموضع.

**بناء مكتبة كتلة** مع `<sf-sortable mode="copy">`. تبقى البطاقة في المكتبة، ويتلقى قماش حدث الإدراج مع بطاقة المكتبة في `item`. يقرر التطبيق ما إذا كان سيتم إدراج عقدة أو كتلة المشروع (قالب وصفة) لتلك البطاقة. تعيين `accepts="blocks"` على تراكب حتى نقاط الإدراج قبول البطاقات.

يوضح المثال التالي كيف يعالج التطبيق التحركات والإدراج:

```js
overlay.addEventListener('sf-editor-overlay-move', (event) => {
  const {node_id, parent_id, slot, index} = event.detail;
  applyAndSave({type: 'move', node_id, parent_id, slot, index});
});
overlay.addEventListener('sf-editor-overlay-insert', (event) => {
  const {parent_id, slot, index, item} = event.detail; // item is a card from the library
  applyAndSave({type: 'insert', parent_id, slot, index, block: item});
});
overlay.setDropFilter({filter: (place) => place.slot !== 'header'});
```

يوفر التطبيق `applyAndSave`. استخدم `setDropFilter` لإخفاء الوجهات التي سيرفضها التطبيق، مثل رأس قالب مشترك. يتخذ التطبيق القرار النهائي من خلال التحقق من صحة المستند وحفظه مع المراجعة المتوقعة.
