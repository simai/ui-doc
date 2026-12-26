// على موقع يذهب القسم المفتوح إلى العنوان مع history.replaceState(null, '', `#${id}`). فقط لهذا المثال: لا يوجد عنوان خاص بإطار التوثيق (about:srcdoc) ، يرفض المتصفح replaceState هناك ، وبالتالي فإن الخط الموجود أسفل الأكورديون يعرض العنوان بدلاً من ذلك.
const showAddress = (id, source) => {
  document.querySelector('#accordion-from-code-state').textContent = `قسم URL: #${id} (${source})`;
};

const initialize = async () => {
  await customElements.whenDefined('sf-accordion');
  const faq = document.querySelector('#accordion-from-code');
  if (!faq || faq.dataset.exampleReady === 'true') return;
  faq.dataset.exampleReady = 'true';

  faq.addEventListener('sf-accordion-toggle', (event) => {
    if (event.detail.open) showAddress(event.detail.id, event.detail.source);
  });
  document.querySelector('#accordion-open-price').addEventListener('click', () => faq.open('price'));
  document.querySelector('#accordion-toggle-stock').addEventListener('click', () => faq.toggle('stock'));
};

initialize();
