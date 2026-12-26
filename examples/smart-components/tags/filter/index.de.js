customElements.whenDefined('sf-tag').then(() => {
  SF.language.register('sf-tag', 'de', {
    "remove": "Entfernen",
    "remove-named": "{label} entfernen",
    "more": {
      "one": "{n} weiteres Tag: {names}",
      "other": "{n} weitere Tags: {names}"
    },
    "position": "{label}, {position} von {total}. Drücken Sie Entfernen."
  });
});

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
  state.textContent = chosen.size ? `Themen: ${[...chosen].join(', ')}; Artikel: ${shown}` : `Alle Artikel angezeigt: ${shown}`;
};

// Ein Listener für die ganze Reihe. Jedes Tag meldet seinen neuen Zustand.
document.querySelector('.filters').addEventListener('change', (event) => {
  if (event.target.localName !== 'sf-tag') return;
  applyFilter(event.target.getAttribute('text'), event.detail.active);
});
