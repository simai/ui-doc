---
title: "حفظ النموذج ومعالجة الأخطاء"
description: "وضّح أن الحفظ جارٍ ثم اعرض تأكيدًا مقتضبًا. اجمع أخطاء النموذج في أعلاه مع رابط للخطأ الأول، وبيّن عددها على علامات التبويب، وعالج تعارض تعديلات المستخدمين."
---

# حفظ النموذج ومعالجة الأخطاء

قد يتطلب تحرير السجل وقتًا وعدة علامات تبويب. بعد الضغط على «حفظ» يحتاج المستخدم إلى معرفة النتيجة وموضع الخطأ الأول وما إذا عدّل شخص آخر السجل. أظهر انشغال الزر أثناء الحفظ، ثم «تم الحفظ» في رسالة قصيرة عند النجاح. عند الخطأ اعرض ملخصًا أعلى النموذج ورسالة بجانب كل حقل وعدد الأخطاء على التبويب. وعند تعارض التعديلات أظهر إشعارًا بخيارين.

## مثال

اختر ما سيجيب الخادم، ثم اضغط على "حفظ". عند ثلاثة أخطاء، سيتم توجيه التركيز إلى الملخص، حيث سيفتح "عند الخطأ الأول" علامة التبويب ويوجه المؤشر إلى الحقل.

:::example {id="recipes/save-and-errors/overview" label="أخبار" preview=sandbox log="sf-alert-action sf-tabs-change sf-notification" log_console=true log_open=false}
:::

## متى تستخدم هذا النمط؟

| الحالة | التصميم المناسب |
|:---|:---|
| يتم حفظ التسجيل باستخدام زر "حفظ" وليس في الطيران | هذا النمط |
| هناك الكثير من الأراضي، وتتفكك في المرافق. | هذا الوصفة مع عدد الأخطاء على الورق |
| يمكن تسجيل اثنين في نفس الوقت | وصفة مع اتجاه غريب |

لا تأخذ عندما:

- تطبيق الإعدادات يتم فورًا (في قسم التبديل، وعرض الجدول) — لا يلزم إدخال "تم".
- شكل في حقل واحد (البحث، الاشتراك) - خطأ في الحقل، دون ملخص؛
- خطوات كثيرة والترتيب مهم - الماجستير في الخطوات ([الخطوات](/ar/smart/navigation/steps/)).

## المكوّنات المستخدمة

| العنصر | المكوّن | الإعداد |
|:---|:---|:---|
| ملخص حول شكل "لم يتم الحفظ: N خطأ" مع الانتقال إلى أول (خطأين). | [إشعار](/ar/smart/feedback/alert/) | `status="error"`، `action-text="الانتقال إلى الخطأ الأول"`؛ التركيز على المراجعة |
| عدد الأخطاء في الورقة | [الودائع](/ar/smart/navigation/tabs/) | `items[].errors`، الانتقال - `goToError()` |
| الخطأ في الحقل - الإطار الأحمر والنص تحت الحقل | [حقل نصي](/ar/smart/forms/inputs/) | `invalid`, `error-message` |
| لا يُغلق "التخزين" ، بينما يأتي - مشغول | [الزر](/ar/smart/actions/buttons/) | `loading` |
| «الإلغاء» - هادئ، بعد 8 | [الزر](/ar/smart/actions/buttons/) | `appearance="ghost"` `scheme="on-surface"` |
| "تغيير غير مسجلة" تحت الزر | صفحة صفحة | `text-1/2 color-on-surface-variant` |
| رد الخادم: النجاح يذهب بمفرده ، "غير محفظة" - إلى الصليب | [`SF.notify`](/ar/guide/functions/actions/notify/) | `status`، `title`، `action`؛ الخطأ - `duration: 0` |
| إرسال رسالة خاصة إلى شخصين - إرسال رسالة خاصة إلى شخصين | [إشعار](/ar/smart/feedback/alert/) | `status="warning"`، "إظهار نسختها" - `action-text`، "حفظ بلدي" - `secondary-action-text` |

## الحالات

