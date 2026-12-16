// recordar mantiene los valores como una preferencia (SF.Preferences tecla sf-settings/docs-example). "Redraw" pone un elemento nuevo con los valores declarados en lugar del antiguo, y muestra los valores mantenidos.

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
  // sf-button datos de manos-* a su botón interno: la prensa se lee por delegación.
  document.addEventListener('click', async (event) => {
    if (!event.target.closest('[data-redraw]')) return;
    const fresh = await stamp();
    docara.example.log('Nuevo elemento, values', fresh.values);
  });
};

initialize();
