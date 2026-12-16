// نصوص أدوات معاينة الرسالة بالعربية.
(() => {
  const messages = {
    "sf-mail-canvas": {
      "frame-label": "معاينة الرسالة",
      "frameLabel": "معاينة الرسالة",
      "layer-label": "طبقة التحرير فوق الرسالة",
      "layerLabel": "طبقة التحرير فوق الرسالة",
      "preview-label": "المعاينة",
      "previewLabel": "المعاينة",
      "stale-text": "المعاينة قديمة. صحّح الخطأ في الحقول.",
      "staleText": "المعاينة قديمة. صحّح الخطأ في الحقول.",
      "weight-text": "حجم HTML للرسالة {bytes} كيلوبايت. يظهر التحذير بدءًا من {max} كيلوبايت. يقتطع Gmail جزءًا من الرسالة عندما يصل حجمها إلى نحو 102 كيلوبايت، بدءًا من التذييل.",
      "weightText": "حجم HTML للرسالة {bytes} كيلوبايت. يظهر التحذير بدءًا من {max} كيلوبايت. يقتطع Gmail جزءًا من الرسالة عندما يصل حجمها إلى نحو 102 كيلوبايت، بدءًا من التذييل.",
      "widths-label": "عرض الرسالة",
      "widthsLabel": "عرض الرسالة"
    },
    "sf-segmented": {
      "dark": "داكن",
      "group": "السمة",
      "light": "فاتح",
      "system": "النظام",
      "value-missing": "اختر خيارًا."
    }
  };
  const register = () => SF.language.registerAll('ar', messages);
  if (window.SF?.language) register();
  else window.addEventListener('sf-loader-init', register, {once: true});
})();