:::example {id="recipes/save-and-errors/states" label="الحالات" preview=sandbox}
:::

تظهر حقول فارغة عند إنشاء سجل جديد، وتظهر الأخطاء فقط بعد حفظ السجل للمرة الأولى، وليس أثناء إدخال البيانات.

## على الهاتف

عمود واحد؛ الشرائح تقسم السطر بالتساوي؛ الأزرار تحت النماذج في سطر واحد. افتح المثال على الشاشة بأكملها واختار عرض الهاتف.

:::example {id="recipes/save-and-errors/phone" label="الهاتف" preview=sandbox}
:::

## الكثافة

تنسيق إدخال في لوحة التحكم: بتركيز عالٍ: `data-sf-density="compact"` تحريك الحقول، والشرائح، والأزرار، معًا، إلى أسفل مستوى واحد.

:::example {id="recipes/save-and-errors/density" label="الكثافة" preview=sandbox}
:::

## صياغة النصوص

| الحالة | التصميم المناسب | تجنّب هذا |
|:---|:---|:---|
| نجاح | «محفوظة» | تم حفظ البيانات بنجاح! |
| الخصم | «لا يتم حفظها: 3 أخطاء» · «إلى الخطأ الأول» | “الشكل مكتمل بشكل خاطئ” |
| حقل | "فقط الحروف اللاتينية والأرقام والرقم". | “الشكل الخاطئ” |
| تعديل متزامن | «تمّ التعديل بواسطة: أنّا كوتوف، 14:32» · «عرض النسخة» · «حفظ النسخة الخاصة بي» | «الانفصال الإصدارات (409)» |
| انقطاع الاتصال | «لا يتم حفظها: لا توجد اتصال. التغييرات تبقى في شكل.» · «تكرار» | «Network error» |

## إمكانية الوصول

- بعد محاولة "حفظ" فاشلة، يذهب التركيز إلى ملخص (في حال وجود خطأين) أو إلى حقل واحد يحتوي على خطأ.
- يُصنف الحقل الذي يحتوي على خطأ على أنه غير صحيح، ويتم ربط رسالة الخطأ بهذا الحقل ويتم عرضها معه.
- في هذا المقال، يُقرأ "البحث، 2 أخطاء".
- الزر المشغّل يُظهر أن العملية قيد التنفيذ. عند الضغط عليه مرة أخرى، لا يتم إرسال أي شيء.
- مسار لوحة المفاتيح: حقول علامة التبويب → "حفظ" → "إلغاء"; الأسهم ← → - بين علامات التبويب.

## طريقة التنفيذ

- لا يمكن "الحفظ" أن يتم إيقافه. عند الضغط على زر "إيقاف"، لا يوضح ما هو الخطأ؛ بينما الضغط مع وجود أخطاء يعرض ملخصًا ويؤدي إلى الخطوة الأولى.
- الأخطاء تقع في البيانات الفعلية، وليست في رسائل "ظاهرة". "ظاهرة" تحدث فقط عندما لا يتم حفظ البيانات على الخادم.
- لا يتم تحديث التعديلات الخارجية بصمت. هناك طريقتان: إما الاطلاع على نسختها، أو الاحتفاظ بنسختك الخاصة.

## تعليمات لمساعد الذكاء الاصطناعي

