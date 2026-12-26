// Au-delà du lot chargé, la demande contient la position suivante et un identifiant vide.
// Chargez la page correspondante et ajoutez ses fiches à items.
const PAGE = 20;
const record = (index) => ({id: String(1040 + index), title: `Demande nº ${1040 + index}`});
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
      status.textContent = `Page ${loaded} chargée.`;
    }
  });
  pager.addEventListener('sf-pager-change', ({detail}) => {
    status.textContent = `Fiche ouverte : ${detail.item?.title ?? 'demande'}. Pages chargées : ${loaded}.`;
  });
};

initialize();
