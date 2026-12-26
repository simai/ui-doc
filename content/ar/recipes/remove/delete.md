---
title: "الحذف"
description: "اختر طريقة الحذف بحسب من يتأثر به وإمكانية التراجع: حذف فوري مع زر تراجع، أو تأكيد داخل الصف، أو نافذة تطلب كتابة الاسم."
---

# الحذف

اختر طريقة الحذف بحسب أثره في الآخرين وإمكانية استعادة العنصر. احذف العنصر الشخصي القابل للاسترجاع فورًا مع زر «تراجع» في الإشعار. اطلب تأكيد حذف العنصر المشترك داخل صفه. وللحذف النهائي المؤثر في كثيرين، افتح نافذة تبيّن العواقب وتطلب كتابة الاسم للتأكيد.

## مثال

### حذف عنصر شخصي قابل للاسترجاع

احذف المرشح من خلال «⋯»: وسيختفي فورًا، وسيظهر إشعار "إعادة".

:::example {id="recipes/delete/own" label="الفلتر الخاص بك" preview=sandbox log="sf-list-apply sf-toast-action" log_console=true log_open=false}
:::

### تأكيد حذف عنصر مشترك داخل صفه

اضغط على سلة التسوق: سيتم تحويل النص إلى سؤال. "إلغاء" سيعيد النص ويركز على سلة التسوق.

:::example {id="recipes/delete/shared" label="ملف المشروع" preview=sandbox log="sf-confirm-answer" log_console=true log_open=false}
:::

### تأكيد الحذف النهائي في نافذة

انقر على "حذف الموقع"، ثم على الزر الأحمر دون إدخال اسم: سيتحرك المؤشر في الحقل، وسيظهر شرح أسفله.

:::example {id="recipes/delete/final" label="حذف الموقع" preview=sandbox log="sf-modal-open sf-modal-closed" log_console=true log_open=false}
:::

## متى تستخدم هذا النمط؟

| ما يزيل | كيف تسأل |
|:---|:---|
| الوسائل الخاصة بك: الفلتر الخاص بك، الوسائل السوداء، نوع لوحة الخاصة بك | إزالة على الفور، إشعار مع "العودة" |
| الموضوع: ملف المشروع، التعليق، المشارك | سؤال في الخط الذي اضغط فيه على "إزالة" |
| لا يمكن إرجاع أو إدخال الكثير: الموقع، قاعدة، جميع البيانات | نافذة: عواقب, "لا يمكن العودة" إدخال الاسم |

إجراء خطير لا يزيل، وهو إيقاف الموقع وإعادة الإعدادات. يتم طرح نفس السؤالين، بنفس الطريقتين.

## الحالات

عند حذف، يتم ذلك فورًا، بينما يظهر رسالة "إعادة". أثناء عملية الحذف، يتم تعطيل الزر. إذا لم يتم الحذف بنجاح، فإن الإشعار يشرح السبب ويقدم خيارًا لتكرار العملية. سيظهر مكان فارغ بعد الحذف، يشير إلى مكان البحث عن العنصر المحذوف.

:::example {id="recipes/delete/states" label="الحالات" preview=sandbox}
:::

## على الهاتف

يظهر نافذة التأكيد على الشاشة بأكملها، مع أزرار متباعدة فوق بعضها البعض وعرضها كاملاً. افتح المثال وشاهد كيف تظهر الأزرار بعرض الشاشة.

:::example {id="recipes/delete/phone" label="الهاتف" preview=sandbox}
:::

## الكثافة

في لوحة التحكم، عملية التأكيد تتم بفعالية في تصميم مضغوط: `data-sf-density="compact"` يتم تقليل النص والحقول والأزرار إلى الحد الأدنى.

:::example {id="recipes/delete/density" label="الكثافة" preview=sandbox}
:::

## المكوّنات المستخدمة

| العنصر | المكوّن | الإعداد |
|:---|:---|:---|
| إزالة "في قائمة الخطوط" | [القائمة](/ar/smart/content/list/) | العمل `{id: 'delete', destructive: true}` في `actions` |
| “العودة” | [إشعار](/ar/smart/feedback/toast/) | `title` يسمى بعيد، `action-text="تراجع"`، `duration="8000"` |
| كورينا في الخط | [زر مع أيقونة](/ar/smart/actions/icon-buttons/) | `icon="delete"` `appearance="ghost"` `scheme="on-surface-variant"`، `aria-label` مع الاسم |
| السؤال في الخط | [تأكيد الإجراء](/ar/smart/actions/confirm/) | `question` يقول أنه سيتم إزالتها ومن يملكها; `status="danger"`، `accept-text="حذف"` |
| الزر الذي يفتح النافذة | [الزر](/ar/smart/actions/buttons/) | `status="danger"` `appearance="outline"`, `data-sf-modal-open` |
| نافذة | [نافذة](/ar/smart/overlays/modal/) | `heading` - سؤال مع الاسم؛ شكل في `slot="content"`، `show-footer="false"` |
| العواقب | البكاء | `bg-surface-container radius-surface p-1`؛ عبارة حاسمة - صف منفصل `weight-5` |
| مقدمة الاسم | [حقل نصي](/ar/smart/forms/inputs/) | التوقيع "لإثبات، أدخل ..."، `error-message` يشرح الضغط المبكر |
| ردود النوافذ | [الزر](/ar/smart/actions/buttons/) | اللون الأحمر المطحون `status="danger"` الأولى، ثم "إلغاء" `appearance="ghost"` `scheme="on-surface"` |

## إمكانية الوصول

