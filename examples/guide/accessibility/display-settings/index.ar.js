// تحفظ اللوحة الاختيار على عنصر html ويطبّقه الإطار على جميع الصفحات.
// في إطار المثال فقط يزول الاختيار عند إعادة تحميل الصفحة.

const names = {scheme: 'نظام الألوان', textScale: 'حجم النص', textSpacing: 'التباعد', images: 'الصور', motion: 'الحركة', font: 'الخط', links: 'الروابط', reset: 'العرض المعتاد'};
const state = document.querySelector('#display-settings-state');

document.addEventListener('sf-display-settings-change', (event) => {
  const {setting, settings} = event.detail ?? {};
  state.textContent = setting === 'reset'
    ? 'تمت استعادة العرض المعتاد'
    : `تم تغيير ${names[setting] ?? setting}، وحجم النص الآن ${settings?.textScale ?? 100}٪`;
});

// ينسخ إطار التوثيق حجم خط الصفحة إلى نمط مضمّن على عنصر html.
// نزيله مؤقتًا عند التكبير كي تسري قاعدة الإطار، ثم نعيده عند الرجوع.
// لا يحتاج الموقع العادي إلى هذه الخطوة.
let docaraRootSize = document.documentElement.style.fontSize;
const letTextScaleWork = () => {
  const root = document.documentElement;
  const scaled = root.hasAttribute('data-sf-text-scale');
  if (!scaled && root.style.fontSize) docaraRootSize = root.style.fontSize;
  if (scaled && root.style.fontSize) root.style.removeProperty('font-size');
  else if (!scaled && docaraRootSize && root.style.fontSize !== docaraRootSize) root.style.fontSize = docaraRootSize;
};
new MutationObserver(letTextScaleWork).observe(document.documentElement, {attributes: true, attributeFilter: ['data-sf-text-scale', 'style']});
