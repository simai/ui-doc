// remember conserva i valori nelle preferenze con la chiave SF.Preferences sf-settings/docs-example. «Ridisegna» sostituisce l’elemento: il nuovo componente recupera le preferenze salvate.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const place = document.querySelector('#settings-remember-place');
  const template = document.querySelector('#settings-remember-template');
  const stamp = async () => {
    place.replaceChildren(template.content.cloneNode(true));
    const fresh = place.querySelector('sf-settings');
    await fresh.whenRendered?.();
    return fresh;
  };
  await stamp();
  // sf-button copia data-* nel pulsante interno. Il gestore intercetta la pressione per delega.
  document.addEventListener('click', async (event) => {
    if (!event.target.closest('[data-redraw]')) return;
    const fresh = await stamp();
    docara.example.log('nuovo elemento, values', fresh.values);
  });
};

initialize();