- نافذة التأكيد – `role="alertdialog"` بعنوان سؤال؛ مع التركيز على "إلغاء" عند الفتح، وليس "حذف".
- `Escape` يغلق النافذة ويعيد التركيز على الزر الذي فتحها.
- مربع إدخال الاسم يرتبط مع تفسير ما يجب أن تجمع.
- إرجاع الرسالة — هي زر بأسماء واضحة؛ الرسالة تنتظر حتى يتم التركيز عليها.

## طريقة التنفيذ

:::example {id="recipes/delete/do-dont" label="طريقة التنفيذ"}
:::

- السؤال يطرح ما الذي سيتم الحذف. "هل تريد حذف "ميزانية ديسمبر.xlsx"؟" - الشخص يرى ما الذي يُسأل عنه. "هل أنت متأكد؟" مع زر "موافق" يؤكد دون قراءة.
- إزالة — حمراء، والأخطاء أيضًا حمراء، ولكنها كلمات مختلفة. بالنسبة للأزرار والقوائم، فهي خطرة (`status="danger"`)؛ أما بالنسبة للمجالات والرسائل والإشعارات، فهي أيضًا خطرة (`error`).
- لا يسألون عن ذلك. السؤال يظهر عندما يمكن استعادة ما هو بعيد بسهولة، مما يدفع إلى الضغط على "حذف" دون تفكير، وعندها السؤال لن يكون مفيدًا في المكان الذي تحتاجه فيه.
- زر "إيقاف" في نافذة التطبيق دائمًا ما يكون ملونًا. لا يمكن إلغاء تفعيله حتى يتم إدخال اسم. بمجرد الضغط عليه، سيقوم المؤشر بالانتقال إلى حقل الإدخال، مع إشارة إلى أنه مطلوب.

## تعليمات لمساعد الذكاء الاصطناعي

```html
<!-- نمط SIMAI Framework «الحذف»، الإصدار ui-1ed6b6c9a040.
القواعد:
1. اختر طريقة التأكيد بحسب أثر الحذف في الآخرين وإمكانية استعادة العنصر.
2. احذف العنصر الشخصي القابل للاسترجاع فورًا. اعرض sf-toast بعنوان يسمّي المحذوف وaction-text="تراجع" وduration="8000". أعد السجل عند sf-toast-action.
3. للعنصر المشترك استخدم sf-confirm داخل صفه. حدّد في question اسم العنصر والأشخاص المتأثرين، مع status="danger" وaccept-text="حذف". يعيد «إلغاء» الصف والتركيز إلى زر الحذف.
4. للحذف النهائي افتح sf-modal بعنوان heading يتضمن اسم العنصر، مع النموذج في slot="content" وshow-footer="false". اشرح العواقب في bg-surface-container radius-surface p-1، وضع «يتعذر التراجع» في سطر مستقل weight-5، واطلب كتابة الاسم للتأكيد.
5. ضع sf-button native-type="submit" status="danger" أولًا بزر ممتلئ، ثم «إلغاء» مع appearance="ghost" scheme="on-surface" data-sf-modal-close. عند الإرسال قبل إدخال الاسم اضبط invalid وركّز الحقل.
6. تعرض النافذة نسخة من النموذج. اربط مستمعات submit وinput بـ document.
7. استخدم danger للأزرار وعناصر القائمة وerror للحقول والرسائل. اذكر العنصر والنتيجة صراحةً في سؤال التأكيد. -->
<div data-sf-overlay-container data-sf-density="compact">
  <sf-button status="danger" appearance="outline" icon-start="delete" text="حذف الموقع" data-sf-modal-open="delete-site"></sf-button>
  <sf-modal modal-id="delete-site" heading="حذف الموقع shop-example?" show-footer="false" width="var(--sf-g4)">
    <form slot="content" data-delete-form class="flex flex-col" novalidate>
      <div class="bg-surface-container radius-surface p-1 flex flex-col gap-1/2">
        <p class="m-0">سيُحذف الموقع, 3 قواعد بيانات, 1,2 غيغابايت من الملفات و 14 نسخ احتياطية.</p>
        <p class="m-0 weight-medium">يتعذر التراجع عن الحذف.</p>
      </div>
      <div class="m-top-2"><sf-input name="confirm" label="للتأكيد، اكتب shop-example" autocomplete="off" error-message="اكتب shop-example — لتأكيد الحذف"></sf-input></div>
      <div class="m-top-3 flex flex-wrap gap-2">
        <sf-button native-type="submit" status="danger" text="حذف الموقع"></sf-button>
        <sf-button appearance="ghost" scheme="on-surface" text="إلغاء" data-sf-modal-close="delete-site"></sf-button>
      </div>
    </form>
  </sf-modal>
</div>
<script type="module">
  document.addEventListener('submit', async (event) => {
    const form = event.target;
    if (!form.matches?.('[data-delete-form]')) return;
    event.preventDefault();
    const field = form.querySelector('sf-input[name="confirm"]');
    if (String(field.value ?? '').trim() !== 'shop-example') { field.setAttribute('invalid', ''); field.focus(); return; }
    await fetch('/sites/shop-example/', {method: 'DELETE'});
    document.querySelector('sf-modal[modal-id="delete-site"]').close();
  });
</script>
```

يحدد عرض النافذة `width`، ويجمع صفحة العواقب.

## مواضيع ذات صلة

- [قائمة السجلات](/ar/recipes/find/resource-list/)
- [بطاقة السجل](/ar/recipes/edit/record-card/) – “إزالة” في القائمة “<”
