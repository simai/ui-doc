// 详情卡片遍历整个列表（total）。到达当前页边界时，请求携带下一项的索引和空 id，页面将下一页的数据加载到 items。
const PAGE = 20;
const record = (index) => ({id: String(1040 + index), title: `申请 ${1040 + index}`});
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
      status.textContent = `已加载列表第 ${loaded} 页。`;
    }
  });
  pager.addEventListener('sf-pager-change', ({detail}) => {
    status.textContent = `已打开${detail.item?.title ?? '申请'}。已加载列表页数：${loaded}。`;
  });
};

initialize();
