// Una tarjeta de registro recorre toda la lista (total), ni una sola página de ella: en el borde de la página cargada la solicitud lleva el siguiente índice y un identificador vacío, y la página carga la siguiente página de la lista en elementos.
const PAGE = 20;
const record = (index) => ({id: String(1040 + index), title: `Solicitud n.º ${1040 + index}`});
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
      status.textContent = `Página cargada ${loaded} list.`;
    }
  });
  pager.addEventListener('sf-pager-change', ({detail}) => {
    status.textContent = `Abierta ${detail.item?.title ?? 'solicitud'}. Página de lista cargada: ${loaded}.`;
  });
};

initialize();
