// remember speichert die Werte unter sf-settings/docs-example. „Neu zeichnen“ ersetzt das Element und zeigt die gespeicherte Auswahl erneut.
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
  // Der Listener erfasst das Datenattribut am Host oder an dessen innerer Schaltfläche.
  document.addEventListener('click', async (event) => {
    if (!event.target.closest('[data-redraw]')) return;
    const fresh = await stamp();
    docara.example.log('Neues Element, Werte', fresh.values);
  });
};

initialize();
