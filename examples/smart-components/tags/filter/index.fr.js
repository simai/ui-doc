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
  state.textContent = chosen.size ? `Thèmes: ${[...chosen].join(', ')}; articles: ${shown}` : `Tous les articles sont affichés: ${shown}`;
};

// Un seul gestionnaire écoute toute la rangée. Chaque étiquette transmet son nouvel état.
document.querySelector('.filters').addEventListener('change', (event) => {
  if (event.target.localName !== 'sf-tag') return;
  applyFilter(event.target.getAttribute('text'), event.detail.active);
});
