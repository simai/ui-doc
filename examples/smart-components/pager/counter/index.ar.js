// بطاقة سجل يمشي القائمة بأكملها (المجموع)، وليس صفحة واحدة منه: على حافة الصفحة المحملة الطلب يحمل الفهرس التالي وهوية فارغة، وتحميل الصفحة الصفحة التالية من القائمة في items.
const PAGE = 20;
const record = (index) => ({id: String(1040 + index), title: `طلب № ${1040 + index}`});
const page = (number) => Array.from({length: PAGE}, (_, offset) => record(number * PAGE + offset));

const initialize = async () => {
  await customElements.whenDefined('sf-pager');
  const pager = document.querySelector('#pager-counter');
  if (!pager || pager.dataset.exampleReady === 'true') return;
  pager.dataset.exampleReady = 'true';
  const status = document.querySelector('#pager-counter-status');
  let loaded = 1;
  pager.items = page(0);
  pager.addEventListener('sf-pager-navigate', ({detail}) => {
    if (detail.index != null && detail.index >= pager.items.length) {
      const wanted = Math.floor(detail.index / PAGE);
      const more = [];
      for (let number = loaded; number <= wanted; number += 1) more.push(...page(number));
      loaded = wanted + 1;
      pager.items = [...pager.items, ...more];
      status.textContent = `الصفحة المحملة ${loaded} من القائمة.`;
    }
  });
  pager.addEventListener('sf-pager-change', ({detail}) => {
    status.textContent = `فتح ${detail.item?.title ?? 'طلب'}. قائمة الصفحات المحملة: ${loaded}.`;
  });
};

initialize();
