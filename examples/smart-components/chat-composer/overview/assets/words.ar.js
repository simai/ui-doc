// نصوص حقل الرسالة والمرفقات بالعربية.
(() => {
  const messages = {
    "sf-chat-composer": {
      "attach-label": "إرفاق ملف",
      "bad-type-text": "نوع الملف غير مدعوم",
      "busy-files-text": "يمكن إرسال الرسالة ذات المرفقات بعد انتهاء الرد.",
      "busy-text": "انتظر الرد أو أوقِف الانتظار.",
      "count-text": "{count} من {max}",
      "drop-text": "أفلِت الملف لإرفاقه",
      "field-label": "الرسالة",
      "hint-text": "يرسل Enter الرسالة، ويضيف Shift+Enter سطرًا.",
      "placeholder-text": "اطرح سؤالًا",
      "queue-hint-text": "يرسل Enter الرسالة بعد الرد، ويضيف Shift+Enter سطرًا.",
      "queue-label": "الإرسال بعد الرد",
      "send-label": "إرسال",
      "size-b-text": "{n} بايت",
      "size-gb-text": "{n} غيغابايت",
      "size-kb-text": "{n} كيلوبايت",
      "size-mb-text": "{n} ميغابايت",
      "stop-label": "إيقاف الانتظار",
      "too-big-text": "يتجاوز حجم الملف {size}",
      "too-long-text": "تتجاوز الرسالة {max} حرفًا.",
      "too-many-text": {
        "zero": "الحدّ الأقصى للمرفقات: {max}",
        "one": "الحدّ الأقصى للمرفقات: {max}",
        "two": "الحدّ الأقصى للمرفقات: {max}",
        "few": "الحدّ الأقصى للمرفقات: {max}",
        "many": "الحدّ الأقصى للمرفقات: {max}",
        "other": "الحدّ الأقصى للمرفقات: {max}"
      }
    },
    "sf-file-preview": {
      "aria-label": "ملف",
      "download-label": "تنزيل {name}",
      "remove-label": "إزالة {name}",
      "uploading-label": "جارٍ رفع {name}",
      "error-text": "تعذّر الرفع",
      "error-line": "تعذّر الرفع: {message}",
      "retry-text": "إعادة المحاولة",
      "retry-label": "إعادة محاولة رفع {name}",
      "delete-label": "حذف {name}",
      "delete-question": "هل تريد حذف «{name}»؟",
      "delete-text": "حذف",
      "viewer-previous": "الملف السابق",
      "viewer-next": "الملف التالي"
    }
  };
  const register = () => SF.language.registerAll('ar', messages);
  if (window.SF?.language) register();
  else window.addEventListener('sf-loader-init', register, {once: true});
})();
