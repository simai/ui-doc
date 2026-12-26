// 実際のサイトでは history.replaceState(null, '', `#${id}`) で開いたセクションを URL に反映します。例のフレームは about:srcdoc で、この操作は許可されないため、代わりにアコーディオンの下に URL を表示します。
const showAddress = (id, source) => {
  document.querySelector('#accordion-from-code-state').textContent = `セクションのアドレス: #${id} (${source})`;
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
