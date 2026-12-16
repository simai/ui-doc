// remember keeps the values as a preference (SF.Preferences key
// sf-settings/docs-example). "Desenhar novamente" puts a new element with the
// declared values in place of the old one, and it shows the values kept.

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
  // sf-button passa os dados *data-* para o botão interno: o clique é detectado por delegação.
  document.addEventListener('click', async (event) => {
    if (!event.target.closest('[data-redraw]')) return;
    const fresh = await stamp();
    docara.example.log('Novo elemento, values', fresh.values);
  });
};

initialize();
