// 레코드 카드는 전체 목록(total)을 탐색합니다. 로드한 페이지 끝에 도달하면 다음 인덱스와 빈 id로 요청하고 페이지가 다음 목록을 items에 로드합니다.
const PAGE = 20;
const record = (index) => ({id: String(1040 + index), title: `요청 № ${1040 + index}`});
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
      status.textContent = `불러온 페이지 ${loaded} 목록.`;
    }
  });
  pager.addEventListener('sf-pager-change', ({detail}) => {
    status.textContent = `열림 ${detail.item?.title ?? '요청'}. 불러온 목록 페이지 수: ${loaded}.`;
  });
};

initialize();
