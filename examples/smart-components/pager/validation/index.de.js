// Solange Änderungen offen sind, verhindert die Seite den Datensatzwechsel.
const initialize = async () => {
  await customElements.whenDefined('sf-pager');
  const pager = document.querySelector('#pager-validation');
  if (!pager || pager.dataset.exampleReady === 'true') return;
  pager.dataset.exampleReady = 'true';
  pager.items = [{id: '1040', title: 'Anfrage Nr. 1040'}, {id: '1041', title: 'Anfrage Nr. 1041'}, {id: '1042', title: 'Anfrage Nr. 1042'}, {id: '1043', title: 'Anfrage Nr. 1043'}];
  const dirty = document.querySelector('#pager-validation-dirty');
  const status = document.querySelector('#pager-validation-status');
  pager.addEventListener('sf-pager-navigate', (event) => {
    if (dirty.checked) {
      event.preventDefault();
      status.textContent = 'Speichern Sie zuerst die Änderungen an dieser Anfrage.';
    }
  });
  pager.addEventListener('sf-pager-change', ({detail}) => {
    status.textContent = `Geöffnet: ${detail.item?.title ?? 'Anfrage'}.`;
  });
};

initialize();
