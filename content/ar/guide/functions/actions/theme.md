---
title: "السمة"
description: "حدد وضع الضوء أو الظلام أو النظام باستخدام SF.Loader، وقراءة السمة النشطة وتفضيلات المستخدم، والاستماع إلى تغييرات السمة."
---

# السمة

Loader يختار سمة الصفحة ويتذكر تفضيل المستخدم. تستخدم برامج نص الصفحة نفس الوظائف مثل عناصر التحكم في السمة المضمنة لتعيين التفضيل، وتبديل أوضاع الإضاءة والظلام، وقراءة السمة الحالية، والاستماع إلى التغييرات.

## الاستخدام

```js
SF.Loader.setTheme('dark');     // حفظ اختيار صريح
SF.Loader.setTheme('system');   // العودة إلى إعداد النظام
SF.Loader.changeTheme();        // فاتح ↔ داكن

SF.Loader.theme;                // 'light' أو 'dark' للسمة الحالية
SF.Loader.themePreference;      // 'system' أو 'light' أو 'dark' لاختيار المستخدم

window.addEventListener('sf-theme-change', (event) => {
  const {theme, preference} = event.detail;
});
```

| عضو | السلوك |
|:---|:---|
| `setTheme(preference)` | يحفظ `'light'` أو `'dark'` في ملف تعريف الارتباط `sf-theme`. يمر `'system'` مسح ملف تعريف الارتباط حتى السمة يتبع الجهاز. يعود `true` على النجاح أو `false` إذا كانت القيمة غير صالحة أو Loader لا يدير السمة. |
| `changeTheme()` | التبديل من السمة المرئية إلى نقيضها. ترجع نفس النتيجة مثل `setTheme`. |
| `theme` | السمة مرئي حاليا على الصفحة. |
| `themePreference` | تفضيل المستخدم. قيمة `system` تعني عدم وجود اختيار واضح للضوء أو الظلام. |

ينطلق حدث `sf-theme-change` على `window` مرة واحدة عند بدء التشغيل ومرة أخرى كلما تغير السمة أو التفضيل.

## التوافر

تتوفر وظائف السمة في `SF.Loader` بعد حدث `sf-loader-init`. تصبح قيم `theme` و `themePreference` متاحة عندما يختار Loader السمة الأولية. استخدم [`await SF.ready`](/ar/guide/functions/loading/ready/) لانتظار Loader.

## مثال

يدير موقع التوثيق هذا السمة الخاصة به. في المثال، يدير Loader السمة داخل الإطار. تتصل الأزرار بـ `setTheme` و `changeTheme`، ويعرض السطر أدناه `theme` و `themePreference`، ويظهر السجل `sf-theme-change`. لا يحتوي الإطار على ملفات تعريف ارتباط، وبالتالي يستمر التفضيل حتى إعادة التحميل.

:::example {id="guide/functions/theme" label="اضبط السمة من نص برمجي" theme_switch=true log_console=true}
:::

يعمل هذا المفتاح المستند إلى الصنف على أي صفحة تستخدم Loader:

```html
<button type="button" class="sf-theme-button" data-theme="system">إعداد النظام</button>
<button type="button" class="sf-theme-button" data-theme="light">فاتح</button>
<button type="button" class="sf-theme-button" data-theme="dark">داكن</button>
```

جرّب التبديل على صفحة [السمات](/ar/guide/colour/themes/) أو في رأس المستند.

## الحالات الخاصة

- تعيين `window.SF_BOOT_CONFIG = {theme: false}` للسماح للمشروع بإدارة صنف السمات على `<html>`. ثم ترجع وظائف سمة Loader `false`.
- إذا كانت ملفات تعريف الارتباط غير متوفرة، كما هو الحال في إطار رمل، يستمر التحديد فقط لجلسة الصفحة الحالية.
- مع تحديد `system`، يتم تحديث السمة فورًا عند تغيير تفضيل الجهاز.

## انظر أيضًا

- [السمات](/ar/guide/colour/themes/) يشرح اختيار السمة وتطبيق موضوع مختلف على جزء من الصفحة.
- يوفر [عنصر الاختيار المقسّم](/ar/smart/actions/segmented/) محدد سمة جاهز.
