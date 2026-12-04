// قائمة مع بحث: البحث في القائمة نفسها يضع الحقل فوق الصفوف. يبقى الحقل حيث هو بينما الصفوف scroll في منطقتهم تحته ؛ يتم وضع علامة المدينة المختارة من قبل ملء الصف.

const CITIES = [
  'عمّان', 'سانت بطرسبرغ', 'الزرقاء', 'العقبة', 'السلط', 'مادبا',
  'جرش', 'الكرك', 'عجلون', 'المفرق', 'أوفا', 'كراسنويارسك',
  'فورونيج', 'بيرم', 'فولغوغراد', 'كراسنودار', 'ساراتوف', 'تيومين',
];

const initialize = async () => {
  await customElements.whenDefined('sf-menu-context');
  const demo = document.querySelector('[data-context-menu-demo="search"]');
  if (!demo || demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const label = demo.querySelector('[data-menu-city]');
  const menu = demo.querySelector('sf-menu-context');
  let current = 'السلط';

  const rows = () => CITIES.map((city) => ({id: city, text: city, kind: 'radio', checked: city === current}));
  menu.search = {placeholder: 'ابحث عن مدينة', empty: 'لا توجد نتائج'};
  menu.entries = rows();

  menu.addEventListener('sf-menu-context-select', (event) => {
    current = event.detail.id;
    label.textContent = `المدينة: ${current}`;
    menu.entries = rows();
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
};

initialize();
