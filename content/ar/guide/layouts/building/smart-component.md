---
title: "المكوّنات الذكية في التخطيط"
description: "يمكن للمكوّن الذكي أن يعرض نوع عقدة للتخطيطات من خلال عقد إعلاني."
---

# المكوّنات الذكية في التخطيط

يمكن أن يصبح المكوّن الذكي عقدة في تخطيط. يحدد عقده الإعدادات التي تقبلها العقدة وما يصدره العارض.

## مكوّنات Smart والمكوّنات المركبة في تخطيط

تعرض مكوّنات Smart أنواع عقد التخطيط من خلال عقد إعلاني. لسلوكهم والأحداث والحالات والمنافذ المضيفة، انظر [التجميعات](/ar/guide/smart-components/assemblies/) و [بيانات الخادم](/ar/guide/smart-components/data/).

قبل استخدام مكوّن من الكتالوج في فتحة تخطيط، تحقق من أنه يحتوي على عقد إعلاني تم التحقق منه وتم نشره.

## العقد الإعلاني

يجب أن يقوم المكوّن الذكي **بنشر عقد إعلاني** قبل أن تتمكن من إدراجه في تخطيط. يعلن قسم `composition.declarative` في بيانها اسم النوع والإعدادات المقبولة وفتحات العرض والأصول. يستمد الإطار نوع التكوين واضح من هذا القسم مع `compositionTypeFromSmartManifest`.

الحقول المطلوبة هي `standard` و `type` و `mode` و `profiles` و `props` و `slots` و `renderer` و `assets`. الحقول الاختيارية هي `presentation` و `data` و `events` و `persistence` و `host_port`. يربط المنفذ المضيف المكوّن بالتطبيق. انظر [المنافذ وحزم الاختبار](/ar/guide/standards/ports/).

تطبق القواعد التالية:

- يمكن أن تحتوي `props` العقدة على الإعدادات المدرجة في `composition.declarative.props` فقط. يجب أن يظهر كل منها أيضًا في قسم `inputs` الخاص ببيان المكوّن. أي إعداد آخر ينتج `schema_additional_property`، حتى لو قبله المكوّن في HTML.
- استخدم النوع المعلن للسمة في البيان. لإعداد سلسلة، اكتب `"size": "1"`. ينتج الرقم `1` `schema_enum`. بالنسبة للبوليان، استخدم `true` أو `false`.
- تصف عقود بيانات المكوّن البيانات التي تم توفيرها من التطبيق مثل صفوف الجدول والأعمدة. مرر هذه البيانات كبيانات، خارج قائمة السمات.
- الإعلان عن الأحداث باستخدام أسماء من قسم `events` في البيان.

في توزيع الإطار، ينشر الزر عقدًا إعلانيًا لـ `smart.button`. تنشر مكوّنات حزمة المنتج العقود في قوائمها الخاصة. على سبيل المثال، يعرض جدول `pro` `smart.data-view` مع بيانات `columns` و `rows`. للحصول على القائمة الحالية، تحقق من `composition.declarative` في القوائم في `distr/smart/<folder>/smart.manifest.json` في توزيع `ui` أو `src/smart/<folder>/smart.manifest.json` في حزمة.

ألف `smart.button` العقدة تقبل `template`, `size`, `height`, `appearance`, `scheme`, `status`, `text-position`, `text`, `segment`, `icon`, `icon-start`, `icon-end`, `icon-position`, `spacing`, `radius`, `loading`, `disabled`, `native-type`, `form`, `name`, `value`, `href`, `target`, `rel`, `shortcut`, `shortcut-listen`, `expanded`, `pressed`, `text-pressed`, `theme-cycle` — و `aria-label`. القيم تطابق [سمات زر زر](/ar/smart/actions/buttons/). الاستخدام `appearance` لنمط زر. كبار السن `type` الاسم غير صالح في مستند تخطيط.

## كيف يتم تقديم العقدة الذكية كـ HTML

المثال التالي يحدد عقدة زر:

```json
{
  "id": "contact",
  "type": "smart.button",
  "props": {"text": "تواصل معنا", "native-type": "button"}
}
```

يُصدر جهاز العرض `custom-element` علامة `<sf-button>` مع `native-type="button"` و`text` المحدد. يفلت من قيم الإعداد قبل كتابتها كسمات. تسرد نتيجة `render()` الأصل `smart/button` المعلن وتضيف إدخالًا إلى `hydration` يحدد العقدة التي تحتاج إلى أن تصبح تفاعلية في المتصفح. يقوم Loader بتهيئة ذلك مثل أي مكوّن ذكي آخر في الصفحة.

