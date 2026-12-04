// «Annulla», Escape, la croce e il clic sullo sfondo rispondono «no» e chiudono la finestra. Con «Elimina il menu» è la pagina a chiuderla. Alla riapertura ripropone la domanda.
const initialize = async () => {
  await customElements.whenDefined('sf-confirm');
  const confirm = document.querySelector('#confirm-window');
  const modal = document.querySelector('sf-modal[modal-id="confirm-window-menu"]');
  if (!confirm || confirm.dataset.exampleReady === 'true') return;
  confirm.dataset.exampleReady = 'true';
  confirm.addEventListener('sf-confirm-answer', (event) => {
    docara.example.log('sf-confirm-answer', event.detail);
    if (!event.detail.accepted) return;
    modal?.close?.();
    confirm.setAttribute('state', 'open');
  });
};

initialize();
