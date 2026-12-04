// remember enregistre les valeurs dans SF.Preferences sous la clé
// sf-settings/docs-example. « Recréer » remplace l’élément par une nouvelle instance
// avec les mêmes valeurs déclarées, qui affiche alors les préférences enregistrées.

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
  // sf-button transmet data-* au bouton interne. Le gestionnaire utilise la délégation.
  document.addEventListener('click', async (event) => {
    if (!event.target.closest('[data-redraw]')) return;
    const fresh = await stamp();
    docara.example.log('nouvel élément, values', fresh.values);
  });
};

initialize();
