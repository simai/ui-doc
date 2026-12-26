// レコードカードは現在のページだけでなく、一覧全体（total）をたどります。読み込み済みページの端に達すると、リクエストに次のインデックスと空の id が含まれます。ページ側で次のページのレコードを items に読み込みます。
const PAGE = 20;
const record = (index) => ({id: String(1040 + index), title: `申請 № ${1040 + index}`});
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
      status.textContent = `ページが読み込まれました ${loaded} リスト.`;
    }
  });
  pager.addEventListener('sf-pager-change', ({detail}) => {
    status.textContent = `開かれています ${detail.item?.title ?? '件の申請'}. ページ一覧ページが読み込まれました: ${loaded}.`;
  });
};

initialize();
