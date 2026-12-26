const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Modal', (Modal) => {
  if (Modal.registry.has('edit-profile')) return;
  let savedName = 'Ana Serrano';

  const form = document.createElement('div');
  form.className = 'flex flex-col gap-2';
  form.innerHTML = `
    <label class="sf-input sf-input--size-1 sf-input--bordered flex flex-col"><span class="sf-input-label flex"><span class="sf-input-text">Nombre</span></span><span class="sf-input-field items-cross-center transition flex"><input type="text" name="name" autocomplete="name"></span></label>
    <p class="m-0 color-error" role="status"></p>`;
  const input = form.querySelector('input');
  const warning = form.querySelector('[role="status"]');
  input.value = savedName;

  const button = (label, look) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = `sf-button ${look} sf-button--size-1`;
    node.innerHTML = `<span class="sf-button-text-container">${label}</span>`;
    return node;
  };
  const save = button('Guardar', 'sf-button--default sf-button--primary');
  const discard = button('Descartar cambios', 'sf-button--ghost sf-button--on-surface');

  const modal = new Modal({
    id: 'edit-profile',
    param: {container: '#modal-unsaved-box', title: 'Perfil', size: 'form', contentNodes: [form], footerNodes: [save, discard]},
  });

  const formHasChanges = () => input.value !== savedName;

  // Cada intento de cerrar solicita confirmación, tanto desde el botón de cierre como con Esc, el fondo o close().
  document.addEventListener('modal:before-close', (event) => {
    if (event.detail.id === 'edit-profile' && formHasChanges()) {
      event.preventDefault();
      warning.textContent = 'Hay cambios sin guardar. Guárdalos o pulsa «Descartar cambios».';
    }
  });
  document.addEventListener('modal:after-open', (event) => {
    if (event.detail.id === 'edit-profile') warning.textContent = '';
  });

  save.addEventListener('click', () => {
    savedName = input.value;
    document.querySelector('#modal-unsaved-name').textContent = `Nombre en el perfil: ${savedName}`;
    modal.close();
  });
  discard.addEventListener('click', () => {
    input.value = savedName;
    modal.close();
  });
}));
