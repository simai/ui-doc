// تكتب اللوحة الاختيار على <html> ؛ الأنماط الأساسية للموقع تظهر في كل صفحة. الصفحة تستمع فقط إلى قول ما تغير. في هذا المثال ، لا يحتفظ المتصفح بأي شيء: يستمر الخيار حتى يتم إعادة تحميل الصفحة.
const names = {scheme: 'نظام الألوان', textScale: 'حجم النص', textSpacing: 'التباعد', images: 'الصور', motion: 'الحركة', font: 'الخط', links: 'روابط'};
const said = document.querySelector('#display-settings-said');

document.addEventListener('sf-display-settings-change', (event) => {
  const {setting, settings} = event.detail;
  said.textContent = setting === 'reset'
    ? 'استعادة العرض القياسي.'
    : `معدل: ${names[setting] ?? setting}. نص ${settings.textScale} %.`;
});
