// 일반 페이지에서는 history.replaceState(null, '', `#${id}`)로 열린 섹션을 주소에 반영합니다. 이 문서의 예제 프레임(about:srcdoc)은 고유 주소가 없어 브라우저에서 해당 호출을 거부하므로 아코디언 아래에 주소를 표시합니다.
const showAddress = (id, source) => {
  document.querySelector('#accordion-from-code-state').textContent = `섹션 주소: #${id} (${source})`;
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
