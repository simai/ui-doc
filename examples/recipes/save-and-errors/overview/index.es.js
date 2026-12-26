(async () => {
  await Promise.all(['sf-tabs', 'sf-input', 'sf-button', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const tabs = $('#record-tabs');
  const save = $('#save');
  const dirty = $('#dirty');
  const fields = ['#f-title', '#f-slug', '#f-seo-title', '#f-seo-desc', '#f-group'];
  const tabItems = [{id: 'main', label: 'General'}, {id: 'seo', label: 'Buscar'}, {id: 'access', label: 'Acceso'}];
  let answer = 'ok';

  const clear = () => {
    $('#summary').replaceChildren();
    fields.forEach((id) => { $(id).removeAttribute('invalid'); $(id).removeAttribute('error-message'); });
    tabs.items = tabItems.map((item) => ({...item}));
  };
  const fieldError = (id, message) => { $(id).setAttribute('invalid', ''); $(id).setAttribute('error-message', message); };
  const summary = (status, heading, text, actions) => {
    const alert = document.createElement('sf-alert');
    alert.setAttribute('status', status);
    alert.setAttribute('heading', heading);
    alert.setAttribute('supporting-text', text);
    alert.setAttribute('action-text', actions[0][0]);
    alert.setAttribute('action', actions[0][1]);
    if (actions[1]) { alert.setAttribute('secondary-action-text', actions[1][0]); alert.setAttribute('secondary-action', actions[1][1]); }
    alert.addEventListener('sf-alert-action', (event) => {
      const action = event.detail?.action;
      if (action === 'first') tabs.goToError();
      if (action === 'mine') { clear(); send('ok'); }
      if (action === 'theirs') clear();
    });
    $('#summary').replaceChildren(alert);
    // El contorno lo dibuja .sf-alert, no el elemento anfitrión. Enfoca ese contorno.
    const focusBox = () => {
      const box = alert.querySelector('.sf-alert');
      if (!box) return requestAnimationFrame(focusBox);
      box.tabIndex = -1;
      box.focus();
    };
    focusBox();
  };

  function send(mode = answer) {
    save.setAttribute('loading', '');
    setTimeout(() => {
      save.removeAttribute('loading');
      clear();
      if (mode === 'errors') {
        fieldError('#f-slug', 'Solo letras latinas, números y guiones.');
        fieldError('#f-seo-title', '84 caracteres: reduce a 70.');
        fieldError('#f-seo-desc', 'Completa la descripción para los buscadores.');
        tabs.items = [{id: 'main', label: 'General', errors: 1}, {id: 'seo', label: 'Buscar', errors: 2}, {id: 'access', label: 'Acceso'}];
        summary('error', 'Sin guardar: 3 errores', 'Errores en las pestañas «General» y «Búsqueda».', [['Ir al primer error', 'first']]);
        return;
      }
      if (mode === 'conflict') {
        summary('warning', 'Ana Costa modificó el registro a las 14:32', 'Tus cambios siguen en el formulario y aún no se han guardado.', [['Ver su versión', 'theirs'], ['Guardar la mía', 'mine']]);
        return;
      }
      if (mode === 'offline') {
        dirty.hidden = false;
        SF.notify({status: 'error', title: 'Sin guardar: no hay conexión', text: 'Los cambios siguen en el formulario.', duration: 0, action: {label: 'Reintentar', onSelect: () => send()}});
        return;
      }
      dirty.hidden = true;
      SF.notify({status: 'success', title: 'Guardado', action: {label: 'Cancelar', onSelect: () => {}}});
    }, 1200);
  }

  save.addEventListener('click', () => send());
  $('#cancel').addEventListener('click', () => { clear(); dirty.hidden = true; });
  tabs.addEventListener('input', () => { dirty.hidden = false; });
  $('#answer').addEventListener('sf-button-group-change', (event) => { answer = event.detail?.value ?? answer; clear(); });
})();
