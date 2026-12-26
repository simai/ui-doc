// La scheda naviga nell’elenco completo (total). Al limite dei dati caricati la richiesta contiene l’indice successivo e un ID vuoto. La pagina carica quindi altri record in items.
const PAGE = 20;
const record = (index) => ({id: String(1040 + index), title: `Richiesta № ${1040 + index}`});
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
      status.textContent = `Pagina caricata ${loaded} dell’elenco.`;
    }
  });
  pager.addEventListener('sf-pager-change', ({detail}) => {
    status.textContent = `Aperta ${detail.item?.title ?? 'richiesta'}. Pagine dell’elenco caricate: ${loaded}.`;
  });
};

initialize();