```html
<!-- نمط SIMAI Framework «حفظ النموذج ومعالجة الأخطاء»، الإصدار ui-1ed6b6c9a040.
القواعد:
1. استخدم sf-button لزر «حفظ». أبقه متاحًا دون disabled واستخدم loading أثناء الطلب.
2. اعرض النجاح عبر SF.notify({status: 'success', title: 'تم الحفظ'}) واترك الإشعار يختفي تلقائيًا.
3. لأخطاء الخادم ضع invalid وerror-message على الحقول وtabs.items[].errors على التبويبات. عند خطأين فأكثر اعرض sf-alert status="error" أعلى النموذج بعنوان «تعذّر الحفظ» وعدد الأخطاء. اجعل action-text="الانتقال إلى الخطأ الأول" يستدعي tabs.goToError() وانقل التركيز إلى الملخص. عند خطأ واحد ركّز الحقل مباشرة.
4. عند انقطاع الاتصال أو غياب الإذن استخدم SF.notify({status: 'error', duration: 0, action: {label: 'إعادة المحاولة'}}). احتفظ بالتعديلات واعرض «لديك تغييرات غير محفوظة» أسفل الأزرار.
5. عند تعارض التعديلات اعرض sf-alert status="warning" فوق النموذج مع اسم المحرر والوقت. استخدم action-text="عرض نسختها" وsecondary-action-text="حفظ نسختي".
6. ضع «إلغاء» بعد «حفظ» بفاصل 8 وبنمط appearance="ghost" scheme="on-surface". -->
<div id="summary"></div>
<sf-tabs id="tabs" aria-label="أقسام السجل" items='[{"id":"main","label":"الإعدادات العامة"},{"id":"seo","label":"بحث"}]'>
  <div slot="panel-0"><sf-input id="slug" name="slug" label="عنوان الصفحة" required></sf-input></div>
  <div slot="panel-1"><sf-input id="seo-desc" name="seo-desc" label="وصف نتائج البحث" required></sf-input></div>
</sf-tabs>
<div class="flex flex-wrap gap-1/3 m-top-2">
  <sf-button id="save" text="حفظ"></sf-button>
  <sf-button appearance="ghost" scheme="on-surface" text="إلغاء"></sf-button>
</div>
<script type="module">
  const save = document.querySelector('#save');
  const tabs = document.querySelector('#tabs');
  save.addEventListener('click', async () => {
    save.setAttribute('loading', '');
    try {
      const answer = await fetch('/api/news/1', {method: 'PUT', body: new FormData()});
      if (answer.ok) return SF.notify({status: 'success', title: 'تم الحفظ'});
      const {errors} = await answer.json(); // [{field, tab, message}]
      errors.forEach(({field, message}) => {
        const input = document.querySelector('#' + field);
        input.setAttribute('invalid', '');
        input.setAttribute('error-message', message);
      });
      tabs.items = tabs.items.map((tab) => ({...tab, errors: errors.filter((e) => e.tab === tab.id).length || undefined}));
      if (errors.length > 1) {
        const alert = document.createElement('sf-alert');
        alert.setAttribute('status', 'error');
        alert.setAttribute('heading', `لم يُحفظ: ${errors.length} أخطاء`);
        alert.setAttribute('action-text', 'الانتقال إلى الخطأ الأول');
        alert.addEventListener('sf-alert-action', () => tabs.goToError());
        document.querySelector('#summary').replaceChildren(alert);
        const focusBox = () => {
          const box = alert.querySelector('.sf-alert'); // لا يكتب المالك إطارًا على الفور
          if (!box) return requestAnimationFrame(focusBox);
          box.tabIndex = -1;
          box.focus();
        };
        focusBox();
      }
    } catch {
      SF.notify({status: 'error', title: 'تعذّر الحفظ بسبب انقطاع الاتصال', text: 'بقيت التغييرات في النموذج.', duration: 0});
    } finally {
      save.removeAttribute('loading');
    }
  });
</script>
```

## مواضع الاستخدام

- نموذج سجل Larena للأخبار أو المنتجات أو الصفحات.
- بطاقة تسجيل SIMAI Pro.
- الرسالة في البريد - الشريحة والشحن.

## ملاحظات التنفيذ

يتم تجميع النموذج من خلال تجميع الحقول، والنماذج، والإشعارات، كما في المثال: "ملخص الأخطاء"، و "تحديد"، و "تم وجود تغييرات غير محفوظة".

## مواضيع ذات صلة

- [اختيار طريقة عرض الرسالة](/ar/recipes/notify/which-message/)
- [بطاقة السجل](/ar/recipes/edit/record-card/)
- [الودائع](/ar/smart/navigation/tabs/), [حقل نصي](/ar/smart/forms/inputs/), [إشعار](/ar/smart/feedback/alert/)
