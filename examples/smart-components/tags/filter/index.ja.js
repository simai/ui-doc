const chosen = new Set();
const rows = [...document.querySelectorAll('#tags-filter-list li')];
const state = document.querySelector('#tags-filter-state');

const applyFilter = (topic, active) => {
  if (active) chosen.add(topic); else chosen.delete(topic);
  let shown = 0;
  rows.forEach((row) => {
    row.hidden = chosen.size > 0 && !chosen.has(row.dataset.topic);
    if (!row.hidden) shown += 1;
  });
  state.textContent = chosen.size ? `トピック: ${[...chosen].join(', ')}; 記事: ${shown}` : `すべての記事が表示されます: ${shown}`;
};

// 1行全体に対して1つのリスナー: 各タグが新しい状態を報告します。
document.querySelector('.filters').addEventListener('change', (event) => {
  if (event.target.localName !== 'sf-tag') return;
  applyFilter(event.target.getAttribute('text'), event.detail.active);
});