لاستخدام `smart.button`، قم بتوسيع السجل المدمج مع نوعه. يتضمن التوزيع بيان الزر إلى جانب رمز المكوّن. استخدم `extendRegistry` لدمجه مع الأنواع المضمنة:

```js
const buttonManifest = await fetch(window.sfPath + 'smart/button/smart.manifest.json')
  .then((response) => response.json());
const registry = SF.Composition.extendRegistry([
  SF.Composition.compositionTypeFromSmartManifest(buttonManifest),
]);
const result = await SF.Composition.render(doc, { registry });
```

هنا، المستند المسمى `doc` يحتوي على قسم مع عنوان وعمودين. العمود الأول يحتوي على فقرة. والثاني يحتوي على عقدة الزر الموضحة أعلاه.

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "locale": "ru",
  "root": {"id": "page", "type": "layout.page", "slots": {"default": [
    {"id": "intro", "type": "layout.section", "slots": {"default": [
      {"id": "title", "type": "content.heading",
       "data": {"level": 1, "content": [{"type": "text", "value": "من نحن"}]}},
      {"id": "grid", "type": "layout.columns", "props": {"columns": 2}, "slots": {"columns": [
        {"id": "col-left", "type": "content.paragraph",
         "data": {"content": [{"type": "text", "value": "نبني واجهات المستخدم."}]}},
        {"id": "contact", "type": "smart.button",
         "props": {"text": "تواصل معنا", "native-type": "button"}}
      ]}}
    ]}}
  ]}}
}
```

يحتوي `result.html` على:

```html
<main data-sf-composition-id="page"><section class="p-y-8" data-sf-composition-id="intro"><div class="container m-inline-auto" data-sf-composition-part="frame"><div class="gap-y-3" data-sf-composition-part="content"><h1 data-sf-composition-id="title">من نحن</h1><div class="sf-composition-columns grid gap-4 grid-col-2" data-sf-composition-id="grid" data-composition-columns="2"><div class="sf-composition-column"><p data-sf-composition-id="col-left">نبني واجهات المستخدم.</p></div><div class="sf-composition-column"><sf-button native-type="button" text="تواصل معنا"></sf-button></div></div></div></div></section></main>
```

يصدر المُصيّر سمات العقدة الذكية بالترتيب الأبجدي لأن التطبيع يفرز مفاتيح الملكية. على سبيل المثال، يسبق `native-type` دائمًا `text` بغض النظر عن ترتيب الإدخال الخاص بهم. تظل الخاصية المقدمة صراحة سمة حتى لو كانت تتطابق مع الافتراضي.

`result.assets` هو `["composition/layout", "smart/button"]`. قيمة `result.hydration` هي `[{"id": "contact", "type": "smart.button", "element": "sf-button"}]`.

بعد إدراج `result.html` في الصفحة، Loader العثور على `<sf-button>` وتحميل الزر. الأنواع المضمنة لا تحتوي على عارض زر قائم على الصنف، لذلك تحتاج الصفحة التي تحتوي على هذه العقدة الذكية Loader. لتقديم زر يستند إلى صنف مثل `<button class="sf-button …">`، العرض أ [نوع مخصص](/ar/guide/layouts/reference/custom-type/) العارض. الرمز الذي يحتاج إلى تعريف العنصر يمكن أن ينتظر `SF.whenDefined('sf-button')` أو `customElements.whenDefined('sf-button')`. انظر [أحداث Loader](/ar/guide/connection/loader/#أحداث-المحمّل). الزر يستخدم المعيار `click` حدث لتفعيل الماوس ولوحة المفاتيح. يمكنك تفويض التعامل مع أحد الوالدين المشترك.

يستخدم `createRegistry(list)` القائمة المقدمة كسجل كامل. سيرفض السجل الذي يحتوي على نوع الزر فقط مستندًا به `layout.page` كـ `type_unknown`. لإضافة نوع مخصص مع الاحتفاظ بأنواع مضمنة، استخدم `extendRegistry`.

لا تحتوي الوثيقة على معالجات JavaScript. يشير المكوّن إلى الإجراءات من خلال الأحداث، ويحدد المشروع كيفية الاستجابة. انظر [المكوّنات الذكية](/ar/guide/smart-components/).

## انظر أيضًا

- تغطي [التجميعات](/ar/guide/smart-components/assemblies/) و [بيانات الخادم](/ar/guide/smart-components/data/) المكوّنات المركبة والطرق والمنافذ المضيفة.
- [المدمج في أنواع](/ar/guide/layouts/introduction/levels/#المدمج-في-أنواع) يصف `layout.scope`.
- يصف [أين تجد المواصفات؟](/ar/guide/layouts/reference/specification/) حزمة التوجيه التكوين.
